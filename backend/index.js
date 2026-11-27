const mongoose = require('mongoose');
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./config/db');

// Load models
const Tutorial = require('./models/Tutorial');
const Lesson = require('./models/Lesson');
const Language = require('./models/Language');
const Video = require('./models/Video');
const AudioFile = require('./models/AudioFile');

// Load environment variables
dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Disable x-powered-by header to prevent server fingerprinting
app.disable('x-powered-by');

// ─── Security Headers Middleware ─────────────────────────────────────────────
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// ─── Environment-Based CORS Configuration ────────────────────────────────────
const rawOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',').map(s => s.trim())
  : ['http://localhost:5173', 'http://localhost:3000'];

app.use(cors({
  origin: (origin, callback) => {
    // Allow non-browser requests (e.g. mobile apps, curl) or allowed origins
    if (!origin || rawOrigins.includes('*') || rawOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('CORS origin not allowed by Grand MAPA security policy'));
    }
  },
  methods: ['GET', 'HEAD', 'OPTIONS'],
  credentials: true,
}));

app.use(express.json({ limit: '100kb' })); // Restrict JSON payload size to prevent body memory exhaustion

// ─── In-Memory Rate Limiter (120 req/min per IP) ──────────────────────────────
const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX = 120;

const apiRateLimiter = (req, res, next) => {
  const ip = req.ip || req.connection.remoteAddress || 'unknown';
  const now = Date.now();
  const clientRecord = rateLimitMap.get(ip) || { count: 0, resetTime: now + RATE_LIMIT_WINDOW_MS };

  if (now > clientRecord.resetTime) {
    clientRecord.count = 1;
    clientRecord.resetTime = now + RATE_LIMIT_WINDOW_MS;
  } else {
    clientRecord.count += 1;
  }

  rateLimitMap.set(ip, clientRecord);

  res.setHeader('X-RateLimit-Limit', RATE_LIMIT_MAX);
  res.setHeader('X-RateLimit-Remaining', Math.max(0, RATE_LIMIT_MAX - clientRecord.count));
  res.setHeader('X-RateLimit-Reset', Math.ceil(clientRecord.resetTime / 1000));

  if (clientRecord.count > RATE_LIMIT_MAX) {
    return res.status(429).json({
      error: 'Too Many Requests',
      message: 'Rate limit exceeded. Please wait a moment before sending more requests.',
      retryAfterSeconds: Math.ceil((clientRecord.resetTime - now) / 1000)
    });
  }
  next();
};

// Cleanup expired rate-limit records periodically
setInterval(() => {
  const now = Date.now();
  for (const [ip, record] of rateLimitMap.entries()) {
    if (now > record.resetTime) {
      rateLimitMap.delete(ip);
    }
  }
}, 5 * 60 * 1000).unref();

// Apply rate limiting to all /api/ routes
app.use('/api', apiRateLimiter);

// ─── Secure Static Media Serving ─────────────────────────────────────────────
// Disallow dotfiles and directory indexing to prevent file enumeration
app.use('/assets', express.static(path.join(__dirname, '../frontend/public/assets'), {
  dotfiles: 'ignore',
  index: false,
  maxAge: '1d',
}));

// ─── Input Validation & Sanitization Helpers ─────────────────────────────────
const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const sanitizeString = (input, maxLength = 80) => {
  if (typeof input !== 'string') return '';
  return input.trim().slice(0, maxLength);
};

// Escape special regex characters to prevent ReDoS (Regular Expression Denial of Service)
const escapeRegex = (str) => {
  return str.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
};

// ─── Health Monitoring Endpoints (Liveness & Readiness) ──────────────────────
// Liveness probe: returns 200 OK as long as the Express process is running
app.get(['/api/health', '/api/health/live'], (req, res) => {
  res.status(200).json({
    status: 'alive',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Readiness probe: verifies MongoDB connectivity
app.get('/api/health/ready', (req, res) => {
  const isConnected = mongoose.connection.readyState === 1;
  if (isConnected) {
    return res.status(200).json({
      ready: true,
      database: 'connected',
      host: mongoose.connection.host,
      timestamp: new Date().toISOString()
    });
  } else {
    return res.status(503).json({
      ready: false,
      database: 'disconnected',
      readyState: mongoose.connection.readyState,
      timestamp: new Date().toISOString()
    });
  }
});

// ─── Database Readiness Guard Middleware ────────────────────────────────────
// Prevents requests from hanging or returning synthetic data when DB is down
const requireDb = (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      error: 'Database Service Unavailable',
      message: 'MongoDB is currently disconnected or unreachable. Live database data cannot be served.',
      status: 503
    });
  }
  next();
};

// ─── Helper: Find Lesson by ObjectId or Slug safely ──────────────────────────
async function findLessonByIdOrSlug(paramId) {
  const cleanId = sanitizeString(paramId);
  if (!cleanId) return null;

  if (isValidObjectId(cleanId)) {
    const lesson = await Lesson.findById(cleanId);
    if (lesson) return lesson;
  }

  const escaped = escapeRegex(cleanId.replace(/-/g, ' '));
  return await Lesson.findOne({
    $or: [
      { videoId: cleanId },
      { title: new RegExp(`^${escaped}$`, 'i') }
    ]
  });
}

// ─── 1. GET /api/tutorials - List all tutorials with their lessons ───────────
app.get('/api/tutorials', requireDb, async (req, res) => {
  try {
    const tutorials = await Tutorial.find({});
    const result = await Promise.all(tutorials.map(async (tut) => {
      const lessons = await Lesson.find({ tutorialId: tut._id });
      return {
        _id: tut._id,
        id: tut.icon || tut._id.toString(),
        title: tut.title,
        description: tut.description,
        icon: tut.icon,
        lessons: lessons.map(l => ({
          _id: l._id,
          id: l.videoId || l._id.toString(),
          title: l.title,
          description: l.description,
          videoId: l.videoId
        }))
      };
    }));
    res.json(result);
  } catch (error) {
    console.error('[API Error /api/tutorials]', error.message);
    res.status(500).json({ error: 'Internal Server Error', message: 'Unable to load tutorials.' });
  }
});

// ─── 2. GET /api/tutorials/:id - Get tutorial details and its lessons ────────
app.get('/api/tutorials/:id', requireDb, async (req, res) => {
  try {
    const id = sanitizeString(req.params.id);
    if (!id) {
      return res.status(400).json({ error: 'Bad Request', message: 'Tutorial identifier is required.' });
    }

    let tutorial = null;
    if (isValidObjectId(id)) {
      tutorial = await Tutorial.findById(id);
    }
    if (!tutorial) {
      const escaped = escapeRegex(id);
      tutorial = await Tutorial.findOne({
        $or: [
          { icon: id.toLowerCase() },
          { title: new RegExp(`^${escaped}$`, 'i') }
        ]
      });
    }
    if (!tutorial) {
      return res.status(404).json({ error: 'Not Found', message: 'Tutorial not found.' });
    }

    const lessons = await Lesson.find({ tutorialId: tutorial._id });
    res.json({
      tutorial: {
        _id: tutorial._id,
        id: tutorial.icon || tutorial._id.toString(),
        title: tutorial.title,
        description: tutorial.description,
        icon: tutorial.icon
      },
      lessons: lessons.map(l => ({
        _id: l._id,
        id: l.videoId || l._id.toString(),
        title: l.title,
        description: l.description,
        videoId: l.videoId
      }))
    });
  } catch (error) {
    console.error('[API Error /api/tutorials/:id]', error.message);
    res.status(500).json({ error: 'Internal Server Error', message: 'Unable to load tutorial details.' });
  }
});

// ─── 3. GET /api/lessons - List all lessons ──────────────────────────────────
app.get('/api/lessons', requireDb, async (req, res) => {
  try {
    const lessons = await Lesson.find({});
    res.json(lessons);
  } catch (error) {
    console.error('[API Error /api/lessons]', error.message);
    res.status(500).json({ error: 'Internal Server Error', message: 'Unable to load lessons.' });
  }
});

// ─── 4. GET /api/lessons/:lessonId - Get lesson details with media info ──────
app.get('/api/lessons/:lessonId', requireDb, async (req, res) => {
  try {
    const lesson = await findLessonByIdOrSlug(req.params.lessonId);
    if (!lesson) {
      return res.status(404).json({ error: 'Not Found', message: 'Lesson not found.' });
    }

    const tutorial = await Tutorial.findById(lesson.tutorialId);
    const allTutorialLessons = await Lesson.find({ tutorialId: lesson.tutorialId });
    
    // Get corresponding video URL
    const video = await Video.findOne({ lessonId: lesson._id });
    const videoURL = video ? video.videoURL : `/assets/tutorials/videos/${lesson.videoId}.mp4`;

    // Get list of audio files for this lesson
    const audioFiles = await AudioFile.find({ lessonId: lesson._id })
      .populate('languageId', 'languageName languageCode');

    res.json({
      lesson: {
        _id: lesson._id,
        id: lesson.videoId || lesson._id.toString(),
        title: lesson.title,
        description: lesson.description,
        videoId: lesson.videoId
      },
      tutorial: tutorial ? {
        _id: tutorial._id,
        id: tutorial.icon || tutorial._id.toString(),
        title: tutorial.title,
        description: tutorial.description,
        icon: tutorial.icon,
        lessons: allTutorialLessons.map(l => ({
          _id: l._id,
          id: l.videoId || l._id.toString(),
          title: l.title,
          description: l.description,
          videoId: l.videoId
        }))
      } : null,
      videoURL,
      audioFiles: audioFiles.map(af => ({
        _id: af._id,
        languageId: af.languageId ? af.languageId._id : null,
        languageName: af.languageId ? af.languageId.languageName : '',
        languageCode: af.languageId ? af.languageId.languageCode : '',
        audioURL: af.audioURL
      }))
    });
  } catch (error) {
    console.error('[API Error /api/lessons/:lessonId]', error.message);
    res.status(500).json({ error: 'Internal Server Error', message: 'Unable to load lesson details.' });
  }
});

// ─── 5. GET /api/languages - List all languages ──────────────────────────────
app.get('/api/languages', requireDb, async (req, res) => {
  try {
    const languages = await Language.find({});
    res.json(languages);
  } catch (error) {
    console.error('[API Error /api/languages]', error.message);
    res.status(500).json({ error: 'Internal Server Error', message: 'Unable to load languages.' });
  }
});

// ─── 6. GET /api/audio/:languageCode/:lessonId - Get specific audio track URL ─
app.get('/api/audio/:languageCode/:lessonId', requireDb, async (req, res) => {
  try {
    const cleanLang = sanitizeString(req.params.languageCode, 10).toLowerCase();
    if (!/^[a-z]{2,5}$/.test(cleanLang)) {
      return res.status(400).json({ error: 'Bad Request', message: 'Invalid language code format.' });
    }

    const language = await Language.findOne({ languageCode: cleanLang });
    if (!language) {
      return res.status(404).json({ error: 'Not Found', message: 'Language not found.' });
    }

    const lesson = await findLessonByIdOrSlug(req.params.lessonId);
    if (!lesson) {
      return res.status(404).json({ error: 'Not Found', message: 'Lesson not found.' });
    }

    const audioFile = await AudioFile.findOne({
      lessonId: lesson._id,
      languageId: language._id
    });

    if (!audioFile) {
      return res.json({ audioURL: `/assets/tutorials/audio/${cleanLang}/${lesson.videoId}.mp3` });
    }

    res.json({ audioURL: audioFile.audioURL });
  } catch (error) {
    console.error('[API Error /api/audio]', error.message);
    res.status(500).json({ error: 'Internal Server Error', message: 'Unable to load audio track.' });
  }
});

// ─── 7. GET /api/video/:lessonId - Get video URL for a lesson ────────────────
app.get('/api/video/:lessonId', requireDb, async (req, res) => {
  try {
    const lesson = await findLessonByIdOrSlug(req.params.lessonId);
    if (!lesson) {
      return res.status(404).json({ error: 'Not Found', message: 'Lesson video not found.' });
    }
    const video = await Video.findOne({ lessonId: lesson._id });
    const videoURL = video ? video.videoURL : `/assets/tutorials/videos/${lesson.videoId}.mp4`;
    res.json({ videoURL });
  } catch (error) {
    console.error('[API Error /api/video]', error.message);
    res.status(500).json({ error: 'Internal Server Error', message: 'Unable to load video track.' });
  }
});

// ─── Global Error Handling Middleware ────────────────────────────────────────
// Masks technical stack traces and internal details from client responses
app.use((err, req, res, next) => {
  console.error('[Unhandled Server Error]', err.message || err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: 'An unexpected server error occurred. Please try again later.'
  });
});

// ─── Port Configuration & Server Startup ─────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`[Grand MAPA Backend] Server is running on port ${PORT}`);
});
