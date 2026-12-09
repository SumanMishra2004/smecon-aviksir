"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Images, Play, X, Grid, Video } from "lucide-react";
import { GalleryData, GalleryVideoItem, urlFor, getYouTubeId, getVimeoId } from "@/lib/sanity";

// ─── Default content ──────────────────────────────────────────────────────────

const DEFAULT_IMAGES = [
  { url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200", caption: "International Presentation & Keynote Sessions" },
  { url: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=1200", caption: "Interactive Seminars & Panel Discussions" },
  { url: "https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?q=80&w=1200", caption: "Computational Intelligence Research Exchange" },
  { url: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1200", caption: "Academic Collaboration & Networking" },
  { url: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200", caption: "Smart Manufacturing & Engineering" },
  { url: "https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=1200", caption: "Panel Discussions" },
  { url: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?q=80&w=1200", caption: "Scholarly Networking" },
  { url: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=1200", caption: "Award Ceremony" },
  { url: "https://images.unsplash.com/photo-1465188162913-8fb5709d6d57?q=80&w=1200", caption: "Research Poster Exhibition" },
  { url: "https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1200", caption: "Student Interaction Session" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getVideoEmbedUrl(video: GalleryVideoItem): string | null {
  if (video.videoType === "youtube") {
    const id = getYouTubeId(video.youtubeUrl);
    return id ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` : null;
  }
  if (video.videoType === "vimeo") {
    const id = getVimeoId(video.vimeoUrl);
    return id ? `https://player.vimeo.com/video/${id}?autoplay=1` : null;
  }
  if (video.videoType === "direct") return video.directUrl ?? null;
  if (video.videoType === "sanity") return video.uploadedVideo?.asset?.url ?? null;
  return null;
}

function getVideoThumbnail(video: GalleryVideoItem): string | null {
  if (video.thumbnail) return urlFor(video.thumbnail);
  if (video.videoType === "youtube") {
    const id = getYouTubeId(video.youtubeUrl);
    return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null;
  }
  return null;
}

// ─── Lightbox ─────────────────────────────────────────────────────────────────

function ImageLightbox({ src, caption, onClose }: { src: string; caption?: string; onClose: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.92)" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.img
        src={src}
        alt={caption ?? "Gallery image"}
        className="max-w-full max-h-[85vh] rounded-xl object-contain shadow-2xl"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      />
      {caption && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 text-white/80 text-sm text-center max-w-xl"
        >
          {caption}
        </motion.p>
      )}
      <button
        onClick={onClose}
        className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
      >
        <X size={20} />
      </button>
    </motion.div>
  );
}

function VideoLightbox({ video, onClose }: { video: GalleryVideoItem; onClose: () => void }) {
  const embedUrl = getVideoEmbedUrl(video);
  const isNative = video.videoType === "direct" || video.videoType === "sanity";

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.92)" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="relative w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl"
        style={{ background: "#000", aspectRatio: "16/9" }}
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.92, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        {isNative ? (
          <video src={embedUrl ?? ""} controls autoPlay className="w-full h-full object-contain" />
        ) : (
          <iframe
            src={embedUrl ?? ""}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
            title={video.title ?? "Video"}
          />
        )}
      </motion.div>
      {video.caption && (
        <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="absolute bottom-8 text-white/80 text-sm text-center px-4">
          {video.caption}
        </motion.p>
      )}
      <button onClick={onClose} className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors">
        <X size={20} />
      </button>
    </motion.div>
  );
}

// ─── Multi-select toolbar ─────────────────────────────────────────────────────

function SelectionBar({
  count,
  onDownloadAll,
  onClear,
}: { count: number; onDownloadAll: () => void; onClear: () => void }) {
  if (count === 0) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-4 rounded-2xl px-6 py-3.5 shadow-2xl"
      style={{ background: "var(--color-inverse-surface)", color: "#fff", border: "1px solid rgba(255,255,255,0.08)" }}
    >
      <span className="text-sm font-semibold">{count} selected</span>
      <button
        onClick={onDownloadAll}
        className="text-xs font-semibold bg-[#914630] hover:bg-[#7a3927] transition-colors px-4 py-1.5 rounded-lg"
      >
        Open All
      </button>
      <button onClick={onClear} className="text-xs text-white/60 hover:text-white transition-colors">
        Clear
      </button>
    </motion.div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

type TabType = "photos" | "videos";

interface GalleryPageProps {
  data: GalleryData | null;
}

export default function GalleryPage({ data }: GalleryPageProps) {
  const heading = data?.heading ?? "Conference Gallery";
  const subheading = data?.subheading ?? "Glimpses of academic exchanges and past highlights";

  const [tab, setTab] = useState<TabType>("photos");
  const [lightboxImage, setLightboxImage] = useState<{ src: string; caption?: string } | null>(null);
  const [lightboxVideo, setLightboxVideo] = useState<GalleryVideoItem | null>(null);
  const [selectedImages, setSelectedImages] = useState<Set<number>>(new Set());

  const images =
    data?.imagesList && data.imagesList.length > 0
      ? data.imagesList.map((item, i) => ({
          url: (item.image ? urlFor(item.image) : null) ?? item.url ?? DEFAULT_IMAGES[i % DEFAULT_IMAGES.length].url,
          caption: item.caption || "",
        }))
      : DEFAULT_IMAGES;

  const videos = data?.videosList ?? [];
  const hasVideos = videos.length > 0;

  const toggleSelect = (i: number) => {
    setSelectedImages((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  const openSelected = () => {
    selectedImages.forEach((i) => window.open(images[i].url, "_blank"));
  };

  return (
    <main className="min-h-screen" style={{ background: "var(--color-surface)" }}>

      {/* Page header */}
      <div className="border-b" style={{ background: "var(--color-surface-low)", borderColor: "var(--color-outline-variant)" }}>
        <div className="w-full px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium mb-6 transition-colors hover:underline underline-offset-4"
            style={{ color: "var(--color-outline)" }}
          >
            <ArrowLeft size={15} /> Back to Home
          </Link>

          <div className="flex items-center gap-2 mb-3">
            <Images size={14} style={{ color: "var(--color-outline)" }} />
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--color-outline)" }}>
              Moments at SMECon
            </span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl font-normal leading-tight"
            style={{ color: "var(--color-on-surface)" }}
          >
            {heading}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-3 text-base"
            style={{ color: "var(--color-on-surface-variant)" }}
          >
            {subheading}
          </motion.p>

          {/* Count badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-5 flex flex-wrap gap-3"
          >
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold"
              style={{ background: "var(--color-surface-high)", color: "var(--color-on-surface-variant)", border: "1px solid var(--color-outline-variant)" }}
            >
              <Images size={13} />
              {images.length} {images.length === 1 ? "photo" : "photos"}
            </div>
            {hasVideos && (
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold"
                style={{ background: "var(--color-surface-high)", color: "var(--color-on-surface-variant)", border: "1px solid var(--color-outline-variant)" }}
              >
                <Play size={12} />
                {videos.length} {videos.length === 1 ? "video" : "videos"}
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Tab switcher */}
      {hasVideos && (
        <div className="w-full px-4 sm:px-6 lg:px-10 pt-8">
          <div className="flex gap-1 p-1 rounded-xl w-fit" style={{ background: "var(--color-surface-container)" }}>
            {([
              { key: "photos", label: "Photos", icon: <Grid size={14} /> },
              { key: "videos", label: "Videos", icon: <Video size={14} /> },
            ] as const).map(({ key, label, icon }) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className="flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold transition-all"
                style={
                  tab === key
                    ? { background: "#914630", color: "#fff" }
                    : { color: "var(--color-on-surface-variant)" }
                }
              >
                {icon} {label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Body */}
      <div className="w-full px-4 sm:px-6 lg:px-10 py-10">

        {data?.isVisible === false ? (
          <div className="text-center py-24">
            <Images size={48} className="mx-auto mb-4" style={{ color: "var(--color-outline-variant)" }} />
            <p className="text-lg font-medium" style={{ color: "var(--color-on-surface-variant)" }}>
              Gallery coming soon — check back after the conference.
            </p>
          </div>
        ) : (
          <>
            {/* ── Photos tab ── */}
            {(!hasVideos || tab === "photos") && (
              <div>
                {/* Multi-select hint */}
                <p className="text-xs mb-5" style={{ color: "var(--color-outline)" }}>
                  Click any image to view full size. Hold Shift or long-press to multi-select.
                </p>

                {/* Masonry */}
                <div
                  style={{ columnGap: "0.75rem" }}
                  className="[column-count:1] sm:[column-count:2] md:[column-count:3] lg:[column-count:4]"
                >
                  {images.map((item, i) => {
                    const isSelected = selectedImages.has(i);
                    return (
                      <motion.div
                        key={i}
                        className="break-inside-avoid mb-3 rounded-xl overflow-hidden relative group cursor-pointer"
                        style={{
                          boxShadow: isSelected
                            ? "0 0 0 3px #914630"
                            : "0 2px 10px -2px rgba(64,56,50,0.1)",
                          border: isSelected ? "2px solid #914630" : "1px solid var(--color-outline-variant)",
                        }}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-30px" }}
                        transition={{ duration: 0.4, delay: (i % 8) * 0.04 }}
                        whileHover={{ scale: 1.012 }}
                        onClick={() => setLightboxImage({ src: item.url, caption: item.caption || undefined })}
                        onContextMenu={(e) => { e.preventDefault(); toggleSelect(i); }}
                      >
                        <img
                          src={item.url}
                          alt={item.caption || `Gallery image ${i + 1}`}
                          className="w-full h-auto block"
                          loading="lazy"
                        />

                        {/* Select checkbox on hover */}
                        <div
                          className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={(e) => { e.stopPropagation(); toggleSelect(i); }}
                        >
                          <div
                            className="w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors"
                            style={
                              isSelected
                                ? { background: "#914630", borderColor: "#914630" }
                                : { background: "white/80", borderColor: "#fff" }
                            }
                          >
                            {isSelected && <span className="text-white text-[10px] font-bold">✓</span>}
                          </div>
                        </div>

                        {item.caption && (
                          <div
                            className="px-3 py-2.5"
                            style={{ background: "var(--color-surface-low)", borderTop: "1px solid var(--color-outline-variant)" }}
                          >
                            <p className="text-xs leading-snug" style={{ color: "var(--color-on-surface-variant)" }}>
                              {item.caption}
                            </p>
                          </div>
                        )}

                        <div
                          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                          style={{ background: "linear-gradient(to top, rgba(145,70,48,0.15) 0%, transparent 60%)" }}
                        />
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ── Videos tab ── */}
            {hasVideos && tab === "videos" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {videos.map((video, i) => {
                  const thumb = getVideoThumbnail(video);
                  const embedUrl = getVideoEmbedUrl(video);
                  return (
                    <motion.div
                      key={i}
                      className="rounded-2xl overflow-hidden border group cursor-pointer"
                      style={{ borderColor: "var(--color-outline-variant)", background: "var(--color-surface-container)" }}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-30px" }}
                      transition={{ duration: 0.4, delay: (i % 4) * 0.07 }}
                      whileHover={{ y: -4 }}
                      onClick={() => embedUrl && setLightboxVideo(video)}
                    >
                      {/* Thumbnail */}
                      <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
                        {thumb ? (
                          <img src={thumb} alt={video.title ?? "Video"} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center" style={{ background: "var(--color-surface-high)" }}>
                            <Play size={32} style={{ color: "var(--color-outline)" }} />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors" />
                        {embedUrl && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                              <Play size={22} fill="#914630" className="text-[#914630] ml-1" />
                            </div>
                          </div>
                        )}
                        {video.duration && (
                          <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-0.5 rounded-md">
                            {video.duration}
                          </div>
                        )}
                      </div>
                      {/* Caption */}
                      <div className="p-3">
                        <p className="text-sm font-medium line-clamp-2" style={{ color: "var(--color-on-surface)" }}>
                          {video.title ?? "Conference Video"}
                        </p>
                        {video.caption && (
                          <p className="text-xs mt-1 line-clamp-2" style={{ color: "var(--color-on-surface-variant)" }}>
                            {video.caption}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>

      {/* Selection toolbar */}
      <AnimatePresence>
        {selectedImages.size > 0 && (
          <SelectionBar
            count={selectedImages.size}
            onDownloadAll={openSelected}
            onClear={() => setSelectedImages(new Set())}
          />
        )}
      </AnimatePresence>

      {/* Lightboxes */}
      <AnimatePresence>
        {lightboxImage && (
          <ImageLightbox
            src={lightboxImage.src}
            caption={lightboxImage.caption}
            onClose={() => setLightboxImage(null)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {lightboxVideo && (
          <VideoLightbox video={lightboxVideo} onClose={() => setLightboxVideo(null)} />
        )}
      </AnimatePresence>
    </main>
  );
}
