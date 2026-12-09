import Image from "next/image";
import { urlFor, type GalleryData } from "@/lib/sanity";

// Positions are relative to the right half of the 1774 × 887 design.
// Normalized clip paths keep the perspective corners rounded at any width.
const frames = [
  {
    position: "left-[9%] top-[14.9%] w-[80%] h-[56%]",
    path: "M.11 .28 Q.115 .24 .15 .23 L.95 .008 Q1 -.005 .985 .075 L.77 .95 Q.76 1 .72 .99 L.02 .77 Q0 .76 .01 .71 Z",
  },
  {
    position: "left-0 top-[18.7%] w-[30.3%] h-[23.8%]",
    path: "M.105 .26 Q.115 .17 .19 .16 L.91 .008 Q1 -.005 .985 .11 L.84 .89 Q.825 .98 .75 .98 L.07 1 Q0 1 .01 .91 Z",
  },
  { position: "left-[4%] top-[46.3%] w-[29.8%] h-[20.3%] rotate-[12deg] -skew-x-[4deg]" },
  { position: "left-[72.7%] top-[48%] w-[20.9%] h-[18.4%] rotate-[12deg] -skew-x-[3deg]" },
];

export default function GalleryCollage({ gallery }: { gallery: GalleryData | null }) {
  const photos = (gallery?.imagesList ?? []).flatMap((item) => {
    const src = urlFor(item?.image) || item?.url?.trim();
    return src ? [{ src, alt: item.caption || "" }] : [];
  }).slice(0, frames.length);

  return (
    <div className="pointer-events-none absolute inset-0">
      <svg viewBox="0 0 887 887" className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
        <defs>
          {frames.map(({ path }, i) => path && (
            <clipPath id={`hero-frame-${i}`} key={i} clipPathUnits="objectBoundingBox">
              <path d={path} />
            </clipPath>
          ))}
          <linearGradient id="hero-orange" x1="0" y1="1" x2="1" y2="0">
            <stop stopColor="#ff9700" />
            <stop offset=".42" stopColor="#e43700" />
            <stop offset="1" stopColor="#ff8b00" />
          </linearGradient>
          <linearGradient id="hero-green" x1="0" y1="1" x2="1" y2="0">
            <stop stopColor="#495423" />
            <stop offset=".7" stopColor="#102309" />
            <stop offset="1" stopColor="#ada960" />
          </linearGradient>
          <pattern id="hero-dots" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="7" cy="7" r="2.6" fill="#ef5000" />
          </pattern>
        </defs>
        <path d="M114 494 367 125 694 99 431 499Z" fill="#ff9f37" opacity=".38" />
        <path d="M357 638 670 121 886 99 425 632Z" fill="url(#hero-green)" />
        <path d="M168 654 425 168 675 121 339 639Z" fill="url(#hero-orange)" />
        <path d="M692 485 794 312 820 311 731 465Z" fill="url(#hero-orange)" />
        <g fill="none" stroke="#ff9e43" strokeWidth=".65" opacity=".65">
          {[0, 4, 8, 12, 16, 20].map((x) => (
            <path key={x} transform={`translate(${x})`} d="M103 459 337 100 M140 692 294 500" />
          ))}
        </g>
        <path d="M-14 406h56v56h-56z" fill="url(#hero-dots)" />
        <path d="M797 245h56l-24 56h-56z" fill="url(#hero-dots)" />
      </svg>
      {photos.map(({ src, alt }, i) => {
        const { position, path } = frames[i];
        const clipPath = path ? `url(#hero-frame-${i})` : undefined;
        return (
          <div key={i} className={`absolute drop-shadow-[0_1.1cqw_1cqw_#8e39065c] ${position}`}>
            <div className="size-full rounded-[2.2cqw] bg-white p-[0.64cqw]" style={{ clipPath }}>
              <div className="relative size-full overflow-hidden rounded-[1.64cqw]" style={{ clipPath }}>
                <Image src={src} alt={alt} fill unoptimized fetchPriority={i === 0 ? "high" : "auto"}
                  className="object-cover" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
