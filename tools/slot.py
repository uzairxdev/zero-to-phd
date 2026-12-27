#!/usr/bin/env python3
"""Publish times. Every upload is scheduled; nobody has to make a video public by hand.

  python3 tools/slot.py        shows the next free slot for a long video and a Short

Long 10:00 New York: morning in the US, afternoon in Europe, evening in Pakistan and India.
Short 16:00 New York: Shorts do best in the late afternoon and evening; comes after the day's long video.
One slot per format per New York day. New York time is used so US summer/winter time is handled.
"""
import datetime as dt, glob, json, os
from zoneinfo import ZoneInfo
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); NY = ZoneInfo("America/New_York")
HOUR = {"long": 10, "short": 16}; MARGIN = dt.timedelta(minutes=30)


def when(t):
    """A scheduled time as a datetime, or None for missing/"private"."""
    return dt.datetime.fromisoformat(t) if t and t != "private" else None


def taken(fmt, skip=None):
    """New York days that already have a video of this format."""
    days = set()
    for p in glob.glob(f"{ROOT}/lessons/*/lesson.json"):
        l = json.load(open(p))
        if l["format"] != fmt or p.split("/")[-2] == skip or l.get("status") not in ("ready", "uploaded"): continue
        t = when(l.get("published_at") if l["status"] == "uploaded" else l.get("publish_at"))
        if t: days.add(t.astimezone(NY).date())
    return days


def next_slot(fmt, skip=None, now=None, busy=None):
    now = now or dt.datetime.now(dt.timezone.utc); busy = taken(fmt, skip) if busy is None else busy; day = now.astimezone(NY).date()
    while True:
        t = dt.datetime.combine(day, dt.time(HOUR[fmt]), NY)
        if t.astimezone(dt.timezone.utc) >= now + MARGIN and day not in busy: return t.isoformat()
        day += dt.timedelta(days=1)


if __name__ == "__main__":
    for f in HOUR:
        t = when(next_slot(f)); print(f"{f:5} {t:%a %d %b %H:%M} New York = {t.astimezone(ZoneInfo('Asia/Karachi')):%a %d %b %H:%M} Pakistan")
