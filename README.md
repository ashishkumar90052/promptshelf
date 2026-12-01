# Promptshelf

Copy-paste Claude Code skills, prompts, CLAUDE.md rules and subagents.

The site is a single static page in `site/`. Every push to `main` deploys it to GitHub Pages; the workflow rewrites URLs to your Pages address and prerenders the tip cards, sitemap, robots.txt and llms.txt.

## Setup
1. Repo **Settings → Pages → Source: GitHub Actions**.
2. Push to `main` (or run the workflow from the Actions tab).
3. Site goes live at `https://ashishkumar90052.github.io/promptshelf/`.

## Add a tip
Edit the `TIPS` array in `site/index.html` and push.

## Analytics
Set your GA4 ID or PostHog key in the `ANALYTICS` block in `site/index.html`.

## Custom domain
Add a `site/CNAME` file containing your domain, point DNS at GitHub Pages, and set it under Settings → Pages.
