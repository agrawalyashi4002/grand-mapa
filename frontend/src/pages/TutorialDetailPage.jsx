import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchTutorialById } from '../services/apiData';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppIcon, YouTubeIcon, PhoneIcon, GPayIcon } from '../components/AppLogos';
import LoadingAnimation from '../components/LoadingAnimation';
import './TutorialDetailPage.css';

const TutorialDetailPage = () => {
  const { tutorialId } = useParams();
  const [tutorial, setTutorial] = useState(null);
  const { currentLanguageObj } = useLanguage();

  useEffect(() => {
    fetchTutorialById(tutorialId).then(data => {
      setTutorial(data);
    });
  }, [tutorialId]);

  if (!tutorial) {
    return (
      <div className="tutorial-detail-container fade-in">
        <LoadingAnimation message="Loading lessons, please wait a moment..." />
      </div>
    );
  }

  return (
    <div className="tutorial-detail-container fade-in">
      {/* Top Banner */}
      <div className="detail-header-card shadow-soft">
        <Link to="/tutorials" className="back-link">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          </svg>
          <span>Back to All Tutorials</span>
        </Link>

        <div className="detail-title-group">
          <div className="detail-icon-circle">
            {tutorial.icon === 'whatsapp' ? <WhatsAppIcon size={40} /> :
             tutorial.icon === 'phone'    ? <PhoneIcon size={40} /> :
             tutorial.icon === 'gpay'     ? <GPayIcon size={40} /> :
             tutorial.icon === 'youtube'  ? <YouTubeIcon size={40} /> :
             '▶️'}
          </div>
          <div>
            <h1 className="detail-title">{tutorial.title} Tutorials</h1>
            <p className="detail-desc">{tutorial.description}</p>
          </div>
        </div>

        <div className="detail-lang-bar">
          <span>🔊 Listening Audio Language:</span>
          <strong>{currentLanguageObj.flag} {currentLanguageObj.native} ({currentLanguageObj.name})</strong>
          <Link to="/languages" className="btn-small-lang">Change Language</Link>
        </div>
      </div>

      {/* Lessons List */}
      <div className="lessons-section">
        <h2 className="lessons-heading">Available Lessons ({tutorial.lessons?.length || 0})</h2>

        <div className="lessons-list">
          {tutorial.lessons?.map((les, index) => (
            <div key={les._id || les.id} className="lesson-item-card">
              <div className="lesson-number-circle">
                {index + 1}
              </div>

              <div className="lesson-item-info">
                <h3 className="lesson-item-title">{les.title}</h3>
                <p className="lesson-item-desc">{les.description}</p>
              </div>

              <Link to={`/lesson/${les._id || les.id}`} className="btn-start-lesson">
                <span>Start Lesson</span>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <polygon points="5 3 19 12 5 21 5 3"></polygon>
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TutorialDetailPage;
