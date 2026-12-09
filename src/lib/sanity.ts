import { createClient } from '@sanity/client';
import createImageUrlBuilder from '@sanity/image-url';

/**
 * Sanity client configuration.
 */
export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? '',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production',
  apiVersion: '2023-01-01',
  useCdn: process.env.NODE_ENV === 'production',
  token: process.env.SANITY_WRITE_TOKEN,
});

const builder = createImageUrlBuilder(client);

export const urlFor = (source: any): string | null => {
  if (!source) return null;
  if (typeof source === 'string') return source;
  try {
    return builder.image(source).url();
  } catch {
    return null;
  }
};

// ─── Interfaces ──────────────────────────────────────────────────────────────

export interface SiteSettingsData {
  brandName?: string;
  brandYear?: string;
  currentYear?: string;
  ikcLogo?: any;
  smcLogo?: any;
  smeconLogo?: any;
  navLinks?: { label: string; href: string }[];
  organizerFooterText?: string;
  copyrightText?: string;
}

export interface ConferencePhaseData {
  year?: string;
  /** 'pre' | 'live' | 'post' */
  phase?: string;
  conferenceDate?: string;
  registrationUrl?: string;
  showCountdown?: boolean;
  postConferenceMessage?: string;
}

export interface HeroData {
  year?: string;
  eyebrow?: string;
  title?: string;
  highlightedYear?: string;
  subtitle?: string;
  organizerText?: string;
  backgroundImages?: any[];
  badges?: { text: string; iconType?: string }[];
  conferenceDate?: string;
  countdownLabel?: string;
  primaryButton?: { label: string; url: string };
  secondaryButton?: { label: string; url: string };
}

export interface TrackItem {
  trackId: string;
  title: string;
  color: 'teal' | 'purple' | 'gold';
}

export interface TracksData {
  year?: string;
  heading?: string;
  subheading?: string;
  tracksList?: TrackItem[];
  bannerText?: string;
}

export interface FeeItem {
  amount: string;
  label: string;
  icon: string;
}

export interface FeesData {
  year?: string;
  heading?: string;
  subheading?: string;
  feesList?: FeeItem[];
}

export interface SpeakerItem {
  name: string;
  role: string;
  affiliation: string;
  initials?: string;
  photo?: any;
  bio?: string;
  socialLinks?: string[];
}

export interface SpeakersData {
  year?: string;
  heading?: string;
  speakersList?: SpeakerItem[];
}

export interface CommitteeMember {
  name: string;
  domain?: string;
  role?: string;
  affiliation?: string;
  image?: any;
  linkedinUrl?: string;
  initials?: string;
}

export interface CommitteeData {
  year?: string;
  isVisible?: boolean;
  heading?: string;
  conveners?: string[];
  patrons?: string[];
  members?: CommitteeMember[];
}

export interface DateItem {
  label: string;
  date: string;
  iconKey?: string;
}

export interface ImportantDatesData {
  year?: string;
  heading?: string;
  datesList?: DateItem[];
}

export interface GalleryItem {
  image?: any;
  url?: string;
  caption: string;
}

export interface GalleryVideoItem {
  title?: string;
  videoType?: 'youtube' | 'vimeo' | 'direct' | 'sanity';
  youtubeUrl?: string;
  vimeoUrl?: string;
  directUrl?: string;
  uploadedVideo?: { asset?: { _ref: string; url?: string } };
  thumbnail?: any;
  duration?: string;
  caption?: string;
}

export interface GalleryData {
  year?: string;
  isVisible?: boolean;
  heading?: string;
  subheading?: string;
  imagesList?: GalleryItem[];
  videosList?: GalleryVideoItem[];
}

export interface VideoItem {
  title?: string;
  description?: string;
  videoType?: 'youtube' | 'vimeo' | 'direct' | 'sanity';
  youtubeUrl?: string;
  vimeoUrl?: string;
  directUrl?: string;
  uploadedVideo?: { asset?: { _ref: string; url?: string } };
  thumbnail?: any;
  duration?: string;
  category?: string;
  featured?: boolean;
}

export interface VideosData {
  year?: string;
  isVisible?: boolean;
  heading?: string;
  subheading?: string;
  videosList?: VideoItem[];
}

export interface MediaCoverageItem {
  outlet?: string;
  headline?: string;
  url?: string;
  publishedDate?: string;
  logo?: any;
  coverageType?: string;
  excerpt?: string;
}

export interface MediaCoverageData {
  year?: string;
  isVisible?: boolean;
  heading?: string;
  subheading?: string;
  coverageList?: MediaCoverageItem[];
}

export interface CallForPapersData {
  year?: string;
  heading?: string;
  primaryButton?: { label: string; url: string };
  secondaryButton?: { label: string; url: string };
  enquiryEmail?: string;
  subtext?: string;
  templateUrl?: string;
  abstractBookVisibility?: 'show' | 'hide';
  abstractBookFile?: { asset?: { _ref: string; url?: string } };
  abstractBookLabel?: string;
  flyerVisibility?: 'show' | 'hide';
  flyerFile?: { asset?: { _ref: string; url?: string } };
  flyerLabel?: string;
}

export interface PartnerItem {
  name: string;
  logo?: any;
  website?: string;
  description?: string;
}

export interface PartnerGroup {
  groupLabel: string;
  partners?: PartnerItem[];
}

export interface PartnersData {
  year?: string;
  heading?: string;
  subheading?: string;
  partnerGroups?: PartnerGroup[];
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

/**
 * Extracts the YouTube video ID from a full URL or bare ID string.
 */
export function getYouTubeId(input?: string): string | null {
  if (!input) return null;
  // Already just an ID (11 chars, no slashes)
  if (/^[A-Za-z0-9_-]{11}$/.test(input.trim())) return input.trim();
  try {
    const url = new URL(input);
    return (
      url.searchParams.get('v') ||
      (url.hostname === 'youtu.be' ? url.pathname.slice(1) : null)
    );
  } catch {
    return null;
  }
}

/**
 * Extracts the Vimeo video ID from a full URL or bare ID string.
 */
export function getVimeoId(input?: string): string | null {
  if (!input) return null;
  if (/^\d+$/.test(input.trim())) return input.trim();
  const match = input.match(/vimeo\.com\/(\d+)/);
  return match ? match[1] : null;
}

// ─── Fetchers ─────────────────────────────────────────────────────────────────

export async function fetchSanity<T = any>(query: string, params: Record<string, any> = {}): Promise<T | null> {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) return null;
  try {
    return await client.fetch<T>(query, params);
  } catch (error) {
    console.warn('Sanity fetch error, falling back to static content:', error);
    return null;
  }
}

export async function getSiteSettings(): Promise<SiteSettingsData | null> {
  return fetchSanity<SiteSettingsData>(`*[_type == "siteSettings"][0]`);
}

export async function getConferencePhase(year = '2026'): Promise<ConferencePhaseData | null> {
  return fetchSanity<ConferencePhaseData>(
    `*[_type == "conferencePhase" && (year == $year || !defined(year))][0]`,
    { year }
  );
}

export async function getHeroData(year = '2026'): Promise<HeroData | null> {
  return fetchSanity<HeroData>(`*[_type == "hero" && (year == $year || !defined(year))][0]`, { year });
}

export async function getTracksData(year = '2026'): Promise<TracksData | null> {
  return fetchSanity<TracksData>(`*[_type == "tracks" && (year == $year || !defined(year))][0]`, { year });
}

export async function getFeesData(year = '2026'): Promise<FeesData | null> {
  return fetchSanity<FeesData>(`*[_type == "fees" && (year == $year || !defined(year))][0]`, { year });
}

export async function getSpeakersData(year = '2026'): Promise<SpeakersData | null> {
  return fetchSanity<SpeakersData>(`*[_type == "speakersSection" || _type == "speakers" && (year == $year || !defined(year))][0]`, { year });
}

export async function getCommitteeData(year = '2026'): Promise<CommitteeData | null> {
  return fetchSanity<CommitteeData>(`*[_type == "committee" && (year == $year || !defined(year))][0]`, { year });
}

export async function getImportantDatesData(year = '2026'): Promise<ImportantDatesData | null> {
  return fetchSanity<ImportantDatesData>(`*[_type == "importantDates" && (year == $year || !defined(year))][0]`, { year });
}

export async function getGalleryData(year = '2026'): Promise<GalleryData | null> {
  return fetchSanity<GalleryData>(
    `*[_type == "gallery" && (year == $year || !defined(year))][0]{
      ...,
      videosList[]{
        ...,
        uploadedVideo { asset->{ _ref, url } }
      }
    }`,
    { year }
  );
}

export async function getVideosData(year = '2026'): Promise<VideosData | null> {
  return fetchSanity<VideosData>(
    `*[_type == "videos" && (year == $year || !defined(year))][0]{
      ...,
      videosList[]{
        ...,
        uploadedVideo { asset->{ _ref, url } }
      }
    }`,
    { year }
  );
}

export async function getMediaCoverageData(year = '2026'): Promise<MediaCoverageData | null> {
  return fetchSanity<MediaCoverageData>(
    `*[_type == "mediaCoverage" && (year == $year || !defined(year))][0]`,
    { year }
  );
}

export async function getCallForPapersData(year = '2026'): Promise<CallForPapersData | null> {
  return fetchSanity<CallForPapersData>(
    `*[_type == "callForPapers" && (year == $year || !defined(year))][0]{
      ...,
      abstractBookFile { asset->{ _ref, url } },
      flyerFile        { asset->{ _ref, url } }
    }`,
    { year }
  );
}

export async function getPartnersData(year = '2026'): Promise<PartnersData | null> {
  return fetchSanity<PartnersData>(`*[_type == "partners" && (year == $year || !defined(year))][0]`, { year });
}

export async function getAvailableYears(): Promise<string[]> {
  const years = await fetchSanity<string[]>(`array::unique(*[defined(year)].year)`);
  if (!years || years.length === 0) return ['2026'];
  const sorted = years.filter(Boolean).sort((a, b) => b.localeCompare(a));
  return sorted.length > 0 ? sorted : ['2026'];
}
