import { ACHIEVEMENTS } from '../data/achievements';
import { CERTIFICATES } from '../data/media';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { SKILL_GROUPS } from '../data/skills';

/**
 * Pure React semantic HTML shell rendered at build time into dist/index.html
 * so search crawlers and non-JS clients receive complete authentic portfolio content
 * prior to 3D client takeover.
 */
export function SeoStaticShell() {
  return (
    <div
      style={{
        backgroundColor: '#F4F1EA',
        color: '#111419',
        fontFamily: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
        lineHeight: 1.6,
        padding: '48px 24px',
      }}
    >
      <div style={{ maxWidth: '1040px', margin: '0 auto' }}>
        <header style={{ borderBottom: '1px solid rgba(17,20,25,0.12)', paddingBottom: '24px' }}>
          <p style={{ fontSize: '12px', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#C86432' }}>
            {PROFILE.location} · {PROFILE.university}
          </p>
          <h1 style={{ fontSize: '48px', lineHeight: 1.05, margin: '8px 0 12px', fontWeight: 700 }}>
            {PROFILE.name} — Developer in Indore
          </h1>
          <p style={{ fontSize: '18px', maxWidth: '720px' }}>
            {PROFILE.role}. “{PROFILE.motto}” {PROFILE.summaryParagraphs[0]}
          </p>
          <nav aria-label="Primary links" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '16px' }}>
            {PROFILE.links.map((link) => (
              <a key={link.id} href={link.url} style={{ color: '#111419', fontWeight: 600 }}>
                {link.label}: {link.handle}
              </a>
            ))}
          </nav>
        </header>

        <main>
          <section id="about" style={{ marginTop: '36px' }}>
            <h2 style={{ fontSize: '28px', marginBottom: '12px' }}>
              About Shabbir Ezzy — Software Developer in Indore, India
            </h2>
            {PROFILE.summaryParagraphs.map((paragraph, i) => (
              <p key={i} style={{ marginBottom: '12px' }}>
                {paragraph}
              </p>
            ))}
            <h3>Principles</h3>
            <ul>
              {PROFILE.principles.map((p) => (
                <li key={p.id}>
                  <strong>{p.title}:</strong> {p.description}
                </li>
              ))}
            </ul>
          </section>

          <section id="projects" style={{ marginTop: '36px' }}>
            <h2 style={{ fontSize: '28px', marginBottom: '12px' }}>
              Projects & Prototypes ({PROJECTS.length})
            </h2>
            {PROJECTS.map((project) => (
              <article key={project.id} style={{ marginBottom: '20px', paddingBottom: '16px', borderBottom: '1px solid rgba(17,20,25,0.08)' }}>
                <h3 style={{ fontSize: '20px', marginBottom: '4px' }}>
                  {project.title} — {project.subtitle} ({project.status})
                </h3>
                <p>{project.summary}</p>
                <p style={{ fontSize: '14px', color: '#444' }}>
                  <strong>Technology:</strong> {project.technology.join(', ')}
                </p>
                <p style={{ fontSize: '14px' }}>
                  <a href={project.repository}>Repository: {project.repository}</a>
                  {project.liveDemo ? (
                    <>
                      {' · '}
                      <a href={project.liveDemo}>Live Demo: {project.liveDemo}</a>
                    </>
                  ) : null}
                </p>
              </article>
            ))}
          </section>

          <section id="skills" style={{ marginTop: '36px' }}>
            <h2 style={{ fontSize: '28px', marginBottom: '12px' }}>Technical Skills</h2>
            {SKILL_GROUPS.map((group) => (
              <div key={group.id} style={{ marginBottom: '12px' }}>
                <h3>{group.title}</h3>
                <p>{group.items.join(', ')}</p>
              </div>
            ))}
          </section>

          <section id="achievements" style={{ marginTop: '36px' }}>
            <h2 style={{ fontSize: '28px', marginBottom: '12px' }}>
              Hackathons, Awards & Certificates
            </h2>
            <ul>
              {ACHIEVEMENTS.map((a) => (
                <li key={a.id}>
                  <strong>{a.title}</strong> ({a.organization}, {a.year}) — {a.description}
                </li>
              ))}
            </ul>
            <h3>Certificates ({CERTIFICATES.length})</h3>
            <ul>
              {CERTIFICATES.map((c) => (
                <li key={c.id}>
                  {c.title} — {c.issuer} ({c.dateOrYear})
                </li>
              ))}
            </ul>
          </section>
        </main>

        <footer style={{ marginTop: '40px', paddingTop: '20px', borderTop: '1px solid rgba(17,20,25,0.12)' }}>
          <p>
            {PROFILE.closingLine} · {PROFILE.name} · {PROFILE.location}
          </p>
        </footer>
      </div>
    </div>
  );
}
