# Daily run (time zone Asia/Karachi, +05:00)

1. `git checkout main && git pull --rebase`, then `bash tools/setup.sh`. Read `CLAUDE.md`.
2. Look at `lessons/*/lesson.json`. If any lesson has `"status": "failed"`, read its `error` first. "YOUTUBE LOGIN EXPIRED" means stop and tell Uzair to run `tools/login.py` on his Mac. Otherwise fix the cause and set it back to `ready`.
3. If a lesson with today's date in `publish_at` already exists for a format, do not make that format again.
4. **Short, every day** (public 18:00). **Long video on Monday, Wednesday and Friday** (public 20:00). The long video is the next lesson in `COURSE.md` with no `L` folder. The Short comes from the newest lesson that has a long video; days without a new lesson get a second or third Short from that lesson, each on a different idea (`S1.02b-...`).
5. Write, look at the stills, build and check as `CLAUDE.md` says. Then set `"status": "ready"` and `publish_at`, commit, push to `main`.
6. Wait for the GitHub Actions run, pull, and check that `status` became `uploaded`.
7. Report in 2-4 short lines in Urdu: titles, links, public times, anything Uzair must do.
