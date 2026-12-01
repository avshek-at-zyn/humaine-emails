# humAIne emails — the Clay design (3D clay, modern)

Abhishek asked for "a 3D vibe, like clay, a bit more modern" and for it to REPLACE the Modern (website) version. The viewer now
toggles **Creative** (the hand-made set, repo root — untouched) and **Clay** (`clay/`). Each Clay email is a re-design of its
Creative twin (same file name in the repo root): same subject (`<title>`), preheader, facts, footer wording and EXACTLY the same
merge tags (`python3 tools/lint.py --clay` checks the tags). He also asked to "use the humAIne font": headlines, big figures,
card titles and the Ask prompt are **Hahmlet** (the app's headline face); everything else is DM Sans.

## Goldens — read all three in full first, and their collage pages
- `clay/02-security-alert.html` + `tools/collage/c-02-security-alert.html` — full studio hero (icon on a pedestal), clay chip,
  headline with a lilac clay chip around the key phrase, lilac slab with a puffy figure + rows, two dark clay tiles, clay button,
  Ask bubble with the clay medallion, footer.
- `clay/28-payment-receipt.html` + `tools/collage/c-28-payment-receipt.html` — compact **vignette** (icon on a small pedestal,
  transparent PNG) instead of a hero; the receipt as a lilac slab with a big puffy amount and a mint "Paid" clay pill.
- `clay/40-weekly-briefing.html` + `tools/collage/c-40-weekly-briefing.html` — studio hero with stacked pedestals; numbered dark
  clay tiles using the clay number balls.
- Kit: `tools/collage/clay.css` (studio backdrop, `.cball` matte clay spheres in lilac/pink/blue/mint/coral/butter/ink, `.cshadow`
  contact shadows, slabs), `tools/collage/kit.js` (`K.pedestal`, `K.torus` ring with back/front halves, `K.clayIcons()` which
  loads `<img data-src>` icons with their 2D flecks/confetti removed — always use it and finish with `K.clayIcons().then(K.done)`),
  `K.finish(stage, {canvas:'#0E0C18'})` for heroes. Shared marks: `tools/collage/c-00-shared.html` → `img/clay/marks/`
  (slab-lilac-top/mid/bottom, slab-dark-top/mid/bottom, dot-lilac/pink/mint/coral/blue, num-1..4, medallion, groove).
- Copy and facts: your email's Creative twin + `tools/briefs/product-facts.md` + `tools/briefs/zyn-vibe.md`. Footers: keep the
  twin's footer variant, links and legal wording exactly.

## Tokens
Canvas `#0E0C18`. Ink `#F7F2FD`; body `#B9B0CC`; muted `#8A829E`; legal `#5E5772`; link/accent `#CDB8F5`.
Dark clay `#1F1A33`. Lilac clay `#E9DDF6` with ink `#2A1F45`, labels `#7A67A3`, secondary `#5B4A80`, row rules `#D3C1EA`.
Accent clays: pink `#F2A6DA`, blue `#A9B6FF`, mint `#84DDB5` (success pill `#D7F5E6` / text `#1E6B4C`), coral `#F7978C`
(alert pill `#FFE1DD` / text `#9A3A30`), butter `#F7C982`.
Fonts: `'Hahmlet',Georgia,'Times New Roman',serif` (headline 500, 42px/1.34, -1px; figures and card titles 600) and
`'DM Sans','Helvetica Neue',Helvetica,Arial,sans-serif`. Copy the goldens' `<head>` (font link incl. Hahmlet, media queries).

## Components (copy markup from the goldens)
- Masthead: lockup on a dark clay pill, centred.
- Artwork: EITHER a full **studio hero** (`img/clay/hero/<stem>.jpg`, 600 wide, 300–340 tall) OR a **vignette**
  (`img/clay/marks/<nn>-vignette.png`, 280×230 box, shown at 240 wide). Alternate with your neighbours.
- Clay chip (status): dark pill + 3D dot (coral alert, mint success, lilac info, pink release/news, blue neutral) + sentence-case text.
- Headline: centred Hahmlet, no trailing full stop. At most one lilac clay chip around a short key phrase (nowrap), or none.
  Serious emails (15, 24, 25, 30, 36): no chip in the headline.
- Lede: centred DM Sans 16.5px `#B9B0CC`.
- **Signature block on a lilac clay slab** (top image + middle table with the mid strip as a repeat-y background + bottom image):
  kicker, then a **puffy figure** (Hahmlet 600, 32–46px, colour `#7556D6` with the goldens' stacked text-shadow) when the email
  has a key value (amount, code, date, device, city, plan, ticket), then rows (label left, value right, `#D3C1EA` rules).
  For codes, set the code in DM Sans 800 with letter-spacing so it reads like a code.
- Dark clay tiles (`#1F1A33`, radius 24, the goldens' box-shadows) for 2 short cards side by side (`.tile` stacks on mobile),
  or full-width numbered tiles with `num-1..4.png`.
- Clay button: the goldens' puffy gradient pill + VML roundrect (arcsize 50%, width ≈ label + 70px), centred. One primary button.
  Secondary links as text under it.
- Ask humAIne: clay medallion + dark clay speech bubble with the twin's prompt in Hahmlet. 24, 25, 36 have no Ask — close with
  a centred one-line Hahmlet statement in `#E2D8F4` instead (no link).
- Fine print (keep "Button not working? Paste this link:" for every button), groove divider, centred footer with the medallion.

## Translating the Creative signature blocks
| Creative | Clay |
|---|---|
| Torn paper receipt / credit note / record slip / clipping / notice / document page | Lilac slab: kicker, puffy figure or Hahmlet title, rows |
| Ticket, pass, coupon, code slip | Lilac slab with the main value as a puffy figure, then 2–3 rows |
| Ink stamp (PAID, DECLINED, CANCELLED, REFUNDED…) | A small clay pill inside the slab (mint / coral / lilac / pink), like 28's "Paid" |
| Before → after with a strike | In the slab: old value `#9C8CBF` with line-through → `&darr;` or `&rarr;` in `#7556D6` → new value as the puffy figure |
| Calendar page | Slab with the day as a huge puffy figure (64–80px) and month + year above/below in DM Sans |
| Hand-drawn timeline / to-do / checklist | Numbered rows or tiles with `num-1..4.png` (done steps dim, current step in ink with a lilac chip "Now") |
| Notification row / mono log | Slab rows |
| Status ribbon (15, 25, 36) | A full-width dark clay band under the masthead pill: `#1F1A33`, radius 18, coral or lilac dot + one line |
| Zine / numbered list | Numbered dark clay tiles (as 40) |

## Artwork
Use the twin's clay icon (its Creative collage page `tools/collage/<stem>.html`, or `img/src/icons/`, `img/src/app/`). Load icons
via `<img data-src="…">` + `K.clayIcons()`. The icon must STAND on the pedestal: its lowest clay edge sits on the pedestal's top
face (check the render and nudge `top` — the icon box has empty space under the object). Compose your own scene: pedestal size
and colour (lilac default; blue, pink or mint `top`/`side` palettes are fine), 2–4 matte clay balls of mixed sizes (one may have a
`K.torus` ring), contact shadows under anything resting on the floor, nothing touching the left/right 50px (they fade). Seed
`K.init(<nn>*101)`. Serious emails: calmer scenes (fewer balls, ink/lilac only). Render only your own pages:
`cd tools && node collage.mjs c-13 c-14` — never with no arguments.

## Email-client rules
Tables + inline styles. No `position`, `transform`, flex/grid, negative margins or `<script>` in the email HTML. Box-shadows,
text-shadows and background images are progressive: the email must read correctly without them (solid `bgcolor` everywhere).
Images carry nothing essential (alt text on all).

## Verify
1. `cd tools && node collage.mjs c-<nn> …`, then `node review.mjs --clay <scratch dir> <nn> …` → zero flags at desktop, mobile
   AND narrow (360px). Read every desktop and mobile PNG: icons standing on pedestals, slab joins seamless, puffy figures crisp,
   nothing cramped on mobile.
2. `python3 lint.py --clay <nn> …` → 0 errors, 0 warnings (it also checks the merge tags match the Creative twin).

## Files you may write
`clay/<stem>.html`, `tools/collage/c-<stem>.html`, `img/clay/hero/<stem>.jpg`, `img/clay/marks/<nn>-*.png`. Nothing else
(not the kit, shared pages, tools, samples.json, index.html, README, briefs, Creative or Modern files). Never commit or push.

## Report
Per email: artwork (studio hero / vignette), signature block, headline chip (which phrase, or none), anything unresolved.
