# RULES — Customer's Way Back / عودة العميل

> Single source of truth for brand, content, and design rules.
> Auto-loaded into every session via `@RULES.md` in `CLAUDE.md`.
> **Read before editing any `index.html`, `css/`, or `js/` file.**

## 1. Product rules (hard constraints)

1. The product name is **Customer's Way Back** (Arabic: **«عودة العميل»**).
2. The core problem is **"The One-Time Buyer" / «المشتري لمرة واحدة»** —
   customers buy once and never return.
3. This is a **smart recovery dashboard for Zid perfume merchants**,
   **NOT** a perfume e-commerce store.
4. The solution must **discover why customers do not return after the
   first order** — diagnosis before action.
5. **The Logic Engine («محرّك القرار الذكي»)** must remain a key,
   prominent feature.
6. **Never** send random/blanket discounts as the solution.
7. The recovery action is **chosen by customer status**, not guessed.
8. Smart paths must stay:
   - راضٍ جدًّا → نقاط ترحيبية (Welcome Points)
   - متردّد → عيّنة عطر ثانية (Second Scent Trial Kit)
   - غير راضٍ → اعتذار + إجراء استرجاع (Apology + recovery)
   - بلا سبب للعودة → إصدار موسمي محدود (Limited seasonal drop)
9. Use **premium perfume-style warm-neutral colors** (see tokens).
10. Keep it **responsive, clean, and competition-ready**.
11. The journey **اكتشف ← افهم ← قرّر ← استرجع**
    (Detect → Understand → Decide → Recover) must be visible.
12. Incentives must be **cost-controlled**: welcome points, sample
    kits, packaging upgrades, early access, free shipping, or a small
    discount — never discount-only.

## 2. Language & direction rules

- All user-facing copy is **Arabic**, localized for a Saudi Zid
  perfume merchant. `<html lang="ar" dir="rtl">` must stay.
- Layout is **full RTL**. Use logical CSS properties
  (`margin-inline`, `inset-inline-*`, `text-align: right` for tables).
- Fonts: **Tajawal** + **Cairo** (Google Fonts) with fallback
  `"Segoe UI", Tahoma, sans-serif`. Do not introduce Latin-only fonts
  for Arabic body text.
- Brand wordmark "Customer's Way Back" may stay Latin (proper noun);
  everything else Arabic.
- Numerals: Western digits (15%, 240, 58) — standard for SA dashboards.

## 3. Arabic terminology glossary (use consistently)

| Concept | Arabic |
|---|---|
| The Logic Engine | محرّك القرار الذكي |
| One-time / first-time buyer | المشتري لمرة واحدة / مشترٍ لأول مرة |
| Recovery plan | خطة العودة |
| Recovery score | درجة الاسترجاع |
| Welcome points | نقاط ترحيبية |
| Second scent trial kit | عيّنة عطر ثانية |
| Limited seasonal drop | إصدار موسمي محدود |
| Detect → Understand → Decide → Recover | اكتشف ← افهم ← قرّر ← استرجع |

## 4. Design tokens (defined in `css/styles.css :root`)

- cream `#FAF6F0` · beige `#EDE3D3` · gold `#C9A961` ·
  gold-deep `#B0883B` · brown `#6B4F3A` · ink `#1F1A14` ·
  white `#FFFFFF` · muted `#8A7A66`
- Radius 12 / 18 / 24px · soft layered shadows · hover lift + shadow
- Breakpoints: 1024 / 768 / 480px

## 5. Forbidden patterns (the hook warns on these)

- E-commerce wording: `add to cart`, `shop now`, `buy now`,
  `checkout`, `أضف إلى السلة`, `اشترِ الآن`, `السلة`, `الدفع`.
- Calling a one-time buyer **"loyal" / «عميل وفيّ»** after one order.
- Removing `dir="rtl"` / `lang="ar"` from `index.html`.
- Making the solution depend on discounts alone.
