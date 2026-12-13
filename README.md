# M. Karthik — Creative Portfolio

Responsive Next.js portfolio with clickable project cards and individual project watch pages. Built with Next.js 16, React 19 and Tailwind CSS 4.

## 1. Install and run locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## 2. Add your local videos and posters in VS Code

In the VS Code Explorer, open:

- `public/media/local/videos/` — add MP4 files
- `public/media/local/posters/` — add poster/thumbnail images (JPG, PNG or WebP)
- `public/media/local/captions/` — add optional WebVTT subtitle files (`.vtt`)

Use these exact filenames unless you also update `lib/projects.ts`:

| Project | Video filename | Poster filename | Captions filename |
|---|---|---|---|
| The Power of Ramayana | `the-power-of-ramayana.mp4` | `the-power-of-ramayana.jpg` | `the-power-of-ramayana-en.vtt` |
| Sour Grapes | `sour-grapes.mp4` | `sour-grapes.jpg` | `sour-grapes-en.vtt` |
| Monkey and Two Cats | `monkey-and-two-cats.mp4` | `monkey-and-two-cats.jpg` | `monkey-and-two-cats-en.vtt` |
| Metal Heart Rising | `metal-heart-rising.mp4` | `metal-heart-rising.jpg` | `metal-heart-rising-en.vtt` |
| Lion and the Mouse | `lion-and-the-mouse.mp4` | `lion-and-the-mouse.jpg` | `lion-and-the-mouse-en.vtt` |
| Clothing Store | `clothing-store.mp4` | `clothing-store.jpg` | `clothing-store-en.vtt` |
| VAIBA CRAFTS | `vaiba-crafts.mp4` | `vaiba-crafts.jpg` | `vaiba-crafts-en.vtt` |

The Ramayana card is first in the film list and Lion and the Mouse is fifth, matching your revised order. Add a poster with the exact filename and it replaces the abstract placeholder artwork automatically. Click any card to open its watch page.

## 3. Keep a separate folder for online media

The project includes `media-online-upload/` at the project root. Put the same filenames in its `videos/`, `posters/` and `captions/` folders. This folder is a staging folder for uploading media to your hosting account; it is not a browser-accessible folder by itself.

For example, on cPanel hosting create this public folder:

`public_html/portfolio-media/`

Upload the contents so the resulting URLs look like:

- `https://YOUR-DOMAIN.com/portfolio-media/videos/the-power-of-ramayana.mp4`
- `https://YOUR-DOMAIN.com/portfolio-media/posters/the-power-of-ramayana.jpg`
- `https://YOUR-DOMAIN.com/portfolio-media/captions/the-power-of-ramayana-en.vtt`

Replace `YOUR-DOMAIN.com` with your real domain. Do not use a Windows disk path in a website. The media must be available over HTTP/HTTPS. Use a host that supports MP4 byte-range requests so visitors can seek through videos smoothly.

## 4. Switch between local and online media

For local testing, create `.env.local` in the project root:

```env
NEXT_PUBLIC_MEDIA_SOURCE=local
```

For the deployed website, set these environment variables in your hosting dashboard (or in the production environment file if your host supports it):

```env
NEXT_PUBLIC_MEDIA_SOURCE=online
NEXT_PUBLIC_MEDIA_BASE_URL=https://YOUR-DOMAIN.com/portfolio-media
```

After changing environment variables, restart the dev server or redeploy the site. These are public media URLs, not secrets. Keep `.env.local` out of Git.

## 5. Player features

The project watch page uses the browser’s native HTML5 video controls for play/pause, timeline seeking, volume, mute and fullscreen. A separate playback-speed selector is provided, and an optional CC toggle appears when a matching `.vtt` file exists. The player also displays loading and useful playback error messages. Create a WebVTT file beginning with `WEBVTT`, followed by timestamped cues, for example:

```vtt
WEBVTT

00:00:01.000 --> 00:00:04.000
Your subtitle text goes here.
```

The main controls are browser-native HTML video controls. Playback behavior and supported codecs still depend on the visitor's browser/device. H.264 MP4 is a broadly compatible export choice.

## 6. Avoid development refreshes and improve video playback reliability

For testing on your own computer, `npm run dev` is convenient while you are editing. It runs Next.js in development mode and includes Fast Refresh / development tooling. Do not use the development server as the final employer-facing or public presentation server. After making your changes, run a production build and start the production server:

```bash
npm run build
npm run start
```

If you need to view the production server from another device on the same Wi-Fi/LAN, use:

```bash
npm run build
npm run start -- --hostname 0.0.0.0
```

Then open `http://YOUR-COMPUTER-LAN-IP:3000` on the other device. Keep the computer awake, keep the server terminal running, and avoid changing source files while presenting. A browser tab does not host the website by itself; the computer/server and network must remain available.

The shared video player now preloads more media data, reports buffering separately from playback errors, and its retry button attempts to resume near the last playback position. This improves recovery but cannot compensate for a sleeping computer, unstable Wi-Fi, an overloaded host, a damaged MP4, or a media server that does not support HTTP byte-range requests. For public hosting, upload videos to a reliable media host/CDN that supports byte ranges. A valid range response is normally HTTP `206 Partial Content`; the response should include `Accept-Ranges: bytes` and a `Content-Range` header. Use MP4 encoded as H.264 video + AAC audio for broad browser support.

If playback stops, note the exact time and check the player error message. Error code 2 indicates a network/host interruption; code 3 indicates a decoding/codec problem; code 4 indicates an inaccessible URL or unsupported source. Test the exact video URL directly in a new browser tab as well.

## 7. Build and deploy

```bash
npm run build
npm start
```

Upload/deploy the Next.js project as required by your host, and upload the online media folders separately to the public media directory. Never share private source footage; anything placed in a public media folder can be viewed by anyone who has the URL.

## Add your own poster images

Place your seven JPG poster images in `public/media/local/posters/`. Use the exact filenames in `POSTER-IMAGE-NAMES.txt`. Each poster automatically appears on its matching portfolio card and on that project's video player before playback. Recommended size is 1920 × 1080 (16:9). For online hosting, upload the same files to your media host's `posters/` folder.

## Portfolio update — 11 projects

The portfolio now contains nine film/animation projects and two website projects.

Add the four new MP4 files to `public/media/local/videos/` using the exact names in `PROJECT-MEDIA-FILE-NAMES.txt`.

The two Fizz Soda poster PNG files are included in `public/media/local/posters/`. Posters for Metal Heart Rising – Version 2 and Hare vs Tortoise can be added later using the filenames in that guide.

Clothing Store and VAIBA CRAFTS are configured as website project pages. Their live URLs have not yet been supplied. Add a `websiteUrl` property to the matching entries in `lib/projects.ts` when the URLs are ready.

## Portfolio layout (December 2026 update)

The selected-work section is arranged in this order:
1. The Power of Ramayana — featured full-width project.
2. Metal Heart Rising, Metal Heart Rising – Version 2, Fizz Soda Ad, Fizz Soda Ad 2 — four medium cards in a two-column grid.
3. Hare vs Tortoise, Sour Grapes, Lion and the Mouse, Monkey and Two Cats — four medium cards in a two-column grid.
4. Clothing Store and VAIBA CRAFTS — website projects at the bottom.

The existing project pages and shared video player are retained. Existing local video files should remain in `public/media/local/videos/`; this source ZIP intentionally does not include large MP4 files. Existing poster files are included where they were present in the uploaded source archive. Add the remaining posters using the filenames in `POSTER-IMAGE-NAMES.txt`.
