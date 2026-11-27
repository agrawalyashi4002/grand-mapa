import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage, LANGUAGES } from '../context/LanguageContext';
import './IntroLanguageSelectionPage.css';

// Languages that have an actual introduction video and audio file
export const AVAILABLE_INTRO_LANGUAGES = ['en', 'hi', 'pa', 'mr', 'te'];

const IntroLanguageSelectionPage = () => {
  const { selectedLanguage, setSelectedLanguage } = useLanguage();
  const navigate = useNavigate();

  const handleSelect = (code) => {
    // If available, also update active UI language if desired
    if (AVAILABLE_INTRO_LANGUAGES.includes(code)) {
      setSelectedLanguage(code);
    }
    navigate(`/before-we-start/watch/${code}`);
  };

  return (
    <div className="intro-lang-container fade-in">
      <div className="intro-lang-card shadow-soft">
        {/* Navigation Breadcrumb */}
        <div className="intro-nav-breadcrumb">
          <Link to="/tutorials" className="btn-back-breadcrumb">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            </svg>
            <span>Back to Tutorials</span>
          </Link>
          <span className="breadcrumb-tag">Orientation • Step 1</span>
        </div>

        {/* Header */}
        <div className="intro-lang-header text-center">
          <div className="header-icon-circle">🎬</div>
          <h1 className="title">Before We Start</h1>
          <p className="subtitle">
            Choose your language to watch a short, gentle introduction video before starting your lessons.
          </p>
        </div>

        {/* Notice for seniors */}
        <div className="intro-info-banner">
          <span className="info-icon">💡</span>
          <p>
            The video demonstration is accompanied by voice explanations. Choose the language you are most comfortable listening to.
          </p>
        </div>

        {/* Language Grid */}
        <div className="language-grid-large">
          {LANGUAGES.map(lang => {
            const isAvailable = AVAILABLE_INTRO_LANGUAGES.includes(lang.code);
            const isCurrent = selectedLanguage === lang.code;

            return (
              <button
                key={lang.code}
                className={`language-tile ${isAvailable ? 'available' : 'unavailable'} ${isCurrent && isAvailable ? 'selected' : ''}`}
                onClick={() => handleSelect(lang.code)}
                aria-label={`Select ${lang.name} for Introduction Video`}
              >
                <div className="tile-flag">{lang.flag}</div>
                <div className="tile-info">
                  <span className="native-name">{lang.native}</span>
                  <span className="english-name">{lang.name}</span>
                </div>

                <div className="tile-badge-wrapper">
                  {isAvailable ? (
                    <span className="badge-available">
                      <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                      </svg>
                      Watch Intro
                    </span>
                  ) : (
                    <span className="badge-unavailable">Coming Soon</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Card Footer */}
        <div className="intro-lang-footer">
          <Link to="/tutorials" className="btn-skip-tutorials">
            <span>Skip Introduction &amp; Go to Tutorials</span>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
              <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default IntroLanguageSelectionPage;
