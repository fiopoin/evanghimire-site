## Jokes page on the website (Raj, Dec 10, 2026)

evanaama.com/jokes.html shows every joke, Time Fixers post and holiday post that went out, newest first. It is built by tools/build_posts.py from log.json, tf_log.json and specials.json, and the "Jokes page" GitHub workflow rebuilds it on every push that changes those files. So always log each post (log.json or tf_log.json) and commit its PNG; nothing else is needed. A one off holiday post goes in specials.json with its image path.

## Standard check: no block covers a character (Raj, Dec 9, 2026)

Every joke post, Time Fixers post, story, comic panel and game episode is checked so that no text block,
sign, badge, bubble, tray, card, meter or slider covers a character's face, or more than 30% of their body.
make_post.py and make_timefixers.py print a LAYOUT WARNING when it happens; fix and re-render until none print.
In Time Fixers scene mode the people live inside the photo, so the spec must list every person in "people"
as [name, x, y, w, h] boxes on the 1080x1350 canvas (Evan, Aama, the inventor and anyone else); the check
warns when "people" is missing. A character drawn inside a joke's art goes in a <g data-person="name">.
Then open the PNG and look: faces clear, bodies clear, nothing hidden behind the sign or bubble.
For game episodes run tools/cover.py (serve play/ on localhost:8766 first) at phone, full and small sizes; it must print CLEAN.

# Evan & Aama daily joke post

One kids joke graphic a day, every day of the year, on the Evan & Aama Instagram (@evanandaama), Facebook Page, LinkedIn Page (evan-aama) and X (@evanaama, posted through Buffer once that account is connected there). X gets a shorter text under 280 characters.

- `make_post.py spec.json out.png` renders a 1080x1350 post and prints `LAYOUT WARNING` lines if text or characters overlap or leave the canvas.
- `make_story.py spec.json post.png story.png` turns the post into a 1080x1920 story image (post framed in the safe zone, spec bg and confetti around it). Stories go to Instagram at the same time as the feed post; Facebook gets them through Instagram's "Share your story to Facebook" setting.
- `examples/` holds the first week's specs (Nov 28 to Dec 4, 2026). Copy their structure.
- `cast/` holds character cutouts (evan, aama, evan_space, shivu, shivu_space, orion, orion_space, kestrel, kestrel_space, habba, buwa, gaama, baba, maa, papa, kaka, kaki, ruby, arjun, sanvi, anvi, fupu, fupa, himu, guru, myra, veena). Display names: orion is Ori, kestrel is Kes, sanvi is San, anvi is Aan (file names keep the old keys). Every badge shows the display name.
- `episodes.json` lists all episodes with season, title and tip. Seasons: 1 home fixes, 2 The Trip to Nepal, 3 space, 4 Frosty Moon, 5 Big Ideas, 6 Cousin Week at the Lake.
- `log.json` records every joke already posted. Never repeat a joke or punchline.

Rules: a clean, gentle joke a 3 to 9 year old gets, tied to a real episode (title, season and facts checked in episodes.json and play/episodesN.js). The answer is on the graphic. Bright colours, a big hand-drawn SVG prop with googly eyes or a silly face, one to three characters. Nobody looks fat; every character shows their name on their outfit (the cast images already do). Never mock anyone, no scary or gross jokes, no brands, no real people. On holidays, theme the joke on the holiday and change the badge (for example "HAPPY HOLIDAYS!"). No em or en dashes. Captions: joke, punchline with one emoji, one or two sentences about the episode, "Play it free at evanaama.com. No ads, no sign up.", then 3 hashtags starting with #EvanAndAama.

Images are hosted at https://evanaama.com/social/daily/YYYY-MM-DD.png and stories at https://evanaama.com/social/daily/YYYY-MM-DD-story.png.

# Evan & Aama Time Fixers (morning post)

A second daily post: Evan and Aama time travel to watch a great invention, place or moment in history. Posted at 4:00 PM Central (the joke posts at 11:00 AM; Raj, Dec 9, 2026).

- `make_timefixers.py spec.json out.png` renders the 1080x1350 post (TIME FIXERS badge, evanaama.com pill, year dial, title, 2 or 3 fact cards, a "Try it" question, cast on the right, footer "EVAN & AAMA TIME FIXERS"). It prints `LAYOUT WARNING` lines on any overlap.
- `make_story.py spec.json post.png story.png` makes the story; set `"story_line": "Time travel every morning!"` in the spec.
- Preferred look (Raj, Dec 9, 2026): spec key `scene`. Step 1, Google Flow (free image model, no credits) makes a PHOTOREALISTIC empty scene of the place and year with an empty bench or ledge in the left foreground. Step 2, Canva AI (canva.com/ai, signed in) gets three uploads (the scene, tools/social/cast/evan.png, tools/social/cast/aama.png) and is asked to seat the boy and the robot side by side on that bench, fully visible, matching the light. The result is saved as `social/timefixers/art/YYYY-MM-DD-scene.jpg`; `imgs` stays empty. Use `scene_pos` "bottom" and `sign_left` (about 500) so the wooden facts sign sits beside them, never over them. evanaama.com appears once only, in the footer. The Try it band is always bright red (#D62828, white text) so people notice it. Every post must look like real time travel. Never the cartoon Evan. Fallback: real cutouts placed with `imgs` (Aama sitting, Evan standing on the floor), or `art` plus `imgs` if Flow is down.
- Specs live in `tf_specs/YYYY-MM-DD.json` (see 2026-12-09.json, Mary Anderson). Images go to `social/timefixers/YYYY-MM-DD.png` and `-story.png`.
- `tf_log.json` records every topic posted. Never repeat a topic.
- Weekday worlds: Monday inventors and inventions; Tuesday space innovation and the universe; Wednesday wonders of the world and architecture; Thursday how it works (engines, motorbikes, the internet, fuel, minerals and materials); Friday big history lessons; Saturday UNESCO World Heritage sites; Sunday geography and natural wonders. Nepal stops (Kathmandu Valley, Sagarmatha, Lumbini, Araniko) come up now and then.
- Every fact is checked against at least two reliable sources (museum, university, official site, government or encyclopedia) and the URLs go in the spec's `sources`. Words a 5 year old can follow. Respectful of every culture and faith; no wars, weapons or scary scenes; no brands or living people as the subject.
