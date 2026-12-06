import { randomBytes } from 'node:crypto'

import { APIError, type CollectionConfig } from 'payload'

import { isAdmin } from '../access'
import { emailEnabled, sendReporterApplicationAlert } from '../lib/email'

/**
 * Applications from the "Join as a reporter" form (/reporters/apply).
 * Setting an application to Approved creates the reporter's staff account; if site email is set up,
 * they're also emailed a link to choose their password.
 */
export const ReporterApplications: CollectionConfig = {
  slug: 'reporter-applications',
  labels: { singular: 'Reporter application', plural: 'Reporter applications' },
  admin: {
    useAsTitle: 'name',
    group: 'Inbox',
    defaultColumns: ['name', 'faculty', 'level', 'status', 'createdAt'],
    description:
      'People who applied to write for LASU Champion. Set Status to "Approved" and save to create their reporter account. Without site email, open their account afterwards and give them a temporary password privately.',
  },
  defaultSort: '-createdAt',
  access: {
    read: isAdmin,
    create: isAdmin, // the public form saves through a server action
    update: isAdmin,
    delete: isAdmin,
  },
  fields: [
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'Approved (creates their account)', value: 'approved' },
        { label: 'Declined', value: 'declined' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'account',
      label: 'Reporter account',
      type: 'relationship',
      relationTo: 'users',
      admin: { position: 'sidebar', readOnly: true, description: 'Created when the application is approved.' },
    },
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'email', type: 'email', required: true },
        { name: 'phone', label: 'Phone / WhatsApp', type: 'text' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'faculty', type: 'text' },
        { name: 'department', type: 'text' },
        { name: 'level', label: 'Level', type: 'text' },
      ],
    },
    { name: 'interests', label: 'What they would like to cover', type: 'text' },
    { name: 'why', label: 'Why they want to join', type: 'textarea', required: true },
    { name: 'samples', label: 'Writing samples or links', type: 'textarea' },
    { name: 'notes', label: 'Internal notes', type: 'textarea', admin: { description: 'Only admins see this.' } },
  ],
  hooks: {
    beforeChange: [
      async ({ data, originalDoc, operation, req }) => {
        if (operation !== 'update' || data.status !== 'approved' || originalDoc?.account || data.account) return data
        const email = String(data.email ?? originalDoc?.email ?? '').toLowerCase()
        const existing = await req.payload.find({ collection: 'users', where: { email: { equals: email } }, limit: 1, depth: 0, req, overrideAccess: true })
        if (existing.docs[0]) {
          data.account = existing.docs[0].id
          return data
        }
        try {
          const user = await req.payload.create({
            collection: 'users',
            req,
            overrideAccess: true,
            data: {
              name: data.name ?? originalDoc?.name,
              email,
              password: randomBytes(24).toString('base64url'),
              role: 'reporter',
              active: true,
              faculty: data.faculty ?? originalDoc?.faculty ?? undefined,
              department: data.department ?? originalDoc?.department ?? undefined,
              position: 'Reporter',
            },
          })
          data.account = user.id
        } catch (err) {
          throw new APIError(`Couldn't create the reporter account: ${err instanceof Error ? err.message : 'unknown error'}`, 400, null, true)
        }
        if (emailEnabled()) {
          await req.payload.forgotPassword({ collection: 'users', data: { email }, req }).catch((err: unknown) => {
            req.payload.logger.error({ err, msg: 'Reporter welcome (set-password) email failed' })
          })
        }
        return data
      },
    ],
    afterChange: [
      async ({ doc, operation, req }) => {
        if (operation !== 'create') return
        try {
          await sendReporterApplicationAlert(doc)
        } catch (err) {
          req.payload.logger.error({ err, msg: 'Reporter application alert email failed' })
        }
      },
    ],
  },
}
