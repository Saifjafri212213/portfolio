import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';

export default function ProjectPreviewModal({ project, onClose }) {
  const closeBtnRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);

  const liveLink = project?.links?.find((link) => /live|demo/i.test(link.label));
  const githubLink = project?.links?.find((link) => /github/i.test(link.label));

  useEffect(() => {
    if (!project) return undefined;
    setIsLoading(true);
    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project || !liveLink) return null;

  return (
    <div
      className="project-preview-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} live website preview`}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="project-preview-window">
        <div className="project-preview-header">
          <div className="project-preview-meta">
            <span className="project-preview-title">{project.title}</span>
            <span className="project-preview-url">{liveLink.url}</span>
          </div>

          <div className="project-preview-actions">
            {githubLink && (
              <a
                href={githubLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link-btn is-outline"
              >
                <Github size={14} aria-hidden="true" />
                GitHub
              </a>
            )}
            <a
              href={liveLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link-btn"
            >
              Open in New Tab
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <button
              ref={closeBtnRef}
              type="button"
              className="project-preview-close"
              onClick={onClose}
              aria-label="Close website preview"
            >
              <X size={16} aria-hidden="true" />
              Close
            </button>
          </div>
        </div>

        <div className="project-preview-frame-wrap">
          {isLoading && (
            <div className="project-preview-loading" aria-live="polite">
              Loading {project.title}…
            </div>
          )}
          <iframe
            key={liveLink.url}
            src={liveLink.url}
            title={`${project.title} live preview`}
            className="project-preview-iframe"
            onLoad={() => setIsLoading(false)}
          />
        </div>
      </div>
    </div>
  );
}
