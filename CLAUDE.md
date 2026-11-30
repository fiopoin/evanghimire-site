# evanaama.com: Evan & Aama

Static site on GitHub Pages (repo fiopoin/evanghimire-site, branch main, custom domain evanaama.com). evanghimire.com and evanandaama.com forward to evanaama.com at GoDaddy.

## Search setup (Nov 29, 2026)
- After adding or changing any page, run `python3 tools/seo.py`. It adds a canonical URL and the Google and Bing verification tags to every page head (between `<!-- seo:start -->` and `<!-- seo:end -->`), and rewrites sitemap.xml and robots.txt. Never remove those tags; Search Console and Bing Webmaster Tools use them to keep the site verified.
- Verification codes live in site.json (google_site_verification, bing_site_verification).
