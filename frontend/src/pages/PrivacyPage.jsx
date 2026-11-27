import React from 'react';
import './PrivacyPage.css';

const PrivacyPage = () => {
  return (
    <div className="privacy-container fade-in">
      <div className="privacy-card shadow-soft">
        <div className="privacy-header text-center">
          <div className="privacy-icon-circle">🛡️</div>
          <h1 className="privacy-title">Privacy Policy & Safety Disclaimer</h1>
          <p className="privacy-subtitle">Your privacy, safety, and security are our highest priorities at Grand MAPA.</p>
        </div>

        <div className="privacy-content">
          <section className="policy-section">
            <h2>1. Zero Personal Data Collection</h2>
            <p>
              Grand MAPA does not require user registration or account creation. We do not ask for or collect your name, phone number, email address, password, or financial information.
            </p>
          </section>

          <section className="policy-section">
            <h2>2. Safe Learning Environment</h2>
            <p>
              All video demonstrations and audio instructions provided on Grand MAPA are purely educational. We never request your OTPs, passwords, or bank PINs.
            </p>
          </section>

          <section className="policy-section">
            <h2>3. Local Storage for Preferences</h2>
            <p>
              We only use basic local browser storage (`localStorage`) on your device to remember your preferred language selection (e.g., Hindi, English, Punjabi). No tracking cookies are stored or shared.
            </p>
          </section>

          <section className="policy-section">
            <h2>4. Educational Disclaimer</h2>
            <p>
              Grand MAPA is an independent social impact educational platform. Application names and logos (such as WhatsApp, Google Pay, and YouTube) belong to their respective copyright holders and are referenced solely for instructional purposes.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPage;
