import { useEffect, useRef, useState } from 'react';
import { Award, Download, ExternalLink, X } from 'lucide-react';

export default function CertificateModal({ certificate, onClose }) {
  const closeBtnRef = useRef(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (!certificate) return undefined;
    setImgError(false);
    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [certificate, onClose]);

  if (!certificate) return null;

  const hasImage = Boolean(certificate.imageUrl) && !imgError;

  return (
    <div
      className="project-preview-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${certificate.title} certificate preview`}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="cert-modal-window">
        <div className="project-preview-header">
          <div className="project-preview-meta">
            <span className="project-preview-title">{certificate.title}</span>
            <span className="project-preview-url">
              {certificate.issuer} · {certificate.issued}
            </span>
          </div>

          <div className="project-preview-actions">
            {hasImage && (
              <>
                <a
                  href={certificate.imageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link-btn is-outline"
                >
                  Open Full Image
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
                <a
                  href={certificate.imageUrl}
                  download
                  className="project-link-btn"
                >
                  <Download size={14} aria-hidden="true" />
                  Download
                </a>
              </>
            )}
            <button
              ref={closeBtnRef}
              type="button"
              className="project-preview-close"
              onClick={onClose}
              aria-label="Close certificate preview"
            >
              <X size={16} aria-hidden="true" />
              Close
            </button>
          </div>
        </div>

        <div className="cert-modal-body">
          {hasImage ? (
            <img
              src={certificate.imageUrl}
              alt={`${certificate.title} issued by ${certificate.issuer}`}
              className="cert-modal-image"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="cert-placeholder-card">
              <div className="cert-placeholder-badge">
                <Award size={28} aria-hidden="true" />
                <span>CERTIFICATE OF COMPLETION</span>
              </div>
              <h3 className="cert-placeholder-title">{certificate.title}</h3>
              <p className="cert-placeholder-issuer">
                Issued by <strong>{certificate.issuer}</strong> · {certificate.issued}
              </p>
              <p className="cert-placeholder-desc">{certificate.description}</p>
              <div className="cert-placeholder-hint">
                Image file not added yet. Save your certificate image at{' '}
                <code>public/certificates/mongodb-crud.png</code> (or send the image here)
                to display and download the official certificate.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
