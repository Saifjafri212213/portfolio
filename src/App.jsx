import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Box } from 'lucide-react';
import GravityScene from './components/GravityScene';
import ExplorePanel from './components/ExplorePanel';
import PortfolioSections from './components/PortfolioSections';
import ProjectPreviewModal from './components/ProjectPreviewModal';
import CertificateModal from './components/CertificateModal';
import {
  FallbackStage,
  WebGLErrorBoundary,
  isWebGLAvailable,
} from './components/FallbackStage';
import { portfolioData } from './data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const stageWrapperRef = useRef(null);
  const scrollProgressRef = useRef(0);
  const programmaticLockUntilRef = useRef(0);

  const [stage, setStage] = useState('land'); // 'land' | 'tilt' | 'sideways'
  const [scrollPct, setScrollPct] = useState(0);
  const [activeCube, setActiveCube] = useState(null); // null | 'skills' | 'projects'
  const [previewProject, setPreviewProject] = useState(null);
  const [activeCertificate, setActiveCertificate] = useState(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [webglReady] = useState(() =>
    typeof window !== 'undefined' ? isWebGLAvailable() : true
  );

  // Responsive breakpoint + prefers-reduced-motion listeners
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = (e) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', onMotionChange);

    return () => {
      window.removeEventListener('resize', onResize);
      mediaQuery.removeEventListener('change', onMotionChange);
    };
  }, []);

  // GSAP ScrollTrigger connecting scroll position to the continuous 3D sequence
  useEffect(() => {
    if (reducedMotion || !stageWrapperRef.current) {
      return undefined;
    }

    const trigger = ScrollTrigger.create({
      trigger: stageWrapperRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        if (performance.now() < programmaticLockUntilRef.current && p < 0.8) {
          return;
        }
        scrollProgressRef.current = p;
        setScrollPct(Math.round(p * 100));

        const nextStage = p < 0.16 ? 'land' : p < 0.76 ? 'tilt' : 'sideways';
        setStage((prev) => (prev === nextStage ? prev : nextStage));

        if (p < 0.58 && performance.now() >= programmaticLockUntilRef.current) {
          setActiveCube((prev) => (prev ? null : prev));
        }
      },
    });

    return () => {
      trigger.kill();
    };
  }, [reducedMotion]);

  const scrollToGravityEnd = useCallback(() => {
    if (reducedMotion) {
      scrollProgressRef.current = 1;
      setScrollPct(100);
      setStage('sideways');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    if (!stageWrapperRef.current) return;
    const targetY =
      stageWrapperRef.current.offsetTop +
      stageWrapperRef.current.offsetHeight -
      window.innerHeight;
    window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
  }, [reducedMotion]);

  const handleOpenCube = useCallback(
    (cubeId) => {
      if (!cubeId) {
        setActiveCube(null);
        return;
      }
      if (reducedMotion) {
        scrollProgressRef.current = 1;
        setScrollPct(100);
        setStage('sideways');
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else if (stageWrapperRef.current) {
        const targetY =
          stageWrapperRef.current.offsetTop +
          stageWrapperRef.current.offsetHeight -
          window.innerHeight;
        if (Math.abs(window.scrollY - targetY) > 24) {
          programmaticLockUntilRef.current = performance.now() + 850;
          window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
        }
        scrollProgressRef.current = 1;
        setScrollPct(100);
        setStage('sideways');
      }
      setActiveCube(cubeId);
    },
    [reducedMotion]
  );

  const handleGoToLand = useCallback(() => {
    setActiveCube(null);
    if (reducedMotion) {
      scrollProgressRef.current = 0;
      setScrollPct(0);
      setStage('land');
    }
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [reducedMotion]);

  const handleScrollToSection = useCallback(
    (sectionId) => {
      setActiveCube(null);
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion]
  );

  const { brand } = portfolioData;
  const showLandHud = !activeCube && stage === 'land';
  const showSidewaysHud = !activeCube && (stage === 'sideways' || reducedMotion);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to portfolio content
      </a>

      {/* Fixed, level navigation bar stays upright while the 3D room rotates */}
      <header className="level-nav">
        <button
          type="button"
          className="nav-brand"
          onClick={handleGoToLand}
          aria-label="Saif Ullah Jafri — Return to top"
        >
          <span className="nav-brand-dot" aria-hidden="true" />
          <span>{brand.title}</span>
        </button>

        <nav className="nav-links" aria-label="Primary navigation">
          <button
            type="button"
            className={`nav-btn ${!activeCube && stage === 'land' ? 'is-active' : ''}`}
            onClick={handleGoToLand}
          >
            Room
          </button>
          <button
            type="button"
            className="nav-btn"
            onClick={() => handleScrollToSection('about')}
          >
            About
          </button>
          <button
            type="button"
            className={`nav-btn ${activeCube === 'skills' ? 'is-active' : ''}`}
            onClick={() => handleOpenCube('skills')}
          >
            Skills
          </button>
          <button
            type="button"
            className={`nav-btn ${activeCube === 'projects' ? 'is-active' : ''}`}
            onClick={() => handleOpenCube('projects')}
          >
            Projects
          </button>
          <button
            type="button"
            className="nav-btn"
            onClick={() => handleScrollToSection('open-source')}
          >
            Open Source
          </button>
          <button
            type="button"
            className="nav-btn"
            onClick={() => handleScrollToSection('certifications')}
          >
            Certifications
          </button>
          <button
            type="button"
            className="nav-btn"
            onClick={() => handleScrollToSection('contact')}
          >
            Contact
          </button>
        </nav>
      </header>

      {/* Continuous 3D Gravity Switch Stage */}
      <section
        ref={stageWrapperRef}
        className={`gravity-stage-wrapper ${reducedMotion || !webglReady ? 'is-static-mode' : ''}`}
        aria-label="Interactive 3D portfolio room"
      >
        <div className="gravity-pin">
          <div className="canvas-layer">
            {webglReady ? (
              <WebGLErrorBoundary
                fallback={<FallbackStage onSelectCube={handleOpenCube} />}
              >
                <GravityScene
                  name={brand.name}
                  scrollProgressRef={scrollProgressRef}
                  activeCube={activeCube}
                  canInteract={stage === 'sideways' || reducedMotion}
                  onSelectCube={handleOpenCube}
                  isMobile={isMobile}
                  reducedMotion={reducedMotion}
                />
              </WebGLErrorBoundary>
            ) : (
              <FallbackStage onSelectCube={handleOpenCube} />
            )}
          </div>

          {/* Stage 1: Land HTML Overlay */}
          {webglReady && (
            <div
              className="hud-land"
              style={{
                opacity: showLandHud ? 1 : 0,
                transform: showLandHud ? 'translateY(0)' : 'translateY(14px)',
                pointerEvents: showLandHud ? 'auto' : 'none',
              }}
              aria-hidden={!showLandHud}
            >
              <div className="hud-land-badge">00 // {brand.name}</div>
              <h1 className="hud-land-title">{brand.role}</h1>
              <p className="hud-land-subtitle">
                Building full-stack JavaScript systems with React, Node.js,
                Express.js, and MongoDB.
              </p>
              <button
                type="button"
                className="hud-scroll-hint"
                onClick={scrollToGravityEnd}
              >
                <span>{reducedMotion ? 'View Skills & Projects' : brand.scrollHint}</span>
                <ArrowDown size={16} aria-hidden="true" />
              </button>
            </div>
          )}

          {/* Gravity orientation indicator */}
          {webglReady && !reducedMotion && !activeCube && (
            <div className="gravity-meter" aria-hidden="true">
              <span className="gravity-meter-label">
                {stage === 'sideways' ? '90° SHIFTED' : 'GRAVITY'}
              </span>
              <div className="gravity-meter-track">
                <div
                  className="gravity-meter-fill"
                  style={{ height: `${scrollPct}%` }}
                />
              </div>
            </div>
          )}

          {/* Stage 3: Land Sideways — keyboard & touch accessible cube triggers */}
          {webglReady && (
            <div
              className="hud-sideways-bar"
              style={{
                opacity: showSidewaysHud ? 1 : 0,
                transform: showSidewaysHud
                  ? 'translate(-50%, 0)'
                  : 'translate(-50%, 16px)',
                pointerEvents: showSidewaysHud ? 'auto' : 'none',
              }}
              aria-hidden={!showSidewaysHud}
            >
              <div className="hud-sideways-caption">
                Select a yellow cube to open its face
              </div>
              <div className="hud-cube-actions">
                <button
                  type="button"
                  className="cube-trigger-btn"
                  onClick={() => handleOpenCube('skills')}
                >
                  <Box size={18} aria-hidden="true" />
                  Open Skills
                </button>
                <button
                  type="button"
                  className="cube-trigger-btn is-secondary"
                  onClick={() => handleOpenCube('projects')}
                >
                  <Box size={18} aria-hidden="true" />
                  Open Projects
                </button>
              </div>
            </div>
          )}

          {/* Stage 4: Explore Panel alongside opened cube */}
          <ExplorePanel
            activeCube={activeCube}
            onClose={() => setActiveCube(null)}
            onPreviewProject={setPreviewProject}
          />
        </div>
      </section>

      {/* Regular Page Flow: Accessible Index, About, and Open Source */}
      <PortfolioSections
        onInspectCube={handleOpenCube}
        onPreviewProject={setPreviewProject}
        onSelectCertificate={setActiveCertificate}
      />

      {/* In-Website Live Project Preview Modal */}
      <ProjectPreviewModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />

      {/* Certificate Image Lightbox Modal */}
      <CertificateModal
        certificate={activeCertificate}
        onClose={() => setActiveCertificate(null)}
      />
    </>
  );
}
