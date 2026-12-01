<div align="center">

<a href="https://ashishkumar90052.github.io/promptshelf/"><img src="assets/banner.png" alt="Promptshelf — Claude Code skills, prompts and rules, ready to copy" width="100%"></a>

<h3>A free, copy-paste library of Claude Code skills, prompts, CLAUDE.md rules and subagents</h3>

<p>
<a href="https://ashishkumar90052.github.io/promptshelf/"><img src="https://img.shields.io/badge/Live_site-Open_Promptshelf-f5c451?style=for-the-badge&labelColor=0a0a0b" alt="Live site"></a>
</p>

<p>
<img src="https://img.shields.io/badge/tips-36-f5c451?style=flat-square&labelColor=141417" alt="36 tips">
<img src="https://img.shields.io/badge/skills-18-6ee0a0?style=flat-square&labelColor=141417" alt="18 skills">
<img src="https://img.shields.io/badge/Claude_Code-✓-8ab4ff?style=flat-square&labelColor=141417" alt="Claude Code">
<img src="https://img.shields.io/badge/Codex-✓-8ab4ff?style=flat-square&labelColor=141417" alt="Codex">
<img src="https://img.shields.io/badge/Cursor-✓-8ab4ff?style=flat-square&labelColor=141417" alt="Cursor">
<a href="https://github.com/ashishkumar90052/promptshelf/actions/workflows/pages.yml"><img src="https://img.shields.io/github/actions/workflow/status/ashishkumar90052/promptshelf/pages.yml?style=flat-square&label=deploy&labelColor=141417" alt="Deploy status"></a>
<img src="https://img.shields.io/badge/dependencies-0-ededef?style=flat-square&labelColor=141417" alt="Zero dependencies">
</p>

<p><b>Find a tip → tap Copy → paste it into your agent.</b><br>Skills come as ready-to-save <code>SKILL.md</code> files.</p>

</div>

<br>

<table>
<tr>
<td width="72%" valign="top"><img src="assets/screens/desktop.png" alt="Promptshelf on desktop"></td>
<td width="28%" valign="top"><img src="assets/screens/mobile.png" alt="Promptshelf on mobile"></td>
</tr>
<tr>
<td align="center"><sub>Desktop</sub></td>
<td align="center"><sub>Mobile</sub></td>
</tr>
</table>

## ⚡ Quick start

| I want to… | Do this |
|---|---|
| 📋 **Use a prompt** | Copy it from the site and paste into Claude Code, Codex or Cursor |
| 📐 **Add rules** | Paste into `CLAUDE.md` (Claude Code), `AGENTS.md` (Codex) or Cursor rules |
| 🧩 **Install a skill** | Save as `.claude/skills/<name>/SKILL.md` (project) or `~/.claude/skills/<name>/SKILL.md` (everywhere) |
| 🤖 **Add a subagent** | Save as `.claude/agents/<name>.md` |

## 📚 Contents

- [Features](#-features)
- [What's in the library](#-whats-in-the-library)
- [How to use a tip](#-how-to-use-a-tip)
- [Project structure](#-project-structure)
- [How deployment works](#-how-deployment-works)
- [Run it locally](#-run-it-locally)
- [Add or edit a tip](#-add-or-edit-a-tip)
- [SEO](#-seo)
- [Analytics: live users, DAU and MAU](#-analytics-live-users-dau-and-mau)
- [Custom domain](#-custom-domain)
- [What's demo-only](#-whats-demo-only)
- [Roadmap](#-roadmap)

---

## ✨ Features

| Area | What it does |
|---|---|
| **Tip library** | Cards with type (Prompt, Rules, Skill, Subagents, Connector), supported agents, use case, a preview line, date and save count |
| **Search** | Search box above the library, plus a quick-search popup on the `/` key (arrow keys + Enter to open a result) |
| **Filters** | By agent (Claude Code, Codex, Any agent, Cursor, Grok), by topic and by type, with live counts |
| **Sort** | Newest or Most saved |
| **Tip view** | Tap a card to see the full text, copy it, or "email" it (demo) |
| **Deep links** | Every tip has its own link, e.g. `/#sk-debug`, and the browser tab title changes to match |
| **Your copies** | Side panel listing everything you've copied, saved on this device (`localStorage`) |
| **Featured tip** | Hero card with **Copy all** |
| **Install tabs** | MCP, MCP Skills, Skills and Claude Code / Codex plugin commands with copy buttons |
| **Find by need** | Shortcuts into Codebase, Long runs, Review and Design |
| **Rules checker** | Paste a CLAUDE.md / AGENTS.md and get a score out of 100 with 7 checks (length, persona fluff, runnable commands, boundaries, vague words, structure, project map). Runs fully in the browser |
| **FAQ** | Common questions about skills and CLAUDE.md (also marked up for Google) |
| **Pricing** | Free vs Pro cards (Pro is a demo) |
| **Settings** | Motion and Shortcuts on/off switches in the footer, remembered per device |
| **Mobile** | Responsive layout with a mobile menu |
| **Theme** | Dark, `#0a0a0b` background, gold accent `#f5c451`, Inter + JetBrains Mono |

## 📦 What's in the library

**36 tips:** 18 skills, 10 prompts, 6 rules, 1 subagent setup and 1 connector setup.

**Skills (SKILL.md format)**
| Skill | Use it when |
|---|---|
| Handoff | Context is filling up and you need to continue in a fresh session |
| Systematic debugging | Any bug: reproduce → narrow → hypothesise → fix the root cause → regression test |
| Test-driven development loop | Building a feature with a clear expected outcome |
| Clarify before building | The request is vague; asks one question at a time, then writes SPEC.md |
| Plan, then execute in batches | Multi-file work; PLAN.md with checkpoints |
| Parallel work with git worktrees | Several agents on one repo |
| Coordinator for parallel subagents | Big tasks split into independent chunks |
| Web app testing with Playwright | Verify UI changes in a real browser |
| MCP server builder | Connect an agent to an API |
| Skill creator | Turn a repeated workflow into a skill |
| Frontend design with a point of view | Any new UI; avoids the generic AI look |
| React & Next.js performance rules | Components and data fetching |
| Postgres schema & query hygiene | Migrations and SQL |
| Static analysis sweep | Before a release or after a refactor |
| Safe dependency upgrades | Outdated or vulnerable packages |
| Accessibility audit | Before launching a public page |
| Changelog from commits | Release notes |
| Extract design tokens | Messy CSS with scattered colours and spacing |

**Topics:** Codebase, Review, Design, Models and cost, Long runs, Launch, Writing.

## 🧭 How to use a tip

- **Prompt:** paste it into Claude Code / Codex / Cursor.
- **Rules:** add it to `CLAUDE.md` (Claude Code), `AGENTS.md` (Codex) or your Cursor rules.
- **Skill:** save as `.claude/skills/<name>/SKILL.md` in a project, or `~/.claude/skills/<name>/SKILL.md` for every project. Claude Code loads it when a task matches its description.
- **Subagents:** save under `.claude/agents/<name>.md`.

## 🧱 Project structure

```
promptshelf/
├── site/                      # everything that gets published
│   ├── index.html             # the whole app: HTML, CSS, JS and the TIPS data
│   ├── robots.txt             # generated
│   ├── sitemap.xml            # generated
│   ├── llms.txt               # generated: plain-text index of tips for AI tools
│   ├── og.png                 # link-preview image (1200×630)
│   └── .nojekyll              # tells GitHub Pages to serve files as-is
├── assets/                    # README banner, og source SVGs, screenshots
├── scripts/
│   └── seo-build.js           # prerenders cards + JSON-LD, writes sitemap/robots/llms
├── .github/workflows/
│   └── pages.yml              # deploys to GitHub Pages on every push to main
└── README.md
```

No framework and no dependencies: it is one static HTML file. Fonts load from Google Fonts.

## 🚀 How deployment works

Every push to `main` runs `.github/workflows/pages.yml`:

1. Reads the site's GitHub Pages address.
2. Replaces the placeholder `https://promptshelf.dev/` with that address in all tags and links, and sets the analytics domain.
3. Runs `scripts/seo-build.js` to prerender the tip cards into the HTML and regenerate `sitemap.xml`, `robots.txt` and `llms.txt`.
4. Publishes the `site/` folder to GitHub Pages.

**One-time setup:** repo **Settings → Pages → Build and deployment → Source: GitHub Actions**. Then push, or open **Actions → Deploy to GitHub Pages → Run workflow**.

## 💻 Run it locally

```bash
git clone https://github.com/ashishkumar90052/promptshelf
cd promptshelf
node scripts/seo-build.js site http://localhost:8000/   # optional: prerender
python3 -m http.server 8000 -d site                     # open http://localhost:8000
```

Or just open `site/index.html` in a browser.

## 📝 Add or edit a tip

Edit the `TIPS` array in `site/index.html`:

```js
{
  id: "sk-my-skill",              // unique, lowercase, hyphens; becomes the deep link #sk-my-skill
  title: "My skill",
  type: "Skill",                  // Prompt | Rules | Skill | Subagents | Connector
  agents: ["Claude Code", "Codex"], // Claude Code | Codex | Any agent | Cursor | Grok
  topic: "Codebase",              // Codebase | Review | Design | Models and cost | Long runs | Launch | Writing
  use: "One line: when and why to use it.",
  date: "2026-12-01",             // YYYY-MM-DD; drives "Newest"
  saves: 0,
  body: `---
name: my-skill
description: Use when ...
---
Steps...`
}
```

The first tip in the array is the featured hero tip. Push to `main` and the site rebuilds.

## 🔎 SEO

Already in place:

- **Title and description** targeting "Claude Code skills", "CLAUDE.md", "SKILL.md", "Codex prompts".
- **Canonical URL, robots meta, favicon** (inline SVG).
- **Open Graph + Twitter cards** for link previews (expects an `og.png`, see below).
- **Structured data (JSON-LD):** `WebSite`, `Organization`, `FAQPage` and an `ItemList` of every tip.
- **Prerendered cards:** tip titles and text are in the HTML, not only drawn by JavaScript.
- **Visible FAQ section** matching the FAQ schema.
- **Deep links** per tip with changing page titles.
- **`sitemap.xml`, `robots.txt`, `llms.txt`.**

To do after launch:

1. ✅ `site/og.png` link-preview image is included.
2. Add the site in **Google Search Console** and submit `sitemap.xml`. Do the same in **Bing Webmaster Tools**.
3. On a `github.io/promptshelf/` address Google ignores `robots.txt` (it only reads it at a domain root). Use a custom domain to fix that, or rely on the submitted sitemap.
4. Share tip deep links on X, Reddit (r/ClaudeAI) and dev.to; backlinks matter more than anything else on-page.

## 📈 Analytics: live users, DAU and MAU

Tracking is built in but **off until you add an ID**. It only loads on your real domain, never on localhost or previews.

In `site/index.html`, find:

```js
const ANALYTICS = {domain:"promptshelf.dev", ga4:"G-XXXXXXXXXX", posthogKey:"", posthogHost:"https://us.i.posthog.com"};
```

- **Google Analytics 4 (free, easiest):** create a GA4 property at analytics.google.com, copy the Measurement ID (`G-…`) into `ga4`.
- **PostHog (free tier, better retention charts):** create a project at posthog.com, copy the project API key into `posthogKey`.
- `domain` is set automatically by the deploy workflow.

**Where to see the numbers**

| You want | Google Analytics 4 | PostHog |
|---|---|---|
| Live users right now | Reports → **Realtime** | Activity → live events / Web analytics |
| Daily / weekly / monthly active users | Reports → Engagement → **User activity over time** (1-, 7-, 30-day) | Insights → Trends → *Unique users*, interval Day / Month |
| Returning users | Reports → Retention | **Retention** insight |
| Most-copied tips | Events → `tip_copy` → by `tip_id` | Trends on `tip_copy` broken down by `tip_id` |

**Events the site sends**

| Event | When | Properties |
|---|---|---|
| `tip_copy` | Copy button | `tip_id`, `tip_type`, `topic` |
| `tip_view` | Tip opened | `tip_id`, `tip_type`, `topic` |
| `search` | Typing pauses in search | `search_term`, `results` |
| `filter` | Agent / topic / type filter | `kind`, `value` |
| `install_copy` | Install command copied | `method` |
| `signin_open` | Sign-in opened | — |

In GA4, register `tip_id`, `topic`, `search_term` as **custom dimensions** (Admin → Custom definitions) so you can break reports down by them. Searches with `results = 0` show what to write next.

## 🌐 Custom domain

1. Create `site/CNAME` containing your domain, e.g. `promptshelf.dev`.
2. At your DNS provider, add a CNAME record `www → ashishkumar90052.github.io` (or A records for an apex domain, see GitHub's Pages docs).
3. Repo **Settings → Pages → Custom domain**, then tick **Enforce HTTPS**.

The workflow picks up the new address automatically.

## 🧪 What's demo-only

These work in the UI but don't do anything real yet (they need a backend):

- Sign in (magic link, GitHub, Google)
- "Email it to my computer"
- Pro purchase
- MCP / plugin install commands (the URLs are placeholders)
- Sync of "Your copies" across devices: copies are stored only in the browser

## 🔮 Roadmap

- Real accounts and sync (e.g. Supabase auth + table for copies)
- Save counts from real `tip_copy` data
- Separate page per tip for stronger SEO
- An actual MCP server that serves the library
- RSS feed of new tips
- `og.png` and per-tip share images

---

<div align="center">
<sub>All tips are original · Not affiliated with Anthropic, OpenAI or Cursor</sub><br>
<sub>If this helps you, ⭐ the repo</sub>
</div>
