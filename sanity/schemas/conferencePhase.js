import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'conferencePhase',
  title: 'Conference Phase Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'year',
      title: 'Year Edition (e.g. 2026)',
      type: 'string',
      initialValue: '2026',
    }),
    defineField({
      name: 'phase',
      title: 'Current Phase',
      type: 'string',
      options: {
        list: [
          { title: '📢 Pre-Conference (submissions open, no results yet)', value: 'pre' },
          { title: '🎙️ During Conference (live event)', value: 'live' },
          { title: '✅ Post-Conference (concluded, gallery/videos visible)', value: 'post' },
        ],
        layout: 'radio',
      },
      initialValue: 'pre',
      description:
        'Controls site-wide UI: pre → shows "Submit Paper" CTA; post → hides submission buttons, shows gallery, videos, media coverage.',
    }),
    defineField({
      name: 'conferenceDate',
      title: 'Conference Start Date & Time',
      type: 'datetime',
      description: 'Used for the live countdown on the hero section.',
    }),
    defineField({
      name: 'registrationUrl',
      title: 'Registration / Paper Submission URL',
      type: 'url',
    }),
    defineField({
      name: 'showCountdown',
      title: 'Show Countdown Timer',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'postConferenceMessage',
      title: 'Post-Conference Banner Message',
      type: 'string',
      description: 'Shown as a banner after the conference concludes. e.g. "SMECON 2026 has concluded. See you in 2027!"',
    }),
  ],
  preview: {
    select: { title: 'year', subtitle: 'phase' },
    prepare({ title, subtitle }) {
      const labels = { pre: '📢 Pre-Conference', live: '🎙️ Live', post: '✅ Post-Conference' };
      return { title: `Conference Phase — ${title ?? '2026'}`, subtitle: labels[subtitle] ?? subtitle };
    },
  },
});
