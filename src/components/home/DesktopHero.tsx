import GalleryCollage from "./GalleryCollage";
import type { GalleryData, CallForPapersData, ConferencePhaseData } from "@/lib/sanity";
import Link from "next/link";
import {
  ArrowRight, BookOpen, CalendarDays, Download, FileText, Handshake,
  Lightbulb, MapPin, Mic, Users,
} from "lucide-react";
import styles from "./DesktopHero.module.css";

const stats = [
  { Icon: Users,      value: "500+",  label: "Participants" },
  { Icon: Mic,        value: "50+",   label: "Expert Speakers" },
  { Icon: Lightbulb,  value: "20+",   label: "Technical Sessions" },
  { Icon: Handshake,  value: "100+",  label: "Industry & Academic Partners" },
];

interface DesktopHeroProps {
  registration: string;
  gallery: GalleryData | null;
  cfpData?: CallForPapersData | null;
  phaseData?: ConferencePhaseData | null;
}

export default function DesktopHero({ registration, gallery, cfpData, phaseData }: DesktopHeroProps) {
  const isPost = phaseData?.phase === "post";

  const abstractUrl   = cfpData?.abstractBookFile?.asset?.url ?? "fhfe fheijfehfjkfhd";
  const flyerUrl      = cfpData?.flyerFile?.asset?.url ?? "jkdw ifdrhfe ifhe fieufhew rewh";
  const abstractLabel = cfpData?.abstractBookLabel ?? "Abstract Book";
  const flyerLabel    = cfpData?.flyerLabel ?? "Download Conference Flyer";

  return (
    <section className={styles.hero} aria-labelledby="conference-title">

      <div className={styles.copy}>
        <p className={styles.badge}><CalendarDays /> International Academic Conference · 2026</p>
        <h1 id="conference-title">SMECON <span>2026</span></h1>
        <h2>International Conference on Smart Manufacturing,{" "}<br />
          Sustainable Energy &amp; Computational Intelligence</h2>
        <p className={styles.tagline}>Bridging Science, Innovation and Sustainability —{" "}<br />
          Bringing Global Knowledge Closer to the Next Generation.</p>
        <div className={styles.details}>
          <p><CalendarDays /><span>September 19–20, 2026<small>(Hybrid Mode)</small></span></p>
          <p><MapPin /><span>Sovarani Memorial College<small>Howrah, West Bengal</small></span></p>
          <p><Users /> Academia | Industry | Innovators</p>
        </div>

        <div className={styles.actions}>
          {isPost ? (
            <>
              {/* Abstract Book — filled primary button */}
              {abstractUrl ? (
                <a
                  className={styles.primary}
                  href={abstractUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                >
                  <BookOpen /> {abstractLabel}
                </a>
              ) : (
                <span className={`${styles.primary} ${styles.disabled} ${styles.btn}`}>
                  <BookOpen /> {abstractLabel}
                </span>
              )}

              {/* Conference Flyer — outlined secondary button */}
              {flyerUrl ? (
                <a
                  className={styles.secondary}
                  href={flyerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                >
                  <Download /> {flyerLabel}
                </a>
              ) : (
                <span className={`${styles.secondary} ${styles.disabled} ${styles.btn}`}>
                  <Download /> {flyerLabel}
                </span>
              )}
            </>
          ) : (
            <>
              <Link className={styles.primary} href={registration}>Register Now <ArrowRight /></Link>
              <Link className={styles.secondary} href="/schedule"><FileText /> View Programme</Link>
            </>
          )}
        </div>
      </div>

      <div className={styles.collage}><GalleryCollage gallery={gallery} /></div>

      <ul className={styles.stats}>
        {stats.map(({ Icon, value, label }) => (
          <li key={label}><Icon aria-hidden="true" /><span><strong>{value}</strong>{label}</span></li>
        ))}
      </ul>
    </section>
  );
}
