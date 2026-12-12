import {
  headerData,
  aboutData,
  infoList,
  toolsData,
  educationData,
  companyProjectsData,
  workData,
  publicationsData,
  achievementsData,
  experienceData,
  sectionText,
  footerData,
} from "@/assets/assets";

// The content shipped in assets/assets.js. Used when no database is configured
// and as the fallback for any section that has never been saved from /admin.
// Personal projects historically used `github` for the link; normalise to `link`.
export function getDefaultContent() {
  return {
    header: headerData,
    about: aboutData,
    infoCards: infoList,
    tools: toolsData,
    education: educationData,
    companyProjects: companyProjectsData,
    personalProjects: workData.map(({ github, bgImage, ...p }) => ({
      ...p,
      link: p.link || github,
      images: p.images?.length ? p.images : bgImage ? [bgImage] : [],
    })),
    publications: publicationsData,
    achievements: achievementsData,
    experiences: experienceData,
    sectionText,
    footer: footerData,
  };
}
