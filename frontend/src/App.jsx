import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';

import Header from './components/Header';
import Footer from './components/Footer';

import HomePage               from './pages/HomePage';
import ExplorePage            from './pages/ExplorePage';
import TutorialSelectionPage  from './pages/TutorialSelectionPage';
import TutorialDetailPage     from './pages/TutorialDetailPage';
import LanguageSelectionPage  from './pages/LanguageSelectionPage';
import LessonPage             from './pages/LessonPage';
import CompletionPage         from './pages/CompletionPage';
import FAQPage                from './pages/FAQPage';
import AboutPage              from './pages/AboutPage';
import PrivacyPage            from './pages/PrivacyPage';
import IntroLanguageSelectionPage from './pages/IntroLanguageSelectionPage';
import IntroVideoPage         from './pages/IntroVideoPage';
import ErrorBoundary          from './components/ErrorBoundary';

import './App.css';

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <div className="app-shell">
          <Header />
          <main className="app-main">
            <ErrorBoundary>
              <Routes>
                {/* Landing & Intro */}
                <Route path="/"             element={<HomePage />} />
                <Route path="/explore"      element={<ExplorePage />} />

                {/* Before We Start flow */}
                <Route path="/before-we-start"                  element={<IntroLanguageSelectionPage />} />
                <Route path="/before-we-start/watch/:langCode"  element={<IntroVideoPage />} />

                {/* Tutorial flow */}
                <Route path="/tutorials"              element={<TutorialSelectionPage />} />
                <Route path="/tutorials/:tutorialId"  element={<TutorialDetailPage />} />
                <Route path="/languages"              element={<LanguageSelectionPage />} />
                <Route path="/lesson/:lessonId"       element={<LessonPage />} />
                <Route path="/completion"             element={<CompletionPage />} />

                {/* Information pages */}
                <Route path="/faq"     element={<FAQPage />} />
                <Route path="/about"   element={<AboutPage />} />
                <Route path="/privacy" element={<PrivacyPage />} />

                {/* 404 fallback */}
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </ErrorBoundary>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}

/* Inline 404 — keeps things simple without an extra file */
function NotFoundPage() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh',
      gap: '1.5rem',
      textAlign: 'center',
      padding: '2rem',
    }}>
      <div style={{ fontSize: '5rem' }}>🔍</div>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#1a103c' }}>
        Page Not Found
      </h1>
      <p style={{ fontSize: '1.2rem', color: '#666680', maxWidth: 500 }}>
        Sorry, the page you are looking for does not exist. Let's take you back home!
      </p>
      <a
        href="/"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.6rem',
          background: 'linear-gradient(135deg, #7b2cbf 0%, #5a189a 100%)',
          color: '#fff',
          fontWeight: 700,
          fontSize: '1.15rem',
          padding: '1rem 2rem',
          borderRadius: '50px',
          textDecoration: 'none',
        }}
      >
        Go to Home Page
      </a>
    </div>
  );
}

export default App;
