import { defineType, defineField } from 'sanity';
import BulkImageUpload from '../components/BulkImageUpload';
import BulkVideoUpload from '../components/BulkVideoUpload';

export default defineType({
  name: 'gallery',
  title: 'Conference Gallery Section',
  type: 'document',
  fields: [
    defineField({ name: 'year', title: 'Year Edition (e.g. 2026, 2027)', type: 'string', initialValue: '2026' }),
    defineField({
      name: 'isVisible',
      title: 'Show Gallery Section',
      type: 'boolean',
      initialValue: true,
      description: 'Toggle ON to show the Gallery section on the website, or OFF to hide it completely.',
    }),
    defineField({ name: 'heading', title: 'Section Heading', type: 'string' }),
    defineField({ name: 'subheading', title: 'Subheading', type: 'string' }),

    // ── Images ─────────────────────────────────────────────────────────────────
    defineField({
      name: 'imagesList',
      title: 'Gallery Images',
      type: 'array',
      description: 'Drag & drop multiple images at once using the zone above. Add captions below.',
      components: { input: BulkImageUpload },
      of: [
        {
          type: 'object',
          name: 'galleryItem',
          title: 'Gallery Item',
          fields: [
            defineField({ name: 'image', title: 'Image', type: 'image', options: { hotspot: true } }),
            defineField({ name: 'url', title: 'External Image URL (fallback)', type: 'url' }),
            defineField({ name: 'caption', title: 'Caption', type: 'string' }),
          ],
          preview: {
            select: { title: 'caption', media: 'image' },
            prepare({ title, media }) {
              return { title: title || 'No caption', media };
            },
          },
        },
      ],
    }),

    // ── Videos ─────────────────────────────────────────────────────────────────
    defineField({
      name: 'videosList',
      title: 'Gallery Videos',
      description: 'Add multiple videos to the gallery. Supports YouTube, Vimeo, direct URLs, or file uploads.',
      type: 'array',
      components: { input: BulkVideoUpload },
      of: [
        {
          type: 'object',
          name: 'galleryVideo',
          title: 'Gallery Video',
          fields: [
            defineField({ name: 'title', title: 'Video Title', type: 'string' }),
            defineField({
              name: 'videoType',
              title: 'Source Type',
              type: 'string',
              options: {
                list: [
                  { title: 'YouTube', value: 'youtube' },
                  { title: 'Vimeo', value: 'vimeo' },
                  { title: 'Direct URL (MP4)', value: 'direct' },
                  { title: 'Upload to Sanity', value: 'sanity' },
                ],
                layout: 'radio',
              },
              initialValue: 'youtube',
            }),
            defineField({ name: 'youtubeUrl', title: 'YouTube URL or ID', type: 'string' }),
            defineField({ name: 'vimeoUrl', title: 'Vimeo URL or ID', type: 'string' }),
            defineField({ name: 'directUrl', title: 'Direct MP4 URL', type: 'url' }),
            defineField({
              name: 'uploadedVideo',
              title: 'Upload Video',
              type: 'file',
              options: { accept: 'video/*' },
            }),
            defineField({
              name: 'thumbnail',
              title: 'Custom Thumbnail',
              type: 'image',
              options: { hotspot: true },
            }),
            defineField({ name: 'duration', title: 'Duration (e.g. 12:30)', type: 'string' }),
            defineField({ name: 'caption', title: 'Caption / Description', type: 'string' }),
          ],
          preview: {
            select: { title: 'title', subtitle: 'videoType', media: 'thumbnail' },
            prepare({ title, subtitle, media }) {
              const typeLabel = { youtube: '▶ YouTube', vimeo: '▶ Vimeo', direct: '▶ MP4', sanity: '▶ Uploaded' };
              return { title: title || 'Untitled Video', subtitle: typeLabel[subtitle] ?? subtitle, media };
            },
          },
        },
      ],
    }),
  ],
});
