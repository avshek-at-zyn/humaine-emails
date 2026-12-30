// Builds the humAIne CoThink primary emails, with the copy from the Confluence page "Automated Email Communications",
// in three designs that share every word and merge tag:
//   Zyn      (zyn/)       the app's own art: the head mark's line ribbon and the clay icons, centred, glass cards
//   Imagery  (imagery/)   big night photographs with CoThink in them (a frosted CoThink notification, its aura), huge
//                         left-aligned headlines, a white pill button: fintech-campaign style (Robinhood, Revolut)
//   Daylight (daylight/)  the same photographs in natural light as rounded cards on warm paper, black ink, black pill
// Shared blocks (masthead, hero, sign-off, footers) live here once, so every email stays identical where it should.
// Output is plain, self-contained email HTML: copy it straight into a sending platform.
//
//   node zyn-build.mjs              # writes zyn/*.html
//   node zyn-build.mjs --imagery    # writes imagery/*.html   (--daylight: daylight/*.html)
//   node zyn-build.mjs --all        # all three
//
// Artwork: node collage.mjs z-00 (Zyn) and a-00 (Imagery + Daylight photo heroes). Review: node review.mjs --zyn (--imagery,
// --daylight). Lint: python3 lint.py --zyn (--imagery, --daylight)

import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';

if (process.argv.includes('--all')) {
  for (const t of ['', '--imagery', '--daylight']) execFileSync(process.execPath, [import.meta.filename, ...(t ? [t] : [])], { stdio: 'inherit' });
  process.exit(0);
}
const THEME = process.argv.includes('--imagery') ? 'imagery' : process.argv.includes('--daylight') ? 'daylight' : 'zyn';
const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, THEME);
const IMG = 'https://humaine-email.vercel.app/img/';

// ---------- tokens (from the humAIne app) ----------
const C = {
  canvas: '#090B14', panel: '#0E1020', panelLine: '#1C1F30', card: '#10121D', cardLine: '#1E2132', rule: '#1D2030',
  ink: '#F4F2FB', body: '#B4B5C4', muted: '#8A8CA0', dim: '#62657A', lilac: '#C9C3F2', link: '#C4BEF6', ai: '#8FA0FF',
};
const SERIF = "'Hahmlet',Georgia,'Times New Roman',serif";
const SANS = "'DM Sans','Helvetica Neue',Helvetica,Arial,sans-serif";
const PLANET = { blue: 'planet-blue', pink: 'planet-pink', cyan: 'planet-cyan' };

const a = (href, text, color = C.link) => `<a href="${href}" style="color:${color};text-decoration:underline;text-underline-offset:2px;">${text}</a>`;
const contact = (text = 'contact us') => a('{{contact_url}}', text);
const nb = s => s.replace(/ (\S+)$/, '&nbsp;$1');   // keep the last two words together
const planet = (k, size = 8) => `<img src="${IMG}zyn/marks/${PLANET[k]}.png" width="${size}" height="${size}" alt="" style="display:block;width:${size}px;height:${size}px;border:0;">`;
const glyph = (name, size = 20) => `<img src="${IMG}zyn/icons/${name}.png" width="${size}" height="${size}" alt="" style="display:block;width:${size}px;height:${size}px;border:0;">`;

// ---------- document ----------
function head(subject, pre) {
  return `<!DOCTYPE html>
<html lang="en" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
<meta name="color-scheme" content="dark">
<meta name="supported-color-schemes" content="dark">
<title>${subject}</title>
<!--[if mso]>
<noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript>
<![endif]-->
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=Hahmlet:wght@400;500&display=swap" rel="stylesheet">
<style>
  :root{color-scheme:dark;supported-color-schemes:dark;}
  body,table,td,a{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;}
  table,td{mso-table-lspace:0pt;mso-table-rspace:0pt;}
  img{-ms-interpolation-mode:bicubic;border:0;height:auto;line-height:100%;outline:none;text-decoration:none;}
  body{margin:0!important;padding:0!important;width:100%!important;background-color:${C.canvas};}
  td{mso-line-height-rule:exactly;}
  a{color:${C.link};}
  u + .body a, #MessageViewBody a{color:inherit;text-decoration:none;}
  @media screen and (max-width:620px){
    .px{padding-left:24px!important;padding-right:24px!important;}
    .hx{padding-left:12px!important;padding-right:12px!important;}
    .hp{padding-left:22px!important;padding-right:22px!important;}
    .h1{font-size:25px!important;line-height:1.26!important;}
    .cp{padding-left:20px!important;padding-right:20px!important;}
    .col{display:block!important;width:100%!important;}
    .col2{display:block!important;width:100%!important;padding:16px 0 0!important;border-left:0!important;text-align:left!important;}
    .fig{font-size:36px!important;}
    .code{font-size:34px!important;letter-spacing:8px!important;}
    .btnw{width:100%!important;}
    .btn{display:block!important;text-align:center!important;}
    .hide-s{display:none!important;}${THEME !== 'zyn' ? `
    .hb{font-size:31px!important;line-height:1.14!important;letter-spacing:-0.6px!important;}
    .lede{font-size:16px!important;}` : ''}
  }
  @media screen and (max-width:380px){
    .px{padding-left:20px!important;padding-right:20px!important;}
    .h1{font-size:23px!important;}
    .code{font-size:30px!important;letter-spacing:6px!important;}${THEME !== 'zyn' ? `
    .hb{font-size:28px!important;}` : ''}
  }
</style>
</head>
<body class="body" style="margin:0;padding:0;background-color:${C.canvas};">

<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:${C.canvas};">${pre}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.canvas}" style="background-color:${C.canvas};">
<tr><td align="center" style="padding:0 0 8px;">

<!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td><![endif]-->
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;">
`;
}

const tail = `
</table>
<!--[if mso]></td></tr></table><![endif]-->

</td></tr>
</table>
</body>
</html>
`;

// mark + "humAIne CoThink" on the left, the email's category on the right
function masthead(kicker) {
  return `
  <!-- masthead : the head mark, humAIne CoThink, and what this email is about -->
  <tr><td class="px" style="padding:28px 32px 0;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
      <td align="left" valign="middle">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
          <td valign="middle" style="padding:0 10px 0 0;"><img src="${IMG}brand/mark-96.png" width="28" height="27" alt="" style="display:block;width:28px;height:27px;border:0;"></td>
          <td valign="middle" style="font-family:${SERIF};font-size:18px;line-height:24px;font-weight:500;color:#EDEAFB;white-space:nowrap;">hum<span style="color:${C.ai};">AI</span>ne <span style="color:#9FA2C8;font-weight:400;">CoThink</span></td>
        </tr></table>
      </td>
      <td align="right" valign="middle" style="font-family:${SANS};font-size:11px;line-height:14px;font-weight:600;letter-spacing:1.6px;text-transform:uppercase;color:${C.muted};white-space:nowrap;">${kicker}</td>
    </tr></table>
  </td></tr>
`;
}

// The hero: the email's artwork (the head mark's line ribbon + the app's clay icon), then a status chip,
// the greeting and the first line of the email set as the headline.
function hero({ stem, alt, chip, planetKey = 'blue', h1, lede = '', extra = '' }) {
  return `
  <!-- hero : artwork, status chip, greeting, the opening line as the headline -->
  <tr><td class="hx" style="padding:22px 20px 0;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.panel}" style="background-color:${C.panel};border:1px solid ${C.panelLine};border-radius:24px;">
      <tr><td style="padding:0;font-size:0;line-height:0;"><img src="${IMG}zyn/hero/${stem}.jpg" width="558" alt="${alt}" style="display:block;width:100%;max-width:558px;height:auto;border:0;border-radius:24px 24px 0 0;"></td></tr>
      <tr><td align="center" class="hp" style="padding:2px 48px 40px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td style="padding:7px 14px 7px 12px;background-color:#161929;border:1px solid #272B40;border-radius:999px;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
            <td valign="middle" style="padding:0 8px 0 0;">${planet(planetKey)}</td>
            <td valign="middle" style="font-family:${SANS};font-size:12px;line-height:16px;font-weight:600;color:${C.lilac};white-space:nowrap;">${chip}</td>
          </tr></table>
        </td></tr></table>
        <p style="margin:22px 0 0;font-family:${SANS};font-size:15px;line-height:22px;color:#9A9CB5;text-align:center;">Hi {{first_name}},</p>
        <h1 class="h1" style="margin:8px 0 0;font-family:${SERIF};font-size:30px;line-height:1.24;font-weight:400;letter-spacing:-0.4px;color:${C.ink};text-align:center;text-wrap:balance;">${h1}</h1>${lede ? `
        <p style="margin:14px 0 0;font-family:${SANS};font-size:16px;line-height:1.6;color:#A9ABC2;text-align:center;">${lede}</p>` : ''}${extra}
      </td></tr>
    </table>
  </td></tr>
`;
}

const P = (html, { top = 16, color = C.body, size = 15.5 } = {}) =>
  `<p style="margin:${top}px 0 0;font-family:${SANS};font-size:${size}px;line-height:1.65;color:${color};">${html}</p>`;

// a run of body paragraphs
function prose(paras, top = 30) {
  return `
  <tr><td class="px" style="padding:${top}px 44px 0;">
    ${paras.map((t, i) => P(t, { top: i ? 14 : 0 })).join('\n    ')}
  </td></tr>
`;
}

function h2(text, top = 36) {
  return `
  <tr><td class="px" style="padding:${top}px 44px 0;">
    <h2 style="margin:0;font-family:${SERIF};font-size:22px;line-height:1.3;font-weight:400;letter-spacing:-0.2px;color:#EFEDF8;">${text}</h2>
  </td></tr>
`;
}

const kickerLine = (text, color = C.muted) =>
  `<p style="margin:0;font-family:${SANS};font-size:11px;line-height:14px;font-weight:600;letter-spacing:1.6px;text-transform:uppercase;color:${color};">${text}</p>`;

// glass card wrapper
function card(inner, { top = 24, pad = '24px 26px', comment = '' } = {}) {
  return `
  ${comment ? `<!-- ${comment} -->\n  ` : ''}<tr><td class="px" style="padding:${top}px 44px 0;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.card}" style="background-color:${C.card};border:1px solid ${C.cardLine};border-radius:20px;">
      <tr><td class="cp" style="padding:${pad};">
${inner}
      </td></tr>
    </table>
  </td></tr>
`;
}

// label / value rows with hairlines between
function rows(list, { first = true } = {}) {
  return `        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${list.map(([label, value], i) => {
    const line = (i || !first) ? `border-top:1px solid ${C.rule};` : '';
    return `          <tr>
            <td valign="top" align="left" style="padding:13px 12px 13px 0;${line}font-family:${SANS};font-size:13.5px;line-height:20px;color:${C.muted};">${label}</td>
            <td valign="top" align="right" style="padding:13px 0 13px 12px;${line}font-family:${SANS};font-size:14.5px;line-height:20px;font-weight:600;color:${C.ink};">${value}</td>
          </tr>`;
  }).join('\n')}
        </table>`;
}

function button(label, href, width) {
  return `
  <!-- button : the app's primary gradient -->
  <tr><td class="px" align="left" style="padding:28px 44px 0;">
    <table role="presentation" class="btnw" cellpadding="0" cellspacing="0" border="0"><tr><td>
      <!--[if mso]>
      <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${href}" style="height:52px;v-text-anchor:middle;width:${width}px;" arcsize="31%" stroke="f" fillcolor="#768AFF">
        <v:fill type="gradient" color="#768AFF" color2="#FA81D6" angle="90"/>
        <w:anchorlock/><center style="color:#FFFFFF;font-family:Arial,sans-serif;font-size:16px;font-weight:bold;">${label}</center>
      </v:roundrect>
      <![endif]-->
      <!--[if !mso]><!-->
      <a class="btn" href="${href}" style="display:inline-block;background-color:#B886E8;background-image:linear-gradient(90deg,#768AFF 0%,#FA81D6 100%);border-radius:16px;padding:0 32px;color:#FFFFFF;font-family:${SANS};font-size:16px;font-weight:600;line-height:52px;text-decoration:none;white-space:nowrap;box-shadow:0 14px 30px -14px rgba(250,129,214,.6);">${label}</a>
      <!--<![endif]-->
    </td></tr></table>
  </td></tr>
`;
}

// "Think. Decide. Lead." with the app's three planets as the full stops, then the signature.
function signoff({ before = [], after = [] } = {}) {
  const stop = k => `<img src="${IMG}zyn/marks/${PLANET[k]}.png" width="7" height="7" alt="." style="display:inline-block;width:7px;height:7px;border:0;vertical-align:baseline;margin:0 0 0 2px;">`;
  return `
  <!-- sign-off : Think. Decide. Lead. (the full stops are the app's three planets) -->
  <tr><td class="px" style="padding:${before.length ? 30 : 36}px 44px 0;">
    ${before.map((t, i) => P(t, { top: i ? 14 : 0 })).join('\n    ')}${before.length ? '\n    ' : ''}<p style="margin:${before.length ? 26 : 0}px 0 0;font-family:${SERIF};font-size:22px;line-height:30px;font-weight:400;letter-spacing:-0.2px;color:#F1EFF9;">Think${stop('blue')}&nbsp; Decide${stop('pink')}&nbsp; Lead${stop('cyan')}</p>
    ${after.map(t => P(t, { top: 14 })).join('\n    ')}${after.length ? '\n    ' : ''}<p style="margin:18px 0 0;font-family:${SANS};font-size:15px;line-height:22px;color:${C.muted};">With gratitude,</p>
    <p style="margin:2px 0 0;font-family:${SANS};font-size:15px;line-height:22px;font-weight:600;color:#E6E4F0;">The Zyn Global team</p>
  </td></tr>
`;
}

// ---------- footers (Confluence: "Email Footer" and "Email Footer (marketing)") ----------
const SOCIAL = [['linkedin', 'LinkedIn', '{{linkedin_url}}'], ['instagram', 'Instagram', '{{instagram_url}}'], ['youtube', 'YouTube', '{{youtube_url}}'], ['x', 'X', '{{x_url}}']];
const small = (html, top = 12, color = C.dim) => `<p style="margin:${top}px 0 0;font-family:${SANS};font-size:12px;line-height:1.7;color:${color};text-align:center;">${html}</p>`;
const fa = (href, text) => `<a href="${href}" style="color:#9A9CB5;text-decoration:underline;">${text}</a>`;

function socialRow() {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:20px auto 0;"><tr>
${SOCIAL.map(([k, label, href], i) => `      <td style="padding:0 ${i < 3 ? 10 : 0}px 0 0;"><a href="${href}" style="display:block;width:36px;height:36px;border-radius:999px;background-color:#141726;border:1px solid #23263A;text-decoration:none;"><table role="presentation" width="36" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" valign="middle" height="36" style="height:36px;"><img src="${IMG}zyn/icons/${k}-w.png" width="16" height="16" alt="${label}" style="display:block;width:16px;height:16px;border:0;"></td></tr></table></a></td>`).join('\n')}
    </tr></table>`;
}

const LEGAL = `&copy; {{current_year}} Zyn Global Limited. All rights reserved.<br>Registered in England and Wales. Company number:&nbsp;16922286.<br>Registered office: 20 Wenlock Road, London, N1&nbsp;7GU, United&nbsp;Kingdom.`;
const POLICIES = `${fa('{{privacy_url}}', 'Privacy Policy')}&nbsp;&nbsp;<span style="color:#3A3C48;">|</span>&nbsp;&nbsp;${fa('{{terms_url}}', 'Terms and Conditions')}`;

function footer(kind = 'transactional') {
  const id = `
  <tr><td class="px" style="padding:48px 44px 0;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td height="1" bgcolor="${C.rule}" style="height:1px;line-height:1px;font-size:1px;background-color:${C.rule};">&nbsp;</td></tr></table>
  </td></tr>
  <tr><td align="center" class="px" style="padding:30px 44px 44px;">
    <img src="${IMG}brand/mark-96.png" width="34" height="33" alt="humAIne" style="display:block;width:34px;height:33px;border:0;margin:0 auto;">
    <p style="margin:10px 0 0;font-family:${SERIF};font-size:16px;line-height:22px;font-weight:500;color:#D9D5F2;text-align:center;">hum<span style="color:${C.ai};">AI</span>ne <span style="color:#9FA2C8;font-weight:400;">CoThink</span></p>`;
  if (kind === 'marketing') {
    return `
  <!-- FOOTER START : marketing (Confluence "Email Footer (marketing)") -->${id}
    ${socialRow()}
    ${small(`You&rsquo;re receiving this email because you&rsquo;ve opted to receive news, insights and updates from Zyn&nbsp;Global.`, 20, '#8A8CA0')}
    ${small(`You can ${fa('{{preferences_url}}', 'manage your email preferences')} or ${fa('{{unsubscribe_url}}', 'unsubscribe')} at any time.`, 4, '#8A8CA0')}
    ${small(`This is an automated email. Replies are not monitored. If you need assistance, please ${fa('{{contact_url}}', 'contact us')}.`, 14)}
    ${small(`If you received this email in error, please delete it.`, 4)}
    ${small(LEGAL, 14)}
    ${small(POLICIES, 14)}
  </td></tr>
  <!-- FOOTER END -->
`;
  }
  return `
  <!-- FOOTER START : transactional (Confluence "Email Footer") -->${id}
    ${socialRow()}
    ${small(`This is an automated email. Replies are not monitored. If you need assistance, please ${fa('{{contact_url}}', 'contact us')}.`, 20, '#8A8CA0')}
    ${small(`This email relates to your humAIne CoThink account.`, 4, '#8A8CA0')}
    ${small(LEGAL, 14)}
    ${small(POLICIES, 14)}
  </td></tr>
  <!-- FOOTER END -->
`;
}

// ---------- signature blocks ----------

// a feature card for the welcome email: clay icon, title, copy (+ optional extra)
function feature(icon, title, text, extra = '') {
  return `        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          <td width="56" valign="top" style="width:56px;padding:0 16px 0 0;"><img src="${IMG}zyn/clay/${icon}.png" width="56" height="56" alt="" style="display:block;width:56px;height:56px;border:0;"></td>
          <td valign="top">
            <p style="margin:4px 0 0;font-family:${SERIF};font-size:19px;line-height:26px;font-weight:400;color:#EFEDF8;">${title}</p>
            ${P(text, { top: 6, size: 15 })}
          </td>
        </tr></table>${extra}`;
}

// CoThink speaking: the head mark as the avatar, its words in a chat bubble
function bubble(text) {
  return `
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:18px;"><tr>
          <td width="34" valign="top" style="width:34px;padding:2px 10px 0 0;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td width="34" height="34" align="center" valign="middle" bgcolor="#161931" style="width:34px;height:34px;background-color:#161931;border:1px solid #2A2E4A;border-radius:999px;"><img src="${IMG}brand/mark-96.png" width="22" height="21" alt="" style="display:block;width:22px;height:21px;border:0;"></td></tr></table></td>
          <td valign="top" bgcolor="#171A2E" style="background-color:#171A2E;border:1px solid #272B45;border-radius:4px 18px 18px 18px;padding:14px 18px 16px;">
            <p style="margin:0;font-family:${SANS};font-size:11px;line-height:14px;font-weight:600;letter-spacing:1.4px;text-transform:uppercase;color:#8E92C8;">CoThink</p>
            <p style="margin:6px 0 0;font-family:${SERIF};font-size:17px;line-height:1.5;font-weight:400;color:#E9E6F7;">${text}</p>
          </td>
        </tr></table>`;
}

// vertical steps: done = planet, next = hollow ring
function steps(list) {
  return `        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${list.map(([state, title, meta], i) => {
    const last = i === list.length - 1;
    const dot = state === 'done'
      ? `<img src="${IMG}zyn/marks/planet-blue.png" width="12" height="12" alt="" style="display:block;width:12px;height:12px;border:0;">`
      : `<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td width="8" height="8" style="width:8px;height:8px;border:2px solid #5D6290;border-radius:999px;font-size:0;line-height:0;">&nbsp;</td></tr></table>`;
    return `          <tr>
            <td width="12" valign="top" align="center" style="width:12px;padding:5px 0 0;">${dot}${last ? '' : `
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td width="2" height="${meta ? 46 : 30}" bgcolor="#2A2E48" style="width:2px;height:${meta ? 46 : 30}px;background-color:#2A2E48;font-size:0;line-height:0;">&nbsp;</td></tr></table>`}</td>
            <td valign="top" style="padding:0 0 ${last ? 0 : 14}px 16px;">
              <p style="margin:0;font-family:${SANS};font-size:15px;line-height:22px;font-weight:600;color:${state === 'done' ? C.ink : '#D6D4E6'};">${title}</p>${meta ? `
              <p style="margin:3px 0 0;font-family:${SANS};font-size:14px;line-height:1.55;color:${C.muted};">${meta}</p>` : ''}
            </td>
          </tr>`;
  }).join('\n')}
        </table>`;
}

// a small tinted glyph tile, like the app's notification icons
const tile = (g, size = 40) => `<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td width="${size}" height="${size}" align="center" valign="middle" bgcolor="#1C1A30" style="width:${size}px;height:${size}px;background-color:#1C1A30;border:1px solid #383159;border-radius:12px;">${glyph(g, 20)}</td></tr></table>`;

// ---------- the emails ----------
const EMAILS = [];
const email = (stem, def) => EMAILS.push([stem, def]);

email('p01-welcome', () => ({
  subject: 'Welcome to humAIne CoThink',
  pre: 'Make the most with your thinking partner',
  body: masthead('Welcome')
    + hero({ stem: 'p01-welcome', alt: 'The humAIne head mark, drawn in fine flowing lines', chip: 'Your account is ready to use', planetKey: 'cyan',
      h1: 'Welcome to humAIne CoThink',
      lede: 'Your thinking partner to help you challenge, explore, reason and decide with confidence. With you always in the&nbsp;lead.' })
    + h2('Make CoThink Yours', 44)
    + card(feature('chat', 'Start A Conversation', 'Explore questions, challenge your thinking and work through decisions in real time.',
      bubble('Write to me. Talk to me. Bring a question, a challenge or even an unfinished thought. We can explore and think it through together.')),
      { top: 18, comment: 'make it yours 1 : Start A Conversation, with CoThink speaking in its own bubble' })
    + card(feature('news', 'The Lens', 'See beyond the headlines. Explore curated cybersecurity news and regulatory developments to stay informed on what matters.'),
      { top: 14, comment: 'make it yours 2 : The Lens' })
    + button('Start CoThinking', '{{chat_url}}', 220)
    + prose(['We&rsquo;re glad to be part of your journey.', 'If you need a little help along the way, we&rsquo;re here for you.'], 34)
    + signoff({ after: ['Thank you for choosing to think with us.'] })
    + footer(),
}));

email('p02-subscription-confirmed', () => ({
  subject: 'Your humAIne CoThink subscription is confirmed',
  pre: 'Your subscription details and billing information.',
  body: masthead('Subscription')
    + hero({ stem: 'p02-subscription-confirmed', alt: 'A lilac clay card with a green tick', chip: 'Subscription active', planetKey: 'pink',
      h1: 'Your humAIne CoThink subscription is&nbsp;active.', lede: 'You&rsquo;re ready to start CoThinking.' })
    + card(`        ${kickerLine('Subscription details')}
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:12px;"><tr>
          <td class="col" valign="bottom" style="padding:0 12px 18px 0;">
            <p style="margin:0;font-family:${SANS};font-size:13px;line-height:18px;color:${C.muted};">Subscription plan</p>
            <p style="margin:4px 0 0;font-family:${SERIF};font-size:24px;line-height:30px;font-weight:400;color:${C.ink};">{{plan_name}}</p>
          </td>
          <td class="col2" valign="bottom" align="right" style="padding:0 0 18px 12px;">
            <p style="margin:0;font-family:${SANS};font-size:13px;line-height:18px;color:${C.muted};">Amount paid</p>
            <p class="fig" style="margin:2px 0 0;font-family:${SERIF};font-size:34px;line-height:40px;font-weight:400;letter-spacing:-0.6px;color:${C.ink};white-space:nowrap;">{{amount_paid}}</p>
          </td>
        </tr></table>
${rows([['Subscription start date', '{{start_date}}'], ['Billing frequency', '{{plan_interval}}'], ['Next payment date', '{{renewal_date}}']], { first: false })}`,
      { top: 30, pad: '22px 26px 10px', comment: 'signature : the plan, the amount paid as the figure, then the dates' })
    + h2('Your subscription renewal', 38)
    + prose(['Your subscription will automatically renew on <strong style="color:#E6E4F0;font-weight:600;">{{renewal_date}}</strong> at {{amount}} per {{plan_period}}, unless you cancel before then.',
      `You can view your payment history and manage your subscription in your ${a('{{billing_url}}', 'account settings')}.`], 12)
    + button('Manage subscription', '{{billing_url}}', 236)
    + prose(['If you need any help, we&rsquo;re here for you.'], 30)
    + signoff()
    + footer(),
}));

email('p03-password-reset', () => ({
  subject: 'Reset your humAIne CoThink password',
  pre: 'Choose a new password using the link inside. It expires in {{expiry_minutes}} minutes.',
  body: masthead('Security')
    + hero({ stem: 'p03-password-reset', alt: 'A lilac clay padlock with a clock', chip: 'Password reset requested', planetKey: 'blue',
      h1: 'Reset your humAIne CoThink password', lede: 'We received a request to reset the password for your humAIne CoThink account. Choose a new password using the button&nbsp;below.' })
    + button('Reset password', '{{reset_password_url}}', 200)
    + card(`        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          <td width="40" valign="middle" style="width:40px;padding:0 14px 0 0;">${tile('clock')}</td>
          <td valign="middle" style="font-family:${SANS};font-size:15px;line-height:1.5;color:${C.body};">This link expires in <strong style="color:${C.ink};font-weight:600;white-space:nowrap;">{{expiry_minutes}} minutes</strong>.</td>
        </tr></table>`, { top: 22, pad: '16px 20px', comment: 'signature : the link timer' })
    + prose(['If you didn&rsquo;t request a password reset, you can ignore this email. Your password won&rsquo;t change.',
      `If you have any concerns, please ${contact()}.`], 26)
    + signoff()
    + footer(),
}));

email('p04-password-changed', () => ({
  subject: 'Your humAIne CoThink password has been changed',
  pre: 'Your password has been updated. No action is needed if you made this change.',
  body: masthead('Security')
    + hero({ stem: 'p04-password-changed', alt: 'A lilac clay padlock with a green tick', chip: 'Password changed', planetKey: 'blue',
      h1: 'Your humAIne CoThink password has been&nbsp;updated.', lede: 'If you made this change, you don&rsquo;t need to do anything.' })
    + card(steps([
      ['done', 'Password updated', '{{change_date}} at {{change_time}} ({{timezone}})'],
      ['next', 'After 24 hours', 'For your security, you can change your password again after 24 hours.'],
    ]), { top: 30, pad: '24px 26px', comment: 'signature : what happened, and the 24-hour wait before the next change' })
    + card(`        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          <td width="40" valign="top" style="width:40px;padding:0 14px 0 0;">${tile('lock')}</td>
          <td valign="middle" style="font-family:${SANS};font-size:15px;line-height:1.6;color:${C.body};">If you didn&rsquo;t make this change, please ${contact()} immediately so we can help secure your account.</td>
        </tr></table>`, { top: 14, pad: '18px 20px', comment: 'if it was not you' })
    + signoff()
    + footer(),
}));

email('p05-recovery-email-code', () => ({
  subject: 'Verify your recovery email address',
  pre: 'Use this code to verify your recovery email address.',
  body: masthead('Security')
    + hero({ stem: 'p05-recovery-email-code', alt: 'A lilac clay envelope with a code badge', chip: 'Recovery email', planetKey: 'blue',
      h1: 'Use the code below to verify your recovery email address for humAIne&nbsp;CoThink.',
      extra: `
        <!-- signature : the code plate -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#151830" style="margin-top:26px;background-color:#151830;border:1px solid #2C3050;border-radius:18px;"><tr>
          <td align="center" style="padding:20px 16px 22px;">
            <p style="margin:0;font-family:${SANS};font-size:11px;line-height:14px;font-weight:600;letter-spacing:1.6px;text-transform:uppercase;color:#8E92C8;text-align:center;">Verification code</p>
            <p class="code" style="margin:10px 0 0;font-family:${SANS};font-size:40px;line-height:48px;font-weight:700;letter-spacing:12px;color:#FFFFFF;text-align:center;white-space:nowrap;">{{verification_code}}</p>
            <p style="margin:10px 0 0;font-family:${SANS};font-size:14px;line-height:20px;color:#A9ABC2;text-align:center;">This code is valid for {{code_validity}}.</p>
          </td>
        </tr></table>` })
    + prose(['For your security, don&rsquo;t share this code with anyone.',
      `If you didn&rsquo;t request this code, you can ignore this email. If you have any concerns, please ${contact()}.`], 30)
    + signoff()
    + footer(),
}));

email('p07-recovery-email-confirmed', () => ({
  subject: 'Your recovery email address is confirmed',
  pre: 'You can now use this email to recover access to your account.',
  body: masthead('Security')
    + hero({ stem: 'p07-recovery-email-confirmed', alt: 'A lilac clay envelope with a green tick', chip: 'Recovery email verified', planetKey: 'blue',
      h1: 'Your recovery email address for humAIne CoThink has been verified and&nbsp;saved.', lede: 'You can use it to recover access to your account if needed.' })
    + card(`        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          <td width="40" valign="middle" style="width:40px;padding:0 14px 0 0;">${tile('check')}</td>
          <td valign="middle">
            <p style="margin:0;font-family:${SANS};font-size:13px;line-height:18px;color:${C.muted};">Recovery email</p>
            <p style="margin:2px 0 0;font-family:${SANS};font-size:16px;line-height:22px;font-weight:600;color:${C.ink};">{{masked_alternate_email}}</p>
          </td>
          <td class="hide-s" align="right" valign="middle" style="padding:0 0 0 12px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td style="padding:6px 12px;background-color:#0D2420;border:1px solid #1B4A3C;border-radius:999px;font-family:${SANS};font-size:12px;line-height:16px;font-weight:600;color:#7EE2B8;white-space:nowrap;">Verified</td></tr></table>
          </td>
        </tr></table>`, { top: 30, pad: '18px 20px', comment: 'signature : the recovery method as it now appears in Security settings' })
    + prose(['You don&rsquo;t need to do anything else.', `If you didn&rsquo;t request this verification, please ${contact()}.`], 28)
    + signoff()
    + footer(),
}));

email('p09-account-details-changed', () => ({
  subject: 'Your humAIne CoThink profile has been updated',
  pre: 'Your changes have been saved',
  body: masthead('Account')
    + hero({ stem: 'p09-account-details-changed', alt: 'A lilac clay profile with a pencil badge', chip: 'Profile updated', planetKey: 'pink',
      h1: 'Your humAIne CoThink profile has been&nbsp;updated.' })
    + card(`        ${kickerLine('Details updated')}
        <p style="margin:10px 0 0;font-family:${SERIF};font-size:21px;line-height:1.4;font-weight:400;color:${C.ink};">{{updated_fields}}</p>
        <p style="margin:8px 0 0;font-family:${SANS};font-size:13.5px;line-height:20px;color:${C.muted};">Saved {{change_date}} at {{change_time}} ({{timezone}})</p>`,
      { top: 30, pad: '22px 26px', comment: 'signature : what changed' })
    + prose([`You can view and manage your personal details in your ${a('{{account_settings_url}}', 'account settings')}.`,
      'If you made these changes, you don&rsquo;t need to do anything.',
      `If you didn&rsquo;t make these changes, please ${contact()} so we can help.`], 28)
    + signoff()
    + footer(),
}));

email('p10-new-device-sign-in', () => ({
  subject: 'New sign-in to your humAIne CoThink account',
  pre: 'Signed in from a new device? Review your sign-in details.',
  body: masthead('Security')
    + hero({ stem: 'p10-new-device-sign-in', alt: 'A lilac clay phone with a location badge', chip: 'New sign-in', planetKey: 'blue',
      h1: 'Your humAIne CoThink account was accessed from a device we don&rsquo;t&nbsp;recognise.' })
    + card(`        <!-- the in-app notification -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          <td width="40" valign="top" style="width:40px;padding:0 14px 0 0;">${tile('phone')}</td>
          <td valign="top">
            <p style="margin:0;font-family:${SANS};font-size:15px;line-height:21px;font-weight:600;color:${C.ink};">New sign-in on {{device_name}}</p>
            <p style="margin:2px 0 0;font-family:${SANS};font-size:13.5px;line-height:20px;color:${C.muted};">{{city}}, {{country}} &middot; {{ip_address}}</p>
          </td>
          <td class="hide-s" valign="top" align="right" style="padding:0 0 0 12px;font-family:${SANS};font-size:13px;line-height:21px;color:${C.muted};white-space:nowrap;">{{signin_time}}</td>
        </tr></table>
        <p style="margin:22px 0 0;font-family:${SANS};font-size:11px;line-height:14px;font-weight:600;letter-spacing:1.6px;text-transform:uppercase;color:${C.muted};">Sign-in details</p>
${rows([['Device', '{{device_name}}, {{device_os}}'], ['Date and time', '{{signin_date}}, {{signin_time}} ({{timezone}})'], ['Approximate location', '{{city}}, {{country}}'], ['IP address', '{{ip_address}}'], ['Application', '{{sign_in_app}}']], { first: false })}`,
      { top: 30, pad: '22px 26px 10px', comment: 'signature : the sign-in as the app shows it, then every detail' })
    + prose(['If this was you, you don&rsquo;t need to do anything.'], 28)
    + h2('Don&rsquo;t recognise this sign-in?', 34)
    + prose(['Take these steps to help secure your account:'], 10)
    + card(`        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td width="34" valign="top" style="width:34px;padding:2px 0 16px;font-family:${SERIF};font-size:20px;line-height:24px;color:#9F8CF6;">1</td>
            <td valign="top" style="padding:2px 0 16px;font-family:${SANS};font-size:15px;line-height:1.55;color:${C.body};">${a('{{security_url}}', 'Change your password')}.</td>
          </tr>
          <tr>
            <td width="34" valign="top" style="width:34px;padding:16px 0 2px;border-top:1px solid ${C.rule};font-family:${SERIF};font-size:20px;line-height:24px;color:#9F8CF6;">2</td>
            <td valign="top" style="padding:16px 0 2px;border-top:1px solid ${C.rule};font-family:${SANS};font-size:15px;line-height:1.55;color:${C.body};">Review your ${a('{{sessions_url}}', 'active sessions')} in account settings and sign out of any you don&rsquo;t recognise.</td>
          </tr>
        </table>`, { top: 16, pad: '18px 24px', comment: 'the two steps' })
    + prose([`If you need help securing your account, please ${contact()}.`], 24)
    + signoff()
    + footer(),
}));

email('p11-subscription-renewed', () => ({
  subject: 'Your humAIne CoThink subscription has renewed',
  pre: 'Your renewal is confirmed. View your subscription and payment details.',
  body: masthead('Subscription')
    + hero({ stem: 'p11-subscription-renewed', alt: 'A lilac clay calendar with a green tick', chip: 'Renewed', planetKey: 'pink',
      h1: 'Your humAIne CoThink subscription has renewed, and your payment has been&nbsp;received.' })
    + card(`        ${kickerLine('Subscription details')}
        <p style="margin:14px 0 0;font-family:${SANS};font-size:13px;line-height:18px;color:${C.muted};">Amount paid</p>
        <p class="fig" style="margin:2px 0 16px;font-family:${SERIF};font-size:44px;line-height:52px;font-weight:400;letter-spacing:-0.8px;color:${C.ink};white-space:nowrap;">{{amount_paid}}</p>
${rows([['Renewal date', '{{renewed_date}}'], ['Subscription plan', '{{plan_name}}'], ['Billing frequency', '{{plan_interval}}'], ['Next payment date', '{{next_renewal_date}}']], { first: false })}`,
      { top: 30, pad: '22px 26px 10px', comment: 'signature : the payment as the figure, then the renewal' })
    + prose(['Your subscription will automatically renew on <strong style="color:#E6E4F0;font-weight:600;">{{next_renewal_date}}</strong>, unless you cancel before then.',
      `You can view your payment history and manage your subscription in your ${a('{{billing_url}}', 'account settings')}.`], 28)
    + button('Manage subscription', '{{billing_url}}', 236)
    + signoff({ before: ['Thank you for continuing to think with us.'] })
    + footer(),
}));

email('p12-subscription-cancelled', () => ({
  subject: 'Your humAIne CoThink subscription has been cancelled',
  pre: 'You&rsquo;ll continue to have access until {{access_until}}.',
  body: masthead('Subscription')
    + hero({ stem: 'p12-subscription-cancelled', alt: 'A lilac clay calendar with a cross', chip: 'Cancelled', planetKey: 'pink',
      h1: 'Your humAIne CoThink subscription has been cancelled and won&rsquo;t renew&nbsp;automatically.' })
    + card(`        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          <td valign="top">
            <p style="margin:0;font-family:${SANS};font-size:14px;line-height:20px;color:${C.muted};">You&rsquo;ll continue to have access to CoThink until</p>
            <p class="fig" style="margin:6px 0 0;font-family:${SERIF};font-size:40px;line-height:48px;font-weight:400;letter-spacing:-0.6px;color:${C.ink};white-space:nowrap;">{{access_until}}</p>
          </td>
        </tr></table>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:18px;"><tr><td style="padding:16px 0 0;border-top:1px solid ${C.rule};font-family:${SANS};font-size:14.5px;line-height:1.6;color:${C.body};">No further subscription payments will be taken unless you choose to renew.</td></tr></table>`,
      { top: 30, pad: '24px 26px', comment: 'signature : the date access ends, as the figure' })
    + prose(['You can view your subscription details in your account settings.'], 28)
    + button('View subscription', '{{billing_url}}', 212)
    + signoff({ before: ['Thank you for the time you&rsquo;ve spent thinking with us.'] })
    + footer(),
}));

email('p13-account-deletion-scheduled', () => ({
  subject: 'Your humAIne CoThink account is scheduled for deletion',
  pre: 'You can restore your account within 7 days',
  body: masthead('Account')
    + hero({ stem: 'p13-account-deletion-scheduled', alt: 'A lilac clay profile with a clock', chip: 'Deletion scheduled', planetKey: 'pink',
      h1: 'Your humAIne CoThink account is scheduled for permanent&nbsp;deletion.' })
    + card(`        ${kickerLine('Seven days to change your mind')}
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:18px;"><tr>
          <td class="col" width="50%" valign="top" style="width:50%;padding:0 12px 0 0;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
              <td valign="middle" style="padding:0 10px 0 0;"><img src="${IMG}zyn/marks/planet-blue.png" width="12" height="12" alt="" style="display:block;width:12px;height:12px;border:0;"></td>
              <td valign="middle" style="font-family:${SANS};font-size:13px;line-height:18px;color:${C.muted};">Deletion requested</td>
            </tr></table>
            <p style="margin:6px 0 0;font-family:${SERIF};font-size:22px;line-height:28px;font-weight:400;color:#D6D4E6;">{{request_date}}</p>
          </td>
          <td class="col2" width="50%" valign="top" style="width:50%;padding:0 0 0 18px;border-left:1px solid ${C.rule};">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
              <td valign="middle" style="padding:0 10px 0 0;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td width="8" height="8" style="width:8px;height:8px;border:2px solid #E08FD0;border-radius:999px;font-size:0;line-height:0;">&nbsp;</td></tr></table></td>
              <td valign="middle" style="font-family:${SANS};font-size:13px;line-height:18px;color:#E8B4DD;">Permanent deletion</td>
            </tr></table>
            <p style="margin:6px 0 0;font-family:${SERIF};font-size:22px;line-height:28px;font-weight:400;color:${C.ink};">{{deletion_date}}</p>
            <p style="margin:2px 0 0;font-family:${SANS};font-size:13.5px;line-height:20px;color:${C.muted};">{{deletion_time}} ({{timezone}})</p>
          </td>
        </tr></table>`, { top: 30, pad: '22px 26px 24px', comment: 'signature : the seven-day window, from the request to the deletion date' })
    + prose(['Your account, personal details, conversation history, documents and preferences will be permanently deleted. We&rsquo;ll only retain information where legally required.'], 28)
    + h2('Changed your mind?', 34)
    + prose(['You can restore your account before the scheduled deletion date.'], 10)
    + button('Restore account', '{{restore_account_url}}', 200)
    + prose(['Once permanently deleted, your account and its associated data can&rsquo;t be restored.',
      'If you intended to delete your account, you don&rsquo;t need to do anything.',
      `If you didn&rsquo;t request this deletion, please ${contact()} immediately so we can help secure your account.`], 30)
    + signoff({ before: ['Thank you for the time you&rsquo;ve spent thinking with us.'] })
    + footer(),
}));

email('p14-account-deleted', () => ({
  subject: 'Your humAIne CoThink account has been deleted',
  pre: 'Your account deletion is complete.',
  body: masthead('Account')
    + hero({ stem: 'p14-account-deleted', alt: 'The app&rsquo;s deleted-account clay icon', chip: 'Account deleted', planetKey: 'pink',
      h1: 'Your humAIne CoThink account has been permanently deleted and can no longer be&nbsp;restored.' })
    + prose([`We&rsquo;ll only retain information where legally required, in accordance with our ${a('{{privacy_url}}', 'Privacy Policy')}.`,
      'You don&rsquo;t need to do anything else.',
      `If you have any questions, please ${contact()}.`], 32)
    + signoff({ before: ['Thank you for having been part of our journey.'] })
    + footer(),
}));

// ---------- early commitment (Confluence "Pre-Launch: Early Commitment - Deposit Flow": "Confirmation email ... (Finalised Email)") ----------
// Sent when someone pays the £100 deposit before launch. One email for both plans. The amounts, dates and refund terms are the
// offer's own, the same for everyone, so they are written in, not merge tags. They match the deposit terms (cothink-deposit:
// src/lib/legal.ts, offer.ts, annual.ts); change them together.
email('p17-early-commitment', () => {
  const b = t => `<strong style="color:#E6E4F0;font-weight:600;">${t}</strong>`;
  const per = (fig, unit, or = '') => `<span style="white-space:nowrap;">${or}<span style="font-family:${SERIF};font-size:38px;letter-spacing:-0.8px;color:${C.ink};">${fig}</span> ${unit}</span>`;
  // the app's own clay icons (img/src/app/clean/), straight on the card: no line icons, no tinted boxes
  const tiles = list => `        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${list.map(([g, html], i) => `          <tr>
            <td width="48" valign="top" style="width:48px;padding:${i ? 22 : 0}px 18px 0 0;"><img src="${IMG}zyn/clay/${g}.png" width="48" height="48" alt="" style="display:block;width:48px;height:48px;border:0;"></td>
            <td valign="${html.length < 90 ? 'middle' : 'top'}" style="padding:${i ? 22 : 0}px 0 0;font-family:${SANS};font-size:15px;line-height:1.6;color:${C.body};">${html}</td>
          </tr>`).join('\n')}
        </table>`;
  return {
    subject: 'Welcome to humAIne',
    pre: 'Thank you for your early commitment to humAIne CoThink Personal',
    body: masthead('Deposit')
      + hero({ stem: 'p17-early-commitment', alt: 'A lilac clay payment card with a green tick', chip: 'Early Commitment', planetKey: 'pink', h1: 'Welcome to humAIne',
        lede: 'Thank you for believing in what we are building and choosing to be part of our journey from the&nbsp;beginning.' })
      + prose(['Your early commitment means much more to us than a deposit. It represents the trust you have placed in our vision and our shared belief that humans must lead and technology must&nbsp;augment.',
        'We are grateful to have you alongside us.'], THEME === 'zyn' ? 30 : 18)
      + h2('Your humAIne CoThink Personal Early Commitment &ndash; Preferential rate is&nbsp;confirmed.', 40)
      + card(`        ${kickerLine('Your reservation details')}
        <div style="height:8px;line-height:8px;font-size:8px;">&nbsp;</div>
${rows([['Product', 'humAIne CoThink Personal'], ['Reservation deposit received', '<span style="white-space:nowrap;">&pound;100.00 GBP</span>']])}
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="padding:16px 0 20px;border-top:1px solid ${C.rule};">
          <p style="margin:0;font-family:${SANS};font-size:13.5px;line-height:20px;color:${C.muted};">Your Early Commitment Rate</p>
          <p style="margin:6px 0 0;font-family:${SANS};font-size:17px;line-height:46px;color:${C.lilac};">${per('&pound;79', 'per month')} ${per('&pound;853', 'per year,', 'or ')}</p>
          <p style="margin:6px 0 0;font-family:${SANS};font-size:15px;line-height:1.6;color:${C.body};">with an additional saving of approximately 10% when you choose an annual subscription.</p>
          <p style="margin:12px 0 0;font-family:${SANS};font-size:13.5px;line-height:1.6;color:${C.muted};">Prices include VAT for UK customers. If you are outside the UK, checkout may display pricing in your local currency, with applicable local&nbsp;taxes.</p>
        </td></tr></table>
${rows([['Target launch date', '<span style="white-space:nowrap;">24 January 2027*</span>']], { first: false })}
        <p style="margin:0 0 14px;font-family:${SANS};font-size:13.5px;line-height:1.6;color:${C.muted};">*If the launch is delayed, we will keep you informed. Your reservation and preferential rate will remain secured, your deadline to activate will move back by the same length of time, and you can request a full refund of your deposit at any time before&nbsp;activation.</p>`,
        { top: 18, pad: '24px 26px 10px', comment: 'signature : the reservation, the two rates as the figures, the launch date and its note' })
      + h2('Our commitment to you', 40)
      + card(tiles([
        ['shield', 'Your Early Commitment Member Rate is secured for two years from subscription activation, provided you maintain an active subscription.'],
        ['hourglass', 'After this period, your subscription will move to our standard rate. We will let you know in advance, giving you the opportunity to decide whether you wish to&nbsp;continue.'],
        ['card', 'Your &pound;100 deposit will be credited in full towards your subscription payments.'],
        ['lock', b('Your deposit is fully refundable at any time before activation and for up to 14&nbsp;days following activation of your subscription.')],
      ]), { top: 18, pad: '24px 26px', comment: 'our commitment : the rate, what follows it, the credit, the refund' })
      + prose([`To learn more about your reservation, deposit and Early Commitment benefits, please visit our ${a('{{deposit_faqs_url}}', 'Frequently Asked&nbsp;Questions')}.`], 22)
      + h2('What happens next?', 40)
      + prose(['There is nothing more you need to do for now.'], 12)
      + card(tiles([
        ['mail', `The Zyn Global team will be in touch to guide you through completing your registration ${b('7&nbsp;days ahead')} of our target launch on ${b('24th&nbsp;January&nbsp;2027')}.`],
        ['person', 'You will be able to register using the same sign-in method you used when making your deposit. This will ensure your deposit credit and Early Commitment benefits are associated with your humAIne CoThink Personal account.'],
      ]), { top: 18, pad: '24px 26px', comment: 'what happens next : registration, then signing in' })
      + h2('Together, let&rsquo;s Lead With We', 40)
      + prose(['We built this digital world together, and together we have the responsibility to protect&nbsp;it.',
        'As one of our early believers, we would love for you to be part of our Lead with We movement and help shape a safer, more human digital&nbsp;world.',
        'Because the future of cybersecurity will not be won by those who lead alone, but by those who choose to lead together.'], 12)
      + button('Lead With We', '{{lead_with_we_url}}', 196)
      + signoff({
        before: [`If you need a little help along the way, we&rsquo;re here for you at ${a('mailto:hello@zynglobal.ai', 'hello@zynglobal.ai')}`,
          'Every meaningful journey begins with people who believe in what is&nbsp;possible.', 'Thank you for being one of them.', b('Your belief in us. Our commitment to you.')],
        after: ['Thank you for choosing to think with us.'] })
      + footer(),
  };
});

// ---------- WhatsApp messages (Confluence: Recovery Method Code / Confirmation (Phone)) ----------
// Not emails: a preview of the message as it lands in WhatsApp, plus the raw template text in <template id="message">,
// which is what the viewer's Copy button copies. *asterisks* are WhatsApp bold.
const WA = [];
WA.push(['p06-recovery-phone-code', {
  title: 'WhatsApp · Recovery mobile number code',
  note: 'Sent on WhatsApp when someone adds a phone number as their recovery method.',
  text: `Your humAIne CoThink verification code is *{{verification_code}}*.

Use this code to verify your recovery mobile number. It's valid for {{code_validity}}.

For your security, don't share this code with anyone.

If you didn't request this code, you can ignore this message.

The Zyn Global team`,
}]);
WA.push(['p08-recovery-phone-confirmed', {
  title: 'WhatsApp · Recovery mobile number confirmed',
  note: 'Sent on WhatsApp once the recovery mobile number is verified and saved.',
  text: `Your recovery mobile number for humAIne CoThink has been verified and saved.

You can use it to recover access to your account if needed.

If you didn't request this verification, please contact us at hello@zynglobal.ai.

The Zyn Global team`,
}]);

const escHtml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function waPage(stem, { title, note, text }) {
  const bubbleHtml = escHtml(text).replace(/\*([^*\n]+)\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
  const varNames = [...new Set([...text.matchAll(/\{\{\s*(\w+)\s*\}\}/g)].map(m => m[1]))];
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<title>${title}</title>
<meta name="channel" content="whatsapp">
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=Hahmlet:wght@400;500&display=swap" rel="stylesheet">
<style>
  body{margin:0;background:${C.canvas};color:${C.body};font-family:${SANS};}
  .wrap{max-width:420px;margin:0 auto;padding:28px 16px 48px;}
  .label{font-size:11px;font-weight:600;letter-spacing:1.6px;text-transform:uppercase;color:${C.muted};margin:0 0 10px;}
  .phone{border-radius:28px;overflow:hidden;border:1px solid ${C.panelLine};background:#0B141A;}
  .bar{display:flex;align-items:center;gap:10px;padding:14px 16px;background:#1F2C34;}
  .ava{width:36px;height:36px;border-radius:50%;background:#161931;display:flex;align-items:center;justify-content:center;}
  .ava img{width:24px;height:auto;display:block;}
  .who{font-size:15px;font-weight:600;color:#E9EDEF;line-height:1.2;}
  .who small{display:block;font-size:12px;font-weight:400;color:#8696A0;margin-top:2px;}
  .tick{display:inline-block;width:14px;height:14px;border-radius:50%;background:#25D366;color:#0B141A;font-size:10px;line-height:14px;text-align:center;font-weight:700;vertical-align:1px;margin-left:4px;}
  .chat{padding:18px 14px 26px;min-height:300px;background:#0B141A radial-gradient(120% 80% at 50% 0%,rgba(118,138,255,.08),transparent 70%);}
  .day{display:table;margin:0 auto 14px;font-size:11.5px;color:#8696A0;background:#182229;border-radius:8px;padding:5px 10px;}
  .msg{position:relative;max-width:86%;background:#202C33;color:#E9EDEF;border-radius:0 10px 10px 10px;padding:9px 11px 20px;font-size:14.5px;line-height:1.45;box-shadow:0 1px 1px rgba(0,0,0,.3);}
  .msg b{font-weight:700;}
  .msg time{position:absolute;right:10px;bottom:5px;font-size:11px;color:#8696A0;}
  .card{margin-top:22px;background:${C.card};border:1px solid ${C.cardLine};border-radius:20px;padding:20px 22px;}
  .card h2{margin:0;font-family:${SERIF};font-weight:400;font-size:19px;color:#EFEDF8;}
  .card p{margin:8px 0 0;font-size:14px;line-height:1.6;color:${C.body};}
  pre{margin:14px 0 0;white-space:pre-wrap;font:13px/1.6 ui-monospace,'SF Mono',Menlo,monospace;color:#D6D4E6;background:#0C0E17;border:1px solid ${C.rule};border-radius:14px;padding:14px 16px;}
  code{font:600 12.5px ui-monospace,'SF Mono',Menlo,monospace;color:#F9A8D4;}
</style>
</head>
<body>
<template id="message">${escHtml(text)}</template>
<div class="wrap">
  <p class="label">WhatsApp message</p>
  <div class="phone">
    <div class="bar"><div class="ava"><img src="${IMG}brand/mark-96.png" alt=""></div><div class="who">humAIne CoThink <span class="tick">&#10003;</span><small>Business account</small></div></div>
    <div class="chat">
      <span class="day">Today</span>
      <div class="msg">${bubbleHtml}<time>18:20</time></div>
    </div>
  </div>
  <div class="card">
    <h2>Template text</h2>
    <p>${note} Copy gives you this text${varNames.length ? ` with its merge tags (${varNames.map(v => `<code>&#123;&#123;${v}&#125;&#125;</code>`).join(', ')})` : ''}.${text.includes('*') ? ' In WhatsApp, *asterisks* make the code bold.' : ''}</p>
    <pre>${escHtml(text)}</pre>
  </div>
</div>
</body>
</html>
`;
}

// ---------- footer previews (Confluence: Email Footer / Email Footer (marketing)) ----------
function footerPage(kind) {
  const label = kind === 'marketing' ? 'Email footer (marketing)' : 'Email footer';
  const use = kind === 'marketing' ? 'For news, insights and offers: anything someone opts in to.' : 'For every account, security and billing email.';
  return head(label, use) + `
  <!-- preview only : what this footer is for. Copy gives you the block between FOOTER START and FOOTER END. -->
  <tr><td class="px" style="padding:36px 44px 0;">
    ${kickerLine('Footer component')}
    <h1 class="h1" style="margin:10px 0 0;font-family:${SERIF};font-size:30px;line-height:1.24;font-weight:400;letter-spacing:-0.4px;color:${C.ink};text-align:left;">${label}</h1>
    ${P(use + ' Paste it as the last rows of the email&rsquo;s 600px table.', { top: 10 })}
  </td></tr>
` + footer(kind) + tail;
}

// ---------- Imagery and Daylight: the photo designs ----------
// What each photo shows, for its alt text. Every hero also carries a frosted humAIne CoThink notification (see
// tools/collage/a-00-imagery.html), so the alt text says what CoThink is telling you.
const PHOTO = {
  'p01-welcome': 'A person on a mountain summit at dawn, with CoThink&rsquo;s chat: Write to me. Talk to me.',
  'p02-subscription-confirmed': 'A laptop glowing in the dark, with a humAIne CoThink notification: Subscription active',
  'p03-password-reset': 'An antique key, with a humAIne CoThink notification: Reset your password',
  'p04-password-changed': 'A padlock on a chain, with a humAIne CoThink notification: Password updated',
  'p05-recovery-email-code': 'A sealed envelope, with a humAIne CoThink notification: Verification code',
  'p07-recovery-email-confirmed': 'A lighthouse at night, with a humAIne CoThink notification: Recovery email verified',
  'p09-account-details-changed': 'A fountain pen on paper, with a humAIne CoThink notification: Profile updated',
  'p10-new-device-sign-in': 'A phone in a hand in the dark, with a humAIne CoThink notification: New sign-in',
  'p11-subscription-renewed': 'Sunrise over calm water, with a humAIne CoThink notification: Subscription renewed',
  'p12-subscription-cancelled': 'Light through a door left open, with a humAIne CoThink notification: Subscription cancelled',
  'p13-account-deletion-scheduled': 'An hourglass, with a humAIne CoThink notification: Deletion scheduled',
  'p14-account-deleted': 'A calm, misty sea, with a humAIne CoThink notification: Account deleted',
  'p17-early-commitment': 'Four climbers following a trail up a snow ridge at dawn, with a humAIne CoThink notification: Early Commitment, your preferential rate is secured',
};

// Theme-only colours are written in lower case, so the recolour map (upper-case Zyn hexes) leaves them alone.
const DAY = THEME === 'daylight';
function photoHero({ stem, chip, h1, lede = '', extra = '' }) {
  const img = DAY
    ? `<tr><td class="hx" style="padding:22px 24px 0;font-size:0;line-height:0;"><img src="${IMG}daylight/hero/${stem}.jpg" width="552" alt="${PHOTO[stem]}" style="display:block;width:100%;max-width:552px;height:auto;border:0;border-radius:30px;"></td></tr>`
    : `<tr><td style="padding:14px 0 0;font-size:0;line-height:0;"><img src="${IMG}imagery/hero/${stem}.jpg" width="600" alt="${PHOTO[stem]}" style="display:block;width:100%;max-width:600px;height:auto;border:0;"></td></tr>`;
  return `
  <!-- hero : a photograph with CoThink in it, then the opening line as a big headline -->
  ${img}
  <tr><td class="px" style="padding:${DAY ? 34 : 6}px 44px 0;">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
      <td valign="middle" style="padding:0 9px 0 0;"><img src="${IMG}${THEME}/marks/ring.png" width="14" height="14" alt="" style="display:block;width:14px;height:14px;border:0;"></td>
      <td valign="middle" style="font-family:${SANS};font-size:12px;line-height:16px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:${DAY ? '#5a4fd6' : '#c9c3f2'};white-space:nowrap;">${chip}</td>
    </tr></table>
    <p style="margin:22px 0 0;font-family:${SANS};font-size:16px;line-height:22px;color:${DAY ? '#66677c' : '#9a9bae'};">Hi {{first_name}},</p>
    <h1 class="hb" style="margin:8px 0 0;font-family:${SERIF};font-size:40px;line-height:1.12;font-weight:400;letter-spacing:-1px;color:${DAY ? '#121220' : '#ffffff'};text-align:left;text-wrap:balance;">${h1}</h1>${lede ? `
    <p class="lede" style="margin:16px 0 0;font-family:${SANS};font-size:17px;line-height:1.6;color:${DAY ? '#4a4b5c' : '#a9aab8'};">${lede}</p>` : ''}${extra}
  </td></tr>
`;
}

// A solid pill, like the big fintech apps: white on Imagery's black, black on Daylight's paper.
function pillButton(label, href, width) {
  const bg = DAY ? '#121220' : '#ffffff', fg = DAY ? '#ffffff' : '#07070a';
  return `
  <!-- button : a solid pill -->
  <tr><td class="px" align="left" style="padding:30px 44px 0;">
    <table role="presentation" class="btnw" cellpadding="0" cellspacing="0" border="0"><tr><td>
      <!--[if mso]>
      <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${href}" style="height:54px;v-text-anchor:middle;width:${width + 12}px;" arcsize="50%" stroke="f" fillcolor="${bg}">
        <w:anchorlock/><center style="color:${fg};font-family:Arial,sans-serif;font-size:16px;font-weight:bold;">${label}</center>
      </v:roundrect>
      <![endif]-->
      <!--[if !mso]><!-->
      <a class="btn" href="${href}" style="display:inline-block;background-color:${bg};border-radius:999px;padding:0 34px;color:${fg};font-family:${SANS};font-size:16px;font-weight:700;line-height:54px;text-decoration:none;white-space:nowrap;">${label}</a>
      <!--<![endif]-->
    </td></tr></table>
  </td></tr>
`;
}

// Zyn colour -> theme colour. Imagery only deepens the panels to a neutral black; Daylight turns the whole page to paper.
const RECOLOR = {
  zyn: {},
  imagery: {
    '#090B14': '#07070A', '#0E1020': '#0C0C12', '#1C1F30': '#1A1A24', '#10121D': '#0E0E15', '#1E2132': '#1C1C27', '#1D2030': '#1B1B25',
    '#151830': '#101018', '#2C3050': '#26263A', '#161931': '#13131C', '#171A2E': '#12121B', '#272B45': '#24243A', '#2A2E4A': '#26263A',
    '#141726': '#121219', '#23263A': '#22222E', '#0C0E17': '#0B0B10',
  },
  daylight: {
    '#090B14': '#F4F2EE', '#0E1020': '#FFFFFF', '#1C1F30': '#E6E2EC', '#10121D': '#FFFFFF', '#1E2132': '#E6E2EC', '#1D2030': '#ECE9F0',
    '#F4F2FB': '#121220', '#B4B5C4': '#4A4B5C', '#8A8CA0': '#6B6C7E', '#62657A': '#8A8B9B', '#C9C3F2': '#5A4FD6', '#C4BEF6': '#4B3FD1', '#8FA0FF': '#5A6BE0',
    '#EFEDF8': '#16162A', '#E6E4F0': '#16162A', '#D6D4E6': '#2A2B3E', '#A9ABC2': '#55566A', '#9FA2C8': '#6A6C90', '#9A9CB5': '#66677C', '#8E92C8': '#5A5FB0',
    '#161931': '#EEEBFA', '#171A2E': '#F3F1FA', '#272B45': '#E3DFF0', '#2A2E4A': '#DCD7EE', '#2A2E48': '#E0DCEA', '#5D6290': '#A9A6C8',
    '#151830': '#F3F1FA', '#2C3050': '#E3DFF0', '#161929': '#FFFFFF', '#272B40': '#E6E2EC', '#9F8CF6': '#6A55E0', '#E08FD0': '#C9509F', '#E8B4DD': '#B0408A',
    '#7EE2B8': '#127A52', '#0D2420': '#E3F6EC', '#1B4A3C': '#BFE8D3', '#FFFFFF': '#121220', '#EDEAFB': '#16162A', '#D9D5F2': '#16162A', '#F1EFF9': '#121220',
    '#E9E6F7': '#1A1A2E', '#3A3C48': '#C9C6D2', '#141726': '#121220', '#23263A': '#121220', '#F9A8D4': '#B0408A', '#0C0E17': '#F7F5FA',
    '#0B141A': '#EFEAE2', '#1F2C34': '#F0F2F5', '#202C33': '#FFFFFF', '#182229': '#FFFFFF', '#8696A0': '#667781', '#E9EDEF': '#111B21',
  },
}[THEME];
const finish = html => {
  let o = html.replace(/#[0-9A-F]{6}\b/g, m => RECOLOR[m] || m);
  if (DAY) o = o.split(`${IMG}brand/mark-96.png`).join(`${IMG}daylight/marks/mark.png`)   // the head mark on its dark chip: fine lines vanish on paper
    .replace(/content="dark"/g, 'content="light"').replace('color-scheme:dark;supported-color-schemes:dark;', 'color-scheme:light;supported-color-schemes:light;')
    .replace('rgba(118,138,255,.08)', 'rgba(118,138,255,.10)');
  return o;
};

if (THEME !== 'zyn') { hero = photoHero; button = pillButton; }

// ---------- write ----------
fs.mkdirSync(OUT, { recursive: true });
const write = (stem, html) => { fs.writeFileSync(path.join(OUT, stem + '.html'), finish(html)); console.log(`${THEME}/${stem}.html`); };
for (const [stem, def] of EMAILS) {
  const { subject, pre, body } = def();
  write(stem, head(subject, pre) + body + tail);
}
for (const [stem, def] of WA) write(stem, waPage(stem, def));
write('p15-footer', footerPage('transactional'));
write('p16-footer-marketing', footerPage('marketing'));
