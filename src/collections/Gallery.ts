import type { CollectionConfig } from 'payload'

import { isAdmin, isStaff, publishedOrStaff } from '../access'
import { slugField } from '../fields/slug'
import { revalidate } from '../lib/revalidate'

/** Photo albums for the Gallery page: one album per event, each with any number of photos. */
export const Gallery: CollectionConfig = {
  slug: 'albums',
  labels: { singular: 'Gallery album', plural: 'Gallery' },
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'date', '_status'],
    description:
      'Photo albums shown on the Gallery page. In Photos, use "Create new" → "Bulk upload" to add many pictures at once. A photo\'s caption comes from its Caption field.',
  },
  access: {
    read: publishedOrStaff,
    create: isStaff,
    update: isStaff,
    delete: isAdmin,
  },
  versions: { drafts: true, maxPerDoc: 10 },
  defaultSort: '-date',
  fields: [
    { name: 'title', type: 'text', required: true, admin: { description: 'The event or occasion, e.g. "Freshers Induction Summit 2026".' } },
    slugField(),
    {
      name: 'date',
      type: 'date',
      required: true,
      defaultValue: () => new Date().toISOString(),
      admin: { position: 'sidebar', date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMM yyyy' } },
    },
    { name: 'description', type: 'textarea', admin: { description: 'Optional. One or two lines about the event.' } },
    {
      name: 'photos',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      required: true,
      filterOptions: { mimeType: { contains: 'image' } },
      admin: { description: 'Drag to reorder. The first photo is the album cover unless you choose one below.' },
    },
    {
      name: 'cover',
      type: 'upload',
      relationTo: 'media',
      filterOptions: { mimeType: { contains: 'image' } },
      admin: { position: 'sidebar', description: 'Optional. Leave empty to use the first photo.' },
    },
  ],
  hooks: {
    afterChange: [({ doc }) => revalidate('/', '/gallery', `/gallery/${doc.slug}`, '/sitemap.xml')],
    afterDelete: [() => revalidate('/gallery', '/sitemap.xml')],
  },
}
