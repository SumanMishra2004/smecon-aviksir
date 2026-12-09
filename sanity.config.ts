import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './sanity/schemas';

export default defineConfig({
  name: 'default',
  title: 'SMECON Content Studio',

  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'dummy_project_id',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',

  basePath: '/studio',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('SMECON Content')
          .items([
            // ── Phase / Global ───────────────────────────────────────────────
            S.listItem()
              .title('⚙️  Conference Phase')
              .child(
                S.documentTypeList('conferencePhase').title('Conference Phase Settings')
              ),
            S.listItem()
              .title('⚙️  Site Settings')
              .child(
                S.documentTypeList('siteSettings').title('Site Settings')
              ),
            S.divider(),

            // ── Homepage Sections ────────────────────────────────────────────
            S.listItem()
              .title('🏠 Hero Section')
              .child(S.documentTypeList('hero').title('Hero')),
            S.listItem()
              .title('🗓️  Important Dates')
              .child(S.documentTypeList('importantDates').title('Important Dates')),
            S.listItem()
              .title('🔬 Research Tracks')
              .child(S.documentTypeList('tracks').title('Tracks')),
            S.listItem()
              .title('🎤 Speakers')
              .child(S.documentTypeList('speakersSection').title('Speakers')),
            S.listItem()
              .title('💰 Registration Fees')
              .child(S.documentTypeList('fees').title('Fees')),
            S.listItem()
              .title('🤝 Partners & Sponsors')
              .child(S.documentTypeList('partners').title('Partners')),
            S.listItem()
              .title('👥 Committee')
              .child(S.documentTypeList('committee').title('Committee')),
            S.divider(),

            // ── Submissions / CTA ────────────────────────────────────────────
            S.listItem()
              .title('📄 Call For Papers')
              .child(S.documentTypeList('callForPapers').title('Call For Papers')),
            S.divider(),

            // ── Post-Conference Content ──────────────────────────────────────
            S.listItem()
              .title('🖼️  Gallery (Photos + Videos)')
              .child(S.documentTypeList('gallery').title('Gallery')),
            S.listItem()
              .title('🎬 Conference Videos')
              .child(S.documentTypeList('videos').title('Videos')),
            S.listItem()
              .title('📰 Media Coverage')
              .child(S.documentTypeList('mediaCoverage').title('Media Coverage')),
          ]),
    }),
  ],

  schema: {
    types: schemaTypes,
  },
});
