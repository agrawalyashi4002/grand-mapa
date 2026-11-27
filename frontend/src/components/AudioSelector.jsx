import React from 'react';
import './AudioSelector.css';

const LANGUAGES = [
  { code: 'en', name: 'English', native: 'English', flag: '🇺🇸' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', flag: '🇮🇳' },
  { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', flag: '🇮🇳' },
  { code: 'raj', name: 'Rajasthani', native: 'राजस्थानी', flag: '🇮🇳' },
  { code: 'mr', name: 'Marathi', native: 'मराठी', flag: '🇮🇳' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు', flag: '🇮🇳' },
  { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી', flag: '🇮🇳' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা', flag: '🇧🇩' }
];

const AudioSelector = ({ selectedLang, onSelectLanguage }) => {
  return (
    <div className="audio-selector-container fade-in">
      <div className="audio-selector-header">
        <div className="audio-icon-badge">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 18v-6a9 9 0 0 1 18 0v6"></path>
            <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path>
          </svg>
        </div>
        <div>
          <h4 className="selector-title">Select Audio Language</h4>
          <p className="selector-subtitle">Changing language changes audio track only. Video remains identical.</p>
        </div>
      </div>

      <div className="language-grid">
        {LANGUAGES.map((lang) => {
          const isSelected = selectedLang === lang.code;
          return (
            <button
              key={lang.code}
              className={`language-chip ${isSelected ? 'active' : ''}`}
              onClick={() => onSelectLanguage(lang.code)}
            >
              <span className="lang-play-icon">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                  <polygon points="5 3 19 12 5 21 5 3"></polygon>
                </svg>
              </span>
              <span className="lang-flag">{lang.flag}</span>
              <span className="lang-name">{lang.native}</span>
              {isSelected && <span className="lang-check">✓</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default AudioSelector;
