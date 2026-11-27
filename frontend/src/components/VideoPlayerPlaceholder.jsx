import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  getUnavailableVideoMessage,
  getUnavailableAudioMessage
} from '../data/mediaMapping';
import './VideoPlayerPlaceholder.css';

/**
 * Senior-Friendly Synchronized Video & Audio Player
 * ==================================================
 * Plays silent MP4 demonstration video synchronized with MP3 localized voice guidance.
 * Conforms to Grand MAPA requirements:
 * - Section D: Synchronized video and audio playback, drift correction, pause/seek/buffer sync.
 * - Section E: Polite localized unavailable-video message when video is not present.
 * - Section F: Polite missing-audio notification without blocking video playback.
 */
const VideoPlayerPlaceholder = ({
  videoUrl,
  audioUrl,
  hasVideo = true,
  hasAudio = true,
  duration = 30,
  lessonTitle = 'Lesson Video',
  lessonId,
  selectedLang = 'hi',
  onSelectLanguage,
  onBack,
  shouldPause = false,
  onVideoPlay,
}) => {
  const [isPlaying, setIsPlaying]         = useState(false);
  const [currentTime, setCurrentTime]     = useState(0);
  const [videoDuration, setVideoDuration] = useState(duration || 30);
  const [hasVideoError, setHasVideoError] = useState(false);
  const [hasAudioError, setHasAudioError] = useState(false);
  const [isFullscreen, setIsFullscreen]   = useState(false);
  const [showControls, setShowControls]   = useState(true);

  const videoRef           = useRef(null);
  const audioRef           = useRef(null);
  const containerRef       = useRef(null);
  const controlsTimeoutRef = useRef(null);
  const prevOrientationRef = useRef(null);
  const prevLessonIdRef    = useRef(lessonId);
  const prevLangRef        = useRef(selectedLang);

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
          console.debug('[Orientation] screen.orientation.lock not permitted or unsupported:', err?.message || err);
        });
      } else if (window.screen?.lockOrientation) {
        window.screen.lockOrientation('landscape');
      } else if (window.screen?.mozLockOrientation) {
        window.screen.mozLockOrientation('landscape');
      } else if (window.screen?.msLockOrientation) {
        window.screen.msLockOrientation('landscape');
      }
    } catch (err) {
      console.debug('[Orientation] Lock attempt error:', err);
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
      console.debug('[Orientation] Restore error:', err);
    } finally {
      prevOrientationRef.current = null;
    }
  };

  // ─── Listen to Fullscreen Changes (ESC key, gestures, or buttons) ─────────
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
        // Exited fullscreen (via ESC key, Exit button, or browser gesture)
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

  // ─── Reset state when lesson changes ──────────────────────────────────────
  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setHasVideoError(false);
    setHasAudioError(false);

    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.pause();
    }
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.pause();
    }
  }, [lessonId]);

  // ─── Build / Update HTML5 Audio Track ─────────────────────────────────────
  useEffect(() => {
    if (!hasAudio || !audioUrl) {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
      return;
    }

    if (!audioRef.current) {
      audioRef.current = new Audio();
    }

    const wasPlaying = isPlaying;
    audioRef.current.pause();
    audioRef.current.src = audioUrl;
    audioRef.current.preload = 'auto';

    audioRef.current.onerror = () => {
      console.warn(`[AudioPlayer] Audio track failed to load for ${audioUrl}`);
      setHasAudioError(true);
    };

    // ONLY resume if user changed language on the SAME lesson while it was actively playing!
    // NEVER resume if lesson changed or if newly mounted!
    const isSameLesson = prevLessonIdRef.current === lessonId;
    const isLangSwitch = prevLangRef.current !== selectedLang;
    prevLessonIdRef.current = lessonId;
    prevLangRef.current = selectedLang;

    if (wasPlaying && isSameLesson && isLangSwitch) {
      const targetTime = videoRef.current ? videoRef.current.currentTime : currentTime;
      const syncAndPlay = () => {
        if (audioRef.current) {
          audioRef.current.currentTime = targetTime;
          audioRef.current.play().catch(() => {});
        }
      };
      if (audioRef.current.readyState >= 1) {
        syncAndPlay();
      } else {
        audioRef.current.addEventListener('loadedmetadata', syncAndPlay, { once: true });
      }
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [audioUrl, hasAudio, selectedLang, lessonId]);

  // ─── Cleanup on unmount ───────────────────────────────────────────────────
  useEffect(() => {
    return () => {
      if (videoRef.current) {
        videoRef.current.pause();
      }
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
    };
  }, []);

  // ─── External pause trigger (e.g. standalone Listen button clicked) ───────
  useEffect(() => {
    if (shouldPause && isPlaying) {
      pauseBoth();
    }
  }, [shouldPause, isPlaying]);

  // ─── Play / Pause helpers ─────────────────────────────────────────────────
  const startBoth = useCallback(() => {
    if (onVideoPlay) {
      onVideoPlay();
    }

    // 1. Play video
    if (videoRef.current && !hasVideoError) {
      videoRef.current.play().catch(err => {
        console.warn('[VideoPlayer] Play interrupted or blocked:', err);
        setHasVideoError(true);
      });
    }

    // 2. Play synchronized audio
    if (hasAudio && !hasAudioError && audioRef.current && audioUrl) {
      if (videoRef.current) {
        audioRef.current.currentTime = videoRef.current.currentTime;
      } else {
        audioRef.current.currentTime = currentTime;
      }
      audioRef.current.play().catch(err => {
        console.warn('[AudioPlayer] Audio playback prevented:', err);
      });
    }

    setIsPlaying(true);
  }, [hasVideoError, hasAudio, hasAudioError, audioUrl, currentTime, onVideoPlay]);

  const pauseBoth = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pauseBoth();
    } else {
      startBoth();
    }
  }, [isPlaying, pauseBoth, startBoth]);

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

  // ─── Seek both video and audio together ───────────────────────────────────
  const handleSeek = (e) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (videoRef.current) {
      videoRef.current.currentTime = newTime;
    }
    if (hasAudio && audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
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
      console.warn('[VideoPlayer] Fullscreen request failed:', err);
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
      console.warn('[VideoPlayer] Exit fullscreen failed:', err);
    }

    restoreOrientation();
    setShowControls(true);
  };

  // ─── Video Area Click / Tap Handler ──────────────────────────────────────
  const handleVideoAreaClick = (e) => {
    // If clicking on an interactive control button or slider, let its own handler handle it
    if (e.target.closest('.control-btn') || e.target.closest('.fullscreen-overlay-exit-btn') || e.target.closest('.video-scrubber')) {
      return;
    }

    if (isFullscreen) {
      if (!showControls && isPlaying) {
        // First tap while controls are hidden reveals controls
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
    if (!secs || isNaN(secs)) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // ─── Missing Video View (Prompt 4, Section E) ──────────────────────────────
  if (!hasVideo || !videoUrl || hasVideoError) {
    return (
      <div className="video-player-container fade-in" ref={containerRef}>
        <div className="video-unavailable-card shadow-medium">
          <div className="unavailable-illustration">
            <span className="unavailable-icon">📺</span>
            <span className="unavailable-badge">Coming Soon</span>
          </div>

          <h3 className="unavailable-title">{lessonTitle}</h3>
          
          <div className="unavailable-message-box">
            <p className="unavailable-message-text">
              {getUnavailableVideoMessage(selectedLang)}
            </p>
          </div>

          {/* If the current language has no video, offer 1-click switch to Hindi */}
          {selectedLang !== 'hi' && onSelectLanguage && (
            <div className="available-language-hint">
              <p className="hint-text">
                ✨ This lesson video is currently available with full voice guidance in <strong>हिन्दी (Hindi)</strong>.
              </p>
              <button
                type="button"
                className="btn-switch-hint-lang"
                onClick={() => onSelectLanguage('hi')}
              >
                🇮🇳 Watch in हिन्दी (Hindi)
              </button>
            </div>
          )}

          <div className="unavailable-actions">
            {onBack ? (
              <button type="button" className="btn-unavailable-back" onClick={onBack}>
                ← Back to Lessons
              </button>
            ) : (
              <Link to="/tutorials" className="btn-unavailable-back">
                ← Back to Lessons
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ─── Main Video Player with Synchronized Audio ────────────────────────────
  return (
    <div className="video-player-container fade-in" ref={containerRef}>
      {/* Missing Audio Notification (Prompt 4, Section F) */}
      {(!hasAudio || !audioUrl || hasAudioError) && (
        <div className="audio-unavailable-banner fade-in">
          <span className="banner-icon">ℹ️</span>
          <span className="banner-text">
            {getUnavailableAudioMessage(selectedLang)}
          </span>
        </div>
      )}

      <div className="video-card shadow-medium">
        <div
          className="video-wrapper"
          onClick={handleVideoAreaClick}
          onMouseMove={resetControlsTimeout}
          onTouchStart={resetControlsTimeout}
        >
          {/* Real Silent Demonstration Video */}
          <video
            ref={videoRef}
            src={videoUrl}
            className="main-video-element"
            playsInline
            autoPlay={false}
            preload="metadata"
            onPlay={() => {
              setIsPlaying(true);
              if (onVideoPlay) onVideoPlay();
              if (hasAudio && !hasAudioError && audioRef.current && audioUrl) {
                if (videoRef.current) {
                  audioRef.current.currentTime = videoRef.current.currentTime;
                }
                audioRef.current.play().catch(() => {});
              }
            }}
            onPause={() => {
              setIsPlaying(false);
              if (audioRef.current) audioRef.current.pause();
            }}
            onWaiting={() => {
              // Video is buffering — pause audio so they stay synchronized
              if (audioRef.current) audioRef.current.pause();
            }}
            onPlaying={() => {
              // Video resumed after buffering — resume audio
              if (isPlaying && hasAudio && audioRef.current) {
                audioRef.current.play().catch(() => {});
              }
            }}
            onLoadedMetadata={() => {
              if (videoRef.current) {
                setVideoDuration(videoRef.current.duration || duration || 30);
              }
            }}
            onTimeUpdate={() => {
              if (videoRef.current) {
                const vt = videoRef.current.currentTime;
                setCurrentTime(vt);
                setVideoDuration(videoRef.current.duration || duration || 30);

                // Correct audio drift if off by more than 0.3s
                if (hasAudio && audioRef.current && Math.abs(audioRef.current.currentTime - vt) > 0.3) {
                  audioRef.current.currentTime = vt;
                }
              }
            }}
            onEnded={() => {
              // Video ended: immediately pause and reset audio (no trailing audio)
              setIsPlaying(false);
              if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current.currentTime = 0;
              }
            }}
            onError={() => {
              console.warn('[VideoPlayer] Video failed to load:', videoUrl);
              setHasVideoError(true);
            }}
          />

          {/* Pause Overlay Play Button */}
          {!isPlaying && (
            <div className="video-paused-overlay">
              <div className="play-button-large">
                <svg viewBox="0 0 24 24" width="48" height="48" fill="white">
                  <polygon points="5 3 19 12 5 21 5 3"></polygon>
                </svg>
              </div>
              <h4 className="placeholder-title">{lessonTitle}</h4>
              <span className="placeholder-badge">▶ Click to Watch Video Lesson</span>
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
        </div>

        {/* Scrub Timeline Bar */}
        <div className={`video-timeline-bar ${isFullscreen ? (showControls || !isPlaying ? 'fs-visible' : 'fs-hidden') : ''}`}>
          <input
            type="range"
            min="0"
            max={videoDuration || 30}
            step="0.1"
            value={currentTime}
            onChange={handleSeek}
            className="video-scrubber"
            aria-label="Seek video position"
          />
        </div>

        {/* Controls Bar */}
        <div className={`video-controls-bar ${isFullscreen ? (showControls || !isPlaying ? 'fs-visible' : 'fs-hidden') : ''}`}>
          <div className="left-controls">
            <button
              className="control-btn play-btn"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause Video' : 'Play Video'}
              title={isPlaying ? 'Pause Video' : 'Play Video'}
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

            <span className="video-time-display">
              {formatTime(currentTime)} / {formatTime(videoDuration)}
            </span>
          </div>

          <div className="right-controls">
            {!isFullscreen && (
              <button
                className="control-btn fullscreen-btn"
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
    </div>
  );
};

export default VideoPlayerPlaceholder;
