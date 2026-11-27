import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="app-footer-container fade-in">
      <div className="footer-card">
        <div className="footer-columns">
          {/* Column 1: About */}
          <Link to="/about" className="footer-col footer-col-link">
            <div className="footer-icon-circle">
              <svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="16" x2="12" y2="12"></line>
                <line x1="12" y1="8" x2="12.01" y2="8"></line>
              </svg>
            </div>
            <h3 className="footer-col-title">About</h3>
            <p className="footer-col-text">
              Grand MAPA empowers Indian grandparents to learn, connect, and embrace the digital world with confidence.
            </p>
          </Link>

          <span className="footer-col-divider"></span>

          {/* Column 2: Contact */}
          <div className="footer-col contact-col">
            <div className="footer-icon-circle">
              <svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
            </div>
            <h3 className="footer-col-title">Contact</h3>
            
            <div className="contact-list">
              {/* 1. Phone */}
              <a href="tel:+91XXXXXXXXXX" className="contact-item contact-link" aria-label="Call Grand MAPA at +91 XXXXXXXXXX">
                <div className="contact-small-icon">
                  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </div>
                <div className="contact-item-info">
                  <span className="contact-label">Phone</span>
                  <span className="contact-value">+91 XXXXXXXXXX</span>
                </div>
              </a>

              {/* 2. Email */}
              <a href="mailto:XYZ@gmail.com" className="contact-item contact-link" aria-label="Email Grand MAPA at XYZ@gmail.com">
                <div className="contact-small-icon">
                  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </div>
                <div className="contact-item-info">
                  <span className="contact-label">Email</span>
                  <span className="contact-value">XYZ@gmail.com</span>
                </div>
              </a>
            </div>
          </div>

          <span className="footer-col-divider"></span>

          {/* Column 3: FAQs */}
          <Link to="/faq" className="footer-col footer-col-link">
            <div className="footer-icon-circle">
              <svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                <line x1="12" y1="17" x2="12.01" y2="17"></line>
              </svg>
            </div>
            <h3 className="footer-col-title">FAQs</h3>
            <p className="footer-col-text">
              Find answers to common questions and get the help you need.
            </p>
          </Link>

          <span className="footer-col-divider"></span>

          {/* Column 4: Privacy Policy */}
          <Link to="/privacy" className="footer-col footer-col-link">
            <div className="footer-icon-circle">
              <svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                <rect x="10" y="11" width="4" height="4" rx="1"></rect>
              </svg>
            </div>
            <h3 className="footer-col-title">Privacy Policy</h3>
            <p className="footer-col-text">
              Read how we protect your privacy and keep your information safe.
            </p>
          </Link>
        </div>

        {/* Bottom copyright block */}
        <div className="footer-bottom">
          <div className="footer-bottom-divider"></div>
          <div className="footer-bottom-content">
            <span className="footer-leaf left-leaf">🌿</span>
            <div className="footer-bottom-text">
              <div className="footer-copyright">
                <span className="footer-heart">💜</span> © 2026 Grand MAPA <span className="footer-heart">💜</span>
              </div>
              <p className="footer-tagline">Designed to make digital technology simpler and safer for Indian senior citizens.</p>
            </div>
            <span className="footer-leaf right-leaf">🌿</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
