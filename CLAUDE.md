# Zero to PhD: rules for making lessons

YouTube channel **Zero to PhD** (@ZeroToPhD, `UCKsTUwkFS5TnF_tuR2YveWw`): a complete computer course from "What is a computer?" to research level. The owner (Uzair) has no time to manage it, so each run finishes its work and reports briefly.

## How it fits together
- `COURSE.md`: 150 lessons, in order. `lessons/L<level>.<2-digit lesson>-<slug>/` is the long video (16:9), `lessons/S...` its Short (9:16).
- A lesson = `lesson.json` (title, description, tags, spoken `lines`, `status`, `publish_at`) + `scene.js` (drawing code using `kit/kit.js`).
- `python3 kit/build.py <lesson> --stills auto` draws a contact sheet; without `--stills` it builds `out/<lesson>/final.mp4`.
- Pushing a lesson with `"status": "ready"` to `main` makes GitHub Actions build and upload it. Never upload from a session.
- **Every upload is scheduled** (Uzair, 2026-12-27: he has no time to make videos public by hand). Leave `publish_at` out: `tools/slot.py` picks the next free slot, long 10:00 and Short 16:00 New York time (20:00 and 02:00 in Pakistan in winter, one hour earlier in US summer time). Use `"private"` only when Uzair asks for a private test. Once YouTube Studio shows when this channel's viewers are online, change the hours there to match.
- Model to copy for quality: `lessons/L1.01-what-is-a-computer` and `lessons/S1.01-what-is-a-computer`.

## Voice
- Uzair approved the voice on 2026-12-27; keep it. It is Chatterbox Turbo speaking as `voice/approved.wav`, made on GitHub Actions and shared over several machines, with Whisper checking every line. If Uzair ever records himself, that goes in `voice/narrator.wav`. Never use another real person's voice.
- `"status": "preview"` only speaks: the voices land on the branch `samples`. To build with them here: `git fetch origin samples; git archive FETCH_HEAD | tar x -C spoken`, then `VOICE=natural python3 kit/build.py <lesson>`. Repair single lines with `"speak_only": ["id"]` and join runs with `tools/collect.txt`.
- Sessions build with a quick draft voice, so exact times differ from the published video: always sync with `S(...)`, never with fixed seconds, and keep Shorts under 50 s in draft.
- Uzair wants the music quiet: keep the voice at least 20 dB above it (build.py prints this).

## Teaching
- One topic per lesson, explained completely. Open with a question a beginner would ask. One everyday comparison, then the correct term, then a worked example on screen, a 3-point recap, one small thing to try, and the name of the next lesson.
- Use only ideas from earlier lessons. Simple English, short sentences. From Level 5, add a clearly marked deeper part with notation.
- **Facts must be right.** Check every number, date and claim against a reliable source (standards, textbooks, official docs) before writing it. Leave out what cannot be checked. Compute worked examples in real code.
- Long: **at least 20 minutes, up to an hour when the topic needs it** (Uzair, 2026-12-27): explain the whole topic from the very beginning, every part of it. Reach the length with teaching (more examples, a worked case, a quiz, history, common mistakes), never with repetition or slow talk. About 3,300 words make 20 minutes. Use `chapters` in lesson.json and `withChapters()`.
- Every day: one long video and one Short. Short: 25-55 s, the lesson's single most surprising idea, hook text on the first frame.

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
- **Lesson L1.01, before it is set to "ready":** title "What Is a Computer? Explained From Zero" (Uzair asked for "What is a computer" in the title on 2026-12-27), thumbnail `TH.wash()`. L1.08 uses `TH.ram()`, title "Why Your Computer Forgets Everything When It Turns Off". L1.15 uses `TH.power()`, title "You Press the Power Button. Then What?".
- Custom thumbnails and videos over 15 minutes need the channel's phone verification (YouTube Studio, Settings, Channel, Feature eligibility, Intermediate features). Check with Uzair that it is done before the first long upload.

## Every lesson must pass, before "ready"
1. Open `stills.jpg` and look at every frame: no overlaps, nothing cut off, nothing empty for more than a second, no wrong facts in the drawings.
2. `python3 tools/check_blank.py <lesson>` prints "no empty moments" (stills miss gaps between lines: lesson 1 first had 24 empty stretches of 1-6 s). Start each scene with its title or first drawing at the line's start, and show waiting cards or outlines for things that are named later.
3. `python3 kit/build.py <lesson>` finishes without CHECK FAILED.
4. `python3 tools/check_voice.py <lesson>`: only spelling/number differences.
If something still fails after 3 tries, leave it as `"status": "draft"`, push, and say what is wrong.

Never print or commit YT_TOKEN_ZEROTOPHD. Never change `upload_youtube.py`'s channel check.
