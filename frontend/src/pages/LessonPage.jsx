import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { fetchLessonById } from '../services/apiData';
import { useLanguage } from '../context/LanguageContext';
import { getTutorialMedia } from '../data/mediaMapping';
import VideoPlayerPlaceholder from '../components/VideoPlayerPlaceholder';
import AudioSelector from '../components/AudioSelector';
import LoadingAnimation from '../components/LoadingAnimation';
import './LessonPage.css';

const LessonPage = () => {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const { selectedLanguage, setSelectedLanguage, currentLanguageObj, t, getAudioPath } = useLanguage();

  const [lessonData, setLessonData] = useState(null);
  const [isPlayingListenAudio, setIsPlayingListenAudio] = useState(false);

  // Standalone audio ref — used ONLY by the "Listen" button (no video)
  const listenAudioRef = useRef(null);

  // ─── Load lesson data ───────────────────────────────────────────────────────
  useEffect(() => {
    stopListenAudio();
    fetchLessonById(lessonId).then(data => {
      setLessonData(data);
    });
  }, [lessonId]);

  // ─── Clean up standalone listen audio on unmount ───────────────────────────
  useEffect(() => {
    return () => {
      stopListenAudio();
    };
  }, []);

  // ─── Stop standalone listen audio when language changes ───────────────────
  useEffect(() => {
    stopListenAudio();
  }, [selectedLanguage]);

  // ─── Helpers ───────────────────────────────────────────────────────────────
  const stopListenAudio = () => {
    if (listenAudioRef.current) {
      listenAudioRef.current.pause();
      listenAudioRef.current.currentTime = 0;
    }
    setIsPlayingListenAudio(false);
  };

  // ─── Resolve verified media from centralized media mapping ────────────────
  const mediaConfig = getTutorialMedia(lessonId, selectedLanguage);
  const activeVideoUrl = mediaConfig?.hasVideo ? mediaConfig.videoUrl : null;
  const activeAudioUrl = mediaConfig?.hasAudio ? mediaConfig.audioUrl : null;

  /**
   * "Listen" button — plays ONLY the MP3 audio track.
   * Does NOT start the video.
   */
  const toggleListenAudio = () => {
    if (isPlayingListenAudio) {
      stopListenAudio();
      return;
    }

    if (!activeAudioUrl) {
      console.info(`[LessonPage] Audio track not available yet in language '${selectedLanguage}' for lesson '${lessonId}'.`);
      return;
    }

    if (!listenAudioRef.current) {
      listenAudioRef.current = new Audio();
    }

    listenAudioRef.current.src = activeAudioUrl;
    listenAudioRef.current.onended = () => setIsPlayingListenAudio(false);
    listenAudioRef.current.onerror = () => {
      setIsPlayingListenAudio(false);
    };

    listenAudioRef.current
      .play()
      .then(() => setIsPlayingListenAudio(true))
      .catch(() => {
        setIsPlayingListenAudio(false);
      });
  };

  const handleLanguageSelect = (code) => {
    setSelectedLanguage(code);
    // Stop listen audio on language switch — video player will auto-update its track
    stopListenAudio();
  };

  // ─── Loading state ─────────────────────────────────────────────────────────
  if (!lessonData) {
    return <LoadingAnimation message="Loading lesson workspace..." />;
  }

  const { lesson, tutorial, videoURL } = lessonData;
  const currentLessonIndex = tutorial.lessons.findIndex(l => (l._id || l.id) === (lesson._id || lesson.id));
  const prevLesson = currentLessonIndex > 0 ? tutorial.lessons[currentLessonIndex - 1] : null;
  const nextLesson = currentLessonIndex < tutorial.lessons.length - 1 ? tutorial.lessons[currentLessonIndex + 1] : null;

  return (
    <div className="lesson-page-container fade-in">
      {/* Top Header & Breadcrumbs */}
      <div className="lesson-header-bar">
        <Link to={`/tutorials/${tutorial.id || tutorial._id}`} className="lesson-back-btn">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          </svg>
          <span>{t('back')} to {tutorial.title} Lessons</span>
        </Link>

        <div className="lesson-badge-info">
          <span>{tutorial.title} Module</span>
          <span className="dot-divider">•</span>
          <span>Lesson {currentLessonIndex >= 0 ? currentLessonIndex + 1 : 1} of {tutorial.lessons.length}</span>
        </div>
      </div>

      {/* Main Workspace Layout */}
      <div className="lesson-workspace-grid">
        {/* Left / Top: Video Player & Audio Selector */}
        <div className="media-section">
          {/*
            VideoPlayerPlaceholder receives verified videoUrl and audioUrl from mediaMapping.
            It handles synchronized video + audio playback internally,
            displays polite localized messages when video or audio is unavailable,
            and maintains strict mutual exclusion with standalone Listen audio.
          */}
          <VideoPlayerPlaceholder
            key={lessonId}
            videoUrl={activeVideoUrl}
            audioUrl={activeAudioUrl}
            hasVideo={Boolean(mediaConfig?.hasVideo)}
            hasAudio={Boolean(mediaConfig?.hasAudio)}
            duration={mediaConfig?.duration || 30}
            lessonTitle={lesson.title}
            lessonId={lessonId}
            selectedLang={selectedLanguage}
            onSelectLanguage={handleLanguageSelect}
            onBack={() => navigate(`/tutorials/${tutorial.id || tutorial._id}`)}
            shouldPause={isPlayingListenAudio}
            onVideoPlay={stopListenAudio}
          />

          <AudioSelector
            selectedLang={selectedLanguage}
            onSelectLanguage={handleLanguageSelect}
          />
        </div>

        {/* Right / Bottom: Lesson Instructions & Listen Button */}
        <div className="instructions-section">
          <div className="instruction-card shadow-soft">
            <h1 className="lesson-main-title">{lesson.title}</h1>
            <p className="lesson-main-desc">{lesson.description}</p>

            {/* Listen to Instructions Button — audio only, no video */}
            <div className="audio-instruction-box">
              <button
                className={`btn-listen-instruction ${isPlayingListenAudio ? 'playing' : ''}`}
                onClick={toggleListenAudio}
              >
                {isPlayingListenAudio ? (
                  <>
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                      <rect x="6" y="4" width="4" height="16" rx="1"></rect>
                      <rect x="14" y="4" width="4" height="16" rx="1"></rect>
                    </svg>
                    <span>{t('pause')} ({currentLanguageObj.native})</span>
                  </>
                ) : (
                  <>
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                      <polygon points="5 3 19 12 5 21 5 3"></polygon>
                    </svg>
                    <span>🔊 {t('listen')} ({currentLanguageObj.flag})</span>
                  </>
                )}
              </button>

              {isPlayingListenAudio && (
                <div className="playing-audio-bar">
                  <span className="live-dot"></span>
                  <span>Audio voice track playing in {currentLanguageObj.native} ({currentLanguageObj.name})</span>
                </div>
              )}
            </div>

            {/* Step Guidance */}
            <div className="step-guidance-box">
              <h3 className="guidance-title">Follow these easy steps:</h3>
              <ol className="guidance-steps-list">
                <li>Watch the demonstration video on the screen carefully.</li>
                <li>Ensure your phone is unlocked and open the <strong>{tutorial.title}</strong> app.</li>
                <li>Tap the buttons on your phone exactly as shown in the video.</li>
                <li>Listen to the voice guidance in <strong>{currentLanguageObj.native}</strong> for audio explanation.</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation Controls Bar */}
      <div className="lesson-nav-bar shadow-soft">
        {prevLesson ? (
          <Link to={`/lesson/${prevLesson._id || prevLesson.id}`} className="btn-nav-control prev">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            </svg>
            <span>{t('previous')}</span>
          </Link>
        ) : (
          <div className="nav-placeholder"></div>
        )}

        {nextLesson ? (
          <Link to={`/lesson/${nextLesson._id || nextLesson.id}`} className="btn-nav-control next">
            <span>{t('next')}</span>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            </svg>
          </Link>
        ) : (
          <button className="btn-nav-control complete" onClick={() => navigate('/completion')}>
            <span>{t('finish')}</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default LessonPage;
