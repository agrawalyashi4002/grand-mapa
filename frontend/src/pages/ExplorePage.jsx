import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import './ExplorePage.css';

const ExplorePage = () => {
  const { currentLanguageObj, selectedLanguage } = useLanguage();

  return (
    <div className="explore-container fade-in">
      <div className="explore-card shadow-medium">
        <div className="explore-header">
          <div className="explore-badge">
            <span className="badge-star">🌟</span>
            <span>Welcome to Grand MAPA</span>
          </div>
          <h1 className="explore-title">Learning Made Simple for Senior Citizens</h1>
          <p className="explore-subtitle">
            We understand smartphones can feel complicated. That's why every tutorial here is designed to be gentle, clear, and spoken in your own native language.
          </p>
        </div>

        {/* Audio Guidance Info Block */}
        <div className="help-audio-box">
          <div className="help-audio-content">
            <div className="help-icon-circle">
              <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 18v-6a9 9 0 0 1 18 0v6"></path>
                <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path>
              </svg>
            </div>
            <div className="help-text">
              <h3>Audio Guidance Available</h3>
              <p>
                Each lesson includes voice guidance in <strong>{currentLanguageObj.native} ({currentLanguageObj.name})</strong>. Audio will play automatically when you start a lesson video.
              </p>
            </div>
          </div>

          {/* Info pill — no speech synthesis, audio plays inside lesson */}
          <div className="audio-playing-indicator" style={{ opacity: 1 }}>
            <span className="pulse-dot" style={{ background: '#4CAF50' }}></span>
            <span>Audio language set to: <strong>{currentLanguageObj.flag} {currentLanguageObj.native}</strong> — starts automatically with each lesson</span>
          </div>
        </div>

        {/* 3-Step Guidance List */}
        <div className="steps-container">
          <h2 className="steps-heading">How to Learn in 3 Easy Steps</h2>

          <div className="steps-list">
            <div className="step-item">
              <div className="step-number">1</div>
              <div className="step-info">
                <h3>Choose an Application</h3>
                <p>Pick WhatsApp, Phone Calling, Google Pay, or YouTube from our tutorial selection list.</p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-number">2</div>
              <div className="step-info">
                <h3>Select Your Language</h3>
                <p>Choose from 8 Indian regional languages to listen to audio explanations while watching the video.</p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-number">3</div>
              <div className="step-info">
                <h3>Watch &amp; Follow Along</h3>
                <p>Play the lesson video at your own comfortable pace and practice on your own smartphone!</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="explore-footer">
          <Link to="/languages" className="btn-secondary-link">
            🌐 Change Language ({currentLanguageObj.native})
          </Link>

          <Link to="/tutorials" className="btn-start-learning">
            <span>Proceed to Tutorial Selection</span>
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ExplorePage;
