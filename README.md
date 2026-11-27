# Grand MAPA
> **Making Digital Life Easier for Every Grandparent**

[![React](https://img.shields.io/badge/Frontend-React%2019%20%7C%20Vite-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js%20%7C%20Express%205-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB%20%7C%20Mongoose%209-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-Proprietary-7B2CBF)](#-copyright--licensing)
[![Accessibility](https://img.shields.io/badge/Accessibility-Senior--First%20Design-FFB703)](#-core-features)

---

## 📖 Introduction

**Grand MAPA** is a specialized, accessible digital literacy web platform designed specifically for senior citizens and grandparents. It bridges the digital divide by empowering older adults to independently and safely master essential modern smartphone tools—including WhatsApp, direct phone calling, digital payments via Google Pay, and multimedia search through YouTube.

The platform combines a **calm, senior-friendly visual architecture** (soft pastel palette, high-contrast typography, large touch targets ≥ 44px) with a **synchronized dual-track media playback engine** that pairs high-definition silent screen demonstrations with warm, localized spoken voice guidance in regional Indian languages.

---

## 🎯 Problem Statement

Millions of elderly individuals face significant emotional and technical barriers when navigating modern mobile technology:
- **Overwhelming Visual Density:** Tiny fonts, cramped layouts, confusing technical icons, and distracting animated banners.
- **Anxiety & Fear of Mistakes:** Paralyzing fear of sending money to the wrong person, deleting family memories, or calling unintended contacts.
- **Language & Cultural Barriers:** Standard smartphone tutorials are predominantly in English or formal technical jargon rather than colloquial, regional spoken languages.
- **Fast-Paced Online Videos:** Mainstream video tutorials move too quickly for seniors, without providing step-by-step pauses or voice guidance in their native tongue.

---

## 💡 Proposed Solution

Grand MAPA addresses these challenges through a senior-first pedagogical and technical approach:
1. **Calm, High-Contrast UI:** Pastel lavender aesthetics (`#f7eaff`), deep navy text (`#1a103c`), generous spacing, and large tap areas that prevent accidental taps.
2. **Synchronized Dual-Track Media Engine:** A silent video demonstration synchronized with regional spoken voiceover audio with sub-300ms drift correction and buffer-lock protection.
3. **Dedicated "Before We Start" Module:** A gentle introductory section explaining fundamental phone concepts before entering technical lessons.
4. **Graceful Offline Fallbacks:** A resilient architecture that falls back to embedded static content if network connectivity or backend APIs are temporarily unavailable.
5. **Decoupled Cloud Media Hosting:** High-definition demonstration videos and audio tracks are streamed from external cloud storage (Cloudflare R2), keeping the web application fast, responsive, and lightweight.

---

## 👥 Target Audience

- **Grandparents & Senior Citizens (Ages 60+):** Looking to gain independence and confidence in daily smartphone tasks.
- **Caregivers & Family Members:** Seeking a calm, patient learning tool for their aging parents and grandparents.
- **Community Centers & Senior NGOs:** Conducting digital inclusion workshops across diverse linguistic backgrounds.

---

## ✨ Main Features

1. **Dedicated "Before We Start" Section:**
   - Standalone introductory onboarding flow explaining basic device interaction before proceeding to technical application tutorials.
   - Available in 5 regional languages: English, Hindi, Marathi, Punjabi, and Telugu.
2. **16 Practical Step-by-Step Lessons Across 4 Core Categories:**
   - **WhatsApp (5 Lessons):** Share Moments, Talk to Grandchildren, Call Someone, Pass It On (Forward), Clean Up Storage.
   - **Phone Calling (3 Lessons):** Dial a Number, Save a Number, Search a Contact.
   - **Google Pay (4 Lessons):** Send Money, View Payment History, Check Bank Balance, Verify Payments.
   - **YouTube (4 Lessons):** Voice Search, Full Screen Video, Adjust Volume, Video Quality.
3. **Synchronized Dual-Track Media Engine:**
   - Silent MP4 screen capture synchronized with regional voice guidance MP3.
   - Real-time automatic drift correction (< 300ms tolerance).
   - Synchronous buffering: audio automatically pauses when video buffers and resumes when video plays.
   - Audio immediately halts upon video completion with zero trailing sound.
4. **In-Video Floating Fullscreen Controls & Inactivity Auto-Hide:**
   - Floating exit-fullscreen button positioned cleanly inside the video canvas in fullscreen mode.
   - Intelligent 3.2-second inactivity timer automatically conceals controls to ensure an unobstructed view.
   - Pointer or touch movement immediately restores control visibility.
5. **Intelligent Mobile Orientation Management:**
   - Automatically locks mobile devices to `landscape` orientation upon entering fullscreen mode via the Screen Orientation API.
   - Automatically restores previous portrait orientation when exiting fullscreen.
6. **Paused Lesson Navigation:**
   - Transitioning between lessons pre-loads video metadata while strictly remaining paused, preventing sudden loud playback and respecting the senior's pace.
7. **Standalone "Listen" Mode:**
   - Dedicated audio button enabling seniors to listen to spoken step guidance without watching video.
   - Mutual exclusion ensures video playback automatically pauses standalone audio and vice-versa.
8. **Polite Missing-Content Notices:**
   - Localized, respectful messages displayed when a specific regional translation is currently in production, with one-click access to the verified Hindi version.
9. **Senior-Optimized 3D Swinging Loading Animation:**
   - Custom animated presentation based on the Grand MAPA logo identity swinging gently left-to-right (revealing "MAA" and "PAPA" optical alternating forms).
10. **Universal Responsive Design:**
    - Hardened and tested across all viewports from ultra-narrow mobile displays (**320px**, 360px–430px) to tablets (768px) and desktop screens (1024px–1920px).
11. **Direct Support Contacts:**
    - Simplified footer contact cards providing direct Phone (`+91 XXXXXXXXXX`) and Email (`XYZ@gmail.com`) support without unnecessary form clutter.

---

## 🌐 Supported Languages

Grand MAPA supports 8 major Indian and regional languages:

| Language Code | Language | Native Name | Flag | Regular Tutorials (16 Lessons) | "Before We Start" Intro |
|:---:|---|---|:---:|:---:|:---:|
| `hi` | **Hindi** | हिन्दी | 🇮🇳 | **Available (16/16)** | **Available** |
| `en` | **English** | English | 🇺🇸 | *Pending Recording* | **Available** |
| `mr` | **Marathi** | मराठी | 🇮🇳 | *Pending Recording* | **Available** |
| `pa` | **Punjabi** | ਪੰਜਾਬੀ | 🇮🇳 | *Pending Recording* | **Available** |
| `te` | **Telugu** | తెలుగు | 🇮🇳 | *Pending Recording* | **Available** |
| `raj` | **Rajasthani** | राजस्थानी | 🇮🇳 | *Pending Recording* | *Pending Recording* |
| `gu` | **Gujarati** | ગુજરાતી | 🇮🇳 | *Pending Recording* | *Pending Recording* |
| `bn` | **Bengali** | বাংলা | 🇧🇩 | *Pending Recording* | *Pending Recording* |

---

## 🛠️ Technology Stack

### Frontend Tier
- **Framework:** React 19 (`^19.2.7`) SPA
- **Routing:** React Router DOM v7 (`^7.18.1`)
- **Build Tool:** Vite 8 (`^8.1.1`) with Fast Refresh
- **Styling:** Modular CSS with CSS Custom Properties (Theme tokens)
- **Media Engine:** HTML5 `<video>` & `<audio>` APIs with custom drift synchronization controller
- **Linter:** Oxlint (`^1.71.0`)
- **Typography:** Google Fonts (`Outfit` & `Inter`, SIL Open Font License 1.1)

### Backend Tier
- **Runtime:** Node.js (v18.0.0+)
- **Framework:** Express 5 (`^5.2.1`)
- **Database ODM:** Mongoose 9 (`^9.7.4`) with MongoDB
- **Security:** Helmet-style response headers, IP rate limiting (`120 req/min`), CORS whitelist, URI credential masking
- **Configuration:** `dotenv` (`^17.4.2`)

### Media & Storage Tier
- **External Storage / CDN:** Cloudflare R2 (S3-compatible, zero-egress edge storage)
- **Local Fallback:** Bundled static dataset (`apiData.js`) ensuring complete offline functionality

---

## 🏗️ Project Architecture

```mermaid
flowchart TD
    subgraph Client ["Client Browser / Mobile PWA (React 19 SPA)"]
        UI["Accessible Senior-Friendly UI<br/>(High contrast, 44px+ touch targets)"]
        Router["React Router v7 (12 Pages)"]
        SyncEngine["Synchronized Media Engine<br/>(&lt;video&gt; + &lt;audio&gt; drift &lt; 300ms)"]
        ApiClient["REST Client (apiData.js)"]
        OfflineFallback["Local Static Fallback Dataset<br/>(Client-side resilience)"]
    end

    subgraph CDN ["External Media Storage (Cloudflare R2)"]
        R2Videos["42 Essential Media Assets<br/>(16 Tutorial MP4s + 5 Intro MP4s)"]
        R2Audios["Native Voiceover MP3s<br/>(16 Tutorial MP3s + 5 Intro MP3s)"]
    end

    subgraph BackendAPI ["Application Server (Node.js & Express 5)"]
        ExpressApp["Express API (:5000)"]
        RateLimiter["In-Memory Rate Limiter<br/>(120 req/min per IP)"]
        SecHeaders["Security Headers Middleware<br/>(nosniff, SAMEORIGIN, strict CORS)"]
        HealthRoutes["Health & Readiness Probes<br/>(/api/health, /api/health/ready)"]
        DataRoutes["REST Resource Endpoints<br/>(/api/tutorials, /api/lessons, /api/languages)"]
    end

    subgraph Database ["Data Store (MongoDB / Atlas)"]
        Mongo["Collections: tutorials, lessons,<br/>languages, videos, audiofiles"]
    end

    UI --> Router
    Router --> SyncEngine
    Router --> ApiClient

    ApiClient -- "1. Fetch Tutorials & Lessons" --> ExpressApp
    ExpressApp --> RateLimiter --> SecHeaders
    SecHeaders --> HealthRoutes
    SecHeaders --> DataRoutes
    DataRoutes --> Mongo

    ApiClient -. "2. Offline Fallback (Network failure)" .-> OfflineFallback
    SyncEngine -- "3. Stream Silent Demonstration" --> R2Videos
    SyncEngine -- "4. Stream Localized Voiceover" --> R2Audios
```

---

## 🗄️ Database Overview & ER Diagram

The backend utilizes MongoDB via Mongoose schemas to store tutorial categories, lessons, supported languages, and media metadata.

```mermaid
erDiagram
    Tutorial ||--o{ Lesson : contains
    Lesson ||--o| Video : has
    Lesson ||--o{ AudioFile : has
    Language ||--o{ AudioFile : translated_into
    
    Tutorial {
        string _id PK
        string id UK "e.g. whatsapp, phone"
        string title
        string description
        string icon
        string color
        string bgColor
        number order
    }
    
    Lesson {
        string _id PK
        string id UK "e.g. share-moments"
        string title
        string description
        string tutorialId FK
        string videoId "e.g. whatsapp_lesson_1"
        number duration
        number order
    }
    
    Language {
        string _id PK
        string code UK "e.g. hi, en, mr"
        string name
        string nativeName
        string flag
        boolean isAvailable
    }
    
    Video {
        string _id PK
        string lessonId FK
        string videoURL
        number duration
        string format
    }
    
    AudioFile {
        string _id PK
        string lessonId FK
        string languageId FK
        string audioURL
        number duration
    }
```

---

## 📁 Folder Structure

```
grand-mapa/
├── backend/
│   ├── config/
│   │   └── db.js                   # MongoDB connection & URI credential sanitization
│   ├── models/
│   │   ├── AudioFile.js            # Mongoose schema for localized voiceovers
│   │   ├── Language.js             # Mongoose schema for supported languages
│   │   ├── Lesson.js               # Mongoose schema for individual lessons
│   │   ├── Tutorial.js             # Mongoose schema for categories
│   │   └── Video.js                # Mongoose schema for demonstration videos
│   ├── .env.example                # Backend environment configuration template
│   ├── .gitignore                  # Backend Git exclusion rules
│   ├── index.js                    # Express application entry & REST endpoints
│   ├── package.json                # Backend dependencies & npm scripts
│   └── seed.js                     # Database seeding script (16 canonical lessons)
│
├── frontend/
│   ├── public/
│   │   ├── assets/
│   │   │   ├── loading/            # Senior-friendly swinging cube GIF animation
│   │   │   ├── placeholders/       # SVG/PNG placeholders for development
│   │   │   ├── tutorials/          # Local media directory (.gitkeep & instructions)
│   │   │   │   ├── audio/
│   │   │   │   └── videos/
│   │   │   └── hero.png            # Hero section illustration
│   │   ├── favicon.ico             # Application favicon
│   │   ├── favicon.png             # High-resolution PNG favicon
│   │   ├── icons.svg               # SVG icons sprite
│   │   └── _redirects              # SPA routing fallback for static hosts
│   ├── src/
│   │   ├── assets/                 # Component graphics & illustrations
│   │   ├── components/             # Reusable UI components
│   │   │   ├── AudioSelector.jsx   # Language selection dropdown
│   │   │   ├── ErrorBoundary.jsx   # Top-level crash prevention boundary
│   │   │   ├── Footer.jsx          # Accessible footer with direct contacts
│   │   │   ├── Header.jsx          # Accessible navbar with mobile drawer
│   │   │   ├── LoadingAnimation.jsx# 3D swinging cube loading indicator
│   │   │   ├── QRCodePlaceholder.jsx
│   │   │   └── VideoPlayerPlaceholder.jsx # Synchronized dual-track media player
│   │   ├── context/
│   │   │   └── LanguageContext.jsx # Global localization & language state
│   │   ├── data/
│   │   │   └── mediaMapping.js     # Centralized 16-lesson registry & R2 URL resolver
│   │   ├── pages/                  # Page route components
│   │   │   ├── AboutPage.jsx       # About mission and background
│   │   │   ├── CompletionPage.jsx  # Lesson celebration screen
│   │   │   ├── ExplorePage.jsx     # Course discovery page
│   │   │   ├── FAQPage.jsx         # Frequently asked questions
│   │   │   ├── HomePage.jsx        # Landing hero and overview
│   │   │   ├── IntroLanguageSelectionPage.jsx # "Before We Start" language picker
│   │   │   ├── IntroVideoPage.jsx  # "Before We Start" demonstration viewer
│   │   │   ├── LanguageSelectionPage.jsx      # Global language switcher
│   │   │   ├── LessonPage.jsx      # Interactive workspace with dual-track player
│   │   │   ├── PrivacyPage.jsx     # Privacy policy and safety commitment
│   │   │   ├── TutorialDetailPage.jsx # Category lesson list
│   │   │   └── TutorialSelectionPage.jsx # 4 category cards overview
│   │   ├── services/
│   │   │   └── apiData.js          # REST client with automatic offline fallback
│   │   ├── styles/
│   │   │   └── theme.css           # Global theme variables, colors, typography
│   │   ├── App.jsx                 # Route definitions & master shell
│   │   ├── index.css               # Global base reset
│   │   └── main.jsx                # React root mount entry point
│   ├── .env.example                # Frontend environment configuration template
│   ├── .gitignore                  # Frontend Git exclusion rules
│   ├── .oxlintrc.json              # Oxlint linter configuration
│   ├── index.html                  # HTML entry with responsive viewport tags
│   ├── package.json                # Frontend dependencies & build scripts
│   ├── vercel.json                 # Vercel deployment configuration
│   └── vite.config.js              # Vite build configuration
│
├── landscape/                      # Desktop UI reference mockups (15 screens)
├── potrait/                        # Mobile portrait UI reference mockups (15 screens)
├── .env.example                    # Root unified environment configuration specification
├── .gitignore                      # Master repository Git exclusion rules
├── LICENSE                         # Project license & third-party attributions
└── README.md                       # Master project documentation
```

---

## 📡 REST API Documentation

The backend exposes a secure, rate-limited REST API on port `5000`:

| Method | Endpoint | Description | Sample Response |
|:---:|---|---|---|
| `GET` | `/api/health` | Liveness probe returning server status and uptime | `{"status":"ok","uptime":120}` |
| `GET` | `/api/health/ready` | Readiness probe checking database connectivity | `{"status":"ready","database":"connected"}` |
| `GET` | `/api/tutorials` | List all 4 tutorial categories with nested lessons | `[{"id":"whatsapp","title":"WhatsApp",...}]` |
| `GET` | `/api/tutorials/:id` | Get details and lessons for a specific category | `{"id":"whatsapp","lessons":[...]}` |
| `GET` | `/api/lessons/:lessonId` | Get lesson details, parent tutorial, and audio tracks | `{"lesson":{...},"tutorial":{...},"audioFiles":[...]}` |
| `GET` | `/api/languages` | List all 8 supported languages | `[{"code":"hi","name":"Hindi",...}]` |
| `GET` | `/api/audio/:lessonId/:lang` | Get localized audio track URL for a lesson | `{"audioURL":"/assets/tutorials/audio/..."}` |
| `GET` | `/api/video/:lessonId` | Get demonstration video URL for a lesson | `{"videoURL":"/assets/tutorials/videos/..."}` |

---

## 🚀 Installation & Local Execution

### Prerequisites
- **Node.js:** v18.0.0 or higher
- **npm:** v9.0.0 or higher
- **MongoDB:** (Optional for local testing; required for database seeding) Local Community Server or MongoDB Atlas account.

### 1. Clone the Repository
```bash
git clone https://github.com/<your-username>/grand-mapa.git
cd grand-mapa
```

### 2. Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   npm install
   ```
2. Create your local environment configuration:
   ```bash
   cp .env.example .env
   ```
3. Configure variables in `backend/.env`:
   ```ini
   PORT=5000
   NODE_ENV=development
   MONGO_URI=mongodb://localhost:27017/grandmapa
   CORS_ORIGIN=http://localhost:5173
   ```
4. *(Optional)* Seed the database with the 16 canonical lessons:
   ```bash
   npm run seed
   ```
5. Start the backend server:
   ```bash
   npm run dev
   # or
   npm start
   ```
   *The backend will run at `http://localhost:5000`. You can verify liveness by opening `http://localhost:5000/api/health`.*

### 3. Frontend Setup
1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   npm install
   ```
2. *(Optional)* Configure environment variables in `frontend/.env`:
   ```bash
   cp .env.example .env
   ```
   ```ini
   VITE_API_URL=http://localhost:5000/api
   
   # Leave empty for local media testing, or point to your Cloudflare R2 bucket:
   VITE_MEDIA_BASE_URL=
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The application will open at `http://localhost:5173`.*

---

## 🖼️ User Interface & Screenshots

Grand MAPA's user interface is purpose-built for senior citizens, utilizing large touch targets (≥ 44px), readable typography, generous whitespace, and a calm pastel palette.

### 1. Homepage
The welcoming landing interface introduces Grand MAPA's core mission, featuring immediate entry into the tutorial directory and the foundational "Before We Start" introduction flow.

![Grand MAPA homepage](docs/screenshots/01-homepage.png)

---

### 2. Tutorials Dashboard
The central learning hub categorizes essential digital literacy skills into four familiar daily smartphone tools: WhatsApp, Phone Calling, Google Pay, and YouTube.

![Tutorials dashboard](docs/screenshots/02-tutorials-dashboard.png)

---

### 3. Language Selection
An accessible language switcher supporting 8 Indian regional languages, featuring large touch cards, native scripts, and real-time content availability indicators.

![Language selection](docs/screenshots/03-language-selection.png)

---

### 4. About Grand MAPA
The foundational mission, pedagogical approach, and accessibility principles that guide Grand MAPA's senior-first design.

![About Grand MAPA](docs/screenshots/04-about-grand-mapa.png)

---

### 5. Frequently Asked Questions
A dedicated, high-contrast FAQ section addressing common senior concerns regarding digital privacy, online safety, and application usage.

![Frequently asked questions](docs/screenshots/05-faq.png)

---

### 6. Available Lessons
Inside each category, seniors can browse clean, bite-sized lessons with duration badges and initiate guided video and voice playback at their own pace.

![Available lessons](docs/screenshots/06-available-lessons.png)

---

### 7. Lesson Completion
A positive, celebratory completion screen that commends the learner upon finishing a lesson, building confidence and encouraging continued digital exploration.

![Lesson completion certificate](docs/screenshots/07-completion-certificate.png)

---

### UI Reference Comparison (Mobile Portrait vs. Desktop Landscape)

| Mobile Portrait View (360px–430px) | Desktop Landscape View (1024px–1920px) |
|:---:|:---:|
| ![Home Mobile](potrait/1.png) | ![Home Desktop](landscape/1%20%201.png) |
| *Mobile Portrait Home Screen* | *Desktop Landscape Home Screen* |
| ![Tutorial Detail](potrait/4.1.png) | ![Tutorial Detail Desktop](landscape/4.1%20%204.1.png) |
| *Category Lessons View* | *Dual-Column Category View* |
| ![Video Player](potrait/5.png) | ![Video Player Desktop](landscape/5%20%205.png) |
| *Synchronized Video Workspace* | *Full-Width Video Player* |

---

## 🔮 Future Enhancements

- [ ] **Voice-Activated Navigation:** Spoken command recognition allowing seniors to navigate lessons by saying "Next", "Repeat", or "Play".
- [ ] **Additional Language Recordings:** Studio recordings for Gujarati, Rajasthani, and Bengali regular tutorials.
- [ ] **Interactive Practice Sandbox:** In-app simulated smartphone screen where grandparents can practice tapping and swiping without fear of making real phone calls or payments.
- [ ] **Caregiver Companion Mode:** PWA feature allowing family members to remotely recommend specific lessons to their grandparents via SMS or WhatsApp link.

---

## 🤝 Collaboration & Inquiries

We welcome collaborations with senior care foundations, NGOs, digital inclusion initiatives, and translators.
- **Inquiries & Partnerships:** Reach out via Email at `XYZ@gmail.com` or Phone at `+91 XXXXXXXXXX`.
- **Localization Contributions:** If you would like to contribute voice guidance recordings in additional Indian regional dialects, please contact the project team.

---

## 📄 Copyright & Licensing

Copyright © 2026 Grand MAPA. All Rights Reserved.

- **Application Code & Brand Identity:** Proprietary software of Grand MAPA.
- **Third-Party Libraries:** React, Vite, Express, and Mongoose are licensed under their respective open-source licenses (MIT/BSD).
- **Typography:** *Outfit* and *Inter* fonts are licensed under the [SIL Open Font License 1.1](https://openfontlicense.org/).
