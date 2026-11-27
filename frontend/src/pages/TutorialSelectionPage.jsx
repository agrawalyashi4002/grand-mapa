import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchTutorials } from '../services/apiData';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppIcon, YouTubeIcon, PhoneIcon, GPayIcon } from '../components/AppLogos';
import LoadingAnimation from '../components/LoadingAnimation';
import './TutorialSelectionPage.css';

const TutorialSelectionPage = () => {
  const [tutorials, setTutorials] = useState([]);
  const [loading, setLoading] = useState(true);
  const { currentLanguageObj } = useLanguage();

  useEffect(() => {
    fetchTutorials().then(data => {
      setTutorials(data);
      setLoading(false);
    });
  }, []);

  const renderModuleIcon = (iconType) => {
    if (iconType === 'whatsapp') return <WhatsAppIcon size={40} />;
    if (iconType === 'youtube') return <YouTubeIcon size={38} />;
    if (iconType === 'phone') return <PhoneIcon size={38} />;
    if (iconType === 'gpay') return <GPayIcon size={38} />;
    return '▶️';
  };

  return (
    <div className="tutorial-selection-container fade-in">
      <div className="selection-header text-center">
        <div className="current-lang-pill">
          <span>Selected Language:</span>
          <strong>{currentLanguageObj.flag} {currentLanguageObj.native} ({currentLanguageObj.name})</strong>
          <Link to="/languages" className="change-lang-btn">Change</Link>
        </div>

        <h1 className="page-title">Choose What You Want to Learn</h1>
        <p className="page-subtitle">Tap on any app card below to see available step-by-step lessons.</p>
      </div>

      {/* Dedicated Introduction Feature Banner — Before We Start */}
      <div className="before-we-start-hero-banner shadow-soft">
        <div className="before-banner-icon-col">
          <div className="before-banner-icon-circle">🎬</div>
        </div>

        <div className="before-banner-info-col">
          <div className="before-badge-pill">
            <span>✨</span>
            <span>Recommended First Step</span>
          </div>
          <h2 className="before-banner-title">Before We Start</h2>
          <p className="before-banner-desc">
            New to Grand MAPA? Watch a short, gentle introduction video in your preferred language to learn how our lessons work before exploring the apps below.
          </p>
          <div className="before-banner-meta">
            <span className="meta-tag">🗣️ Audio in Hindi, English, Punjabi, Marathi &amp; Telugu</span>
            <span className="meta-divider">•</span>
            <span className="meta-tag">⏱️ 2–3 Minutes</span>
          </div>
        </div>

        <div className="before-banner-cta-col">
          <Link to="/before-we-start" className="btn-before-we-start-action">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
              <polygon points="5 3 19 12 5 21 5 3"></polygon>
            </svg>
            <span>Before We Start</span>
          </Link>
        </div>
      </div>

      {loading ? (
        <LoadingAnimation message="Loading tutorial lessons, please wait..." />
      ) : (
        <div className="tutorials-grid">
          {tutorials.map(tut => (
            <div key={tut._id || tut.id} className="tutorial-module-card shadow-soft">
              <div className="card-top-icon" style={{ backgroundColor: tut.bgColor || '#f0e6ff' }}>
                <span className="module-emoji">
                  {renderModuleIcon(tut.icon)}
                </span>
              </div>

              <div className="card-body">
                <h2 className="module-title">{tut.title}</h2>
                <p className="module-desc">{tut.description}</p>
                
                <div className="module-meta">
                  <span className="lesson-count-badge">
                    📚 {tut.lessons ? tut.lessons.length : 0} Lessons
                  </span>
                  <span className="audio-supported-badge">
                    🔊 Audio Supported
                  </span>
                </div>
              </div>

              <div className="card-footer">
                <Link to={`/tutorials/${tut.id || tut._id}`} className="btn-open-module">
                  <span>Start {tut.title}</span>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                    <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TutorialSelectionPage;
