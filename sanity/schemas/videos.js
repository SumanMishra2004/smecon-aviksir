import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'videos',
  title: 'Conference Videos',
  type: 'document',
  fields: [
    defineField({
      name: 'year',
      title: 'Year Edition (e.g. 2026)',
      type: 'string',
      initialValue: '2026',
    }),
    defineField({
      name: 'isVisible',
      title: 'Show Videos Section',
      type: 'boolean',
      initialValue: true,
      description: 'Toggle to show/hide the entire videos section on the website.',
    }),
    defineField({
      name: 'heading',
      title: 'Section Heading',
      type: 'string',
      initialValue: 'Conference Videos',
    }),
    defineField({
      name: 'subheading',
      title: 'Subheading',
      type: 'string',
      initialValue: 'Watch keynotes, presentations and highlights from SMECON.',
    }),
    defineField({
      name: 'videosList',
      title: 'Videos',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'videoItem',
          title: 'Video',
          fields: [
            defineField({ name: 'title', title: 'Title', type: 'string' }),
            defineField({ name: 'description', title: 'Short Description', type: 'text', rows: 2 }),
            defineField({
              name: 'videoType',
              title: 'Video Source Type',
              type: 'string',
              options: {
                list: [
                  { title: 'YouTube', value: 'youtube' },
                  { title: 'Vimeo', value: 'vimeo' },
                  { title: 'Direct URL (MP4 / hosted)', value: 'direct' },
                  { title: 'Upload to Sanity', value: 'sanity' },
                ],
                layout: 'radio',
              },
              initialValue: 'youtube',
            }),
            defineField({
              name: 'youtubeUrl',
              title: 'YouTube URL or Video ID',
              type: 'string',
              description: 'Full YouTube URL or just the video ID (e.g. dQw4w9WgXcQ).',
            }),
            defineField({
              name: 'vimeoUrl',
              title: 'Vimeo URL or Video ID',
              type: 'string',
              description: 'Full Vimeo URL or just the video ID.',
            }),
            defineField({
              name: 'directUrl',
              title: 'Direct Video URL (MP4)',
              type: 'url',
              description: 'Direct link to an MP4 video file hosted externally.',
            }),
            defineField({
              name: 'uploadedVideo',
              title: 'Upload Video File',
              type: 'file',
              options: { accept: 'video/*' },
              description: 'Upload a video file directly to Sanity (MP4 recommended, max 100MB).',
            }),
            defineField({
              name: 'thumbnail',
              title: 'Custom Thumbnail',
              type: 'image',
              options: { hotspot: true },
              description: 'Optional. If not set, YouTube/Vimeo auto-thumbnails will be used.',
            }),
            defineField({
              name: 'duration',
              title: 'Duration (e.g. 42:15)',
              type: 'string',
            }),
            defineField({
              name: 'category',
              title: 'Category',
              type: 'string',
              options: {
                list: [
                  { title: 'Keynote', value: 'keynote' },
                  { title: 'Invited Talk', value: 'invited' },
                  { title: 'Technical Session', value: 'technical' },
                  { title: 'Highlights / Reel', value: 'highlights' },
                  { title: 'Ceremony', value: 'ceremony' },
                  { title: 'Other', value: 'other' },
                ],
              },
              initialValue: 'keynote',
            }),
            defineField({
              name: 'featured',
              title: 'Featured (shown in hero slider)',
              type: 'boolean',
              initialValue: false,
            }),
          ],
          preview: {
            select: { title: 'title', subtitle: 'category', media: 'thumbnail' },
            prepare({ title, subtitle, media }) {
              return { title: title || 'Untitled Video', subtitle: subtitle ?? '', media };
            },
          },
        },
      ],
    }),
  ],
  preview: {
    select: { title: 'year', subtitle: 'isVisible' },
    prepare({ title, subtitle }) {
      return { title: `Videos — ${title ?? '2026'}`, subtitle: subtitle ? 'Visible' : 'Hidden' };
    },
  },
});
