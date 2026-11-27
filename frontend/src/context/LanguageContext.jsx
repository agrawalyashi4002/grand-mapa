import React, { createContext, useState, useContext, useEffect, useRef, useCallback } from 'react';

export const LANGUAGES = [
  { code: 'en',  name: 'English',    native: 'English',      flag: '🇺🇸' },
  { code: 'hi',  name: 'Hindi',      native: 'हिन्दी',        flag: '🇮🇳' },
  { code: 'pa',  name: 'Punjabi',    native: 'ਪੰਜਾਬੀ',        flag: '🇮🇳' },
  { code: 'raj', name: 'Rajasthani', native: 'राजस्थानी',     flag: '🇮🇳' },
  { code: 'mr',  name: 'Marathi',    native: 'मराठी',          flag: '🇮🇳' },
  { code: 'te',  name: 'Telugu',     native: 'తెలుగు',         flag: '🇮🇳' },
  { code: 'gu',  name: 'Gujarati',   native: 'ગુજરાતી',        flag: '🇮🇳' },
  { code: 'bn',  name: 'Bengali',    native: 'বাংলা',          flag: '🇧🇩' }
];

export const UI_TRANSLATIONS = {
  en: {
    home: 'Home',
    explore: 'Explore Apps',
    tutorials: 'Tutorials',
    about: 'About Us',
    faq: 'FAQ',
    privacy: 'Privacy Policy',
    back: 'Back',
    next: 'Next Lesson',
    previous: 'Previous Lesson',
    finish: 'Finish Tutorial 🎉',
    listen: 'Listen in English',
    pause: 'Pause Audio',
    selectLanguage: 'Select Audio Language',
    welcomeTitle: 'Digital Learning Made Simple for Grandparents',
    welcomeSub: 'Learn WhatsApp, Phone Calling, Google Pay & YouTube step by step in your own language.'
  },
  hi: {
    home: 'होम',
    explore: 'ऐप्स देखें',
    tutorials: 'ट्यूटोरियल',
    about: 'हमारे बारे में',
    faq: 'सवाल-जवाब',
    privacy: 'गोपनीयता नीति',
    back: 'पीछे जाएं',
    next: 'अगला पाठ',
    previous: 'पिछला पाठ',
    finish: 'ट्यूटोरियल पूरा हुआ 🎉',
    listen: 'हिन्दी में सुनें',
    pause: 'आवाज़ रोकें',
    selectLanguage: 'ऑडियो भाषा चुनें',
    welcomeTitle: 'दादा-दादी और नाना-नानी के लिए आसान डिजिटल शिक्षा',
    welcomeSub: 'व्हाट्सएप, फोन कॉल, गूगल पे और यूट्यूब अपनी भाषा में आसानी से सीखें।'
  },
  pa: {
    home: 'ਹੋਮ',
    explore: 'ਐਪਸ ਵੇਖੋ',
    tutorials: 'ਟਿਊਟੋਰੀਅਲ',
    about: 'ਸਾਡੇ ਬਾਰੇ',
    faq: 'ਸਵਾਲ-ਜਵਾਬ',
    privacy: 'ਗੋਪਨੀਯਤਾ ਨੀਤੀ',
    back: 'ਪਿੱਛੇ ਜਾਓ',
    next: 'ਅਗਲਾ ਪਾਠ',
    previous: 'ਪਿਛਲਾ ਪਾਠ',
    finish: 'ਪੂਰਾ ਹੋ ਗਿਆ 🎉',
    listen: 'ਪੰਜਾਬੀ ਵਿੱਚ ਸੁਣੋ',
    pause: 'ਆਵਾਜ਼ ਰੋਕੋ',
    selectLanguage: 'ਆਡੀਓ ਭਾਸ਼ਾ ਚੁਣੋ',
    welcomeTitle: 'ਬਜ਼ੁਰਗਾਂ ਲਈ ਆਸਾਨ ਡਿਜੀਟਲ ਸਿੱਖਿਆ',
    welcomeSub: 'ਵਟਸਐਪ, ਫੋਨ ਕਾਲ, ਗੂਗਲ ਪੇਅ ਅਤੇ ਯੂਟਿਊਬ ਆਪਣੀ ਭਾਸ਼ਾ ਵਿੱਚ ਸਿੱਖੋ।'
  },
  raj: {
    home: 'होम',
    explore: 'ऐप्स देखां',
    tutorials: 'ट्यूटोरियल',
    about: 'म्हारा बारे में',
    faq: 'सवाल-जवाब',
    privacy: 'गोपनीयता नीति',
    back: 'पाछा जावो',
    next: 'अगलो पाठ',
    previous: 'पाछलो पाठ',
    finish: 'सगळो पूरो थ्यो 🎉',
    listen: 'राजस्थानी में सुणो',
    pause: 'आवाज़ रोको',
    selectLanguage: 'आडियो भाषा चूणो',
    welcomeTitle: 'बुजुर्गों री सुलभ डिजिटल सीख',
    welcomeSub: 'व्हाट्सएप, फोन कॉल, गूगल पे अर यूट्यूब आपरी भाषा में सीखो।'
  },
  mr: {
    home: 'होम',
    explore: 'ॲप्स पहा',
    tutorials: 'ट्युटोरियल्स',
    about: 'आमच्याबद्दल',
    faq: 'प्रश्न आणि उत्तरे',
    privacy: 'गोपनीयता धोरण',
    back: 'मागे जा',
    next: 'पुढील धडा',
    previous: 'मागील धडा',
    finish: 'ट्युटोरियल पूर्ण झाले 🎉',
    listen: 'मराठीत ऐका',
    pause: 'आवाज थांबवा',
    selectLanguage: 'ऑडिओ भाषा निवडा',
    welcomeTitle: 'आजी-आजोबांसाठी सोपे डिजिटल शिक्षण',
    welcomeSub: 'व्हॉट्सॲप, फोन कॉलिंग, गूगल पे आणि यूट्यूब आपल्या भाषेत शिका.'
  },
  te: {
    home: 'హోమ్',
    explore: 'యాప్‌లను చూడండి',
    tutorials: 'ట్యుటోరియల్స్',
    about: 'మా గురించి',
    faq: 'ప్రశ్నలు-జవాబులు',
    privacy: 'గోప్యతా విధానం',
    back: 'వెనుకకు',
    next: 'తరువాతి పాఠం',
    previous: 'మునుపటి పాఠం',
    finish: 'పూర్తయింది 🎉',
    listen: 'తెలుగులో వినండి',
    pause: 'ఆడియో ఆపు',
    selectLanguage: 'ఆడియో భాషను ఎంచుకోండి',
    welcomeTitle: 'తాతయ్యలు & అమ్మమ్మల కోసం సులువైన డిజిటల్ విద్య',
    welcomeSub: 'వాట్సాప్, ఫోన్ కాల్, గూగుల్ పే మరియు యూట్యూబ్ మీ స్వంత భాషలో నేర్చుకోండి.'
  },
  gu: {
    home: 'હોમ',
    explore: 'એપ્સ જુઓ',
    tutorials: 'ટ્યુટોરિયલ્સ',
    about: 'અમારા વિશે',
    faq: 'પ્રશ્નોત્તરી',
    privacy: 'ગોપનીયતા નીતિ',
    back: 'પાછા જાઓ',
    next: 'આગળનો પાઠ',
    previous: 'પાછળનો પાઠ',
    finish: 'પૂર્ણ થયું 🎉',
    listen: 'ગુજરાતીમાં સાંભળો',
    pause: 'અવાજ રોકો',
    selectLanguage: 'ઑડિઓ ભાષા પસંદ કરો',
    welcomeTitle: 'વડીલો માટે સરળ ડિજિટલ શિક્ષણ',
    welcomeSub: 'વોટ્સએપ, ફોન કૉલ, ગૂગલ પે અને યુટ્યુબ તમારી પોતાની ભાષામાં શીખો.'
  },
  bn: {
    home: 'হোম',
    explore: 'অ্যাপ দেখুন',
    tutorials: 'টিউটোরিয়াল',
    about: 'আমাদের সম্পর্কে',
    faq: 'প্রশ্নোত্তর',
    privacy: 'গোপনীয়তা নীতি',
    back: 'ফিরে যান',
    next: 'পরবর্তী পাঠ',
    previous: 'পূর্ববর্তী পাঠ',
    finish: 'সম্পূর্ণ হয়েছে 🎉',
    listen: 'বাংলায় শুনুন',
    pause: 'শব্দ থামান',
    selectLanguage: 'অডিও ভাষা নির্বাচন করুন',
    welcomeTitle: 'প্রবীণদের জন্য সহজ ডিজিটাল শিক্ষা',
    welcomeSub: 'হোয়াটসঅ্যাপ, ফোন কল, গুগল পে এবং ইউটিউব আপনার নিজস্ব ভাষায় শিখুন।'
  }
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [selectedLanguage, setSelectedLanguage] = useState(() => {
    return localStorage.getItem('grandmapa_lang') || 'hi';
  });

  useEffect(() => {
    localStorage.setItem('grandmapa_lang', selectedLanguage);
  }, [selectedLanguage]);

  const getCurrentLanguageObj = () => {
    return LANGUAGES.find(l => l.code === selectedLanguage) || LANGUAGES[1];
  };

  const t = (key) => {
    const langObj = UI_TRANSLATIONS[selectedLanguage] || UI_TRANSLATIONS.en;
    return langObj[key] || UI_TRANSLATIONS.en[key] || key;
  };

  /**
   * Build the placeholder MP3 path for a given lesson and language.
   * When real MP3 files are added to /public/assets/audio/{lang}/{lessonId}.mp3
   * this function will automatically resolve to them — no code changes needed.
   */
  const getAudioPath = useCallback((lessonId, langCode = selectedLanguage) => {
    return `/assets/audio/${langCode}/${lessonId}.mp3`;
  }, [selectedLanguage]);

  return (
    <LanguageContext.Provider value={{
      selectedLanguage,
      setSelectedLanguage,
      languages: LANGUAGES,
      currentLanguageObj: getCurrentLanguageObj(),
      t,
      getAudioPath,
    }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
