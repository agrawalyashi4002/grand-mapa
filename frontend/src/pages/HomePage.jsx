import React from 'react';
import { Link } from 'react-router-dom';
import logoMain from '../assets/logo main.png';
import heroImg from '../assets/hero.png';
import { WhatsAppIcon, YouTubeIcon, PhoneIcon, GPayIcon } from '../components/AppLogos';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-container fade-in">
      {/* Hero Banner Section */}
      <section className="hero-card shadow-soft">
        <div className="hero-content">
          <div className="badge-pill">
            <span className="badge-icon">🌿</span>
            <span>Digital Literacy Platform for Seniors</span>
          </div>
          
          <h1 className="hero-title">
            Making Digital Life Easier for Every <span className="highlight-text">Grandparent</span>
          </h1>
          
          <p className="hero-description">
            Grand MAPA provides simple, step-by-step visual and audio tutorials tailored specifically for Indian senior citizens. Learn WhatsApp, Phone calling, Google Pay, and YouTube in your preferred regional language.
          </p>

          <div className="hero-action-buttons">
            <Link to="/explore" className="btn-primary-large">
              <span>Start Learning Now</span>
              <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              </svg>
            </Link>

            <Link to="/before-we-start" className="btn-intro-large">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                <polygon points="5 3 19 12 5 21 5 3"></polygon>
              </svg>
              <span>Before We Start</span>
            </Link>

            <Link to="/tutorials" className="btn-secondary-large">
              <span>Explore Tutorials</span>
            </Link>
          </div>
        </div>

        <div className="hero-illustration-wrapper">
          <div className="hero-image-frame">
            <img src={heroImg} alt="Grand MAPA Grandparents Illustration" className="hero-main-img" />
          </div>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="features-section">
        <div className="section-header text-center">
          <h2 className="section-title">Why Grandparents Love Grand MAPA</h2>
          <p className="section-subtitle">Designed with extra care, warmth, and high accessibility</p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon-wrapper pastel-purple">
              <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                <line x1="8" y1="21" x2="16" y2="21"></line>
                <line x1="12" y1="17" x2="12" y2="21"></line>
              </svg>
            </div>
            <h3 className="feature-title">Large & Readable UI</h3>
            <p className="feature-text">Extra-large touch targets, readable typography, and soft colors meant to protect senior eyes.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper pastel-blue">
              <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
                <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                <line x1="12" y1="19" x2="12" y2="23"></line>
                <line x1="8" y1="23" x2="16" y2="23"></line>
              </svg>
            </div>
            <h3 className="feature-title">8 Indian Languages</h3>
            <p className="feature-text">Audio guidance in Hindi, English, Punjabi, Rajasthani, Marathi, Telugu, Gujarati, and Bengali.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper pastel-green">
              <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
            </div>
            <h3 className="feature-title">Step-by-Step Lessons</h3>
            <p className="feature-text">16 essential lessons covering WhatsApp, Phone calling, Google Pay payments, and YouTube videos.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper pastel-pink">
              <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
            </div>
            <h3 className="feature-title">Safe & Free of Clutter</h3>
            <p className="feature-text">No mandatory login, no complicated popups, no ads, and no confusing technical jargon.</p>
          </div>
        </div>
      </section>

      {/* Direct Module Launcher */}
      <section className="quick-modules-section">
        <div className="section-header">
          <h2 className="section-title">What Would You Like to Learn Today?</h2>
          <p className="section-subtitle">Select any app icon below to start your lesson</p>
        </div>

        <div className="module-launch-grid">
          <Link to="/tutorials/whatsapp" className="launch-card whatsapp-card">
            <div className="launch-icon">
              <WhatsAppIcon size={38} />
            </div>
            <h3>WhatsApp</h3>
            <p>Chat, send photos & video call</p>
            <span className="launch-badge">5 Lessons</span>
          </Link>

          <Link to="/tutorials/phone" className="launch-card phone-card">
            <div className="launch-icon">
              <PhoneIcon size={36} />
            </div>
            <h3>Phone Calling</h3>
            <p>Dial, save & search contacts</p>
            <span className="launch-badge">3 Lessons</span>
          </Link>

          <Link to="/tutorials/gpay" className="launch-card gpay-card">
            <div className="launch-icon">
              <GPayIcon size={36} />
            </div>
            <h3>Google Pay</h3>
            <p>Send money & check balance</p>
            <span className="launch-badge">4 Lessons</span>
          </Link>

          <Link to="/tutorials/youtube" className="launch-card youtube-card">
            <div className="launch-icon">
              <YouTubeIcon size={36} />
            </div>
            <h3>YouTube</h3>
            <p>Voice search & full screen video</p>
            <span className="launch-badge">4 Lessons</span>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
