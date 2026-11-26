import { useEffect, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ProjectCard from './ProjectCard';

export default function ExplorePanel({ activeCube, onClose, onPreviewProject }) {
  const backBtnRef = useRef(null);
  const [projectTab, setProjectTab] = useState('featured');

  useEffect(() => {
    if (!activeCube) return;
    setProjectTab('featured');
    backBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeCube, onClose]);

  if (!activeCube) return null;

  const isSkills = activeCube === 'skills';
  const section = isSkills ? portfolioData.skills : portfolioData.projects;

  return (
    <aside
      className="explore-panel-shell"
      role="dialog"
      aria-modal="false"
      aria-label={`${section.cubeLabel} details`}
    >
      <div className="explore-panel-header">
        <span className="explore-eyebrow">{section.eyebrow}</span>
        <button
          ref={backBtnRef}
          type="button"
          className="explore-back-btn"
          onClick={onClose}
          aria-label="Back to the two cubes"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back
        </button>
      </div>

      <div className="explore-panel-body">
        <h2 className="explore-title">{section.heading}</h2>
        <p className="explore-lead">{section.summary}</p>

        {isSkills ? (
          <>
            <ul className="skill-list">
              {portfolioData.skills.core.map((skill) => (
                <li key={skill.name} className="skill-card">
                  <div className="skill-card-name">{skill.name}</div>
                  <div className="skill-card-detail">{skill.detail}</div>
                </li>
              ))}
            </ul>
            <div>
              <div className="meta-label" style={{ marginBottom: '10px' }}>
                Additional Technologies
              </div>
              <div className="chip-row">
                {portfolioData.skills.additional.map((item) => (
                  <span key={item} className="tech-chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="explore-tabs" role="tablist" aria-label="Project categories">
              <button
                type="button"
                role="tab"
                aria-selected={projectTab === 'featured'}
                className={`explore-tab-btn ${projectTab === 'featured' ? 'is-active' : ''}`}
                onClick={() => setProjectTab('featured')}
              >
                Featured ({portfolioData.projects.items.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={projectTab === 'mini'}
                className={`explore-tab-btn ${projectTab === 'mini' ? 'is-active' : ''}`}
                onClick={() => setProjectTab('mini')}
              >
                Mini Projects ({portfolioData.projects.miniItems.length})
              </button>
            </div>

            {projectTab === 'featured' ? (
              <div className="project-list">
                {portfolioData.projects.items.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onPreviewProject={onPreviewProject}
                    headingLevel="h3"
                  />
                ))}
              </div>
            ) : (
              <div className="project-list">
                {portfolioData.projects.miniItems.map((project, idx) => (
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
            )}
          </>
        )}
      </div>
    </aside>
  );
}
