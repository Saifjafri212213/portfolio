import ProjectCardLinks from './ProjectCardLinks';

export default function ProjectCard({
  project,
  onPreviewProject,
  headingLevel = 'h3',
  variant = 'featured',
  indexNumber,
}) {
  const Heading = headingLevel;
  const isMini = variant === 'mini';
  const hasLiveDemo =
    Array.isArray(project.links) &&
    project.links.some((link) => /live|demo/i.test(link.label));
  const formattedIndex =
    typeof indexNumber === 'number'
      ? String(indexNumber + 1).padStart(2, '0')
      : null;

  return (
    <article className={`project-card ${isMini ? 'is-mini' : ''}`}>
      {isMini && (
        <div className="mini-card-topbar">
          <span className="mini-card-index">
            {formattedIndex ? `${formattedIndex} // MINI` : 'MINI'}
          </span>
          <span className={`mini-status-pill ${hasLiveDemo ? 'is-live' : ''}`}>
            {hasLiveDemo ? '● LIVE' : 'CODE'}
          </span>
        </div>
      )}

      <Heading className="project-card-title">{project.title}</Heading>
      <p className="project-card-subtitle">{project.subtitle}</p>
      <p className="project-card-desc">{project.description}</p>

      <div className="project-card-footer">
        <div className="chip-row">
          {project.stack.map((tech) => (
            <span key={tech} className="tech-chip">
              {tech}
            </span>
          ))}
        </div>
        <ProjectCardLinks
          project={project}
          onPreviewProject={onPreviewProject}
        />
      </div>
    </article>
  );
}
