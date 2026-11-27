import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import './CompletionPage.css';

const CompletionPage = () => {
  const { currentLanguageObj } = useLanguage();

  return (
    <div className="completion-container fade-in">
      <div className="completion-card shadow-soft text-center">
        <div className="celebration-badge">
          <span className="party-emoji">🎉</span>
          <span className="star-emoji">🌟</span>
        </div>

        <h1 className="completion-title">Shabbash! Well Done! 🎉</h1>
        <p className="completion-subtitle">
          You have successfully completed your smartphone tutorial! You are taking a big step towards digital independence.
        </p>

        {/* Certificate Card Placeholder */}
        <div className="certificate-placeholder-card">
          <div className="cert-border">
            <span className="cert-seal">🎖️</span>
            <h2>Certificate of Learning</h2>
            <p>Proudly presented to an Inspiring Grandparent for mastering essential smartphone skills on <strong>Grand MAPA</strong>.</p>
            <div className="cert-meta">
              <span>Language: {currentLanguageObj.native} ({currentLanguageObj.name})</span>
              <span>•</span>
              <span>Status: Completed</span>
            </div>
          </div>
        </div>

        {/* Encouragement Quote */}
        <div className="encouragement-box">
          <p className="quote-text">
            "Age is never a barrier to learning new technology. Practice makes perfect!"
          </p>
        </div>

        {/* Actions */}
        <div className="completion-actions">
          <Link to="/tutorials" className="btn-primary-large">
            <span>Learn Another Tutorial</span>
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
              <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            </svg>
          </Link>

          <Link to="/" className="btn-secondary-large">
            <span>Return to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CompletionPage;
