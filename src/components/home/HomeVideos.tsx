"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, ExternalLink } from "lucide-react";
import { VideosData, VideoItem, urlFor, getYouTubeId, getVimeoId } from "@/lib/sanity";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getEmbedUrl(video: VideoItem): string | null {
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

function getThumbnail(video: VideoItem): string | null {
  if (video.thumbnail) return urlFor(video.thumbnail);
  if (video.videoType === "youtube") {
    const id = getYouTubeId(video.youtubeUrl);
    return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null;
  }
  return null;
}

const CATEGORIES = ["All", "keynote", "invited", "technical", "highlights", "ceremony", "other"];
const CATEGORY_LABELS: Record<string, string> = {
  All: "All",
  keynote: "Keynotes",
  invited: "Invited Talks",
  technical: "Technical",
  highlights: "Highlights",
  ceremony: "Ceremony",
  other: "Other",
};

// ─── Video card ───────────────────────────────────────────────────────────────

function VideoCard({ video, onPlay }: { video: VideoItem; onPlay: (v: VideoItem) => void }) {
  const thumb = getThumbnail(video);
  const embedUrl = getEmbedUrl(video);

  return (
    <motion.div
      className="rounded-2xl overflow-hidden border group"
      style={{ borderColor: "var(--color-outline-variant)", background: "var(--color-surface-container)" }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -4 }}
    >
      {/* Thumbnail */}
      <div
        className="relative cursor-pointer overflow-hidden"
        style={{ aspectRatio: "16/9" }}
        onClick={() => embedUrl && onPlay(video)}
      >
        {thumb ? (
          <img
            src={thumb}
            alt={video.title ?? "Video"}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center" style={{ background: "var(--color-surface-high)" }}>
            <Play size={32} className="text-[var(--color-outline)]" />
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
          <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-0.5 rounded-md backdrop-blur-sm">
            {video.duration}
          </div>
        )}
        {video.category && (
          <div className="absolute top-2 left-2 bg-[#914630]/90 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wide">
            {CATEGORY_LABELS[video.category] ?? video.category}
          </div>
        )}
      </div>

      {/* Meta */}
      <div className="p-4">
        <h3 className="font-semibold text-sm leading-snug line-clamp-2" style={{ color: "var(--color-on-surface)" }}>
          {video.title ?? "Conference Video"}
        </h3>
        {video.description && (
          <p className="text-xs mt-1.5 line-clamp-2 leading-relaxed" style={{ color: "var(--color-on-surface-variant)" }}>
            {video.description}
          </p>
        )}
        <div className="flex items-center gap-2 mt-3">
          {embedUrl && (
            <button
              onClick={() => onPlay(video)}
              className="flex items-center gap-1.5 text-xs font-semibold text-[#914630] hover:underline underline-offset-2"
            >
              <Play size={12} fill="#914630" /> Watch
            </button>
          )}
          {video.videoType === "youtube" && video.youtubeUrl && (
            <a
              href={video.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs text-[var(--color-outline)] hover:text-[#914630] transition-colors ml-auto"
            >
              <ExternalLink size={11} /> YouTube
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Lightbox ─────────────────────────────────────────────────────────────────

function Lightbox({ video, onClose }: { video: VideoItem; onClose: () => void }) {
  const embedUrl = getEmbedUrl(video);
  const isDirectOrSanity = video.videoType === "direct" || video.videoType === "sanity";

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.88)" }}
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
        {isDirectOrSanity ? (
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
      <button
        onClick={onClose}
        className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors backdrop-blur-sm"
      >
        <X size={20} />
      </button>
    </motion.div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

interface HomeVideosProps {
  data?: VideosData | null;
}

export default function HomeVideos({ data }: HomeVideosProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [playing, setPlaying] = useState<VideoItem | null>(null);

  if (data?.isVisible === false) return null;
  if (!data?.videosList?.length) return null;

  const availableCategories = CATEGORIES.filter(
    (c) => c === "All" || data.videosList!.some((v) => v.category === c)
  );

  const filtered =
    activeCategory === "All"
      ? data.videosList
      : data.videosList.filter((v) => v.category === activeCategory);

  return (
    <>
      <section
        id="videos"
        className="py-20 lg:py-28"
        style={{ background: "var(--color-surface)" }}
      >
        <div className="w-full px-4 sm:px-6 lg:px-10">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Play size={14} className="text-[var(--color-outline)]" />
                <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--color-outline)" }}>
                  Conference Recordings
                </span>
              </div>
              <h2
                className="font-[family-name:var(--font-serif)] font-normal leading-tight"
                style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: "var(--color-on-surface)" }}
              >
                {data?.heading ?? "Conference Videos"}
              </h2>
              {data?.subheading && (
                <p className="mt-2 text-sm" style={{ color: "var(--color-on-surface-variant)" }}>
                  {data.subheading}
                </p>
              )}
            </div>
          </div>

          {/* Category filters */}
          {availableCategories.length > 2 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {availableCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="px-4 py-1.5 rounded-full text-xs font-semibold transition-all"
                  style={
                    activeCategory === cat
                      ? { background: "#914630", color: "#fff", border: "1px solid #914630" }
                      : { background: "var(--color-surface-container)", color: "var(--color-on-surface-variant)", border: "1px solid var(--color-outline-variant)" }
                  }
                >
                  {CATEGORY_LABELS[cat] ?? cat}
                </button>
              ))}
            </div>
          )}

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((video, i) => (
              <VideoCard key={i} video={video} onPlay={setPlaying} />
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {playing && <Lightbox video={playing} onClose={() => setPlaying(null)} />}
      </AnimatePresence>
    </>
  );
}
