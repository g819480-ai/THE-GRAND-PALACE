# THE GRAND PALACE — Luxury Hotel Website Demo

A responsive, fictional five-star hotel website concept with scroll-triggered video tours.

## What's included

- Cinematic hero video slot
- Five floor-by-floor tour sections
- Three individual room-tour sections
- Video autoplay when a section enters the viewport
- Video pause when a section leaves the viewport
- Muted autoplay by default, with a global sound toggle
- Mobile navigation and responsive layouts
- Booking enquiry demo form with date validation
- Fictional hotel content and clearly marked demo-only booking flow
- No framework or package installation required

## Add the generated video clips

The website source is ready, but **AI-generated MP4 clips are not included in this source bundle**. Add your generated clips to `assets/videos/` using these exact filenames:

| File | Suggested generated scene |
|---|---|
| `hero-palace.mp4` | Cinematic exterior reveal and grand entrance of an imagined five-star palace hotel |
| `floor-01-arrival.mp4` | Slow camera walkthrough of a double-height marble lobby and reception |
| `floor-02-dining.mp4` | Elegant fine-dining restaurant, table settings and warm ambient lighting |
| `floor-03-wellness.mp4` | Serene luxury spa, indoor pool and treatment suite |
| `floor-04-suites.mp4` | Quiet corridor opening into a premium guest suite |
| `floor-05-rooftop.mp4` | Rooftop terrace, infinity pool and sunset skyline |
| `room-deluxe.mp4` | Full walkthrough of a deluxe king room |
| `room-premier.mp4` | Walkthrough of a premier suite with lounge and bathroom |
| `room-presidential.mp4` | Walkthrough of a grand presidential residence |

Recommended export:
- MP4 container, H.264 video, AAC audio if audio is included
- 1920×1080 (or 1080×1920 for vertical-only source, though landscape is preferred)
- 24–30 fps
- 8–20 seconds per clip is enough for a looping website tour
- Keep clips reasonably compressed for mobile data use
- No baked-in text, logos or subtitles; the website overlays its own labels

The video tags use `muted`, `loop` and `playsinline` for browser-friendly autoplay. Sound is off by default because most mobile browsers block autoplay with sound. Visitors can turn sound on using the floating sound control.

## Run locally

You can open `index.html` directly, or serve the folder with any static web server. For example:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Important demo notes

- THE GRAND PALACE, its room names, rates, amenities and guest experience are fictional.
- The enquiry form is a front-end demonstration only. It does not transmit, email or store submitted information.
- No real hotel availability or confirmed booking is represented.
- Replace fictional details and connect a secure booking/enquiry backend before using this design for a real hotel client.
