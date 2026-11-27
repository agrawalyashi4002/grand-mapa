import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useLanguage, LANGUAGES } from '../context/LanguageContext';
import LoadingAnimation from '../components/LoadingAnimation';
import {
  INTRO_MEDIA,
  getUnavailableVideoMessage
} from '../data/mediaMapping';
import './IntroVideoPage.css';

// Exact media configuration mapped from centralized mediaMapping
const INTRO_MEDIA_CONFIG = {
  en: {
    code: 'en',
    name: 'English',
    native: 'English',
    flag: '🇺🇸',
    videoUrl: INTRO_MEDIA.en.videoUrl,
    audioUrl: INTRO_MEDIA.en.audioUrl,
  },
  hi: {
    code: 'hi',
    name: 'Hindi',
    native: 'हिन्दी',
    flag: '🇮🇳',
    videoUrl: INTRO_MEDIA.hi.videoUrl,
    audioUrl: INTRO_MEDIA.hi.audioUrl,
  },
  pa: {
    code: 'pa',
    name: 'Punjabi',
    native: 'ਪੰਜਾਬੀ',
    flag: '🇮🇳',
    videoUrl: INTRO_MEDIA.pa.videoUrl,
    audioUrl: INTRO_MEDIA.pa.audioUrl,
  },
  mr: {
    code: 'mr',
    name: 'Marathi',
    native: 'मराठी',
    flag: '🇮🇳',
    videoUrl: INTRO_MEDIA.mr.videoUrl,
    audioUrl: INTRO_MEDIA.mr.audioUrl,
  },
  te: {
    code: 'te',
    name: 'Telugu',
    native: 'తెలుగు',
    flag: '🇮🇳',
    videoUrl: INTRO_MEDIA.te.videoUrl,
    audioUrl: INTRO_MEDIA.te.audioUrl,
  },
};

const IntroVideoPage = () => {
  const { langCode } = useParams();
  const navigate = useNavigate();
  const { setSelectedLanguage } = useLanguage();

  const currentConfig = INTRO_MEDIA_CONFIG[langCode];
  const requestedLangObj = LANGUAGES.find(l => l.code === langCode);

  const [isPlaying, setIsPlaying]         = useState(false);
  const [currentTime, setCurrentTime]     = useState(0);
  const [duration, setDuration]           = useState(0);
  const [isVideoLoading, setIsVideoLoading] = useState(true);
  const [playbackError, setPlaybackError] = useState(false);
  const [isFullscreen, setIsFullscreen]   = useState(false);
  const [showControls, setShowControls]   = useState(true);

  const videoRef           = useRef(null);
  const audioRef           = useRef(null);
  const containerRef       = useRef(null);
  const controlsTimeoutRef = useRef(null);
  const prevOrientationRef = useRef(null);

  // ─── Reset Inactivity Timer for Fullscreen Controls ──────────────────────
  const resetControlsTimeout = useCallback(() => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
      controlsTimeoutRef.current = null;
    }
    // Only auto-hide if in fullscreen AND actively playing
    if (isFullscreen && isPlaying) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 3200);
    }
  }, [isFullscreen, isPlaying]);

  useEffect(() => {
    if (isFullscreen) {
      if (isPlaying) {
        resetControlsTimeout();
      } else {
        setShowControls(true);
        if (controlsTimeoutRef.current) {
          clearTimeout(controlsTimeoutRef.current);
          controlsTimeoutRef.current = null;
        }
      }
    } else {
      setShowControls(true);
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
        controlsTimeoutRef.current = null;
      }
    }
    return () => {
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    };
  }, [isFullscreen, isPlaying, resetControlsTimeout]);

  // ─── Screen Orientation Lock & Restore (Mobile Fullscreen) ────────────────
  const lockLandscapeOrientation = async () => {
    try {
      if (window.screen?.orientation?.type) {
        prevOrientationRef.current = window.screen.orientation.type.startsWith('portrait') ? 'portrait' : 'landscape';
      } else {
        prevOrientationRef.current = window.innerHeight > window.innerWidth ? 'portrait' : 'landscape';
      }

      if (window.screen?.orientation?.lock) {
        await window.screen.orientation.lock('landscape').catch(err => {
          console.debug('[IntroOrientation] screen.orientation.lock not permitted or unsupported:', err?.message || err);
        });
      } else if (window.screen?.lockOrientation) {
        window.screen.lockOrientation('landscape');
      } else if (window.screen?.mozLockOrientation) {
        window.screen.mozLockOrientation('landscape');
      } else if (window.screen?.msLockOrientation) {
        window.screen.msLockOrientation('landscape');
      }
    } catch (err) {
      console.debug('[IntroOrientation] Lock attempt error:', err);
    }
  };

  const restoreOrientation = () => {
    try {
      if (window.screen?.orientation?.unlock) {
        window.screen.orientation.unlock();
      } else if (window.screen?.unlockOrientation) {
        window.screen.unlockOrientation();
      } else if (window.screen?.mozUnlockOrientation) {
        window.screen.mozUnlockOrientation();
      } else if (window.screen?.msUnlockOrientation) {
        window.screen.msUnlockOrientation();
      }
    } catch (err) {
      console.debug('[IntroOrientation] Restore error:', err);
    } finally {
      prevOrientationRef.current = null;
    }
  };

  // ─── Listen to Fullscreen Changes (ESC key, button, or gestures) ─────────
  useEffect(() => {
    const handleFullscreenChange = () => {
      const fsEl =
        document.fullscreenElement ||
        document.webkitFullscreenElement ||
        document.mozFullScreenElement ||
        document.msFullscreenElement;
      const isNowFs = Boolean(fsEl && (fsEl === containerRef.current || containerRef.current?.contains(fsEl)));
      setIsFullscreen(isNowFs);

      if (!isNowFs) {
        restoreOrientation();
        setShowControls(true);
      } else {
        setShowControls(true);
        resetControlsTimeout();
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange);
    document.addEventListener('MSFullscreenChange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('mozfullscreenchange', handleFullscreenChange);
      document.removeEventListener('MSFullscreenChange', handleFullscreenChange);
      restoreOrientation();
    };
  }, [resetControlsTimeout]);

  // ─── Initialize and sync audio track when language changes ─────────────────
  useEffect(() => {
    if (!currentConfig) return;

    // Reset playback states
    setIsPlaying(false);
    setCurrentTime(0);
    setPlaybackError(false);
    setIsVideoLoading(true);

    if (!audioRef.current) {
      audioRef.current = new Audio();
    } else {
      audioRef.current.pause();
    }

    audioRef.current.src = currentConfig.audioUrl;
    audioRef.current.preload = 'auto';

    // Synchronize UI language context
    setSelectedLanguage(currentConfig.code);

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
    };
  }, [langCode, currentConfig, setSelectedLanguage]);

  // ─── Cleanup on unmount ───────────────────────────────────────────────────
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
      if (videoRef.current) {
        videoRef.current.pause();
      }
    };
  }, []);

  // ─── Synchronized Play / Pause controls ───────────────────────────────────
  const startPlayback = useCallback(() => {
    if (!videoRef.current || !audioRef.current) return;

    const playPromise = videoRef.current.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          // Sync audio position to video before playing
          audioRef.current.currentTime = videoRef.current.currentTime;
          audioRef.current.play().catch(() => {/* Audio autoplay guard */});
        })
        .catch(err => {
          console.warn('Video playback interrupted or blocked:', err);
          setIsPlaying(false);
        });
    }
  }, []);

  const pausePlayback = useCallback(() => {
    if (videoRef.current) videoRef.current.pause();
    if (audioRef.current) audioRef.current.pause();
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pausePlayback();
    } else {
      startPlayback();
    }
  }, [isPlaying, pausePlayback, startPlayback]);

  // ─── Keyboard shortcut: Space toggles play/pause ─────────────────────────
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' && e.target.type !== 'range') return;
      if (e.target.tagName === 'TEXTAREA') return;

      if (e.code === 'Space' && (isFullscreen || document.activeElement === containerRef.current || containerRef.current?.contains(document.activeElement))) {
        e.preventDefault();
        togglePlay();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePlay, isFullscreen]);

  // ─── Synchronized Seek ────────────────────────────────────────────────────
  const handleSeek = (e) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (videoRef.current) videoRef.current.currentTime = newTime;
    if (audioRef.current) audioRef.current.currentTime = newTime;
    resetControlsTimeout();
  };

  // ─── Enter / Exit Full Screen ─────────────────────────────────────────────
  const enterFullscreen = async () => {
    const el = containerRef.current;
    if (!el) return;

    try {
      if (el.requestFullscreen) {
        await el.requestFullscreen();
      } else if (el.webkitRequestFullscreen) {
        await el.webkitRequestFullscreen();
      } else if (el.msRequestFullscreen) {
        await el.msRequestFullscreen();
      }
    } catch (err) {
      console.warn('[IntroVideo] Fullscreen request failed:', err);
    }

    await lockLandscapeOrientation();
    setShowControls(true);
    resetControlsTimeout();
  };

  const exitFullscreen = async () => {
    try {
      if (document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement) {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
          await document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
          await document.msExitFullscreen();
        }
      }
    } catch (err) {
      console.warn('[IntroVideo] Exit fullscreen failed:', err);
    }

    restoreOrientation();
    setShowControls(true);
  };

  // ─── Video Area Click / Tap Handler ──────────────────────────────────────
  const handleVideoAreaClick = (e) => {
    if (e.target.closest('.btn-control') || e.target.closest('.fullscreen-overlay-exit-btn') || e.target.closest('.video-scrubber-slider')) {
      return;
    }

    if (isFullscreen) {
      if (!showControls && isPlaying) {
        // First tap reveals controls
        setShowControls(true);
        resetControlsTimeout();
      } else {
        // Controls are already visible: tap toggles play/pause
        togglePlay();
        resetControlsTimeout();
      }
    } else {
      togglePlay();
    }
  };

  const formatTime = (secs) => {
    if (isNaN(secs) || secs < 0) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // ─── RENDER: Language NOT available for Introduction ──────────────────────
  if (!currentConfig) {
    const langName = requestedLangObj ? requestedLangObj.name : langCode;
    const langNative = requestedLangObj ? requestedLangObj.native : '';
    const langFlag = requestedLangObj ? requestedLangObj.flag : '🌐';

    return (
      <div className="intro-page-container fade-in">
        <div className="intro-unavailable-card shadow-soft text-center">
          <div className="unavailable-icon-circle">
            <span role="img" aria-label="Hourglass">⏳</span>
          </div>

          <span className="unavailable-badge">Introduction Video Notice</span>

          <h1 className="unavailable-title">
            {langFlag} {langNative} ({langName}) Introduction Video is Coming Soon
          </h1>

          <div className="unavailable-polite-box">
            <p className="unavailable-polite-text">
              {getUnavailableVideoMessage(langCode)}
            </p>
          </div>

          <p className="unavailable-desc">
            We are actively recording and preparing the introduction demonstration with native voice guidance for <strong>{langName}</strong>.
            <br />
            In the meantime, you can watch the introduction in another language below, or proceed directly to the tutorial lessons!
          </p>

          <div className="available-alternatives-box">
            <h3>Watch the introduction now in:</h3>
            <div className="alternatives-chip-grid">
              {Object.values(INTRO_MEDIA_CONFIG).map(avail => (
                <button
                  key={avail.code}
                  className="btn-alternative-chip"
                  onClick={() => navigate(`/before-we-start/watch/${avail.code}`)}
                >
                  <span className="chip-flag">{avail.flag}</span>
                  <span className="chip-native">{avail.native}</span>
                  <span className="chip-name">({avail.name})</span>
                </button>
              ))}
            </div>
          </div>

          <div className="unavailable-actions">
            <Link to="/before-we-start" className="btn-secondary-action">
              ← Choose Another Language
            </Link>
            <Link to="/tutorials" className="btn-primary-action">
              Proceed to Tutorials →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ─── RENDER: Video & Audio Available ──────────────────────────────────────
  return (
    <div className="intro-page-container fade-in">
      {/* Top Header & Breadcrumb Bar */}
      <div className="intro-header-bar shadow-soft">
        <Link to="/before-we-start" className="btn-back-link">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          </svg>
          <span>Change Introduction Language</span>
        </Link>

        <div className="intro-status-pill">
          <span>🎬 Before We Start</span>
          <span className="pill-dot">•</span>
          <span className="pill-lang">{currentConfig.flag} {currentConfig.native} ({currentConfig.name})</span>
        </div>
      </div>

      {/* Main Video & Guidance Grid */}
      <div className="intro-layout-grid">
        {/* Media Player Section */}
        <div className="intro-media-wrapper">
          <div className="intro-video-card shadow-medium" ref={containerRef}>
            <div
              className="video-viewport"
              onClick={handleVideoAreaClick}
              onMouseMove={resetControlsTimeout}
              onTouchStart={resetControlsTimeout}
            >
              <video
                ref={videoRef}
                src={currentConfig.videoUrl}
                className="main-intro-video"
                playsInline
                autoPlay={false}
                preload="metadata"
                onLoadedMetadata={() => {
                  setIsVideoLoading(false);
                  if (videoRef.current) {
                    setDuration(videoRef.current.duration || 0);
                  }
                }}
                onTimeUpdate={() => {
                  if (videoRef.current) {
                    const vt = videoRef.current.currentTime;
                    setCurrentTime(vt);
                    if (videoRef.current.duration) setDuration(videoRef.current.duration);

                    // Maintain tight synchronization with audio (correct if drift > 0.35s)
                    if (audioRef.current && Math.abs(audioRef.current.currentTime - vt) > 0.35) {
                      audioRef.current.currentTime = vt;
                    }
                  }
                }}
                onWaiting={() => {
                  // If video buffers, pause audio to prevent desync
                  if (audioRef.current && isPlaying) audioRef.current.pause();
                }}
                onPlaying={() => {
                  // When video resumes, resume audio
                  if (audioRef.current && isPlaying) audioRef.current.play().catch(() => {});
                }}
                onEnded={() => {
                  setIsPlaying(false);
                  if (audioRef.current) {
                    audioRef.current.pause();
                    audioRef.current.currentTime = 0;
                  }
                }}
                onError={() => {
                  setPlaybackError(true);
                  setIsVideoLoading(false);
                }}
              />

              {/* Overlay Play Button when Paused */}
              {!isPlaying && !isVideoLoading && !playbackError && (
                <div className="video-paused-overlay">
                  <div className="play-button-big">
                    <svg viewBox="0 0 24 24" width="48" height="48" fill="white">
                      <polygon points="5 3 19 12 5 21 5 3"></polygon>
                    </svg>
                  </div>
                  <span className="overlay-play-text">Click to Play Introduction</span>
                </div>
              )}

              {/* Dedicated Exit Fullscreen Overlay Button inside the Video at Bottom-Right */}
              {isFullscreen && (
                <button
                  type="button"
                  className={`fullscreen-overlay-exit-btn ${showControls || !isPlaying ? 'visible' : 'hidden'}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    exitFullscreen();
                  }}
                  aria-label="Exit Fullscreen"
                  title="Exit Fullscreen"
                >
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 14h6m0 0v6m0-6L3 21m17-7h-6m0 0v6m0-6l7 7M10 4v6m0 0H4m6 0L3 3m10 7h6m0 0V4m0 6l7-7"></path>
                  </svg>
                </button>
              )}

              {/* Loading Indicator */}
              {isVideoLoading && (
                <div className="video-loading-overlay">
                  <LoadingAnimation message="Loading Introduction Video..." />
                </div>
              )}

              {/* Error Message */}
              {playbackError && (
                <div className="video-error-overlay">
                  <span>⚠️ Unable to load video file. Please refresh the page.</span>
                </div>
              )}
            </div>

            {/* Timeline Scrub Bar */}
            <div className={`video-scrubber-track ${isFullscreen ? (showControls || !isPlaying ? 'fs-visible' : 'fs-hidden') : ''}`}>
              <input
                type="range"
                min="0"
                max={duration || 100}
                step="0.1"
                value={currentTime}
                onChange={handleSeek}
                className="video-scrubber-slider"
                aria-label="Seek Video Timeline"
              />
            </div>

            {/* Controls Bar */}
            <div className={`video-controls-panel ${isFullscreen ? (showControls || !isPlaying ? 'fs-visible' : 'fs-hidden') : ''}`}>
              <div className="panel-left">
                <button
                  className="btn-control play-btn"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                  title={isPlaying ? 'Pause' : 'Play'}
                >
                  {isPlaying ? (
                    <>
                      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                        <rect x="6" y="4" width="4" height="16" rx="1"></rect>
                        <rect x="14" y="4" width="4" height="16" rx="1"></rect>
                      </svg>
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                      </svg>
                      <span>Play Video</span>
                    </>
                  )}
                </button>

                <span className="timestamp-counter">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
              </div>

              <div className="panel-right">
                {!isFullscreen && (
                  <button
                    className="btn-control fullscreen-btn"
                    onClick={enterFullscreen}
                    aria-label="Full Screen"
                    title="Full Screen"
                  >
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
                    </svg>
                    <span>Full Screen</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Quick Language Switcher Bar */}
          <div className="quick-language-switch-bar shadow-soft">
            <span className="switch-label">Switch Voice Language:</span>
            <div className="switch-chips-row">
              {Object.values(INTRO_MEDIA_CONFIG).map(avail => {
                const isActive = avail.code === currentConfig.code;
                return (
                  <button
                    key={avail.code}
                    className={`lang-switch-chip ${isActive ? 'active' : ''}`}
                    onClick={() => {
                      if (!isActive) {
                        navigate(`/before-we-start/watch/${avail.code}`);
                      }
                    }}
                  >
                    <span>{avail.flag}</span>
                    <span>{avail.native}</span>
                    {isActive && <span className="chip-check">✓</span>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Guidance and Next Step Section */}
        <div className="intro-info-column">
          <div className="intro-details-card shadow-soft">
            <div className="card-badge-top">
              <span>🌟</span>
              <span>Orientation</span>
            </div>

            <h1 className="details-title">Before We Start</h1>
            <p className="details-subtitle">
              Welcome to Grand MAPA! In this introductory video, you will learn how each lesson is structured and how to practice comfortably on your phone.
            </p>

            <div className="senior-tips-box">
              <h3>Helpful Tips:</h3>
              <ul className="senior-tips-list">
                <li>
                  <strong>No Rush:</strong> You can pause or replay the video whenever you like.
                </li>
                <li>
                  <strong>Mother Tongue:</strong> The audio explanation is spoken in <strong>{currentConfig.native}</strong>.
                </li>
                <li>
                  <strong>Full Screen:</strong> Click the "Full Screen" button for a larger view of the phone screen.
                </li>
                <li>
                  <strong>Practice Along:</strong> Keep your smartphone nearby to try out what you see on screen.
                </li>
              </ul>
            </div>

            <div className="ready-next-card">
              <h4>Ready to begin your lessons?</h4>
              <p>When you finish watching, click the button below to choose what you'd like to learn.</p>
              <Link to="/tutorials" className="btn-proceed-tutorials">
                <span>Proceed to Tutorials</span>
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sticky-style Navigation Bar */}
      <div className="intro-bottom-nav-bar shadow-soft">
        <Link to="/before-we-start" className="btn-nav-return">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          </svg>
          <span>Choose Another Language</span>
        </Link>

        <Link to="/tutorials" className="btn-nav-continue">
          <span>Proceed to Tutorials</span>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          </svg>
        </Link>
      </div>
    </div>
  );
};

export default IntroVideoPage;
