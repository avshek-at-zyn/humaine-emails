# humAIne emails — the Bold design (fintech, Zyn v2 brand)

Abhishek asked for a third version "similar to Wise and Revolut … a modern style like Wise, Robinhood and others use these days",
not clay and not sketchy, "taking reference from the Zyn brand style" at https://v2earlyaccess.vercel.app/. The viewer now
toggles **Creative** (repo root, hand-made), **Clay** (`clay/`, 3D) and **Bold** (`bold/`). Each Bold email is a re-design of its
Creative twin (same file name in the repo root): same subject (`<title>`), preheader, facts, footer wording and EXACTLY the same
merge tags (`python3 tools/lint.py --bold` checks them).

The recipe: Wise/Revolut structure (one big colour block with a heavy headline or a giant figure, clean hairline detail panels,
a pill button, left-aligned) skinned in the Zyn v2 site: near-black canvas, Manrope 800 display, Helvetica Neue body, uppercase
letter-spaced kickers with a pink→blue square dot, the site's deep "tint" gradients for blocks, the #768AFF→#FA81D6 pill button,
Lucide-style line icons, the dashed orbit + sparkles, and the "try thinking with CoThink" typed prompt (with a pink cursor) for Ask.
No clay, no textures, no hand-drawn marks, no hero images. Everything that carries data is live text.

## Goldens — read all three in full first and copy their markup
- `bold/02-security-alert.html` — **statement hero** (icon, status pill, 42px headline, lede in the tint's sub colour), kicker +
  hairline panel with a big line (device) and label/value rows, a **split panel** (two notes side by side, stacks on phones),
  gradient pill button + text link, Ask, fine print, security footer.
- `bold/28-payment-receipt.html` — **figure hero** (kicker, giant `.fig` 64px value, meta line, hairline, then the h1 at 26px with
  class `h1s`), lede on the canvas, receipt rows panel, button, split panel with small line icons, billing footer.
- `bold/40-weekly-briefing.html` — statement hero + an **editorial index** (big numerals 01/02/03 in a pastel, hairline rows).
- Shared images (all in `img/bold/`, rendered by `tools/collage/b-00-shared.html` — do NOT edit or re-render that page):
  - `icons/<name>.png` — white 24px line glyphs: admin alert arrow at ban bell building calendar card cardx chat check clock codes
    doc download exit eye flag gift globe hash home key keypad laptop lock mail mailcheck megaphone news pause people phone pin
    play receipt refund resume shield spark sparkles sunset swap tag ticket trash unlock wrench x
  - `marks/kdot.png` (8px kicker square), `marks/dot-on|dot-off|dot-ember|dot-teal|dot-amber|dot-blue|dot-white.png` (shown at
    8–10px), `marks/orbit.png` (hero overlay), `marks/ask.png` (44px Ask avatar).
  If a glyph you need is missing, pick the closest one and say so in your report. Never add images.

## Tokens
Canvas `#07060E`. Panel `#0E0C1A` with `border:1px solid #2A2839;border-radius:22px`. Row rules / dividers `#24222F`.
Ink `#F4F1FC`; body `#B9B5C6`; muted `#9A97AC`; labels and fine print `#86839A`; legal `#615E70`; link/kicker `#B5B7F6`;
footer links `#D9D6E6`; "AI" in the wordmark `#8C9CFF`; Ask cursor `#FA81D6`; editorial numerals `#F0BFE8`.
Fonts: display `'Manrope','Helvetica Neue',Helvetica,Arial,sans-serif` 800 (headline 42px/1.08, -1.5px; figures 64px/1.02,
-2.2px; panel titles 17px, -0.3px; big line 30px). Body `'Helvetica Neue',Helvetica,Arial,sans-serif`. Kickers and row labels
are Helvetica 700 uppercase, 10.5–11px, letter-spacing 1.6–2.2px. Copy the goldens' `<head>` (Manrope link + media queries;
add the classes you use, e.g. `.h1s`, `.num`, `.st`, `.trk`, `.code`, from the goldens or below).

**Tints** (hero block: `bgcolor` = middle stop, `background-image:linear-gradient(160deg, A 0%, B 55%, C 100%)`, plus the sub
colour for the lede/kicker inside the block):
| tint | A → B → C | sub |
|---|---|---|
| blue | #4F66F2 → #3245C4 → #24318F | #CDD4FF |
| indigo | #7377E4 → #5257BF → #383C92 | #DADBFC |
| violet | #7150D6 → #4C31A6 → #33207A | #DCCEFF |
| orchid | #A867C6 → #7E4199 → #5A2A74 | #F1D6F8 |
| teal | #3296A0 → #22717B → #164F57 | #CFF3F5 |
| ember (alerts) | #D9546A → #A8394F → #742337 | #FFD9DF |
| navy (serious, calm) | #2C3F8E → #1E2C6A → #141D4C | #C9D2F5 |
Use the tint your assignment names. Status pill dot: ember = needs action / alert, teal = done / success, amber = heads-up,
dot-on (pink) = news / release / general, blue = neutral.

## Components (copy from the goldens)
- **Header**: mark + "hum<span AI>ne" wordmark left, the category kicker right (Security, Account, Billing, News, Updates,
  Support, Welcome…).
- **Hero block** (one per email, the focal point): tint block, radius 28, orbit overlay, 48px icon circle
  (`rgba(255,255,255,.16)`) + status pill (`rgba(7,6,14,.30)`, dot + uppercase 10.5px). Then EITHER
  - *statement*: h1 42px + lede in the sub colour, OR
  - *figure*: kicker (sub colour) + `.fig` giant value (amount, date, code, plan, city, count) + meta line + hairline
    (`rgba(255,255,255,.22)`) + h1 26px (`h1s`). For one-time codes set the code with `letter-spacing:6px` and keep it on one line
    (`white-space:nowrap`; add a `.code` mobile size so 8 characters fit at 360px).
  Headline left-aligned, no trailing full stop; keep merge tags at display size in a `white-space:nowrap` span when they must not
  split, and avoid a single word alone on the last line (use `&nbsp;` between the last two words).
- **Kicker + hairline panel** with rows: label (uppercase 10.5px `#86839A`) left, value (15px 700 `#F4F1FC`) right; first row no
  top border. Optionally a big line (Manrope 800 30px, class `big`) above the rows.
- **Split panel**: two notes in one hairline panel, `.tile` / `.tile tile2` (stack on phones). Each note starts with a 10px dot
  or a 20px line icon, then a Manrope 800 17px title.
- **Editorial index** (lists, stories, steps): numerals `01 02 03` Manrope 800 30px `#F0BFE8` (class `num`), hairline rows.
- **Tracker** (flows with stages: recovery, refunds, deletion, support, maintenance, exports) — the site's THINK · DECIDE · LEAD row:
  ```html
  <tr><td class="px" style="padding:26px 28px 0;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#0E0C1A" style="background-color:#0E0C1A;border:1px solid #2A2839;border-radius:22px;"><tr><td class="pp" style="padding:20px 24px 22px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
        <td class="trk" width="33%" valign="top" style="width:33%;padding:0 8px 0 0;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
            <td valign="middle" style="padding:0 7px 0 0;"><img src="https://humaine-email.vercel.app/img/bold/marks/dot-on.png" width="8" height="8" alt="" style="display:block;width:8px;height:8px;border:0;"></td>
            <td valign="middle" style="font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:10.5px;line-height:14px;font-weight:700;letter-spacing:1.8px;text-transform:uppercase;color:#F4F1FC;white-space:nowrap;">Received</td>
          </tr></table>
          <p style="margin:8px 0 0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:13px;line-height:18px;color:#86839A;">{{some_date}}</p>
        </td>
        <!-- …two more cells; future stages use dot-off.png and label colour #86839A -->
      </tr></table>
      <!-- progress line: done part in the button gradient, the rest #24222F -->
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:16px;"><tr>
        <td width="33%" height="3" bgcolor="#B886E8" style="width:33%;height:3px;font-size:1px;line-height:1px;background-color:#B886E8;background-image:linear-gradient(90deg,#768AFF,#FA81D6);border-radius:3px 0 0 3px;">&nbsp;</td>
        <td height="3" bgcolor="#24222F" style="height:3px;font-size:1px;line-height:1px;background-color:#24222F;border-radius:0 3px 3px 0;">&nbsp;</td>
      </tr></table>
    </td></tr></table>
  </td></tr>
  ```
  Labels ≤ 8 characters: longer ones overflow three across at 360px. If you need longer labels, add
  `.trk{display:block!important;width:auto!important;padding:0 0 12px!important;}` to the 380px media query so it stacks.
- **Before → after** (changes: plan, email, phone, address, PIN): in a panel, old value `#86839A` with `text-decoration:line-through`,
  an `&darr;` or `&rarr;` in `#B5B7F6`, the new value in Manrope 800 (24–30px) `#F4F1FC`.
- **Button**: the goldens' gradient pill + VML roundrect (width ≈ label + 70px), left-aligned, full width on phones
  (`btnw` / `btn`). One primary button; secondary links as text under it.
- **Ask humAIne**: the goldens' panel exactly (ask.png avatar, "Ask humAIne" label `<p>` immediately followed by the prompt `<a>`
  with the pink cursor span, arrow icon right). Prompt = the twin's prompt, without quote marks, ≤ 22 characters.
  24, 25, 36 have no Ask — close with one left-aligned Manrope 700 18px line in `#DCD8EA` instead (no link).
- **Fine print** (keep "Button not working? Paste this link:" for every button) and the **footer** (left-aligned, as the goldens;
  use your twin's footer links and legal wording exactly; legal links in `#86839A`).

## Variety (this is what keeps it from looking templated)
Every email gets ONE signature move drawn from its own data, and neighbours must differ. Pick from: statement hero + rows;
figure hero (amount, date, code, count, plan); tracker; before → after; editorial index; split panel as the main body; a big line
(device, city, file name, organisation). Don't repeat the 02 layout (statement + rows + split + button) in more than two of your
emails. Serious emails (15, 24, 25, 30, 36) use the navy (or ember for 30) tint, no playful wording, fewer modules.

## Copy
Take wording from the Creative twin (and the Clay version for reference). Rules in `tools/briefs/zyn-vibe.md`: British English,
specific, no chatbot phrasing, at most one em dash, no exclamation marks, headlines and card titles without a full stop.

## Email-client rules
Tables + inline styles. No `position`, `transform`, flex/grid, negative margins or `<script>` in the email HTML. Gradients, rgba
backgrounds, background images, box-shadows and border-radius are progressive: every block also has a solid `bgcolor`/
`background-color` so it reads without them. Images carry nothing essential (alt text on all; decorative ones `alt=""`).

## Verify
1. `cd tools && node review.mjs --bold <scratch dir> <nn> …` → zero flags at desktop, mobile AND narrow (360px). Read every
   desktop and mobile PNG: nothing cramped, no orphan words, pills not colliding with the icon, merge tags fitting at display size.
2. `python3 tools/lint.py --bold <nn> …` → 0 errors, 0 warnings (also checks the merge tags match the Creative twin).

## Files you may write
`bold/<stem>.html` only. Nothing else (not shared images, tools, samples.json, index.html, README, briefs, Creative or Clay files).
Never commit or push.

## Report
Per email: tint, hero variant, signature move, anything unresolved (e.g. a missing glyph).
