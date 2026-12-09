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
