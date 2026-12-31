"""Post the next approved episode to TikTok and YouTube Shorts through Upload-Post.

python engine/post.py next         prints the next approved, unposted, animated episode (nothing if none)
python engine/post.py send <id>    posts out/<id>/video.mp4 and records it in posted.json

Needs UPLOAD_POST_API_KEY and UPLOAD_POST_USER (the new account's own Upload-Post profile,
never another channel's profile). PLATFORMS picks where, separated by commas
(tiktok, youtube, instagram); without it, TikTok and YouTube. An episode is only ever posted when Kieron has approved it.
"""
import json
import os
import re
import sys
import time
from datetime import datetime, timezone
from pathlib import Path

import requests

ROOT = Path(__file__).resolve().parent.parent
API = "https://api.upload-post.com/api"
LOG = ROOT / "posted.json"


def posted():
    return json.loads(LOG.read_text()) if LOG.exists() else {}


def script(ep):
    return json.loads((ROOT / "episodes" / ep / "script.json").read_text())


def wanted():
    """Platforms for this run: PLATFORMS, or only the ones in ONLY when that is set."""
    names = [p.strip() for p in (os.environ.get("PLATFORMS") or "tiktok,youtube").split(",") if p.strip()]
    if not names or set(names) - {"tiktok", "youtube", "instagram"}:
        sys.exit(f"PLATFORMS must be from tiktok, youtube, instagram, not {names}")
    only = os.environ.get("ONLY", "").strip()
    return [p for p in names if not only or p == only]


def left(ep):
    """Platforms this episode still has to go to. One we never heard back about counts as posted, so nothing goes up twice."""
    log = posted().get(ep, {})
    unsure = log.get("platforms", []) if log.get("status") == "submitted" else []
    return [p for p in wanted() if p not in log.get("urls", {}) and p not in unsure]


def due(ep):
    """An episode's `date` (YYYY-MM-DD) is the first day it may go out, so episodes made ahead still go one a day."""
    return script(ep).get("date", "") <= f"{datetime.now(timezone.utc):%Y-%m-%d}"


def next_up():
    for d in sorted((ROOT / "episodes").iterdir()):
        if (d / "shots.js").exists() and script(d.name).get("approved") is True and due(d.name) and left(d.name):
            return d.name


def record(ep, **entry):
    log = posted()
    log[ep] = {"at": datetime.now(timezone.utc).isoformat(timespec="seconds"), **entry}
    LOG.write_text(json.dumps(log, indent=1) + "\n")


def send(ep):
    s = script(ep)
    if s.get("approved") is not True:
        sys.exit(f"{ep} is not approved")
    if not due(ep):
        sys.exit(f"{ep} is not due until {s['date']}")
    platforms, before = left(ep), posted().get(ep, {})
    if not platforms:
        sys.exit(f"{ep} was already posted")
    user = os.environ.get("UPLOAD_POST_USER", "").strip()
    if user.lower() in ("", "default", "clivethecat", "leaftolion"):   # the other channels' profiles on the same Upload-Post account
        sys.exit("UPLOAD_POST_USER must be Fig's own Upload-Post profile")
    headers = {"Authorization": f"Apikey {os.environ['UPLOAD_POST_API_KEY']}"}
    old_urls = before.get("urls", {})
    data = [("user", user), *[("platform[]", p) for p in platforms],
            ("title", s["caption"] + " " + " ".join("#" + h for h in s["hashtags"])),
            ("privacy_level", "PUBLIC_TO_EVERYONE"), ("is_aigc", "true"),
            ("disable_duet", "false"), ("disable_stitch", "false"), ("disable_comment", "false"),
            ("cover_timestamp", "1000"), ("async_upload", "true")]
    if "youtube" in platforms:   # upright and under 3 minutes, so YouTube makes it a Short; 23 = Comedy
        data += [("youtube_title", s["yt_title"][:100]), ("privacyStatus", "public"), ("categoryId", "23"),
                 ("youtube_description", f"{s['caption']}\n\nFig is a street fox who lives under the shed at Number 10. An original animated comedy series.\n\n"
                                         + " ".join("#" + h for h in s["hashtags"])),
                 ("containsSyntheticMedia", "true"), ("selfDeclaredMadeForKids", "false")]
        data += [("tags[]", h) for h in s["hashtags"]]
        if os.environ.get("YOUTUBE_AT") and not re.fullmatch(r"[0-2]\d:[0-5]\d", os.environ["YOUTUBE_AT"]):
            sys.exit("YOUTUBE_AT must look like 18:00")
        if os.environ.get("YOUTUBE_AT"):   # e.g. 17:30 (UTC) today: uploads now, YouTube makes it public then
            data.append(("youtube_publish_at", f"{datetime.now(timezone.utc):%Y-%m-%d}T{os.environ['YOUTUBE_AT']}:00Z"))
    if "instagram" in platforms:
        data += [("media_type", "REELS"), ("is_ai_generated", "true"), ("thumb_offset", "1000")]
    with open(ROOT / "out" / ep / "video.mp4", "rb") as f:
        r = requests.post(f"{API}/upload", headers={**headers, "Idempotency-Key": f"fig-{ep}-{'-'.join(platforms)}-{before.get('request_id', 'first')}"}, data=data,
                          files={"video": (f"{ep}.mp4", f, "video/mp4")}, timeout=600)
    if r.status_code >= 400:
        try:
            why = str(r.json().get("message") or r.json().get("error") or "")
        except ValueError:
            why = ""
        # the logs are public: never print email addresses
        sys.exit(f"Upload-Post refused {ep}: HTTP {r.status_code} {re.sub(r'[^ ]+@[^ ]+', '[email]', why)[:300]}")
    req = r.json().get("request_id")
    # recorded before waiting, so a timeout can never lead to a second post
    record(ep, status="submitted", platforms=platforms, request_id=req, urls=old_urls)
    for _ in range(40):
        time.sleep(15)
        body = requests.get(f"{API}/uploadposts/status", headers=headers, params={"request_id": req}, timeout=30).json()
        if body.get("status") in ("completed", "failed"):
            results = {x.get("platform"): x for x in body.get("results") or []}
            ok = [p for p in platforms if results.get(p, {}).get("success")]
            status = "posted" if ok == platforms else "partly posted" if ok else "failed"
            record(ep, status=status, platforms=platforms, request_id=req,
                   urls={**old_urls, **{p: results[p].get("post_url") for p in ok}},
                   errors={p: results.get(p, {}).get("error_message") or "no result" for p in platforms if p not in ok})
            print(ep, status, "" if ok == platforms else posted()[ep]["errors"])
            return 0 if ok == platforms else 1
    print(ep, "still processing at Upload-Post; check it by hand")
    return 1


if __name__ == "__main__":
    if sys.argv[1] == "next":
        print(next_up() or "")
    else:
        sys.exit(send(sys.argv[2]))
