import { Component } from 'react';
import { ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function FallbackStage({ onSelectCube }) {
  return (
    <div className="webgl-fallback-stage" aria-label="Portfolio architectural overview">
      <div className="fallback-room">
        <div className="fallback-stripe" aria-hidden="true" />
        <div className="fallback-stripe-right" aria-hidden="true" />

        <div className="fallback-monolith">
          <div className="hud-land-badge">00 // GRAVITY SWITCH</div>
          <h1 className="hud-land-title">{portfolioData.brand.name}</h1>
          <p className="hud-land-subtitle" style={{ marginBottom: 0 }}>
            {portfolioData.brand.role} — Interactive 3D scene fallback mode. All
            portfolio sections remain fully accessible below and via the panels.
          </p>
        </div>

        <div className="fallback-cubes">
          <button
            type="button"
            className="fallback-cube-btn"
            onClick={() => onSelectCube('skills')}
          >
            <span>01 // Skills</span>
            <ArrowRight size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="fallback-cube-btn"
            onClick={() => onSelectCube('projects')}
          >
            <span>02 // Projects</span>
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
