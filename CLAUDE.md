# evanaama.com: Evan & Aama

Static site on GitHub Pages (repo fiopoin/evanghimire-site, branch main, custom domain evanaama.com). evanghimire.com and evanandaama.com forward to evanaama.com at GoDaddy.

## Search setup (Nov 29, 2026)
- After adding or changing any page, run `python3 tools/seo.py`. It adds a canonical URL and the Google and Bing verification tags to every page head (between `<!-- seo:start -->` and `<!-- seo:end -->`), and rewrites sitemap.xml and robots.txt. Never remove those tags; Search Console and Bing Webmaster Tools use them to keep the site verified.
- Verification codes live in site.json (google_site_verification, bing_site_verification).
- New episodes, seasons or pages: always run `python3 tools/seo.py` before committing, so the new pages get canonical tags, land in sitemap.xml with today's date and appear in llms.txt (the guide for AI assistants, grouped by season). robots.txt names and welcomes the search engines and AI crawlers (Google, Bing, DuckDuckGo, Apple, Yandex, ChatGPT, Claude, Perplexity, Gemini, Meta and others) plus a catch-all; never block crawlers. tools/seo_state.json keeps each page's content hash and lastmod, so a page's lastmod moves only when it really changes; never delete it or hand edit sitemap.xml. The IndexNow workflow then sends the new pages to Bing and the others, and the daily indexing monitor asks Google to index them.

## IndexNow (Dec 7, 2026)
- .github/workflows/indexnow.yml sends every new or changed page to api.indexnow.org (Bing, Yandex, Seznam, Naver) after each push to main, with the key in site.json indexnow_key; the key file at the site root must stay in place.
