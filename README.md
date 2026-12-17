# John Mark Sison — AI Video Specialist

Portfolio site: https://johnmarksison.github.io/portfolio/

Plain HTML, CSS and JavaScript, served by GitHub Pages from the `main` branch. No build step.

## Editing
- **Copy:** hero, about, contact text live in `index.html`. Process stages, comparison, tools and FAQ are in `assets/js/content.js`.
- **Videos:** order, style blurbs and the three-tag captions are in `assets/js/videos.js`. Cards appear in the order listed.
- **Video host:** `VIDEO_CONFIG.base` in `assets/js/videos.js` points at the Cloudflare R2 public URL. Each video streams from `<base>/<id>/index.m3u8`.

## Adding or replacing a video
1. `tools/encode.sh original.mp4 out/<id>.mp4` (H.264, 2s keyframes, normalised audio)
2. `tools/make_hls.sh out/<id>.mp4 hls/<id>` (1080/720/480 adaptive stream)
3. `python3 tools/upload_r2.py hls` with the R2 env vars set
4. Poster: `ffmpeg -ss 1.2 -i original.mp4 -frames:v 1 -vf scale=600:-2 -c:v libwebp -quality 78 assets/posters/<id>.webp`
5. Add the entry to `assets/js/videos.js`.
