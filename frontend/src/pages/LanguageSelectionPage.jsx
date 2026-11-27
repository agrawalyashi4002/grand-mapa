import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage, LANGUAGES } from '../context/LanguageContext';
import './LanguageSelectionPage.css';

const LanguageSelectionPage = () => {
  const { selectedLanguage, setSelectedLanguage } = useLanguage();
  const navigate = useNavigate();

  const handleSelect = (code) => {
    setSelectedLanguage(code);
    navigate(-1); // Return to previous page
  };

  return (
    <div className="language-selection-container fade-in">
      <div className="language-card shadow-soft">
        <div className="language-header text-center">
          <div className="header-icon-circle">🌐</div>
          <h1 className="title">Select Audio Language</h1>
          <p className="subtitle">
            Choose your preferred language. All tutorial audio explanations will play in your chosen language!
          </p>
        </div>

        <div className="language-grid-large">
          {LANGUAGES.map(lang => {
            const isSelected = selectedLanguage === lang.code;
            return (
              <button
                key={lang.code}
                className={`language-tile ${isSelected ? 'selected' : ''}`}
                onClick={() => handleSelect(lang.code)}
              >
                <div className="tile-flag">{lang.flag}</div>
                <div className="tile-info">
                  <span className="native-name">{lang.native}</span>
                  <span className="english-name">{lang.name}</span>
                </div>
                {isSelected && <span className="tile-check">✓ Active</span>}
              </button>
            );
          })}
        </div>

        <div className="language-card-footer text-center">
          <button className="btn-confirm-lang" onClick={() => navigate(-1)}>
            Confirm & Return to Learning
          </button>
        </div>
      </div>
    </div>
  );
};

export default LanguageSelectionPage;
