"use client";

import { motion } from "framer-motion";
import { ExternalLink, Newspaper } from "lucide-react";
import { MediaCoverageData, MediaCoverageItem, urlFor } from "@/lib/sanity";

const COVERAGE_TYPE_LABELS: Record<string, string> = {
  article: "Article",
  video: "Video Report",
  press: "Press Release",
  social: "Social Media",
  broadcast: "TV / Broadcast",
};

const DEFAULT_COVERAGE: MediaCoverageItem[] = [
  { outlet: "The Times of India", headline: "SMECON 2026 draws researchers from across South Asia", coverageType: "article", publishedDate: "2026-09-20" },
  { outlet: "Anandabazar Patrika", headline: "SMC-IKC আন্তর্জাতিক সম্মেলনে বিজ্ঞানীদের ভিড়", coverageType: "article", publishedDate: "2026-09-19" },
  { outlet: "DD Bangla", headline: "SMECON 2026 — Smart Manufacturing Conference Highlights", coverageType: "broadcast", publishedDate: "2026-09-20" },
];

interface HomeMediaCoverageProps {
  data?: MediaCoverageData | null;
}

export default function HomeMediaCoverage({ data }: HomeMediaCoverageProps) {
  if (data?.isVisible === false) return null;

  const items = data?.coverageList?.length ? data.coverageList : DEFAULT_COVERAGE;

  return (
    <section
      id="media"
      className="py-20 lg:py-28"
      style={{ background: "var(--color-surface-low)" }}
    >
      <div className="w-full px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-2">
            <Newspaper size={14} style={{ color: "var(--color-outline)" }} />
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--color-outline)" }}>
              In the News
            </span>
          </div>
          <h2
            className="font-[family-name:var(--font-serif)] font-normal leading-tight"
            style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: "var(--color-on-surface)" }}
          >
            {data?.heading ?? "Media Coverage"}
          </h2>
          {(data?.subheading) && (
            <p className="mt-2 text-sm" style={{ color: "var(--color-on-surface-variant)" }}>
              {data.subheading}
            </p>
          )}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {items.map((item, i) => {
            const logo = item.logo ? urlFor(item.logo) : null;
            return (
              <motion.div
                key={i}
                className="rounded-2xl border p-5 flex flex-col gap-3 group"
                style={{
                  borderColor: "var(--color-outline-variant)",
                  background: "var(--color-surface)",
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.4, delay: (i % 4) * 0.07 }}
                whileHover={{ y: -4 }}
              >
                {/* Outlet + type badge */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {logo ? (
                      <img src={logo} alt={item.outlet ?? ""} className="h-7 w-auto max-w-[80px] object-contain" />
                    ) : (
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                        style={{ background: "var(--color-surface-container)" }}
                      >
                        <Newspaper size={14} style={{ color: "var(--color-outline)" }} />
                      </div>
                    )}
                    <span className="text-xs font-semibold truncate" style={{ color: "var(--color-on-surface)" }}>
                      {item.outlet ?? "Media"}
                    </span>
                  </div>
                  {item.coverageType && (
                    <span
                      className="shrink-0 text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full"
                      style={{ background: "var(--color-surface-container)", color: "var(--color-outline)" }}
                    >
                      {COVERAGE_TYPE_LABELS[item.coverageType] ?? item.coverageType}
                    </span>
                  )}
                </div>

                {/* Headline */}
                <p className="text-sm font-medium leading-snug flex-1" style={{ color: "var(--color-on-surface)" }}>
                  {item.headline ?? "Conference coverage"}
                </p>

                {/* Excerpt */}
                {item.excerpt && (
                  <p className="text-xs leading-relaxed line-clamp-3" style={{ color: "var(--color-on-surface-variant)" }}>
                    {item.excerpt}
                  </p>
                )}

                {/* Footer row */}
                <div className="flex items-center justify-between pt-1">
                  {item.publishedDate && (
                    <span className="text-[11px]" style={{ color: "var(--color-outline)" }}>
                      {new Date(item.publishedDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    </span>
                  )}
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs font-semibold text-[#914630] hover:underline underline-offset-2 ml-auto"
                    >
                      Read <ExternalLink size={11} />
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
