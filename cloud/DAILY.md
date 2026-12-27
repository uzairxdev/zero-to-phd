# Daily run (time zone Asia/Karachi, +05:00)

1. `git fetch -q origin main && git checkout -q -B main origin/main` (cloud checkouts start detached), then `bash tools/setup.sh`. Read `CLAUDE.md`.
2. Look at `lessons/*/lesson.json`. If any lesson has `"status": "failed"`, read its `error` first. "YOUTUBE LOGIN EXPIRED" means stop and tell Uzair to run `tools/login.py` on his Mac. Otherwise fix the cause and set it back to `ready`.
3. Run `python3 tools/slot.py`: it shows the next free publish slot per format. If a format's next slot is more than 2 days away, enough videos are waiting: do not make that format again.
4. **Every day: one long video and one Short.** GitHub schedules them itself: long 10:00 and Short 16:00 New York time. The long video is the next lesson in `COURSE.md` with no `L` folder; the Short is that lesson's most surprising idea. Finish and push the long video first; if there is no time left for the Short, say so.
5. Write, look at the stills, build and check as `CLAUDE.md` says. Then set `"status": "ready"`, leave `publish_at` out, commit, `git push origin HEAD:main` (if rejected: `git pull --rebase origin main`, push again). Check with `git fetch -q origin && git log origin/main -1 --oneline` that it is on GitHub: nothing is uploaded before that.
6. Wait for the GitHub Actions run (a long video takes about an hour; if `gh` is missing, look at `git fetch` every few minutes for the "Record build and upload results" commit), pull, and check that `status` became `uploaded`.
7. Report in 2-4 short lines in Urdu: titles, links, public times, anything Uzair must do.
