# Competitive Analysis: pricing page layout
> Issue: #58 · Sites analyzed: 4 · Date: 2026-12-24

## Summary (the 5 takeaways that change our decisions)

1. A pricing page is recognized by plan cards in a row, not by a stacked article list.
2. The price is the largest number on the card, with the period next to it (`/ month`, `/ hour`).
3. What the plan includes is a short bullet list, so the four offers can be compared at a glance.
4. Each card ends with its own CTA.
5. The free first step is marked as the place to start. A fake “most popular” badge is not needed.

## Per-Competitor Breakdown

### Ilzam — https://ilzam.dev/pricing/
- Positioning: Pricing and Rates. One hourly rate, monthly plans sized by hours.
- Conversion strategy: Book a free intro call at the end. Plans themselves are informational.
- IA: Pricing is its own page.
- Design language: Three equal cards. Plan name, large `$600 / month`, hours line, one-sentence offer, bullet list, “Best for” at the bottom.
- SEO approach: Title “Pricing and Rates”.
- Strengths: Price, period, and hours sit together. Cards can be compared without reading paragraphs.
- Weaknesses: No CTA on the monthly cards.

### Muhammad Moiz — https://muhammadmoiz.dev/pricing
- Positioning: Flexible pricing, agreed up front.
- Conversion strategy: First card is labeled “Best place to start”. Each card has a button.
- IA: Pricing separate from Services.
- Design language: Three cards in a row. Large price, period under it, checkmark list, CTA at the bottom of the card. The free card has a stronger border.
- Strengths: Immediately reads as pricing. Free entry is visually first.
- Weaknesses: Dark agency styling does not match this site.

### Ahsan Mahmood — https://aoneahsan.com/pricing
- Positioning: Plans and pricing.
- Conversion strategy: Hire / contact after the plans.
- Design language: Plan name, large `$0` / `from $800` / `from $2,400`, period under the price.
- Strengths: The number and the billing unit are the first things read.
- Weaknesses: Long comparison table after the cards.

### Current bedomax.com `/services`
- Design language: Stacked articles with a top rule, plan name on the left, price on the right, paragraph, text link.
- Weaknesses: Reads as a services list. Prices are small and sit away from the plan. Nothing to compare side by side.

## Pattern Table

| Pattern | Ilzam | Moiz | Ahsan | Current page | Our decision |
|---|---|---|---|---|---|
| Cards in a row | Yes, 3 | Yes, 3 | Plan blocks | No, stacked list | Four plan cards in a grid |
| Large price + period | `$600 / month` | `Free` + period | `$0` + period | Small price on the right | Large price, period under it |
| Bullet list of inclusions | Yes | Yes, checks | Limits list | Paragraph | Short bullets from Bedo’s offer |
| CTA on each plan | No | Yes | Link | Text link | Keep a CTA on every card |
| Mark the free start | No | “Best place to start” | Free is first | Free is first, unmarked | Mark the 30-minute advisory as the start |
| Fake most-popular badge | No | No | No | No | Do not add one |

## Opportunities
- Bedo already has four clear prices. A card grid makes those numbers the page.
- The monthly plan can show `$900` and `/ month` separately, with `6 hours a week` as the hours line.

## Anti-patterns
- Do not keep the stacked article layout.
- Do not invent a price for custom work.
- Do not add checkout, comparison tables, or a most-popular badge.
- Do not copy dark agency cards. Keep the blue ground, white type, and yellow rules.

## Impact on This Issue
- Change the page title to Pricing / Precios.
- Lay the four plans out as equal cards.
- Put the price first, then period, hours, bullets, and CTA.
- Mark the free 30-minute advisory as the place to start.
