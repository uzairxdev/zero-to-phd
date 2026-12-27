# Daily run (time zone Asia/Karachi, +05:00)

1. `git checkout main && git pull --rebase`, then `bash tools/setup.sh`. Read `CLAUDE.md`.
2. Look at `lessons/*/lesson.json`. If any lesson has `"status": "failed"`, read its `error` first. "YOUTUBE LOGIN EXPIRED" means stop and tell Uzair to run `tools/login.py` on his Mac. Otherwise fix the cause and set it back to `ready`.
3. Run `python3 tools/slot.py`: it shows the next free publish slot per format. If a format's next slot is more than 2 days away, enough videos are waiting: do not make that format again.
4. **Every day: one long video and one Short.** GitHub schedules them itself: long 10:00 and Short 16:00 New York time. The long video is the next lesson in `COURSE.md` with no `L` folder; the Short is that lesson's most surprising idea.
5. Write, look at the stills, build and check as `CLAUDE.md` says. Then set `"status": "ready"`, leave `publish_at` out, commit, push to `main`.
6. Wait for the GitHub Actions run, pull, and check that `status` became `uploaded`.
7. Report in 2-4 short lines in Urdu: titles, links, public times, anything Uzair must do.
