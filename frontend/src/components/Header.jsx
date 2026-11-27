import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import logoMain from '../assets/logo main.png';
import { useLanguage } from '../context/LanguageContext';
import './Header.css';

const Header = () => {
  const { t } = useLanguage();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="app-header fade-in">
      <div className="header-card">
        <Link to="/" className="logo-container" aria-label="Grand MAPA Home">
          <img src={logoMain} alt="Grand MAPA Logo" className="header-logo" />
        </Link>

        <nav className="header-nav" aria-label="Main Navigation">
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>{t('home')}</Link>
          <Link to="/tutorials" className={`nav-link ${isActive('/tutorials') ? 'active' : ''}`}>{t('tutorials')}</Link>
          <Link to="/about" className={`nav-link ${isActive('/about') ? 'active' : ''}`}>{t('about')}</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
