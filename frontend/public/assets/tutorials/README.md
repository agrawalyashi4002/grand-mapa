# Grand MAPA — Tutorial Media Directory

This directory is designated for tutorial video and audio media files during local development.

## Production Media Delivery
In production, media assets are delivered from **Cloudflare R2** or an external CDN via the `VITE_MEDIA_BASE_URL` environment variable:
```ini
VITE_MEDIA_BASE_URL=https://pub-xxxxxxxx.r2.dev
```

## Local Offline Testing
To test media locally without cloud storage:
1. Place the silent demonstration MP4 video files in `frontend/public/assets/tutorials/videos/`.
2. Place the localized MP3 audio files in `frontend/public/assets/tutorials/audio/`.
3. Leave `VITE_MEDIA_BASE_URL` empty or unset in `frontend/.env`. The application will automatically stream from local files.
