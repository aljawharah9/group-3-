---
name: cwb-section
description: Scaffold a new section for the Customer's Way Back (عودة العميل) merchant dashboard. Use when adding a new section/block to index.html so it matches the Arabic RTL design system, the warm-neutral tokens, and the brand rules in RULES.md. Trigger on requests like "add a section", "أضف قسم", "new dashboard block".
---

# Skill: cwb-section — add a dashboard section

Adds a new section to `index.html` that is visually and conceptually
consistent with the rest of Customer's Way Back.

## Before you start

1. Read `RULES.md` (hard brand/content rules) and the file map in
   `CLAUDE.md`.
2. Confirm the section serves the journey
   **اكتشف ← افهم ← قرّر ← استرجع** and the "one-time buyer" problem.
   If it pushes e-commerce/discount-only behavior, stop and flag it.

## Steps

1. **Place markup** in `index.html` between existing `<section>`s,
   keeping logical order. Use this skeleton (RTL Arabic, reuse
   existing classes — do not invent new color values):

   ```html
   <section class="section" id="SECTION_ID">
     <div class="container">
       <div class="section__head">
         <span class="eyebrow">JOURNEY_STAGE</span>
         <h2 class="section__title">ARABIC_TITLE</h2>
         <p class="section__lead">ARABIC_LEAD</p>
       </div>
       <div class="grid grid--3" id="SECTION_ID_Grid"></div>
     </div>
   </section>
   ```

   - Alternate background with `class="section section--alt"` so
     adjacent sections differ.
   - Add a nav anchor in `.nav__links` and `.footer__links` if the
     section is a primary one.

2. **Add data** to `window.CWB_DATA` in `js/data.js` (Arabic strings
   only). Keep one array/object per section.

3. **Render** in `js/app.js`: add a `renderXxx()` function using the
   existing `el(html)` helper and append to the section grid; call it
   inside the `DOMContentLoaded` block. Add `reveal` class to cards so
   the existing IntersectionObserver animates them.

4. **Reuse**, never duplicate: `.card`, `.kpi`, `.action`, `.path`,
   `.reason`, `.btn`, `.grid--3/4/5`, `--gold/--brown/--ink` tokens.

5. **Verify**: `/preview`, check the section renders, no console
   errors, RTL correct, responsive at 768/480px. Then run the
   `brand-compliance-reviewer` subagent.

## Content checklist (must pass)

- [ ] All copy is Arabic, Saudi Zid perfume-merchant tone.
- [ ] Uses "المشتري لمرة واحدة" — never calls them "loyal".
- [ ] No `add to cart` / `اشترِ الآن` / cart / checkout wording.
- [ ] Not discount-only; cost-controlled incentives if relevant.
- [ ] Tokens + existing components reused; `dir="rtl"` untouched.
