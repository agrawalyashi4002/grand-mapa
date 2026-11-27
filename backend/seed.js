// seed.js
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load models
const Tutorial = require('./models/Tutorial');
const Lesson = require('./models/Lesson');
const Language = require('./models/Language');
const Video = require('./models/Video');
const AudioFile = require('./models/AudioFile');

// Load dotenv
dotenv.config();

const languagesData = [
  { languageName: 'English', languageCode: 'en' },
  { languageName: 'Hindi', languageCode: 'hi' },
  { languageName: 'Punjabi', languageCode: 'pa' },
  { languageName: 'Rajasthani', languageCode: 'raj' },
  { languageName: 'Marathi', languageCode: 'mr' },
  { languageName: 'Telugu', languageCode: 'te' },
  { languageName: 'Gujarati', languageCode: 'gu' },
  { languageName: 'Bengali', languageCode: 'bn' },
];

const tutorialsData = [
  {
    title: 'WhatsApp',
    description: 'Learn how to chat, send photos, make video calls, and clean up space on WhatsApp.',
    icon: 'whatsapp',
    lessons: [
      {
        title: 'Share Moments',
        description: 'Learn how to send beautiful photos and videos to your family and friends.',
        videoFilename: '01_whatsapp_share_moments_hi_video_silent.mp4',
        audioFilename: '01_whatsapp_share_moments_hi_audio.mp3'
      },
      {
        title: 'Talk to Grandchildren',
        description: 'Learn how to send text messages and audio messages on WhatsApp.',
        videoFilename: '02_whatsapp_talk_to_grandchildren_hi_video_silent.mp4',
        audioFilename: '02_whatsapp_talk_to_grandchildren_hi_audio.mp3'
      },
      {
        title: 'Call Someone',
        description: 'Learn how to make audio and video calls to stay connected.',
        videoFilename: '03_whatsapp_call_someone_hi_video_silent.mp4',
        audioFilename: '03_whatsapp_call_someone_hi_audio.mp3'
      },
      {
        title: 'Pass It On (Forward)',
        description: 'Learn how to forward helpful messages to other groups and contacts.',
        videoFilename: '04_whatsapp_pass_it_on_hi_video_silent.mp4',
        audioFilename: '04_whatsapp_pass_it_on_hi_audio.mp3'
      },
      {
        title: 'Clean Up Storage',
        description: 'Learn how to delete old photos and videos to free up phone memory.',
        videoFilename: '05_whatsapp_clean_up_storage_hi_video_silent.mp4',
        audioFilename: '05_whatsapp_clean_up_storage_hi_audio.mp3'
      }
    ]
  },
  {
    title: 'Phone Calling',
    description: 'Learn how to dial numbers, save contacts, and search for names.',
    icon: 'phone',
    lessons: [
      {
        title: 'Dial a Number',
        description: 'Learn how to type a phone number and make a call.',
        videoFilename: '06_phone_dial_number_hi_video_silent.mp4',
        audioFilename: '06_phone_dial_number_hi_audio.mp3'
      },
      {
        title: 'Save a Number',
        description: 'Learn how to save new phone numbers into your contact list.',
        videoFilename: '07_phone_save_number_hi_video_silent.mp4',
        audioFilename: '07_phone_save_number_hi_audio.mp3'
      },
      {
        title: 'Search a Contact',
        description: 'Learn how to search for saved contacts using names.',
        videoFilename: '08_phone_search_contact_hi_video_silent.mp4',
        audioFilename: '08_phone_search_contact_hi_audio.mp3'
      }
    ]
  },
  {
    title: 'Google Pay',
    description: 'Learn how to send money safely, check bank balance, and verify payments.',
    icon: 'gpay',
    lessons: [
      {
        title: 'Send Money',
        description: 'Learn how to send money safely to friends, family, or shops.',
        videoFilename: '09_gpay_send_money_hi_video_silent.mp4',
        audioFilename: '09_gpay_send_money_hi_audio.mp3'
      },
      {
        title: 'View Payment History',
        description: 'Learn how to check your past payments and transactions.',
        videoFilename: '10_gpay_view_payment_history_hi_video_silent.mp4',
        audioFilename: '10_gpay_view_payment_history_hi_audio.mp3'
      },
      {
        title: 'Check Bank Balance',
        description: 'Learn how to see how much money is in your bank account.',
        videoFilename: '11_gpay_check_bank_balance_hi_video_silent.mp4',
        audioFilename: '11_gpay_check_bank_balance_hi_audio.mp3'
      },
      {
        title: 'Verify Payments',
        description: 'Learn how to confirm if your money was sent and received successfully.',
        videoFilename: '12_gpay_verify_payments_hi_video_silent.mp4',
        audioFilename: '12_gpay_verify_payments_hi_audio.mp3'
      }
    ]
  },
  {
    title: 'YouTube',
    description: 'Learn how to use voice search, adjust volume, change video quality, and play full screen.',
    icon: 'youtube',
    lessons: [
      {
        title: 'Voice Search',
        description: 'Learn how to find your favorite songs and videos using your voice.',
        videoFilename: '13_youtube_voice_search_hi_video_silent.mp4',
        audioFilename: '13_youtube_voice_search_hi_audio.mp3'
      },
      {
        title: 'Full Screen Video',
        description: 'Learn how to make the video occupy the full screen of your phone.',
        videoFilename: '14_youtube_full_screen_video_hi_video_silent.mp4',
        audioFilename: '14_youtube_full_screen_video_hi_audio.mp3'
      },
      {
        title: 'Adjust Volume',
        description: 'Learn how to make the video audio louder or softer.',
        videoFilename: '15_youtube_adjust_volume_hi_video_silent.mp4',
        audioFilename: '15_youtube_adjust_volume_hi_audio.mp3'
      },
      {
        title: 'Video Quality',
        description: 'Learn how to change the quality of the video to look clearer.',
        videoFilename: '16_youtube_video_quality_hi_video_silent.mp4',
        audioFilename: '16_youtube_video_quality_hi_audio.mp3'
      }
    ]
  }
];

const seedDB = async () => {
  try {
    // Connect to database
    await connectDB();

    console.log('Clearing existing data...');
    await Tutorial.deleteMany({});
    await Lesson.deleteMany({});
    await Language.deleteMany({});
    await Video.deleteMany({});
    await AudioFile.deleteMany({});
    console.log('Data cleared.');

    // Seed Languages
    console.log('Seeding languages...');
    const createdLanguages = await Language.insertMany(languagesData);
    console.log(`Seeded ${createdLanguages.length} languages.`);

    // Seed Tutorials, Lessons, Videos, and Audio Files
    console.log('Seeding tutorials, lessons, videos, and audio files...');
    for (const tData of tutorialsData) {
      // Create tutorial
      const tutorial = new Tutorial({
        title: tData.title,
        description: tData.description,
        icon: tData.icon
      });
      await tutorial.save();
      console.log(`Created Tutorial: ${tutorial.title}`);

      let index = 1;
      for (const lData of tData.lessons) {
        // Create lesson (generate dummy videoId placeholder)
        const videoId = `${tData.icon}_lesson_${index}`;
        const lesson = new Lesson({
          tutorialId: tutorial._id,
          title: lData.title,
          description: lData.description,
          videoId: videoId
        });
        await lesson.save();
        console.log(`  Created Lesson: ${lesson.title}`);

        // Create Video entry with verified tutorial video asset
        const videoURL = `/assets/tutorials/videos/${lData.videoFilename}`;
        const video = new Video({
          lessonId: lesson._id,
          videoURL: videoURL
        });
        await video.save();

        // Create AudioFile entries for all languages
        for (const lang of createdLanguages) {
          const audioURL = lang.languageCode === 'hi'
            ? `/assets/tutorials/audio/${lData.audioFilename}`
            : `/assets/tutorials/audio/${lang.languageCode}/${lData.audioFilename}`;
          const audioFile = new AudioFile({
            lessonId: lesson._id,
            languageId: lang._id,
            audioURL: audioURL
          });
          await audioFile.save();
        }

        index++;
      }
    }

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
