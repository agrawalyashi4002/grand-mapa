import React from 'react';
import QRCodePlaceholder from '../components/QRCodePlaceholder';
import logoMain from '../assets/logo main.png';
import './AboutPage.css';

const AboutPage = () => {
  return (
    <div className="about-container fade-in">
      <div className="about-card shadow-soft">
        <div className="about-header text-center">
          <div className="about-logo-wrapper">
            <img src={logoMain} alt="Grand MAPA" className="about-logo" />
          </div>
          <h1 className="about-title">About Grand MAPA</h1>
          <p className="about-subtitle">
            Empowering Indian senior citizens to bridge the digital divide with dignity, clarity, and native language support.
          </p>
        </div>

        {/* Mission & Vision Grid */}
        <div className="mission-grid">
          <div className="mission-box pastel-purple-bg">
            <div className="box-icon">🎯</div>
            <h2>Our Mission</h2>
            <p>
              To make digital technology accessible, friendly, and empowering for every Indian grandparent by eliminating complex interfaces, small fonts, and language barriers.
            </p>
          </div>

          <div className="mission-box pastel-blue-bg">
            <div className="box-icon">👁️</div>
            <h2>Our Vision</h2>
            <p>
              A digitally inclusive India where senior citizens confidently stay connected with family, manage routine digital transactions safely, and enjoy smartphone entertainment without fear or frustration.
            </p>
          </div>
        </div>

        {/* Why Grand MAPA */}
        <div className="why-section">
          <h2>Why We Built Grand MAPA</h2>
          <p>
            While smartphones are ubiquitous today, most applications and tutorials are created for younger tech-savvy audiences. They feature tiny text, complex menus, fast-paced videos, and English-only descriptions.
          </p>
          <p>
            Grand MAPA was designed from the ground up for elderly users. It features extra-large touch targets, warm pastel colors, minimal navigation clutter, video demonstrations, and multi-language audio narration in 8 Indian regional languages.
          </p>
        </div>

        {/* QR Code Section */}
        <div className="qr-section-wrapper">
          <QRCodePlaceholder />
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
