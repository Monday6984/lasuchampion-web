import type { CollectionConfig } from 'payload'

import { anyone, isAdmin } from '../access'
import { LEADERSHIP_GROUPS } from '../lib/leadership'
import { revalidate } from '../lib/revalidate'

const SESSION_GROUPS: string[] = LEADERSHIP_GROUPS.filter((g) => g.bySession).map((g) => g.value)

/**
 * The club's leadership, one entry per person (per session for the Editorial Board and Executives).
 * About → Leadership shows the session set in Site settings → About; earlier sessions appear under
 * "Past sessions". A new session = add the new people with the new session, then change the current session.
 */
export const Excos: CollectionConfig = {
  slug: 'excos',
  labels: { singular: 'Leader', plural: 'Leadership' },
  admin: {
    useAsTitle: 'name',
    group: 'People',
    defaultColumns: ['name', 'office', 'group', 'session', 'order'],
    description:
      'Shown on About → Leadership. Editorial Board and Executives belong to a session (e.g. 2026/2027); set the current session in Site settings → About.',
    hidden: ({ user }) => (user as { role?: string } | null)?.role !== 'admin',
  },
  defaultSort: ['group', 'order'],
  access: { read: anyone, create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'office', type: 'text', required: true, admin: { description: 'e.g. Managing Editor, Principal' } },
      ],
    },
    {
      name: 'group',
      type: 'select',
      required: true,
      defaultValue: 'editorial',
      options: LEADERSHIP_GROUPS.map(({ value, label }) => ({ value, label })),
    },
    {
      type: 'row',
      fields: [
        {
          name: 'session',
          type: 'text',
          index: true,
          validate: (value: string | null | undefined, { siblingData }: { siblingData: { group?: string } }) =>
            !SESSION_GROUPS.includes(siblingData?.group ?? 'editorial') || Boolean(value?.trim()) || 'Add the session, e.g. 2026/2027',
          admin: {
            description: 'e.g. 2026/2027',
            condition: (_, siblingData) => SESSION_GROUPS.includes(siblingData?.group ?? 'editorial'),
          },
        },
        { name: 'order', type: 'number', defaultValue: 10, admin: { description: 'Lower numbers show first (President = 1).' } },
      ],
    },
    { name: 'faculty', label: 'Faculty / department', type: 'text' },
    { name: 'photo', type: 'upload', relationTo: 'media', filterOptions: { mimeType: { contains: 'image' } } },
  ],
  hooks: {
    afterChange: [() => revalidate('/about/leadership')],
    afterDelete: [() => revalidate('/about/leadership')],
  },
}
