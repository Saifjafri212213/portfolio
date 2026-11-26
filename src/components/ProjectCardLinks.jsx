import { AppWindow, ExternalLink, Github } from 'lucide-react';

export default function ProjectCardLinks({ project, onPreviewProject }) {
  if (!Array.isArray(project.links) || project.links.length === 0) {
    return null;
  }

  const liveLink = project.links.find((link) => /live|demo/i.test(link.label));

  return (
    <div className="project-links">
      {liveLink && onPreviewProject && (
        <button
          type="button"
          className="project-link-btn"
          onClick={() => onPreviewProject(project)}
        >
          <AppWindow size={14} aria-hidden="true" />
          Open in Website
        </button>
      )}
      {project.links.map((link) => {
        const isGithub = /github/i.test(link.label);
        return (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link-btn is-outline"
          >
            {isGithub ? (
              <Github size={14} aria-hidden="true" />
            ) : (
              <ExternalLink size={14} aria-hidden="true" />
            )}
            {link.label}
          </a>
        );
      })}
    </div>
  );
}
