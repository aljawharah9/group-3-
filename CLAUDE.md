@RULES.md

# CLAUDE.md — Customer's Way Back / عودة العميل

Project memory for Claude Code. The brand/content rules live in
`RULES.md` (imported above and always in context). **Read `RULES.md`
before editing any site file.**

## What this is

A **competition-ready demo dashboard** for a startup called
**Customer's Way Back («عودة العميل»)** — a smart recovery platform
for **Zid perfume merchants** that solves **"The One-Time Buyer"**
problem: customers buy once and never return.

The product spine is the journey
**اكتشف ← افهم ← قرّر ← استرجع** (Detect → Understand → Decide →
Recover), with **The Logic Engine («محرّك القرار الذكي»)** as the
hero feature: it picks the *right* recovery action per customer status
instead of sending random discounts.

## What this is NOT

- NOT a perfume e-commerce store (no cart/checkout/buy flows).
- NOT a discount-only tool.
- NOT English/LTR — the UI is **Arabic, full RTL**.

## Stack

Plain **HTML + CSS + JavaScript**, mock data only, no backend, no
build step, no framework.

## File map

| Path | Purpose |
|---|---|
| `index.html` | All 11 sections + sticky nav + footer (Arabic RTL) |
| `css/styles.css` | Design system: tokens, components, responsive |
| `js/data.js` | Mock data — reasons, logic paths, table rows, actions, campaign messages. **Edit content here.** |
| `js/app.js` | Rendering + interactivity (no framework) |
| `RULES.md` | Brand/content/design rules (single source of truth) |
| `.claude/` | Skill, subagent, hook, command (see below) |

## The 11 sections (order in `index.html`)

1. Hero · 2. Problem · 3. Dashboard Overview · 4. Why Customers Did
Not Return · 5. Feedback Collection · 6. The Logic Engine ·
7. Recovery Plan Table · 8. Smart Recovery Actions ·
9. Campaign Builder · 10. Impact · 11. Footer.

Sections 4, 6, 7, 8 are rendered from `js/data.js` — change copy/data
there, not in markup.

## Conventions

- Arabic copy only (Saudi Zid perfume merchant tone). RTL + logical
  CSS properties. Fonts: Tajawal/Cairo with system fallback.
- Use the design tokens in `css/styles.css :root` — never hardcode
  new colors. Reuse existing component classes (`.card`, `.kpi`,
  `.btn`, `.section`, `.grid--*`, `.reveal`).
- Keep the Arabic terminology glossary in `RULES.md` consistent.

## How to preview

Run the slash command **`/preview`**, or manually:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Claude Code tooling in this repo

- **Skill** `cwb-section` — scaffold a new dashboard section that
  matches the design system + RTL Arabic rules.
- **Subagent** `brand-compliance-reviewer` — review changes against
  `RULES.md` (RTL intact, no e-commerce wording, Logic Engine
  present, palette, responsive).
- **Hook** (PostToolUse, `.claude/settings.json` →
  `.claude/hooks/brand-guard.sh`) — non-blocking warning when an
  edited `.html/.css/.js` file contains forbidden e-commerce wording
  or loses `dir="rtl"`.
- **Command** `/preview` — serve the static site locally.

## Definition of done for any change

1. `RULES.md` constraints satisfied (esp. RTL, Logic Engine,
   no discount-only, "المشتري لمرة واحدة" wording).
2. Site loads with no console errors at `http://localhost:8000`.
3. Responsive at 1024 / 768 / 480px.
4. Run `brand-compliance-reviewer` before committing notable changes.
