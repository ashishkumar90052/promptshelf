// Usage: node seo-build.js <site-dir> <base-url>
// Prerenders tip cards into index.html, injects ItemList JSON-LD,
// and writes sitemap.xml, robots.txt and llms.txt.
const fs = require("fs"), path = require("path");
const [dir, BASE = "https://promptshelf.dev/"] = process.argv.slice(2);
const file = path.join(dir, "index.html");
let html = fs.readFileSync(file, "utf8");

const src = html.match(/^const TIPS = (\[[\s\S]*?\n\]);/m)[1];
const TIPS = Function(`return ${src}`)();
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmt = n => n >= 1000 ? (n / 1000).toFixed(1).replace(".0", "") + "K" : n;
const fdate = d => new Date(d + "T00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" });
const sorted = [...TIPS].sort((a, b) => b.date.localeCompare(a.date));

const cards = sorted.map(t => `<article class="card" data-id="${t.id}"><div class="card-tags"><span class="type ${t.type}">${t.type}</span><span class="agent">${t.agents.join(" · ")}</span></div><h3><a href="#${t.id}">${esc(t.title)}</a></h3><div class="use">${esc(t.use)}</div><div class="peek">${esc(t.body.split("\n").find(l => l.trim() && l !== "---"))}</div><div class="card-foot"><span>${fdate(t.date)} · ♥ ${fmt(t.saves)}</span><button class="copy" data-copy="${t.id}">Copy</button></div></article>`).join("");

const itemList = {
  "@context": "https://schema.org", "@type": "ItemList", name: "Claude Code skills, prompts and rules",
  numberOfItems: TIPS.length,
  itemListElement: sorted.map((t, i) => ({
    "@type": "ListItem", position: i + 1, url: `${BASE}#${t.id}`,
    item: { "@type": "CreativeWork", name: t.title, description: t.use, genre: t.type, keywords: [t.topic, ...t.agents].join(", "), dateCreated: t.date, url: `${BASE}#${t.id}` }
  }))
};

html = html.replace(/<!--STATIC_GRID-->[\s\S]*?<!--\/STATIC_GRID-->/, "<!--STATIC_GRID-->" + cards + "<!--/STATIC_GRID-->")
           .replace(/<!--ITEMLIST_JSONLD-->(<script type="application\/ld\+json">[\s\S]*?<\/script>)?/,
             `<!--ITEMLIST_JSONLD--><script type="application/ld+json">${JSON.stringify(itemList)}</script>`);
fs.writeFileSync(file, html);

const latest = sorted[0].date;
fs.writeFileSync(path.join(dir, "sitemap.xml"),
`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${BASE}</loc><lastmod>${latest}</lastmod><changefreq>daily</changefreq><priority>1.0</priority></url>
</urlset>
`);
fs.writeFileSync(path.join(dir, "robots.txt"),
`User-agent: *
Allow: /

Sitemap: ${BASE}sitemap.xml
`);
const byType = {};
sorted.forEach(t => (byType[t.type] ||= []).push(t));
fs.writeFileSync(path.join(dir, "llms.txt"),
`# Promptshelf

> Free library of copy-paste Claude Code skills, prompts, CLAUDE.md rules and subagents for coding agents (Claude Code, Codex, Cursor).

Install a skill: save it as .claude/skills/<name>/SKILL.md (project) or ~/.claude/skills/<name>/SKILL.md (global).

` + Object.entries(byType).map(([type, list]) => `## ${type}\n\n` + list.map(t => `- [${t.title}](${BASE}#${t.id}): ${t.use} (${t.agents.join(", ")})`).join("\n")).join("\n\n") + "\n");

console.log(`Prerendered ${TIPS.length} tips; wrote sitemap.xml, robots.txt, llms.txt`);
