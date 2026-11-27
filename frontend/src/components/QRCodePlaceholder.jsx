import React from 'react';
import './QRCodePlaceholder.css';

/**
 * Dedicated QR Code Placeholder component.
 * Accepts optional 'url' prop (defaulting to placeholder state).
 * Can easily be updated with live deployed website URL post-deployment.
 */
const QRCodePlaceholder = ({ url }) => {
  return (
    <div className="qr-code-container fade-in">
      <div className="qr-card">
        <div className="qr-icon-header">
          <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="7" height="7" rx="1.5"></rect>
            <rect x="14" y="3" width="7" height="7" rx="1.5"></rect>
            <rect x="3" y="14" width="7" height="7" rx="1.5"></rect>
            <path d="M14 14h3v3h-3z"></path>
            <path d="M18 18h3v3h-3z"></path>
            <path d="M14 18h3v3h-3z"></path>
            <path d="M18 14h3v3h-3z"></path>
          </svg>
        </div>
        <h3 className="qr-title">Website QR Code</h3>
        <p className="qr-subtitle">Scan to open Grand MAPA on your smartphone</p>

        <div className="qr-box">
          {url ? (
            <img 
              src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(url)}`} 
              alt="Live Website QR Code" 
              className="qr-image"
            />
          ) : (
            <div className="qr-placeholder-content">
              <svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="#7b2cbf" strokeWidth="1.5">
                <rect x="2" y="2" width="8" height="8" rx="2" strokeWidth="2"></rect>
                <rect x="14" y="2" width="8" height="8" rx="2" strokeWidth="2"></rect>
                <rect x="2" y="14" width="8" height="8" rx="2" strokeWidth="2"></rect>
                <path d="M14 14h4v4h-4z" fill="#7b2cbf"></path>
                <path d="M18 18h4v4h-4z" fill="#7b2cbf"></path>
                <circle cx="6" cy="6" r="2" fill="#7b2cbf"></circle>
                <circle cx="18" cy="6" r="2" fill="#7b2cbf"></circle>
                <circle cx="6" cy="18" r="2" fill="#7b2cbf"></circle>
              </svg>
              <span className="qr-badge">[ QR Code Placeholder ]</span>
            </div>
          )}
        </div>

        <div className="qr-info-note">
          <span>✨</span>
          <p>
            {url ? `URL: ${url}` : 'QR code will automatically generate here after live deployment on Vercel/Render.'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default QRCodePlaceholder;
