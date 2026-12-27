# Zero to PhD: rules for making lessons

YouTube channel **Zero to PhD** (@ZeroToPhD, `UCKsTUwkFS5TnF_tuR2YveWw`): a complete computer course from "What is a computer?" to research level. The owner (Uzair) has no time to manage it, so each run finishes its work and reports briefly.

## How it fits together
- `COURSE.md`: 150 lessons, in order. `lessons/L<level>.<2-digit lesson>-<slug>/` is the long video (16:9), `lessons/S...` its Short (9:16).
- A lesson = `lesson.json` (title, description, tags, spoken `lines`, `status`, `publish_at`) + `scene.js` (drawing code using `kit/kit.js`).
- `python3 kit/build.py <lesson> --stills auto` draws a contact sheet; without `--stills` it builds `out/<lesson>/final.mp4`.
- Pushing a lesson with `"status": "ready"` to `main` makes GitHub Actions build and upload it. Never upload from a session.
- Model to copy for quality: `lessons/L1.01-what-is-a-computer` and `lessons/S1.01-what-is-a-computer`.

## Voice
- The published voice is Chatterbox, made on GitHub Actions (`VOICE=natural`), which checks every line with Whisper. `voice/narrator.wav` is Uzair's own voice, recorded and given by him for this channel. Never use anyone else's voice there.
- Sessions build with a quick draft voice, so exact times differ from the published video: always sync with `S(...)`, never with fixed seconds, and keep Shorts under 50 s in draft.
- Uzair wants the music quiet: keep the voice at least 20 dB above it (build.py prints this).

## Teaching
- One idea per lesson. Open with a question a beginner would ask. One everyday comparison, then the correct term, then a worked example on screen, a 3-point recap, one small thing to try, and the name of the next lesson.
- Use only ideas from earlier lessons. Simple English, short sentences. From Level 5, add a clearly marked deeper part with notation.
- **Facts must be right.** Check every number, date and claim against a reliable source (standards, textbooks, official docs) before writing it. Leave out what cannot be checked. Compute worked examples in real code.
- Long: 3-8 minutes (as long as the idea needs). Short: 25-55 s, the lesson's single most surprising idea, hook text on the first frame.

## Look
- Hand-drawn ink on tinted paper, the blue robot as the guide. Each lesson must be visually its own: different props, places, comparisons, layouts and `bg` colours, all drawn from the topic. YouTube does not monetise videos that look made from one template, so never re-skin an old lesson.
- Draw new props in the lesson's `scene.js`; move one into `kit/kit.js` only when a third lesson needs it.
- Everything is original. No brands, logos, known characters, real people's likenesses, or copied scripts.
- Sync to speech with `S('line','word')`. Text at least 42 px (long) or 72 px (Short). Shorts keep y 1420-1920 free for captions and the YouTube buttons.

## Titles, thumbnails, descriptions (approved by Uzair, 2026-12-27)
- Style to match: `brand/thumbnails-approved.jpg`, code in `brand/thumbs.js` (helpers `HO`, `BG`, `RAYS`, `ARROW`). Copy what you need into the lesson's `thumb()`.
- Thumbnail: one big object, 2-4 words in huge outlined letters, strong contrast, a question or tension in the picture. No lesson number. Keep the bottom-right corner free for YouTube's time label. Each lesson gets a new scene, never the same layout recoloured.
- Title: curiosity first, under 60 characters, true to the video. No "Lesson N" or "Complete Guide"; the lesson number goes in the description.
- The video must answer the thumbnail's question early.
- Description: first two lines are the hook plus the words people search for, then chapters, then "Zero to PhD, Level X, Lesson Y" and the next lesson.
- **Lesson L1.01, before it is set to "ready":** title "There's a Computer Hiding in Your Washing Machine", thumbnail `TH.wash()`. L1.08 uses `TH.ram()`, title "Why Your Computer Forgets Everything When It Turns Off". L1.15 uses `TH.power()`, title "You Press the Power Button. Then What?".
- Custom thumbnails and videos over 15 minutes need the channel's phone verification (YouTube Studio, Settings, Channel, Feature eligibility, Intermediate features). Check with Uzair that it is done before the first long upload.

## Every lesson must pass, before "ready"
1. Open `stills.jpg` and look at every frame: no overlaps, nothing cut off, nothing empty for more than a second, no wrong facts in the drawings.
2. `python3 kit/build.py <lesson>` finishes without CHECK FAILED.
3. `python3 tools/check_voice.py <lesson>`: only spelling/number differences.
If something still fails after 3 tries, leave it as `"status": "draft"`, push, and say what is wrong.

Never print or commit YT_TOKEN_ZEROTOPHD. Never change `upload_youtube.py`'s channel check.
