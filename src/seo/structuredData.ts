import { ACHIEVEMENTS } from '../data/achievements';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { SKILL_GROUPS } from '../data/skills';

const SITE_URL = 'https://ezzyshabbir.xyz';

export function buildStructuredDataGraph() {
  const allSkills = SKILL_GROUPS.flatMap((group) => group.items);
  const awards = ACHIEVEMENTS.filter(
    (item) => item.type === 'Award' || item.type === 'Top 10',
  ).map((item) => `${item.title} (${item.organization})`);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: `${PROFILE.name} — Software Developer in Indore`,
        description:
          'Official portfolio of Shabbir Ezzy, software developer and B.Tech Information Technology student at Medicaps University in Indore, India.',
        inLanguage: 'en-IN',
        publisher: {
          '@id': `${SITE_URL}/#person`,
        },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#profilepage`,
        url: `${SITE_URL}/`,
        name: `${PROFILE.name} — Portfolio`,
        isPartOf: {
          '@id': `${SITE_URL}/#website`,
        },
        mainEntity: {
          '@id': `${SITE_URL}/#person`,
        },
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: PROFILE.name,
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/og-image.png`,
        jobTitle: 'Software Developer & B.Tech IT Student',
        description: PROFILE.summaryParagraphs[0],
        homeLocation: {
          '@type': 'Place',
          name: PROFILE.location,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Indore',
            addressRegion: 'Madhya Pradesh',
            addressCountry: 'IN',
          },
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Indore',
          addressRegion: 'Madhya Pradesh',
          addressCountry: 'IN',
        },
        affiliation: {
          '@type': 'CollegeOrUniversity',
          name: PROFILE.university,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Indore',
            addressRegion: 'Madhya Pradesh',
            addressCountry: 'IN',
          },
        },
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: PROFILE.university,
        },
        knowsAbout: allSkills,
        award: awards,
        sameAs: PROFILE.links
          .filter((l) => l.id !== 'website')
          .map((l) => l.url),
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#projects`,
        name: 'Projects by Shabbir Ezzy',
        numberOfItems: PROJECTS.length,
        itemListElement: PROJECTS.map((project, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'SoftwareSourceCode',
            name: project.title,
            description: `${project.subtitle}. ${project.summary}`,
            codeRepository: project.repository,
            ...(project.liveDemo ? { url: project.liveDemo } : {}),
            ...(project.screenshot
              ? { image: `${SITE_URL}${project.screenshot}` }
              : {}),
            programmingLanguage: project.technology,
            author: {
              '@id': `${SITE_URL}/#person`,
            },
          },
        })),
      },
    ],
  };
}
