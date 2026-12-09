﻿"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, MapPin, Users, FileDown, Play } from "lucide-react";
import {
  HeroData,
  CallForPapersData,
  ConferencePhaseData,
  VideosData,
  GalleryData,
  urlFor,
  getYouTubeId,
} from "@/lib/sanity";

// ─── Countdown ────────────────────────────────────────────────────────────────

function useCountdown(target: string | undefined) {
  const calc = () => {
    if (!target) return { days: 0, hours: 0, minutes: 0, seconds: 0, done: false };
    const diff = new Date(target).getTime() - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
    const s = Math.floor(diff / 1000);
    return {
      days: Math.floor(s / 86400),
      hours: Math.floor((s % 86400) / 3600),
      minutes: Math.floor((s % 3600) / 60),
      seconds: s % 60,
      done: false,
    };
  };
  const [t, setT] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  });
  return t;
}

// ─── Fallback gallery images ──────────────────────────────────────────────────

const FALLBACK_IMGS = [
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=900",
  "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=900",
  "https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?q=80&w=900",
  "https://images.unsplash.com/photo-1573164713988-8665fc363095?q=80&w=900",
];

// ─── Collage panel (right side) ───────────────────────────────────────────────
// 4 overlapping photo cards matching the reference design exactly:
// - Card 1 (top-right):  large landscape, slight +5° tilt
// - Card 2 (top-left):   portrait/tall, slight -4° tilt, shifted down
// - Card 3 (bottom-left): medium landscape, +3° tilt
// - Card 4 (bottom-right): small landscape, -6° tilt

function PhotoCollage({ images }: { images: string[] }) {
  const imgs = [...images, ...FALLBACK_IMGS].slice(0, 4);

  const cards = [
    // top-right large card
    {
      src: imgs[1],
      style: {
        position: "absolute" as const,
        top: "0px",
        right: "0px",
        width: "54%",
        height: "195px",
        rotate: "4deg",
        zIndex: 3,
        borderRadius: "14px",
        boxShadow: "0 12px 40px -6px rgba(64,56,50,0.28)",
        border: "3px solid #fff",
        overflow: "hidden",
      },
      delay: 0.2,
    },
    // left tall card
    {
      src: imgs[0],
      style: {
        position: "absolute" as const,
        top: "30px",
        left: "0px",
        width: "44%",
        height: "220px",
        rotate: "-3.5deg",
        zIndex: 2,
        borderRadius: "14px",
        boxShadow: "0 12px 40px -6px rgba(64,56,50,0.24)",
        border: "3px solid #fff",
        overflow: "hidden",
      },
      delay: 0.28,
    },
    // bottom-left medium card
    {
      src: imgs[2],
      style: {
        position: "absolute" as const,
        bottom: "0px",
        left: "10%",
        width: "50%",
        height: "170px",
        rotate: "2.5deg",
        zIndex: 4,
        borderRadius: "14px",
        boxShadow: "0 12px 40px -6px rgba(64,56,50,0.26)",
        border: "3px solid #fff",
        overflow: "hidden",
      },
      delay: 0.36,
    },
    // bottom-right small card
    {
      src: imgs[3],
      style: {
        position: "absolute" as const,
        bottom: "16px",
        right: "2%",
        width: "38%",
        height: "145px",
        rotate: "-5deg",
        zIndex: 3,
        borderRadius: "14px",
        boxShadow: "0 12px 40px -6px rgba(64,56,50,0.22)",
        border: "3px solid #fff",
        overflow: "hidden",
      },
      delay: 0.44,
    },
  ];

  return (
    // The container has a fixed height so cards overlap naturally inside it
    <div className="relative w-full" style={{ height: 420 }}>
      {cards.map((card, i) => (
        <motion.div
          key={i}
          style={card.style}
          initial={{ opacity: 0, y: 32, rotate: card.style.rotate }}
          animate={{ opacity: 1, y: 0, rotate: card.style.rotate }}
          transition={{ duration: 0.6, delay: card.delay, ease: "easeOut" }}
          whileHover={{
            scale: 1.04,
            rotate: "0deg",
            zIndex: 10,
            transition: { duration: 0.25 },
          }}
        >
          <img
            src={card.src}
            alt={`Conference photo ${i + 1}`}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </motion.div>
      ))}

      {/* Orange accent bar — top right (matches reference) */}
      <motion.div
        initial={{ opacity: 0, scaleY: 0 }}
        animate={{ opacity: 1, scaleY: 1 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="absolute"
        style={{
          top: 0,
          right: "-8px",
          width: 8,
          height: 90,
          background: "linear-gradient(to bottom, #d44c0d, #e8734a)",
          borderRadius: "0 6px 6px 0",
          zIndex: 1,
        }}
      />
      {/* Green accent bar — bottom right (matches reference) */}
      <motion.div
        initial={{ opacity: 0, scaleY: 0 }}
        animate={{ opacity: 1, scaleY: 1 }}
        transition={{ duration: 0.5, delay: 0.22 }}
        className="absolute"
        style={{
          bottom: 24,
          right: "-8px",
          width: 8,
          height: 60,
          background: "linear-gradient(to bottom, #2d5a3d, #3d7a52)",
          borderRadius: "0 6px 6px 0",
          zIndex: 1,
        }}
      />
    </div>
  );
}

// ─── Video thumbnail (post-conference) ───────────────────────────────────────

function VideoThumb({
  video,
}: {
  video: { title?: string; youtubeUrl?: string; thumbnail?: any; duration?: string };
}) {
  const ytId = getYouTubeId(video.youtubeUrl);
  const thumb = video.thumbnail
    ? urlFor(video.thumbnail)
    : ytId
    ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`
    : null;
  if (!thumb) return null;
  return (
    <a
      href={video.youtubeUrl ?? "#"}
      target="_blank"
      rel="noopener noreferrer"
      className="relative rounded-xl overflow-hidden group cursor-pointer block"
      style={{ aspectRatio: "16/9", flex: 1 }}
    >
      <img
        src={thumb}
        alt={video.title ?? "Video"}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/35 group-hover:bg-black/50 transition-colors" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
          <Play size={15} fill="#914630" className="text-[#914630] ml-0.5" />
        </div>
      </div>
      {video.title && (
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/75 to-transparent p-2.5">
          <p className="text-white text-[11px] font-medium line-clamp-2 leading-tight">
            {video.title}
          </p>
        </div>
      )}
    </a>
  );
}

// ─── Stat item (bottom bar) ───────────────────────────────────────────────────

function StatItem({ icon, number, label }: { icon: React.ReactNode; number: string; label: string }) {
  return (
    <div className="flex items-center gap-3 px-6 py-4 flex-1">
      <span className="text-[#d44c0d] text-2xl shrink-0">{icon}</span>
      <div>
        <p className="text-xl font-bold leading-none" style={{ color: "#1a1a1a" }}>
          {number}
        </p>
        <p className="text-xs mt-0.5" style={{ color: "#666" }}>
          {label}
        </p>
      </div>
    </div>
  );
}

// ─── Stat SVG icons matching the reference ───────────────────────────────────

const ParticipantsIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#d44c0d" strokeWidth="1.8">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
const SpeakersIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#d44c0d" strokeWidth="1.8">
    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
    <line x1="12" y1="19" x2="12" y2="23" />
    <line x1="8" y1="23" x2="16" y2="23" />
  </svg>
);
const SessionsIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#d44c0d" strokeWidth="1.8">
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);
const PartnersIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#d44c0d" strokeWidth="1.8">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

// ─── Main component ───────────────────────────────────────────────────────────

interface HomeHeroProps {
  data?: HeroData | null;
  cfpData?: CallForPapersData | null;
  phaseData?: ConferencePhaseData | null;
  videosData?: VideosData | null;
  galleryData?: GalleryData | null;
}

export default function HomeHero({
  data,
  cfpData,
  phaseData,
  videosData,
  galleryData,
}: HomeHeroProps) {
  const phase  = phaseData?.phase ?? "pre";
  const isPost = phase === "post";
  const isLive = phase === "live";

  const countdownTarget =
    phaseData?.conferenceDate ?? data?.conferenceDate ?? "2026-09-19T09:30:00+05:30";
  const countdown     = useCountdown(isPost ? undefined : countdownTarget);
  const showCountdown = phaseData?.showCountdown !== false && !isPost && !countdown.done;

  // Gallery images for collage (top 4)
  const galleryImages: string[] = (galleryData?.imagesList ?? [])
    .slice(0, 4)
    .map((item) => (item.image ? urlFor(item.image) : null) ?? item.url ?? "")
    .filter((s): s is string => !!s);

  // PDF downloads
  const showAbstract =
    cfpData?.abstractBookVisibility === "show" && !!cfpData?.abstractBookFile?.asset?.url;
  const showFlyer =
    cfpData?.flyerVisibility === "show" && !!cfpData?.flyerFile?.asset?.url;

  // Featured videos
  const featuredVideos = (videosData?.videosList ?? [])
    .filter((v) => v.featured)
    .slice(0, 3);

  // Animation helper
  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, delay, ease: "easeOut" as const },
  });

  return (
    <section
      className="relative overflow-hidden flex flex-col"
      style={{
        minHeight: "100svh",
        paddingTop: 76,
        // The background image IS desktop-bg.png
        backgroundImage: "url('/desktop-bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center top",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* ── Phase banners ── */}
      {(isPost && phaseData?.postConferenceMessage) || isLive ? (
        <div className="relative z-10 w-full px-6 sm:px-10 lg:px-16 pt-4">
          {isPost && phaseData?.postConferenceMessage && (
            <motion.div
              {...fadeUp(0)}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium border mb-2"
              style={{
                background: "rgba(255,255,255,0.75)",
                backdropFilter: "blur(8px)",
                borderColor: "#e5d0bb",
                color: "#333",
              }}
            >
              <span>🎉</span> {phaseData.postConferenceMessage}
            </motion.div>
          )}
          {isLive && (
            <motion.div
              {...fadeUp(0)}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold border"
              style={{ background: "#fff4e5", borderColor: "#f59e0b40", color: "#92400e" }}
            >
              <span className="w-2 h-2 rounded-full bg-[#f59e0b] animate-pulse" />
              SMECON 2026 is LIVE right now!
            </motion.div>
          )}
        </div>
      ) : null}

      {/* ── Main content row ── */}
      <div className="relative z-10 flex-1 flex items-center w-full px-6 sm:px-10 lg:px-16 py-8">
        <div className="w-full grid grid-cols-1 lg:grid-cols-[1fr_480px] xl:grid-cols-[1fr_540px] gap-10 xl:gap-16 items-center">

          {/* ═══ LEFT — text ═══ */}
          <div className="flex flex-col gap-5">

            {/* Eyebrow pill */}
            <motion.div {...fadeUp(0.05)}>
              <span
                className="inline-flex items-center gap-2 text-xs font-medium rounded-full px-4 py-1.5 border"
                style={{
                  background: "rgba(255,255,255,0.65)",
                  backdropFilter: "blur(6px)",
                  borderColor: "#d9b99a",
                  color: "#5a3e30",
                }}
              >
                <CalendarDays size={12} className="text-[#d44c0d]" />
                International Academic Conference • 2026
              </span>
            </motion.div>

            {/* Title — matches reference: black bold SMECON + orange 2026 */}
            <motion.div {...fadeUp(0.1)}>
              <h1
                className="font-bold leading-none tracking-tight"
                style={{ fontSize: "clamp(2.8rem, 5.8vw, 5rem)", color: "#1a1208" }}
              >
                SMECON{" "}
                <span style={{ color: "#d44c0d" }}>2026</span>
              </h1>
            </motion.div>

            {/* Subtitle — serif, two lines */}
            <motion.p
              {...fadeUp(0.15)}
              className="font-semibold leading-snug"
              style={{
                fontSize: "clamp(1rem, 1.8vw, 1.25rem)",
                color: "#2a1a0e",
                fontFamily: "var(--font-serif)",
              }}
            >
              {data?.subtitle ??
                "International Conference on Smart Manufacturing,\nSustainable Energy & Computational Intelligence"}
            </motion.p>

            {/* Divider */}
            <motion.div
              {...fadeUp(0.18)}
              className="w-10 h-1 rounded-full"
              style={{ background: "#d44c0d" }}
            />

            {/* Description tagline */}
            <motion.p
              {...fadeUp(0.2)}
              className="leading-relaxed"
              style={{
                fontSize: "clamp(0.875rem, 1.15vw, 0.95rem)",
                color: "#4a3828",
                maxWidth: "52ch",
              }}
            >
              {data?.organizerText ??
                "Bridging Science, Innovation and Sustainability —\nBringing Global Knowledge Closer to the Next Generation."}
            </motion.p>

            {/* Info chips row — matches reference exactly */}
            <motion.div
              {...fadeUp(0.24)}
              className="flex flex-wrap items-center gap-x-6 gap-y-3"
            >
              <div className="flex items-center gap-2 text-sm" style={{ color: "#3a2a1e" }}>
                <CalendarDays size={15} className="text-[#d44c0d] shrink-0" />
                <div>
                  <p className="font-semibold leading-tight">September 19–20, 2026</p>
                  <p className="text-xs" style={{ color: "#7a6050" }}>(Hybrid Mode)</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm" style={{ color: "#3a2a1e" }}>
                <MapPin size={15} className="text-[#d44c0d] shrink-0" />
                <div>
                  <p className="font-semibold leading-tight">Sovarani Memorial College</p>
                  <p className="text-xs" style={{ color: "#7a6050" }}>Howrah, West Bengal</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm" style={{ color: "#3a2a1e" }}>
                <Users size={15} className="text-[#d44c0d] shrink-0" />
                <p className="font-semibold leading-tight">Academia | Industry | Innovators</p>
              </div>
            </motion.div>

            {/* CTA buttons — orange filled + white outlined */}
            <motion.div {...fadeUp(0.28)} className="flex flex-wrap gap-3 pt-1">
              {!isPost && (
                <a
                  href={
                    cfpData?.primaryButton?.url ??
                    data?.primaryButton?.url ??
                    "#contact"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-full transition-all hover:-translate-y-0.5 hover:shadow-xl"
                  style={{
                    background: "linear-gradient(135deg, #d44c0d 0%, #e8734a 100%)",
                    color: "#fff",
                    boxShadow: "0 6px 24px rgba(212,76,13,0.38)",
                  }}
                >
                  {cfpData?.primaryButton?.label ??
                    data?.primaryButton?.label ??
                    "Register Now"}{" "}
                  →
                </a>
              )}

              <a
                href="/schedule"
                className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-full transition-all hover:-translate-y-0.5 border-2"
                style={{
                  background: "rgba(255,255,255,0.55)",
                  backdropFilter: "blur(6px)",
                  borderColor: "#c8a080",
                  color: "#2a1a0e",
                }}
              >
                <CalendarDays size={14} />
                View Programme
              </a>

              {!isPost && (cfpData?.templateUrl ?? cfpData?.secondaryButton?.url) && (
                <a
                  href={
                    cfpData?.templateUrl ?? cfpData?.secondaryButton?.url ?? "#"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-full transition-all hover:-translate-y-0.5 border-2"
                  style={{
                    background: "rgba(255,255,255,0.55)",
                    backdropFilter: "blur(6px)",
                    borderColor: "#c8a080",
                    color: "#2a1a0e",
                  }}
                >
                  Paper Template
                </a>
              )}

              {showAbstract && (
                <a
                  href={cfpData!.abstractBookFile!.asset!.url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-full transition-all hover:-translate-y-0.5 border-2"
                  style={{
                    background: "rgba(255,255,255,0.55)",
                    backdropFilter: "blur(6px)",
                    borderColor: "#c8a080",
                    color: "#2a1a0e",
                  }}
                >
                  <FileDown size={14} />
                  {cfpData?.abstractBookLabel ?? "Abstract Book"}
                </a>
              )}

              {showFlyer && (
                <a
                  href={cfpData!.flyerFile!.asset!.url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-full transition-all hover:-translate-y-0.5 border-2"
                  style={{
                    background: "rgba(255,255,255,0.55)",
                    backdropFilter: "blur(6px)",
                    borderColor: "#c8a080",
                    color: "#2a1a0e",
                  }}
                >
                  <FileDown size={14} />
                  {cfpData?.flyerLabel ?? "Conference Flyer"}
                </a>
              )}

              {isPost && (
                <a
                  href="/gallery"
                  className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-full transition-all hover:-translate-y-0.5"
                  style={{
                    background: "linear-gradient(135deg, #d44c0d 0%, #e8734a 100%)",
                    color: "#fff",
                    boxShadow: "0 6px 24px rgba(212,76,13,0.38)",
                  }}
                >
                  🖼️ View Gallery
                </a>
              )}
            </motion.div>

            {/* Live countdown (pre/live phase) */}
            {showCountdown && (
              <motion.div {...fadeUp(0.33)} className="pt-1 space-y-1.5">
                <p
                  className="text-[10px] font-semibold uppercase tracking-widest"
                  style={{ color: "#7a6050" }}
                >
                  {data?.countdownLabel ?? "Conference Begins In"}
                </p>
                <div className="flex items-start gap-2">
                  {[
                    { v: countdown.days,    l: "Days"  },
                    { v: countdown.hours,   l: "Hours" },
                    { v: countdown.minutes, l: "Mins"  },
                    { v: countdown.seconds, l: "Secs"  },
                  ].map((u, i) => (
                    <div key={u.l} className="flex items-start gap-2">
                      {i > 0 && (
                        <span className="text-lg font-bold text-[#d44c0d] mt-2">:</span>
                      )}
                      <div className="flex flex-col items-center">
                        <div
                          className="w-13 h-12 rounded-xl flex items-center justify-center text-xl font-bold font-mono tabular-nums"
                          style={{
                            background: "rgba(255,255,255,0.7)",
                            backdropFilter: "blur(6px)",
                            color: "#2a1a0e",
                            border: "1px solid #d9b99a",
                            minWidth: "3rem",
                          }}
                        >
                          {String(u.v).padStart(2, "0")}
                        </div>
                        <span
                          className="text-[9px] uppercase tracking-widest mt-1"
                          style={{ color: "#7a6050" }}
                        >
                          {u.l}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* ═══ RIGHT — photo collage ═══ */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            className="hidden lg:block"
          >
            <PhotoCollage images={galleryImages} />

            {/* Post-conference: featured videos below collage */}
            {isPost && featuredVideos.length > 0 && (
              <div className="mt-4 flex gap-3">
                {featuredVideos.map((v, i) => (
                  <VideoThumb key={i} video={v} />
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* ═══ BOTTOM STATS BAR — matches reference exactly ═══ */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="relative z-10 w-full"
        style={{
          background: "rgba(255,255,255,0.72)",
          backdropFilter: "blur(10px)",
          borderTop: "1px solid rgba(200,160,120,0.35)",
        }}
      >
        <div className="flex items-stretch divide-x divide-[#e0c8b0]">
          <StatItem icon={<ParticipantsIcon />} number="500+"  label="Participants" />
          <StatItem icon={<SpeakersIcon />}     number="50+"   label="Expert Speakers" />
          <StatItem icon={<SessionsIcon />}     number="20+"   label="Technical Sessions" />
          <StatItem icon={<PartnersIcon />}     number="100+"  label="Industry & Academic Partners" />
        </div>
      </motion.div>
    </section>
  );
}
