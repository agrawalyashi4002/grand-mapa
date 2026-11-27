/**
 * Grand MAPA - Centralized Media Mapping Service
 * ==============================================
 * Maps all 16 regular tutorial lessons across 4 categories and the introduction section
 * to verified silent MP4 video assets and synchronized MP3 audio assets.
 *
 * Media Assets Structure:
 * - Silent MP4 video files: /assets/tutorials/videos/
 * - Synchronized MP3 audio files: /assets/tutorials/audio/
 * - Introduction media assets: /assets/tutorials/videos/ & /assets/tutorials/audio/
 *
 * All 8 supported languages:
 * en = English, hi = Hindi, pa = Punjabi, raj = Rajasthani,
 * mr = Marathi, te = Telugu, gu = Gujarati, bn = Bengali.
 */

export const SUPPORTED_LANGUAGES = [
  { code: 'en',  name: 'English',    native: 'English',      flag: '🇺🇸' },
  { code: 'hi',  name: 'Hindi',      native: 'हिन्दी',        flag: '🇮🇳' },
  { code: 'pa',  name: 'Punjabi',    native: 'ਪੰਜਾਬੀ',        flag: '🇮🇳' },
  { code: 'raj', name: 'Rajasthani', native: 'राजस्थानी',     flag: '🇮🇳' },
  { code: 'mr',  name: 'Marathi',    native: 'मराठी',          flag: '🇮🇳' },
  { code: 'te',  name: 'Telugu',     native: 'తెలుగు',         flag: '🇮🇳' },
  { code: 'gu',  name: 'Gujarati',   native: 'ગુજરાતી',        flag: '🇮🇳' },
  { code: 'bn',  name: 'Bengali',    native: 'বাংলা',          flag: '🇧🇩' }
];

// ─── MEDIA BASE URL (Cloudflare R2 / CDN Delivery with Local Fallback) ───────
// In production, media is delivered from Cloudflare R2 or a custom CDN domain.
// In local development (when VITE_MEDIA_BASE_URL is absent/empty), defaults to '/assets'.
const rawBaseUrl = typeof import.meta !== 'undefined' && import.meta.env?.VITE_MEDIA_BASE_URL;
export const MEDIA_BASE_URL = (rawBaseUrl && rawBaseUrl.trim())
  ? rawBaseUrl.trim().replace(/\/+$/, '')
  : '/assets';

/**
 * Resolves a media asset path against MEDIA_BASE_URL.
 * Preserves subpath structure (/tutorials/videos/... and /tutorials/audio/...).
 */
export function resolveMediaUrl(subpath) {
  if (!subpath) return null;
  const cleanSubpath = subpath.startsWith('/') ? subpath : `/${subpath}`;
  return `${MEDIA_BASE_URL}${cleanSubpath}`;
}


// Polite Missing Video Messages (Prompt 4, Section E)
export const UNAVAILABLE_VIDEO_MESSAGES = {
  en: "We're sorry! This video is currently unavailable. We're working to make it available soon. Thank you for your patience.",
  hi: "हमें खेद है! यह वीडियो अभी उपलब्ध नहीं है। हम इसे जल्द ही उपलब्ध कराने का प्रयास कर रहे हैं। आपके धैर्य के लिए धन्यवाद।",
  pa: "ਸਾਨੂੰ ਅਫ਼ਸੋਸ ਹੈ! ਇਹ ਵੀਡੀਓ ਇਸ ਸਮੇਂ ਉਪਲਬਧ ਨਹੀਂ ਹੈ। ਅਸੀਂ ਇਸਨੂੰ ਜਲਦੀ ਹੀ ਉਪਲਬਧ ਕਰਾਉਣ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰ ਰਹੇ ਹਾਂ। ਤੁਹਾਡੇ ਸਬਰ ਲਈ ਧੰਨਵਾਦ।",
  raj: "म्हानै खेद है! यो वीडियो हाल उपलब्ध कोनी है। म्हे इने बेगो ई उपलब्ध करावण रो जतन कर रिया हां। आपरे धीरज सारु घणो मान।",
  mr: "आम्हाला दिलगीर आहोत! हा व्हिडिओ सध्या उपलब्ध नाही. आम्ही तो लवकरच उपलब्ध करून देण्याचा प्रयत्न करत आहोत. तुमच्या संयमाबद्दल धन्यवाद.",
  te: "క్షమించండి! ఈ వీడియో ప్రస్తుతం అందుబాటులో లేదు. మేము దీన్ని త్వరలోనే అందుబాటులోకి తీసుకురావడానికి ప్రయత్నిస్తున్నాము. మీ ఓపికకు ధన్యవాదాలు.",
  gu: "અમને દિલગીરી છે! આ વિડિઓ હાલમાં ઉપલબ્ધ નથી. અમે તેને ટૂંક સમયમાં ઉપલબ્ધ કરાવવાનો પ્રયાસ કરી રહ્યા છીએ. તમારી ધીરજ બદલ આભાર.",
  bn: "আমরা আন্তরিকভাবে দুঃখিত! এই ভিডিওটি বর্তমানে উপলব্ধ নয়। আমরা শীঘ্রই এটি উপলব্ধ করার চেষ্টা করছি। আপনার ধৈর্যের জন্য ধন্যবাদ।"
};

// Polite Missing Audio Notifications (Prompt 4, Section F)
export const UNAVAILABLE_AUDIO_MESSAGES = {
  en: "Audio voice guidance for this lesson is currently being prepared. The video will continue playing silently.",
  hi: "इस पाठ के लिए ऑडियो मार्गदर्शन तैयार किया जा रहा है। वीडियो बिना आवाज़ के चलता रहेगा।",
  pa: "ਇਸ ਪਾਠ ਲਈ ਆਡੀਓ ਮਾਰਗਦਰਸ਼ਨ ਤਿਆਰ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ। ਵੀਡੀਓ ਬਿਨਾਂ ਆਵਾਜ਼ ਦੇ ਚਲਦਾ ਰਹੇਗਾ।",
  raj: "ई पाठ सारु आडियो जल्द त्यार व्हैला। वीडियो बिना आवाज चालतो रैवेला।",
  mr: "या धड्यासाठी ऑडिओ मार्गदर्शन तयार केले जात आहे. व्हिडिओ आवाजाशिवाय सुरू राहील.",
  te: "ఈ పాఠం కోసం ఆడియో మార్గదర్శకత్వం సిద్ధం చేయబడుతోంది. వీడియో నిశ్శబ్దంగా కొనసాగుతుంది.",
  gu: "આ પાઠ માટે ઑડિઓ માર્ગદર્શન તૈયાર કરવામાં આવી રહ્યું છે. વિડિઓ અવાજ વિના ચાલુ રહેશે.",
  bn: "এই পাঠের জন্য অডিও নির্দেশিকা তৈরি করা হচ্ছে। ভিডিওটি নিঃশব্দে চলতে থাকবে।"
};

// ─── 1. INTRODUCTION MEDIA CONFIGURATION (Before We Start) ───────────────────
export const INTRO_MEDIA = {
  en: {
    languageCode: 'en',
    languageName: 'English',
    nativeName: 'English',
    flag: '🇺🇸',
    hasVideo: true,
    hasAudio: true,
    videoUrl: resolveMediaUrl('/tutorials/videos/intro_before_we_start_en_video_silent.mp4'),
    audioUrl: resolveMediaUrl('/tutorials/audio/intro_before_we_start_en_audio.mp3'),
    duration: 412,
    topic: 'Introduction',
    title: 'Before We Start'
  },
  hi: {
    languageCode: 'hi',
    languageName: 'Hindi',
    nativeName: 'हिन्दी',
    flag: '🇮🇳',
    hasVideo: true,
    hasAudio: true,
    videoUrl: resolveMediaUrl('/tutorials/videos/intro_before_we_start_hi_video_silent.mp4'),
    audioUrl: resolveMediaUrl('/tutorials/audio/intro_before_we_start_hi_audio.mp3'),
    duration: 412,
    topic: 'Introduction',
    title: 'शुरू करने से पहले'
  },
  mr: {
    languageCode: 'mr',
    languageName: 'Marathi',
    nativeName: 'मराठी',
    flag: '🇮🇳',
    hasVideo: true,
    hasAudio: true,
    videoUrl: resolveMediaUrl('/tutorials/videos/intro_before_we_start_mr_video_silent.mp4'),
    audioUrl: resolveMediaUrl('/tutorials/audio/intro_before_we_start_mr_audio.mp3'),
    duration: 412,
    topic: 'Introduction',
    title: 'सुरू करण्यापूर्वी'
  },
  pa: {
    languageCode: 'pa',
    languageName: 'Punjabi',
    nativeName: 'ਪੰਜਾਬੀ',
    flag: '🇮🇳',
    hasVideo: true,
    hasAudio: true,
    videoUrl: resolveMediaUrl('/tutorials/videos/intro_before_we_start_pa_video_silent.mp4'),
    audioUrl: resolveMediaUrl('/tutorials/audio/intro_before_we_start_pa_audio.mp3'),
    duration: 412,
    topic: 'Introduction',
    title: 'ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ'
  },
  te: {
    languageCode: 'te',
    languageName: 'Telugu',
    nativeName: 'తెలుగు',
    flag: '🇮🇳',
    hasVideo: true,
    hasAudio: true,
    videoUrl: resolveMediaUrl('/tutorials/videos/intro_before_we_start_te_video_silent.mp4'),
    audioUrl: resolveMediaUrl('/tutorials/audio/intro_before_we_start_te_audio.mp3'),
    duration: 412,
    topic: 'Introduction',
    title: 'మనం ప్రారంభించడానికి ముందు'
  },
  raj: {
    languageCode: 'raj',
    languageName: 'Rajasthani',
    nativeName: 'राजस्थानी',
    flag: '🇮🇳',
    hasVideo: false,
    hasAudio: false,
    videoUrl: null,
    audioUrl: null,
    duration: 0,
    topic: 'Introduction',
    title: 'शुरू करबा सूं पैली'
  },
  gu: {
    languageCode: 'gu',
    languageName: 'Gujarati',
    nativeName: 'ગુજરાતી',
    flag: '🇮🇳',
    hasVideo: false,
    hasAudio: false,
    videoUrl: null,
    audioUrl: null,
    duration: 0,
    topic: 'Introduction',
    title: 'શરૂ કરતા પહેલા'
  },
  bn: {
    languageCode: 'bn',
    languageName: 'Bengali',
    nativeName: 'বাংলা',
    flag: '🇧🇩',
    hasVideo: false,
    hasAudio: false,
    videoUrl: null,
    audioUrl: null,
    duration: 0,
    topic: 'Introduction',
    title: 'শুরু করার আগে'
  }
};

// ─── 2. REGULAR TUTORIAL LESSON MEDIA CONFIGURATION (16 Lessons) ─────────────
// Authoritative 16 lessons with canonical IDs, canonical filenames, and legacy fallback aliases
export const LESSON_MEDIA_REGISTRY = [
  // WhatsApp Lessons (5)
  {
    canonicalId: 'whatsapp_lesson_1',
    videoId: 'whatsapp_lesson_1',
    canonicalNumber: 1,
    lessonId: 'share-moments',
    _id: 'les_wa_1',
    title: 'Share Moments',
    topic: 'WhatsApp',
    tutorialId: 'whatsapp',
    order: 1,
    videoFilename: '01_whatsapp_share_moments_hi_video_silent.mp4',
    legacyVideoFilename: '09_whatsapp_send_photos_videos_hi_video_silent.mp4',
    audioFilename: '01_whatsapp_share_moments_hi_audio.mp3',
    legacyAudioFilename: '09_whatsapp_send_photos_videos_hi_audio.mp3',
    duration: 483 // 08:03
  },
  {
    canonicalId: 'whatsapp_lesson_2',
    videoId: 'whatsapp_lesson_2',
    canonicalNumber: 2,
    lessonId: 'talk-to-grandchildren',
    _id: 'les_wa_2',
    title: 'Talk to Grandchildren',
    topic: 'WhatsApp',
    tutorialId: 'whatsapp',
    order: 2,
    videoFilename: '02_whatsapp_talk_to_grandchildren_hi_video_silent.mp4',
    legacyVideoFilename: '06_whatsapp_send_messages_hi_video_silent.mp4',
    audioFilename: '02_whatsapp_talk_to_grandchildren_hi_audio.mp3',
    legacyAudioFilename: '06_whatsapp_send_messages_hi_audio.mp3',
    duration: 545 // 09:05
  },
  {
    canonicalId: 'whatsapp_lesson_3',
    videoId: 'whatsapp_lesson_3',
    canonicalNumber: 3,
    lessonId: 'call-someone',
    _id: 'les_wa_3',
    title: 'Call Someone',
    topic: 'WhatsApp',
    tutorialId: 'whatsapp',
    order: 3,
    videoFilename: '03_whatsapp_call_someone_hi_video_silent.mp4',
    legacyVideoFilename: '13_whatsapp_video_call_hi_video_silent.mp4',
    audioFilename: '03_whatsapp_call_someone_hi_audio.mp3',
    legacyAudioFilename: '13_whatsapp_video_call_hi_audio.mp3',
    duration: 297 // 04:57
  },
  {
    canonicalId: 'whatsapp_lesson_4',
    videoId: 'whatsapp_lesson_4',
    canonicalNumber: 4,
    lessonId: 'pass-it-on',
    _id: 'les_wa_4',
    title: 'Pass It On (Forward)',
    topic: 'WhatsApp',
    tutorialId: 'whatsapp',
    order: 4,
    videoFilename: '04_whatsapp_pass_it_on_hi_video_silent.mp4',
    legacyVideoFilename: '08_whatsapp_forward_messages_hi_video_silent.mp4',
    audioFilename: '04_whatsapp_pass_it_on_hi_audio.mp3',
    legacyAudioFilename: '08_whatsapp_forward_messages_hi_audio.mp3',
    duration: 265 // 04:25
  },
  {
    canonicalId: 'whatsapp_lesson_5',
    videoId: 'whatsapp_lesson_5',
    canonicalNumber: 5,
    lessonId: 'clean-up-storage',
    _id: 'les_wa_5',
    title: 'Clean Up Storage',
    topic: 'WhatsApp',
    tutorialId: 'whatsapp',
    order: 5,
    videoFilename: '05_whatsapp_clean_up_storage_hi_video_silent.mp4',
    legacyVideoFilename: '07_whatsapp_delete_messages_hi_video_silent.mp4',
    audioFilename: '05_whatsapp_clean_up_storage_hi_audio.mp3',
    legacyAudioFilename: '07_whatsapp_delete_messages_hi_audio.mp3',
    duration: 248 // 04:08
  },

  // Phone Calling Lessons (3)
  {
    canonicalId: 'phone_lesson_1',
    videoId: 'phone_lesson_1',
    canonicalNumber: 6,
    lessonId: 'dial-number',
    _id: 'les_ph_1',
    title: 'Dial a Number',
    topic: 'Phone Calling',
    tutorialId: 'phone',
    order: 1,
    videoFilename: '06_phone_dial_number_hi_video_silent.mp4',
    legacyVideoFilename: '04_phone_make_a_call_hi_video_silent.mp4',
    audioFilename: '06_phone_dial_number_hi_audio.mp3',
    legacyAudioFilename: '04_phone_make_a_call_hi_audio.mp3',
    duration: 168 // 02:48
  },
  {
    canonicalId: 'phone_lesson_2',
    videoId: 'phone_lesson_2',
    canonicalNumber: 7,
    lessonId: 'save-number',
    _id: 'les_ph_2',
    title: 'Save a Number',
    topic: 'Phone Calling',
    tutorialId: 'phone',
    order: 2,
    videoFilename: '07_phone_save_number_hi_video_silent.mp4',
    legacyVideoFilename: '07_phone_save_a_number_hi_video_silent.mp4',
    audioFilename: '07_phone_save_number_hi_audio.mp3',
    legacyAudioFilename: '07_phone_save_a_number_hi_audio.mp3',
    duration: 1576 // 26:16
  },
  {
    canonicalId: 'phone_lesson_3',
    videoId: 'phone_lesson_3',
    canonicalNumber: 8,
    lessonId: 'search-contact',
    _id: 'les_ph_3',
    title: 'Search a Contact',
    topic: 'Phone Calling',
    tutorialId: 'phone',
    order: 3,
    videoFilename: '08_phone_search_contact_hi_video_silent.mp4',
    legacyVideoFilename: '05_phone_search_contacts_hi_video_silent.mp4',
    audioFilename: '08_phone_search_contact_hi_audio.mp3',
    legacyAudioFilename: '05_phone_search_contacts_hi_audio.mp3',
    duration: 351 // 05:51
  },

  // Google Pay Lessons (4)
  {
    canonicalId: 'gpay_lesson_1',
    videoId: 'gpay_lesson_1',
    canonicalNumber: 9,
    lessonId: 'send-money',
    _id: 'les_gp_1',
    title: 'Send Money',
    topic: 'Google Pay',
    tutorialId: 'gpay',
    order: 1,
    videoFilename: '09_gpay_send_money_hi_video_silent.mp4',
    legacyVideoFilename: '12_gpay_make_a_payment_hi_video_silent.mp4',
    audioFilename: '09_gpay_send_money_hi_audio.mp3',
    legacyAudioFilename: '12_gpay_make_a_payment_hi_audio.mp3',
    duration: 342 // 05:42
  },
  {
    canonicalId: 'gpay_lesson_2',
    videoId: 'gpay_lesson_2',
    canonicalNumber: 10,
    lessonId: 'view-payment-history',
    _id: 'les_gp_2',
    title: 'View Payment History',
    topic: 'Google Pay',
    tutorialId: 'gpay',
    order: 2,
    videoFilename: '10_gpay_view_payment_history_hi_video_silent.mp4',
    legacyVideoFilename: '11_gpay_check_transaction_history_hi_video_silent.mp4',
    audioFilename: '10_gpay_view_payment_history_hi_audio.mp3',
    legacyAudioFilename: '11_gpay_check_transaction_history_hi_audio.mp3',
    duration: 218 // 03:38
  },
  {
    canonicalId: 'gpay_lesson_3',
    videoId: 'gpay_lesson_3',
    canonicalNumber: 11,
    lessonId: 'check-bank-balance',
    _id: 'les_gp_3',
    title: 'Check Bank Balance',
    topic: 'Google Pay',
    tutorialId: 'gpay',
    order: 3,
    videoFilename: '11_gpay_check_bank_balance_hi_video_silent.mp4',
    legacyVideoFilename: '10_gpay_check_balance_hi_video_silent.mp4',
    audioFilename: '11_gpay_check_bank_balance_hi_audio.mp3',
    legacyAudioFilename: '10_gpay_check_balance_hi_audio.mp3',
    duration: 83 // 01:23
  },
  {
    canonicalId: 'gpay_lesson_4',
    videoId: 'gpay_lesson_4',
    canonicalNumber: 12,
    lessonId: 'verify-payments',
    _id: 'les_gp_4',
    title: 'Verify Payments',
    topic: 'Google Pay',
    tutorialId: 'gpay',
    order: 4,
    videoFilename: '12_gpay_verify_payments_hi_video_silent.mp4',
    legacyVideoFilename: '12_gpay_verify_successful_payment_hi_video_silent_v2.mp4',
    audioFilename: '12_gpay_verify_payments_hi_audio.mp3',
    legacyAudioFilename: '12_gpay_verify_successful_payment_hi_audio_v2.mp3',
    duration: 113 // 01:53
  },

  // YouTube Lessons (4)
  {
    canonicalId: 'youtube_lesson_1',
    videoId: 'youtube_lesson_1',
    canonicalNumber: 13,
    lessonId: 'voice-search',
    _id: 'les_yt_1',
    title: 'Voice Search',
    topic: 'YouTube',
    tutorialId: 'youtube',
    order: 1,
    videoFilename: '13_youtube_voice_search_hi_video_silent.mp4',
    legacyVideoFilename: '15_youtube_search_for_videos_hi_video_silent.mp4',
    audioFilename: '13_youtube_voice_search_hi_audio.mp3',
    legacyAudioFilename: '15_youtube_search_for_videos_hi_audio.mp3',
    duration: 507 // 08:27
  },
  {
    canonicalId: 'youtube_lesson_2',
    videoId: 'youtube_lesson_2',
    canonicalNumber: 14,
    lessonId: 'full-screen-video',
    _id: 'les_yt_2',
    title: 'Full Screen Video',
    topic: 'YouTube',
    tutorialId: 'youtube',
    order: 2,
    videoFilename: '14_youtube_full_screen_video_hi_video_silent.mp4',
    legacyVideoFilename: '14_youtube_watch_full_screen_hi_video_silent.mp4',
    audioFilename: '14_youtube_full_screen_video_hi_audio.mp3',
    legacyAudioFilename: '14_youtube_watch_full_screen_hi_audio.mp3',
    duration: 109 // 01:49
  },
  {
    canonicalId: 'youtube_lesson_3',
    videoId: 'youtube_lesson_3',
    canonicalNumber: 15,
    lessonId: 'adjust-volume',
    _id: 'les_yt_3',
    title: 'Adjust Volume',
    topic: 'YouTube',
    tutorialId: 'youtube',
    order: 3,
    videoFilename: '15_youtube_adjust_volume_hi_video_silent.mp4',
    legacyVideoFilename: '16_youtube_adjust_video_volume_hi_video_silent.mp4',
    audioFilename: '15_youtube_adjust_volume_hi_audio.mp3',
    legacyAudioFilename: '16_youtube_adjust_video_volume_hi_audio.mp3',
    duration: 162 // 02:42
  },
  {
    canonicalId: 'youtube_lesson_4',
    videoId: 'youtube_lesson_4',
    canonicalNumber: 16,
    lessonId: 'video-quality',
    _id: 'les_yt_4',
    title: 'Video Quality',
    topic: 'YouTube',
    tutorialId: 'youtube',
    order: 4,
    videoFilename: '16_youtube_video_quality_hi_video_silent.mp4',
    legacyVideoFilename: '17_youtube_change_video_quality_hi_video_silent.mp4',
    audioFilename: '16_youtube_video_quality_hi_audio.mp3',
    legacyAudioFilename: '17_youtube_change_video_quality_hi_audio.mp3',
    duration: 166 // 02:46
  }
];

/**
 * Build the full media mapping dictionary.
 * Each lesson entry contains entries for all 8 supported languages.
 * Currently, Hindi ('hi') is fully integrated with verified video + audio files.
 * Other languages are registered as unavailable until their media files are supplied.
 */
export const TUTORIAL_MEDIA = {};

LESSON_MEDIA_REGISTRY.forEach(item => {
  const langMap = {};

  SUPPORTED_LANGUAGES.forEach(lang => {
    if (lang.code === 'hi') {
      langMap.hi = {
        hasVideo: true,
        hasAudio: true,
        videoUrl: resolveMediaUrl(`/tutorials/videos/${item.videoFilename}`),
        audioUrl: resolveMediaUrl(`/tutorials/audio/${item.audioFilename}`),
        videoFilename: item.videoFilename,
        audioFilename: item.audioFilename,
        legacyVideoFilename: item.legacyVideoFilename,
        legacyAudioFilename: item.legacyAudioFilename,
        duration: item.duration,
        isVerified: true,
        status: 'available'
      };
    } else {
      langMap[lang.code] = {
        hasVideo: false,
        hasAudio: false,
        videoUrl: null,
        audioUrl: null,
        videoFilename: null,
        audioFilename: null,
        duration: 0,
        isVerified: false,
        status: 'pending_assets'
      };
    }
  });

  const entry = {
    ...item,
    languages: langMap
  };

  // Register under all possible identifiers for robust lookup
  TUTORIAL_MEDIA[item.canonicalId] = entry;
  TUTORIAL_MEDIA[item.videoId]     = entry;
  TUTORIAL_MEDIA[item.lessonId]    = entry;
  TUTORIAL_MEDIA[item._id]         = entry;
  TUTORIAL_MEDIA[String(item.canonicalNumber)] = entry;
  TUTORIAL_MEDIA[item.canonicalNumber] = entry;
});

// ─── 3. HELPER LOOKUP FUNCTIONS ──────────────────────────────────────────────

/**
 * Find media configuration for a tutorial lesson and language.
 * Returns { hasVideo, videoUrl, hasAudio, audioUrl, duration, title, topic, status }
 */
export function getTutorialMedia(lessonIdentifier, languageCode = 'hi') {
  if (!lessonIdentifier) return null;

  // Direct lookup
  let entry = TUTORIAL_MEDIA[lessonIdentifier];

  // Fallback search by title or partial match if needed
  if (!entry) {
    const cleanId = String(lessonIdentifier).toLowerCase().replace(/[^a-z0-9]/g, '');
    for (const reg of LESSON_MEDIA_REGISTRY) {
      const regClean = reg.lessonId.replace(/[^a-z0-9]/g, '');
      const canonClean = (reg.canonicalId || '').replace(/[^a-z0-9]/g, '');
      const titleClean = reg.title.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (regClean.includes(cleanId) || cleanId.includes(regClean) ||
          canonClean.includes(cleanId) || cleanId.includes(canonClean) ||
          titleClean.includes(cleanId)) {
        entry = TUTORIAL_MEDIA[reg.lessonId];
        break;
      }
    }
  }

  if (!entry) return null;

  const langConfig = entry.languages[languageCode] || entry.languages.hi;
  const isActualLang = Boolean(entry.languages[languageCode]);

  return {
    canonicalId: entry.canonicalId,
    canonicalNumber: entry.canonicalNumber,
    lessonId: entry.lessonId,
    videoId: entry.videoId,
    title: entry.title,
    topic: entry.topic,
    tutorialId: entry.tutorialId,
    languageCode,
    isLanguageAvailable: isActualLang && langConfig.hasVideo,
    hasVideo: langConfig.hasVideo,
    videoUrl: langConfig.videoUrl,
    hasAudio: langConfig.hasAudio,
    audioUrl: langConfig.audioUrl,
    duration: langConfig.duration || 30,
    status: langConfig.status,
    videoFilename: langConfig.videoFilename,
    audioFilename: langConfig.audioFilename,
    legacyVideoFilename: langConfig.legacyVideoFilename,
    legacyAudioFilename: langConfig.legacyAudioFilename
  };
}

/**
 * Find media configuration for the "Before We Start" introduction video.
 */
export function getIntroMedia(languageCode = 'en') {
  const config = INTRO_MEDIA[languageCode] || INTRO_MEDIA.en;
  return {
    ...config,
    isAvailable: config.hasVideo && config.hasAudio
  };
}

/**
 * Returns array of language codes that have verified introduction media.
 */
export function getAvailableIntroLanguages() {
  return Object.keys(INTRO_MEDIA).filter(code => INTRO_MEDIA[code].hasVideo);
}

/**
 * Check if a language has a verified video for a given lesson.
 */
export function isLessonLanguageAvailable(lessonIdentifier, languageCode) {
  const media = getTutorialMedia(lessonIdentifier, languageCode);
  return Boolean(media && media.hasVideo);
}

/**
 * Get polite missing video message localized to the requested language.
 */
export function getUnavailableVideoMessage(languageCode = 'en') {
  return UNAVAILABLE_VIDEO_MESSAGES[languageCode] || UNAVAILABLE_VIDEO_MESSAGES.en;
}

/**
 * Get polite missing audio message localized to the requested language.
 */
export function getUnavailableAudioMessage(languageCode = 'en') {
  return UNAVAILABLE_AUDIO_MESSAGES[languageCode] || UNAVAILABLE_AUDIO_MESSAGES.en;
}
