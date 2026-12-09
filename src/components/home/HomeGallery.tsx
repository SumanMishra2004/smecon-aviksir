"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Images } from "lucide-react";
import { GalleryData, urlFor } from "@/lib/sanity";

const DEFAULT_IMAGES = [
  { url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=900", caption: "International Keynote Sessions" },
  { url: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=900", caption: "Interactive Seminars" },
  { url: "https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?q=80&w=900", caption: "Research Exchange" },
  { url: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=900", caption: "Academic Collaboration" },
  { url: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=900", caption: "Engineering Brainstorming" },
  { url: "https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=900", caption: "Panel Discussions" },
  { url: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?q=80&w=900", caption: "Scholarly Networking" },
  { url: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=900", caption: "Award Ceremony" },
  { url: "https://images.unsplash.com/photo-1560439514-4e9645039924?q=80&w=900", caption: "Workshop Sessions" },
  { url: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?q=80&w=900", caption: "Closing Ceremony" },
];

// 10 images in 3 symmetric rows:
//   Row 1 — 3 cards:  –2  |   0  | +2
//   Row 2 — 4 cards: +1.5 | –2   | +2  | –1.5   (symmetric around centre)
//   Row 3 — 3 cards: +2   |   0  | –2            (mirror of row 1)
const ROWS: { count: number; rotations: number[] }[] = [
  { count: 3, rotations: [-2, 0, 2] },
  { count: 4, rotations: [1.5, -2, 2, -1.5] },
  { count: 3, rotations: [2, 0, -2] },
];

interface HomeGalleryProps {
  data?: GalleryData | null;
}

function PhotoCard({
  url,
  caption,
  rotate,
  index,
}: {
  url: string;
  caption: string;
  rotate: number;
  index: number;
}) {
  return (
    <motion.div
      className="relative group cursor-pointer overflow-hidden flex-1"
      style={{
        borderRadius: "12px",
        border: "4px solid #fff",
        boxShadow: "0 6px 24px -4px rgba(36,24,16,0.20), 0 2px 6px rgba(36,24,16,0.08)",
        aspectRatio: "4/3",
        rotate: `${rotate}deg`,
        transformOrigin: "center 8%",
        minWidth: 0,
      }}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{
        rotate: "0deg",
        scale: 1.05,
        zIndex: 20,
        boxShadow: "0 20px 50px -6px rgba(36,24,16,0.32)",
        transition: { duration: 0.25, ease: "easeOut" },
      }}
    >
      {/* Pin */}
      <div
        className="absolute top-2.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full border-2 border-white shadow-md z-10"
        style={{ background: "#d44c0d" }}
      />

      <img
        src={url}
        alt={caption}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />

      {caption && (
        <div
          className="absolute inset-0 flex items-end opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background:
              "linear-gradient(to top, rgba(20,12,8,0.82) 0%, rgba(20,12,8,0.06) 55%, transparent 100%)",
          }}
        >
          <p className="text-white text-xs font-medium px-3 pb-3 leading-snug">{caption}</p>
        </div>
      )}
    </motion.div>
  );
}

export default function HomeGallery({ data }: HomeGalleryProps) {
  if (data?.isVisible === false) return null;

  const images =
    data?.imagesList && data.imagesList.length > 0
      ? data.imagesList.slice(0, 10).map((item, i) => ({
          url:
            (item.image ? urlFor(item.image) : null) ??
            item.url ??
            DEFAULT_IMAGES[i % DEFAULT_IMAGES.length].url,
          caption: item.caption || DEFAULT_IMAGES[i % DEFAULT_IMAGES.length].caption,
        }))
      : DEFAULT_IMAGES.slice(0, 10);

  // Split into rows
  let cursor = 0;
  const rowImages = ROWS.map((row) => {
    const slice = images.slice(cursor, cursor + row.count);
    cursor += row.count;
    return { rotations: row.rotations, items: slice };
  });

  return (
    <section
      id="gallery"
      className="py-20 lg:py-28 overflow-hidden"
      style={{ background: "var(--color-surface-container)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Images size={14} className="text-[var(--color-outline)]" />
              <span
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: "var(--color-outline)" }}
              >
                Moments at SMECon
              </span>
            </div>
            <h2
              className="font-[family-name:var(--font-serif)] text-4xl font-normal leading-tight"
              style={{ color: "var(--color-on-surface)" }}
            >
              {data?.heading ?? "Conference Highlights"}
            </h2>
            {data?.subheading && (
              <p className="mt-2 text-sm" style={{ color: "var(--color-on-surface-variant)" }}>
                {data.subheading}
              </p>
            )}
          </div>
          <Link
            href="/gallery"
            className="shrink-0 inline-flex items-center gap-1.5 text-sm font-semibold transition-colors hover:underline underline-offset-4"
            style={{ color: "var(--color-primary-warm)" }}
          >
            View Full Gallery
            <span aria-hidden>→</span>
          </Link>
        </div>

        {/* ── Desktop collage: 3 symmetric rows ──────────────────────────
            Row 1: 3 cards  –2° | 0° | +2°
            Row 2: 4 cards +1.5° | –2° | +2° | –1.5°
            Row 3: 3 cards  +2° | 0° | –2°
            Same 4/3 aspect ratio throughout keeps vertical rhythm even.
            Each row has 32px vertical gap between rows; cards within a
            row share an 8px gap so the slight rotations overlap naturally.
        ─────────────────────────────────────────────────────────────── */}
        <div className="hidden sm:flex flex-col gap-8">
          {rowImages.map((row, rowIdx) => (
            <div key={rowIdx} className="flex gap-5 items-start">
              {row.items.map((item, colIdx) => (
                <PhotoCard
                  key={colIdx}
                  url={item.url}
                  caption={item.caption}
                  rotate={row.rotations[colIdx]}
                  index={rowIdx * 4 + colIdx}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Mobile: 2-col grid, mild tilts */}
        <div className="sm:hidden grid grid-cols-2 gap-3">
          {images.map((item, i) => {
            const flatRotations = ROWS.flatMap((r) => r.rotations);
            const rotate = flatRotations[i] * 0.5;
            return (
              <motion.div
                key={i}
                className="relative group cursor-pointer overflow-hidden"
                style={{
                  borderRadius: "10px",
                  border: "3px solid #fff",
                  boxShadow: "0 4px 14px -2px rgba(36,24,16,0.18)",
                  aspectRatio: "4/3",
                  rotate: `${rotate}deg`,
                }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <img
                  src={item.url}
                  alt={item.caption}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                {item.caption && (
                  <div
                    className="absolute inset-0 flex items-end"
                    style={{
                      background: "linear-gradient(to top, rgba(20,12,8,0.72) 0%, transparent 55%)",
                    }}
                  >
                    <p className="text-white text-[10px] font-medium px-2 pb-2 leading-snug">
                      {item.caption}
                    </p>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Footer CTA */}
        <div className="mt-14 text-center">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
            style={{
              background: "var(--color-primary-warm)",
              color: "var(--color-on-primary-warm)",
            }}
          >
            <Images size={16} />
            Browse All Photos
          </Link>
        </div>
      </div>
    </section>
  );
}
