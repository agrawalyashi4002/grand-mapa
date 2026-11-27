# Audio Files — Grand MAPA

## Directory Structure

Place MP3 audio files here. No code changes are required when files are added.

```
public/assets/audio/
├── en/          ← English
│   ├── {lessonId}.mp3
│   └── ...
├── hi/          ← Hindi
├── pa/          ← Punjabi
├── raj/         ← Rajasthani
├── mr/          ← Marathi
├── te/          ← Telugu
├── gu/          ← Gujarati
└── bn/          ← Bengali
```

## Naming Convention

Each file must be named exactly after the MongoDB lesson `_id`:

```
/public/assets/audio/hi/64f1a2b3c4d5e6f708091234.mp3
```

## How it Works

- When a user presses **Play Video**, the video AND the corresponding language MP3 start together
- When the video is **paused**, the MP3 pauses too
- When the user **seeks** the video, the MP3 jumps to the same position
- The **Listen** button plays ONLY the MP3 (no video)
- When the user **changes language**, the audio track switches automatically

Until real MP3 files are uploaded, the audio element will silently fail — the video and UI continue working normally.
