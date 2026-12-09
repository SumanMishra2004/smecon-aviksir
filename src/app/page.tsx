import {
  getSiteSettings,
  getHeroData,
  getTracksData,
  getSpeakersData,
  getCommitteeData,
  getImportantDatesData,
  getGalleryData,
  getCallForPapersData,
  getPartnersData,
  getFeesData,
  getConferencePhase,
  getVideosData,
  getMediaCoverageData,
} from "@/lib/sanity";
import HomeHero from "@/components/home/HomeHero";
import HomeAbout from "@/components/home/HomeAbout";
import HomeTracks from "@/components/home/HomeTracks";
import HomeSpeakers from "@/components/home/HomeSpeakers";
import HomeSchedule from "@/components/home/HomeSchedule";
import HomeFees from "@/components/home/HomeFees";
import HomeGallery from "@/components/home/HomeGallery";
import HomeVideos from "@/components/home/HomeVideos";
import HomeMediaCoverage from "@/components/home/HomeMediaCoverage";
import HomeTeam from "@/components/home/HomeTeam";
import HomePartners from "@/components/home/HomePartners";
import HomeVenue from "@/components/home/HomeVenue";

export const revalidate = 60;

export default async function Home() {
  const [
    siteSettings,
    phaseData,
    heroData,
    tracksData,
    speakersData,
    committeeData,
    datesData,
    galleryData,
    cfpData,
    partnersData,
    feesData,
    videosData,
    mediaCoverageData,
  ] = await Promise.all([
    getSiteSettings(),
    getConferencePhase("2026"),
    getHeroData("2026"),
    getTracksData("2026"),
    getSpeakersData("2026"),
    getCommitteeData("2026"),
    getImportantDatesData("2026"),
    getGalleryData("2026"),
    getCallForPapersData("2026"),
    getPartnersData("2026"),
    getFeesData("2026"),
    getVideosData("2026"),
    getMediaCoverageData("2026"),
  ]);

  const phase = phaseData?.phase ?? "pre";
  const isPost = phase === "post";

  return (
    <main>
      <HomeHero
        data={heroData}
        cfpData={cfpData}
        phaseData={phaseData}
        videosData={videosData}
        galleryData={galleryData}
      />
      <HomeAbout committeeData={committeeData} />
      <HomeTracks data={tracksData} />
      <HomeSpeakers data={speakersData} />
      <HomeSchedule data={datesData} />
      {!isPost && <HomeFees data={feesData} />}
      <HomeGallery data={galleryData} />
      {/* Post-conference only: videos and media coverage */}
      {isPost && <HomeVideos data={videosData} />}
      {isPost && <HomeMediaCoverage data={mediaCoverageData} />}
      <HomeTeam data={committeeData} />
      <HomePartners data={partnersData} />
      <HomeVenue />
    </main>
  );
}
