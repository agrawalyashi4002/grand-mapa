// API & Fallback Static Data Service for Grand MAPA
// Serves live backend data when available, or client fallback content when offline.
import { getTutorialMedia } from '../data/mediaMapping';

const API_BASE = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_URL) || 'http://localhost:5000/api';

/**
 * OFFLINE / STANDALONE STATIC FALLBACK CONTENT
 * Clearly identified as client fallback data — never masqueraded as live database data.
 */
export const STATIC_TUTORIALS = [
  {
    _id: 'tut_whatsapp',
    id: 'whatsapp',
    title: 'WhatsApp',
    description: 'Learn how to chat, send photos, make video calls, and clean up space on WhatsApp.',
    icon: 'whatsapp',
    color: '#25D366',
    bgColor: '#e8f9f0',
    lessons: [
      { _id: 'les_wa_1', id: 'share-moments', title: 'Share Moments', description: 'Learn how to send beautiful photos and videos to your family and friends.', videoId: 'whatsapp_lesson_1' },
      { _id: 'les_wa_2', id: 'talk-to-grandchildren', title: 'Talk to Grandchildren', description: 'Learn how to send text messages and audio messages on WhatsApp.', videoId: 'whatsapp_lesson_2' },
      { _id: 'les_wa_3', id: 'call-someone', title: 'Call Someone', description: 'Learn how to make audio and video calls to stay connected with loved ones.', videoId: 'whatsapp_lesson_3' },
      { _id: 'les_wa_4', id: 'pass-it-on', title: 'Pass It On (Forward)', description: 'Learn how to forward helpful messages, photos, and news to others.', videoId: 'whatsapp_lesson_4' },
      { _id: 'les_wa_5', id: 'clean-up-storage', title: 'Clean Up Storage', description: 'Learn how to delete old photos and videos to free up phone memory.', videoId: 'whatsapp_lesson_5' }
    ]
  },
  {
    _id: 'tut_phone',
    id: 'phone',
    title: 'Phone Calling',
    description: 'Learn how to dial numbers, save contacts, and search for names effortlessly.',
    icon: 'phone',
    color: '#4285F4',
    bgColor: '#eef4fd',
    lessons: [
      { _id: 'les_ph_1', id: 'dial-number', title: 'Dial a Number', description: 'Learn how to type a phone number and make a direct voice call.', videoId: 'phone_lesson_1' },
      { _id: 'les_ph_2', id: 'save-number', title: 'Save a Number', description: 'Learn how to save new phone numbers into your phone contact list.', videoId: 'phone_lesson_2' },
      { _id: 'les_ph_3', id: 'search-contact', title: 'Search a Contact', description: 'Learn how to search for saved contacts using their names.', videoId: 'phone_lesson_3' }
    ]
  },
  {
    _id: 'tut_gpay',
    id: 'gpay',
    title: 'Google Pay',
    description: 'Learn how to send money safely, check bank balance, and verify payments.',
    icon: 'gpay',
    color: '#EA4335',
    bgColor: '#fdeee8',
    lessons: [
      { _id: 'les_gp_1', id: 'send-money', title: 'Send Money', description: 'Learn how to send money safely to friends, family, or local shops.', videoId: 'gpay_lesson_1' },
      { _id: 'les_gp_2', id: 'view-payment-history', title: 'View Payment History', description: 'Learn how to check your past payments and transactions easily.', videoId: 'gpay_lesson_2' },
      { _id: 'les_gp_3', id: 'check-bank-balance', title: 'Check Bank Balance', description: 'Learn how to see how much money is in your bank account safely.', videoId: 'gpay_lesson_3' },
      { _id: 'les_gp_4', id: 'verify-payments', title: 'Verify Payments', description: 'Learn how to confirm if your money was sent and received successfully.', videoId: 'gpay_lesson_4' }
    ]
  },
  {
    _id: 'tut_youtube',
    id: 'youtube',
    title: 'YouTube',
    description: 'Learn how to use voice search, adjust volume, change video quality, and play full screen.',
    icon: 'youtube',
    color: '#FF0000',
    bgColor: '#fdeef0',
    lessons: [
      { _id: 'les_yt_1', id: 'voice-search', title: 'Voice Search', description: 'Learn how to find your favorite songs and videos using your voice.', videoId: 'youtube_lesson_1' },
      { _id: 'les_yt_2', id: 'full-screen-video', title: 'Full Screen Video', description: 'Learn how to make the video occupy the full screen of your phone.', videoId: 'youtube_lesson_2' },
      { _id: 'les_yt_3', id: 'adjust-volume', title: 'Adjust Volume', description: 'Learn how to make the video audio louder or softer.', videoId: 'youtube_lesson_3' },
      { _id: 'les_yt_4', id: 'video-quality', title: 'Video Quality', description: 'Learn how to change the quality of the video to look clearer.', videoId: 'youtube_lesson_4' }
    ]
  }
];

export async function fetchTutorials() {
  try {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), 2500);
    const res = await fetch(`${API_BASE}/tutorials`, { signal: controller.signal });
    clearTimeout(id);
    if (!res.ok) throw new Error(`API request failed with status ${res.status}`);
    const data = await res.json();
    if (data && Array.isArray(data) && data.length > 0) {
      // Merge colors and icons from static tutorials for UI richness
      return data.map(t => {
        const staticMatch = STATIC_TUTORIALS.find(st => st.icon === t.icon || st.id === t.id);
        return {
          ...t,
          color: staticMatch ? staticMatch.color : '#7b2cbf',
          bgColor: staticMatch ? staticMatch.bgColor : '#f3e8ff'
        };
      });
    }
    console.info('Grand MAPA Client: Backend returned empty tutorials list. Using local fallback content.');
    return STATIC_TUTORIALS;
  } catch (err) {
    console.info('Grand MAPA Client: Backend unavailable. Operating in local fallback mode for tutorials.', err?.message || err);
    return STATIC_TUTORIALS;
  }
}

export async function fetchTutorialById(tutorialId) {
  try {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), 2500);
    const res = await fetch(`${API_BASE}/tutorials/${tutorialId}`, { signal: controller.signal });
    clearTimeout(id);
    if (res.ok) {
      const data = await res.json();
      if (data && data.tutorial) {
        const staticMatch = STATIC_TUTORIALS.find(st => st.icon === data.tutorial.icon || st.id === data.tutorial.id);
        return {
          ...data.tutorial,
          color: staticMatch ? staticMatch.color : '#7b2cbf',
          bgColor: staticMatch ? staticMatch.bgColor : '#f3e8ff',
          lessons: data.lessons || []
        };
      }
    }
    console.info(`Grand MAPA Client: Tutorial '${tutorialId}' fetch returned non-OK. Using local fallback content.`);
    const tutorials = await fetchTutorials();
    return tutorials.find(t => t.id === tutorialId || t._id === tutorialId) || STATIC_TUTORIALS[0];
  } catch (err) {
    console.info(`Grand MAPA Client: Backend unavailable for tutorial '${tutorialId}'. Using local fallback content.`, err?.message || err);
    const tutorials = await fetchTutorials();
    return tutorials.find(t => t.id === tutorialId || t._id === tutorialId) || STATIC_TUTORIALS[0];
  }
}

export async function fetchLessonById(lessonId) {
  try {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), 2500);
    const res = await fetch(`${API_BASE}/lessons/${lessonId}`, { signal: controller.signal });
    clearTimeout(id);
    if (res.ok) {
      const data = await res.json();
      if (data && data.lesson) {
        const tut = data.tutorial || STATIC_TUTORIALS[0];
        const staticMatch = STATIC_TUTORIALS.find(st => st.icon === tut.icon || st.id === tut.id);
        const mergedTut = {
          ...tut,
          color: staticMatch ? staticMatch.color : '#7b2cbf',
          bgColor: staticMatch ? staticMatch.bgColor : '#f3e8ff'
        };
        return {
          lesson: data.lesson,
          tutorial: mergedTut,
          videoURL: data.videoURL || `/assets/placeholders/videos/${data.lesson.videoId || 'whatsapp_lesson_1'}.mp4`,
          audioFiles: data.audioFiles || []
        };
      }
    }
  } catch (err) {
    console.info(`Grand MAPA Client: Backend unavailable for lesson '${lessonId}'. Using local fallback content.`, err?.message || err);
  }

  // Fallback to static tutorials
  for (const tut of STATIC_TUTORIALS) {
    const found = tut.lessons.find(l => l._id === lessonId || l.id === lessonId || l.videoId === lessonId);
    if (found) {
      const media = getTutorialMedia(found.id || found.videoId || found._id, 'hi');
      const resolvedVideoUrl = media?.videoUrl || `/assets/tutorials/videos/${found.videoId}.mp4`;
      return {
        lesson: found,
        tutorial: tut,
        videoURL: resolvedVideoUrl,
        audioFiles: [
          { languageCode: 'en', languageName: 'English' },
          { languageCode: 'hi', languageName: 'Hindi', audioURL: media?.audioUrl },
          { languageCode: 'pa', languageName: 'Punjabi' },
          { languageCode: 'raj', languageName: 'Rajasthani' },
          { languageCode: 'mr', languageName: 'Marathi' },
          { languageCode: 'te', languageName: 'Telugu' },
          { languageCode: 'gu', languageName: 'Gujarati' },
          { languageCode: 'bn', languageName: 'Bengali' }
        ]
      };
    }
  }

  // Default fallback if not found
  const firstLes = STATIC_TUTORIALS[0].lessons[0];
  const firstMedia = getTutorialMedia(firstLes.id || firstLes.videoId || firstLes._id, 'hi');
  return {
    lesson: firstLes,
    tutorial: STATIC_TUTORIALS[0],
    videoURL: firstMedia?.videoUrl || `/assets/tutorials/videos/${firstLes.videoId}.mp4`,
    audioFiles: []
  };
}

export async function fetchLanguages() {
  try {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), 2000);
    const res = await fetch(`${API_BASE}/languages`, { signal: controller.signal });
    clearTimeout(id);
    if (!res.ok) throw new Error(`Failed to fetch languages (status ${res.status})`);
    return await res.json();
  } catch (err) {
    console.info('Grand MAPA Client: Backend unavailable for languages. Using local language list.', err?.message || err);
    return [
      { languageCode: 'en', languageName: 'English' },
      { languageCode: 'hi', languageName: 'Hindi' },
      { languageCode: 'pa', languageName: 'Punjabi' },
      { languageCode: 'raj', languageName: 'Rajasthani' },
      { languageCode: 'mr', languageName: 'Marathi' },
      { languageCode: 'te', languageName: 'Telugu' },
      { languageCode: 'gu', languageName: 'Gujarati' },
      { languageCode: 'bn', languageName: 'Bengali' }
    ];
  }
}
