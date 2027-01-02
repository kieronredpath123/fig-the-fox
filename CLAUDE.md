# Fig the Fox

3D animated comedy shorts for their own YouTube channel and TikTok account. Owner: Kieron. Separate from FinShorts, Clive and Leaf to Lion:
never share their Upload-Post profiles, scripts or state. The engine began as a copy of Clive's.

## The show
Fig is a street fox who lives under the shed at 10 Downing Street. He talks to the camera like a heist boss planning a job. Each episode
is one job, one plan and one new way for it to go wrong, and its last line sets up the next. Night episodes are raids; day episodes are
adventures around central London (Kieron, 31 Dec 2026). The series plan (bins, inside the house, the Baker Street detective, the long way
home, the palace job) is in `docs/series-plan.md`.

## Rules
- Kieron asked for the first episode to go out the night it was made (31 Dec 2026). From then on show him each finished episode before
  it goes out, unless he says otherwise; only then is `"approved"` true in its `script.json`.
- No real people: the Prime Minister is never named or shown above the knees, the house cat is our own (not the real one), no real royals.
  No politics: Fig cares about food.
- No guns or bullets. Security fights back with sprinklers, tennis balls, nets, lasers (advice given to Kieron 31 Dec; ask before changing).
- The Baker Street detective comes from the original, out-of-copyright stories; copy no film or TV version. Original only everywhere else:
  nothing from Over the Hedge or any other show (no raccoon, no turtle, none of their names, looks or jokes).
- Over 61 seconds. First line is 10 words or fewer and states the absurd situation. Short sentences. No swearing. Nothing cruel to Fig.
- Every episode needs a different situation and a different outcome: YouTube won't pay for repeated or templated ones.
- Background sound from start to finish (`room` / `rooms` in script.json; `garden` is night outside). Keep it under the voice.
- Exactly 5 hashtags. `yt_title` has no hashtags. Videos carry the AI label and are not marked "made for kids".
- This repo is public (free Actions): no keys, emails or private details in files or logs. The Upload-Post key lives only in the repo's
  Actions secrets.
- Make episodes on Fable 5.2. Before an episode is shown or posted, look at stills of every shot and one frame a second of the finished
  video for: things passing through each other, lids and doors moving the way real ones do, props staying where the last shot left them,
  everything held by something (nothing floats), Fig's face clear of the captions, captions matching the spoken words, and anything the
  story says happened being visible (Kieron, 31 Dec: "make sure that you see Fig getting the chicken out the bin").

## How it works
- `episodes/<id>/script.json`: `date` (first day it may go out), lines (`shot`, `who`, `text`, `gap`, `fx`, `hush`, `take`), hook card, caption.
- `episodes/<id>/shots.js`: one function per shot id; `night` lists the shots lit as night.
- `engine/stage.js`: Fig (`Fg`), the officer (`Cop`), the man in slippers (`Man`: hooded dressing gown, only ever seen from behind, nobody in particular), people,
  props (bin, padlock, rubbish bag, sausage string `links`, sprinkler and its `water.jet`, plate and toast, robin, barbecue, drumstick, three garden `chairs`, `bunting`, three `loose` sausages, tennis ball `launcher`, twelve `balls`, `kennel`, dog `bowl`, the guard dog `Dog`, `backwall` = the back of the house with the door and its flap), sets (`door10` = the front door, `garden`).
- Story so far, keep it true in later episodes: since episode 2 the bin has a hasp (`bin.hasp(1)`) and its padlock was left lying on the grass in front of the bin;
  a pop-up sprinkler came up in the lawn in front of the shed at the end of episode 2. Episode 3: the bin is locked again (padlock back on the hasp), the sprinkler follows
  Fig and soaked the man, who dropped his plate on the lawn by the bin; the sprinkler went back down; a robin landed on the fence ; episode 4: the robin is now Fig's lookout, paid in crumbs (the deal was two a day), the sprinkler also fires by day, and three white chairs and flags appeared; episode 5 (night): garden party, barbecue on the lawn, the robin landed on the man's hood while Fig took three sausages, the robin flew off with one, and a blue ball launcher by the shed turned to point at Fig ; episode 6 (day): the party things are gone, the launcher fired ten balls, Fig caught the last and kept reloading the machine himself, and a kennel appeared on the right by the flower bed; episode 7 (night): the launcher and balls are gone bar one ball, a very large soft guard dog (cream, brown ears, red collar) only wants the ball, Fig ate the dinner from his bowl, and the dog showed him the flap in the back door of the house, which the dog is too big for (episode 8 is the cat flap; series 2 goes inside).
- Record voices before rendering anything: with a render running beside it, a line takes three minutes to record and not seven seconds.
- Kieron gave standing approval on 1 Jan 2027: Fig episodes go out without waiting for his yes, one public at about 12:30 and one at 19:00 UK every day. Still run every check
  below and send him the video and its thumbnail. Upload both at about 08:45 UK with `youtube_at` (UTC) set.
- `engine/voices.py <id>` records new lines with Chatterbox Turbo from `engine/voices/fig.flac` (a made-up British voice, not a real person);
  commit the recordings. `engine/sound.py <id>` mixes and sets the timing. `engine/render.js <id>` renders; `... stills 1,5,20` for check frames
  (`W=540` for bigger ones).
- GitHub renders slowly, so push the finished `video.mp4` as the only file on a branch `renders/<id>`; workflow `episode` posts that one.
- `engine/thumb.js <id> <seconds> "LINE ONE" "LINE TWO" <out.jpg>` makes the thumbnail Kieron asks for with each video (a frame without captions plus the title).
- Workflow `episode` is run by hand (tick `post`, and give `youtube_at` a UTC time so YouTube publishes it later). Upload in the morning (after 08:15 UK):
  Upload-Post's shared YouTube limit refuses evening uploads. Kieron wants two a day; proposed 12:30 and 19:00 UK, not yet confirmed. Episode 1 was uploaded by hand.

## Setup
`npm ci`, `pip install -r requirements.txt`, ffmpeg. Recording needs `requirements-voices.txt` in its own virtual environment.
Secret `UPLOAD_POST_API_KEY`; variables `UPLOAD_POST_USER` (Fig's own Upload-Post profile; default `Figthefox`), `PLATFORMS` (default `youtube`; make it `tiktok,youtube` once Fig has a TikTok account connected) and
optionally `POSTING_ENABLED`.
