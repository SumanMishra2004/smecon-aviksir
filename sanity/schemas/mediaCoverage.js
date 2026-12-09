import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'mediaCoverage',
  title: 'Media Coverage',
  type: 'document',
  fields: [
    defineField({ name: 'year', title: 'Year Edition (e.g. 2026)', type: 'string', initialValue: '2026' }),
    defineField({
      name: 'isVisible',
      title: 'Show Media Coverage Section',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({ name: 'heading', title: 'Section Heading', type: 'string', initialValue: 'Media Coverage' }),
    defineField({ name: 'subheading', title: 'Subheading', type: 'string', initialValue: 'SMECON as covered by press and media.' }),
    defineField({
      name: 'coverageList',
      title: 'Coverage Items',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'coverageItem',
          title: 'Coverage Item',
          fields: [
            defineField({ name: 'outlet', title: 'Media Outlet Name', type: 'string' }),
            defineField({ name: 'headline', title: 'Headline / Article Title', type: 'string' }),
            defineField({ name: 'url', title: 'Article URL', type: 'url' }),
            defineField({ name: 'publishedDate', title: 'Published Date', type: 'date' }),
            defineField({ name: 'logo', title: 'Outlet Logo', type: 'image', options: { hotspot: true } }),
            defineField({
              name: 'coverageType',
              title: 'Coverage Type',
              type: 'string',
              options: {
                list: [
                  { title: 'Print / Online Article', value: 'article' },
                  { title: 'Video Report', value: 'video' },
                  { title: 'Press Release', value: 'press' },
                  { title: 'Social Media', value: 'social' },
                  { title: 'TV / Broadcast', value: 'broadcast' },
                ],
              },
              initialValue: 'article',
            }),
            defineField({ name: 'excerpt', title: 'Short Excerpt / Summary', type: 'text', rows: 2 }),
          ],
          preview: {
            select: { title: 'outlet', subtitle: 'headline', media: 'logo' },
            prepare({ title, subtitle, media }) {
              return { title: title || 'Unknown Outlet', subtitle: subtitle || '', media };
            },
          },
        },
      ],
    }),
  ],
});
