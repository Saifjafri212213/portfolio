import { Award, ExternalLink, Image as ImageIcon } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ContactSection from './ContactSection';
import ProjectCard from './ProjectCard';

export default function PortfolioSections({
  onInspectCube,
  onPreviewProject,
  onSelectCertificate,
}) {
  const { about, openSource, certifications, skills, projects, brand } = portfolioData;

  return (
    <main id="main-content" className="content-sections">
      {/* About Section (first section after the 3D Room) */}
      <section className="section-container" id="about" aria-labelledby="about-heading">
        <span className="section-eyebrow">{about.eyebrow}</span>
        <h2 className="section-heading" id="about-heading">
          {about.heading}
        </h2>

        <div className="about-grid">
          <div className="about-copy">
            {about.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>

          <div className="meta-box">
            {about.details.map((item) => (
              <div key={item.label} className="meta-item">
                <div className="meta-label">{item.label}</div>
                <div className="meta-value">{item.value}</div>
              </div>
            ))}
            <div className="meta-item">
              <div className="meta-label">Email</div>
              <div className="meta-value">
                <a href={`mailto:${about.contact.email}`}>{about.contact.email}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* Accessible HTML Index for Skills & Projects (always usable on mobile, keyboard, no-WebGL) */}
      <section className="section-container" id="overview-index" aria-labelledby="index-heading">
        <span className="section-eyebrow">02 &amp; 03 / INTERACTIVE CUBES</span>
        <h2 className="section-heading" id="index-heading">
          Skills &amp; Selected Projects
        </h2>

        <div className="directory-grid">
          <article className="directory-card" id="skills">
            <div className="directory-card-header">
              <h3 className="directory-card-title">Skills</h3>
              <button
                type="button"
                className="nav-btn"
                onClick={() => onInspectCube('skills')}
              >
                Open 3D Cube
              </button>
            </div>
            <ul className="skill-list">
              {skills.core.map((item) => (
                <li key={item.name} className="skill-card">
                  <div className="skill-card-name">{item.name}</div>
                  <div className="skill-card-detail">{item.detail}</div>
                </li>
              ))}
            </ul>
            <div className="directory-extra-skills">
              <div className="meta-label" style={{ marginBottom: '10px' }}>
                Additional Technologies
              </div>
              <div className="chip-row">
                {skills.additional.map((item) => (
                  <span key={item} className="tech-chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </article>

          <article className="directory-card" id="projects">
            <div className="directory-card-header">
              <h3 className="directory-card-title">Featured Projects</h3>
              <button
                type="button"
                className="nav-btn"
                onClick={() => onInspectCube('projects')}
              >
                Open 3D Cube
              </button>
            </div>
            <div className="project-list">
              {projects.items.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onPreviewProject={onPreviewProject}
                  headingLevel="h4"
                />
              ))}
            </div>
          </article>
        </div>
      </section>

      <hr className="section-divider" />

      {/* Mini Projects Showcase Section */}
      {Array.isArray(projects.miniItems) && projects.miniItems.length > 0 && (
        <>
          <section
            className="section-container"
            id="mini-projects"
            aria-labelledby="mini-projects-heading"
          >
            <div className="mini-section-head">
              <div>
                <span className="section-eyebrow">
                  03B / {projects.miniSection.eyebrow}
                </span>
                <h2 className="section-heading" id="mini-projects-heading">
                  {projects.miniSection.heading}
                </h2>
                <p className="explore-lead" style={{ maxWidth: '64ch', marginBottom: 0 }}>
                  {projects.miniSection.summary}
                </p>
              </div>
              <span className="oss-count-pill">
                {projects.miniItems.length} Builds
              </span>
            </div>

            <div className="mini-showcase-grid">
              {projects.miniItems.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onPreviewProject={onPreviewProject}
                  headingLevel="h3"
                  variant="mini"
                  indexNumber={idx}
                />
              ))}
            </div>
          </section>

          <hr className="section-divider" />
        </>
      )}

      {/* Open Source Section */}
      <section className="section-container" id="open-source" aria-labelledby="oss-heading">
        <span className="section-eyebrow">{openSource.eyebrow}</span>
        <h2 className="section-heading" id="oss-heading">
          {openSource.heading}
        </h2>
        <p className="explore-lead" style={{ maxWidth: '68ch' }}>
          {openSource.summary}
        </p>

        <div className="oss-grid">
          {openSource.contributions.map((entry) => (
            <article key={entry.project} className="oss-card">
              <div className="oss-card-top">
                <h3 className="oss-project-name">{entry.project}</h3>
                <span className="oss-count-pill">{entry.countLabel}</span>
              </div>
              <div className="oss-pr-row">
                {entry.prs.map((pr) => (
                  <span key={pr} className="oss-pr-badge">
                    {pr}
                  </span>
                ))}
                <span className="oss-timeframe">{entry.timeframe}</span>
              </div>
              <p className="oss-desc">{entry.description}</p>
            </article>
          ))}
        </div>
      </section>

      <hr className="section-divider" />

      {/* Certifications Section */}
      <section className="section-container" id="certifications" aria-labelledby="certifications-heading">
        <span className="section-eyebrow">{certifications.eyebrow}</span>
        <h2 className="section-heading" id="certifications-heading">
          {certifications.heading}
        </h2>
        <p className="explore-lead" style={{ maxWidth: '68ch' }}>
          {certifications.summary}
        </p>

        <div className="cert-grid">
          {certifications.items.map((cert) => (
            <article
              key={cert.id}
              className="oss-card cert-card is-clickable"
              onClick={() => onSelectCertificate?.(cert)}
            >
              <div className="oss-card-top">
                <h3 className="oss-project-name cert-title-row">
                  <Award size={20} className="cert-icon" aria-hidden="true" />
                  <span>{cert.title}</span>
                </h3>
                <span className="oss-count-pill">{cert.issued}</span>
              </div>
              <div className="oss-pr-row">
                <span className="oss-pr-badge">{cert.issuer}</span>
                {cert.skills.map((skill) => (
                  <span key={skill} className="tech-chip">
                    {skill}
                  </span>
                ))}
              </div>
              <p className="oss-desc">{cert.description}</p>
              <div className="project-links" style={{ marginTop: 'auto', paddingTop: '6px' }}>
                <button
                  type="button"
                  className="project-link-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectCertificate?.(cert);
                  }}
                >
                  <ImageIcon size={14} aria-hidden="true" />
                  View Certificate
                </button>
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link-btn is-outline"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Verify Credential
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <hr className="section-divider" />

      {/* Contact Section */}
      <ContactSection />

      <footer className="footer-bar">
        <span>
          {brand.name} — {brand.role}
        </span>
        <div className="footer-handles">
          {about.contact.handles.map((handle) => (
            <span key={handle.label}>
              {handle.label}: {handle.value}
            </span>
          ))}
        </div>
      </footer>
    </main>
  );
}
