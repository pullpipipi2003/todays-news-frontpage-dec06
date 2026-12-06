import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT_PNG = path.join(DIR, 'entry.png');
const TMP_HTML = path.join(
  'C:/Users/MyAsus/AppData/Local/hermes/cache/scratch/bounties/judge_runs/todays-news-frontpage-dec06',
  'pass1_entry.html'
);
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const EDITION = {
  volume: 'VOL. CXIV · NO. 340 · GLOBAL UTC BROADSHEET',
  dateFull: 'SUNDAY, 6 DECEMBER 2026 (UTC)',
  cutoff: 'CLOSING EDITION · 15:35 UTC',
  title: 'THE WORLD DISPATCH',
  bannerLeft: 'TODAY’S WORLD NEWS IN ONE PAGE',
  bannerCenter: 'ALL DISPATCHES VERIFIED, SOURCED & DATED 6 DECEMBER 2026',
  bannerRight: 'FIVE GLOBAL BUREAUS'
};

const LEAD = {
  kicker: 'LEAD STORY · GULF & MARITIME SECURITY',
  source: 'Al Jazeera · AFP · 6 December 2026',
  headline: 'Five Oil Tankers Struck by Blasts and Fire Across the Strait of Hormuz',
  body: 'Iran’s Revolutionary Guard Navy reported five crude tankers caught fire after explosions during unauthorized ship-to-ship oil transfers in the eastern Strait of Hormuz as UKMTO logged maritime alerts. Speaking Sunday at the Doha Forum in Qatar, Iranian Foreign Minister Abbas Araghchi urged new Gulf security pacts while citing deep mistrust with Washington.',
  keyFacts: 'KEY DISPATCH: 5 tankers ablaze · Dark-ship transfers cited · Doha talks',
  caption: 'Strait of Hormuz shipping lanes & Doha Forum talks · 6 December 2026'
};

const CARDS = [
  {
    id: 'pakistan',
    region: 'SOUTH ASIA · BALOCHISTAN',
    source: 'AP · Reuters · 6 December 2026',
    headline: 'Pakistan Forces End Reko Diq Siege After Militants Kill Eight Hostages',
    body: 'Pakistani troops killed all seven Balochistan Liberation Front attackers to end a 24-hour siege at Barrick Mining’s Reko Diq copper-gold camp in Chagai district. One Australian, two South Africans, five Pakistani civilians, and one soldier died, prompting Barrick to halt site operations.'
  },
  {
    id: 'mi6',
    region: 'EUROPE & CYBER · DOHA',
    source: 'Reuters · 6 December 2026',
    headline: 'British MI6 Chief Warns of Rising AI-Amplified Russian Disinformation',
    body: 'Speaking at the Doha Forum, UK Secret Intelligence Service head Blaise Metreweli warned Western democracies face escalating “cognitive warfare” in 2027 as Moscow boosts AI disinformation budgets. Metreweli cited fabricated diplomatic transcripts pushed by Russian outlets last week.'
  },
  {
    id: 'stanchart',
    region: 'GLOBAL BANKING · ASIA & AFRICA',
    source: 'Bloomberg · 6 December 2026',
    headline: 'Standard Chartered Customers Face Multi-Country Digital Bank Outage',
    body: 'Standard Chartered Plc’s online and mobile banking platforms remained unavailable into Sunday across Hong Kong, Singapore, India, Pakistan, the UAE, Kenya, and Botswana. Regional portals posted unscheduled maintenance notices directing retail and FX clients to phone banking.'
  },
  {
    id: 'nz',
    region: 'ASIA-PACIFIC · WELLINGTON',
    source: 'Reuters · 6 December 2026',
    headline: 'New Zealand Labour Wins Second Recount, Leaving Luxon One Seat Short',
    body: 'New Zealand’s Electoral Commission confirmed Labour’s Georgie Dansey won the Hamilton East judicial recount (16,223 to 16,034) after Labour held Wairarapa. The ruling leaves caretaker Prime Minister Christopher Luxon’s National-led coalition one seat shy of a majority.'
  }
];

function svgHormuz() {
  const tankers = [
    [228, 126],
    [270, 108],
    [314, 128],
    [356, 112],
    [398, 132]
  ];
  return `<svg viewBox="0 0 436 244" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="436" height="244" fill="#D9E7F2"/>
    <g stroke="#2B5B84" stroke-opacity="0.16" stroke-width="1">
      <line x1="0" y1="61" x2="436" y2="61"/><line x1="0" y1="122" x2="436" y2="122"/><line x1="0" y1="183" x2="436" y2="183"/>
      <line x1="87" y1="0" x2="87" y2="244"/><line x1="174" y1="0" x2="174" y2="244"/><line x1="261" y1="0" x2="261" y2="244"/><line x1="348" y1="0" x2="348" y2="244"/>
    </g>
    <!-- Iran North Coast -->
    <path d="M0,0 L436,0 L436,76 L388,70 L342,52 L288,46 L244,66 L198,62 L152,44 L92,48 L40,36 L0,42 Z" fill="#DED3BC" stroke="#7E7058" stroke-width="1.6"/>
    <!-- Oman / UAE South Coast -->
    <path d="M0,244 L0,192 L76,184 L142,166 L190,132 L214,114 L236,128 L258,174 L322,198 L388,210 L436,216 L436,244 Z" fill="#DED3BC" stroke="#7E7058" stroke-width="1.6"/>
    <!-- Shipping Lanes Full Span -->
    <path d="M0,152 Q138,136 216,96 T436,122" fill="none" stroke="#1E4E79" stroke-width="2.2" stroke-dasharray="7,5"/>
    <path d="M0,168 Q144,150 222,109 T436,142" fill="none" stroke="#1E4E79" stroke-width="1.5" stroke-dasharray="5,5" opacity="0.75"/>
    <!-- Incident Zone Ring -->
    <ellipse cx="314" cy="122" rx="98" ry="38" fill="#DC2626" fill-opacity="0.09" stroke="#B91C1C" stroke-width="1.4" stroke-dasharray="4,3"/>
    <!-- 5 Spaced Burning Tankers -->
    ${tankers.map(([x, y]) => `
      <g transform="translate(${x},${y})">
        <path d="M1,-9 C-5,-23 7,-33 3,-44 C11,-36 16,-24 9,-9 Z" fill="#262930" fill-opacity="0.76"/>
        <polygon points="-15,4 13,4 18,-2 -12,-2" fill="#1E293B" stroke="#FFFFFF" stroke-width="0.9"/>
        <rect x="-9" y="-5" width="6" height="3" fill="#CBD5E1"/>
        <circle cx="2" cy="-5" r="6.8" fill="#F59E0B" fill-opacity="0.9"/>
        <polygon points="-3,-3 2,-15 7,-3" fill="#DC2626"/>
        <circle cx="2" cy="-5" r="2.4" fill="#FEF08A"/>
      </g>
    `).join('')}
    <!-- High-contrast >=11px Map Labels -->
    <text x="292" y="30" font-family="Georgia, serif" font-size="13" font-weight="700" letter-spacing="2" fill="#1A1815">IRAN</text>
    <text x="14" y="106" font-family="Verdana, sans-serif" font-size="11" font-weight="700" fill="#163B5C">PERSIAN GULF</text>
    <text x="118" y="226" font-family="Georgia, serif" font-size="12" font-weight="700" letter-spacing="1.2" fill="#1A1815">OMAN &amp; UAE</text>
    <!-- Crisp Callout Badge Top-Left -->
    <rect x="10" y="10" width="174" height="46" rx="3" fill="#132030" stroke="#D97706" stroke-width="1.4"/>
    <text x="19" y="28" font-family="Verdana, sans-serif" font-size="11" font-weight="700" fill="#FDE68A">DOHA FORUM · QATAR</text>
    <text x="19" y="45" font-family="Verdana, sans-serif" font-size="10.5" font-weight="700" fill="#FFFFFF">5 Tankers Hit · UKMTO</text>
    <!-- Bottom-Right Zone Pill -->
    <rect x="246" y="166" width="168" height="24" rx="3" fill="#8B1E1E"/>
    <text x="330" y="182" text-anchor="middle" font-family="Verdana, sans-serif" font-size="10.5" font-weight="700" fill="#FFFFFF">EASTERN HORMUZ LANE</text>
  </svg>`;
}

function svgPakistan() {
  return `<svg viewBox="0 0 456 92" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="456" height="92" fill="#EFE6D5"/>
    <polygon points="0,72 56,26 114,60 176,20 242,62 308,32 384,58 456,28 456,92 0,92" fill="#CBB594"/>
    <polygon points="0,76 78,44 148,70 218,38 292,72 388,48 456,72 456,92 0,92" fill="#B29672"/>
    <rect x="0" y="72" width="456" height="20" fill="#786146"/>
    <!-- Perimeter Watchtower & Searchlight -->
    <polygon points="62,32 132,56 132,72 62,40" fill="#FDE68A" fill-opacity="0.5"/>
    <rect x="52" y="30" width="11" height="42" fill="#1F2937"/>
    <polygon points="49,30 66,30 57.5,21" fill="#111827"/>
    <!-- Reko Diq Headframe & Silos -->
    <g stroke="#182026" stroke-width="2" fill="none">
      <line x1="142" y1="72" x2="158" y2="22"/><line x1="174" y1="72" x2="158" y2="22"/>
      <line x1="147" y1="53" x2="169" y2="53"/><line x1="152" y1="37" x2="164" y2="37"/>
      <circle cx="158" cy="19" r="4.5" fill="#D97706"/>
    </g>
    <rect x="186" y="42" width="22" height="30" fill="#334155"/>
    <rect x="212" y="46" width="20" height="26" fill="#475569"/>
    <line x1="12" y1="72" x2="246" y2="72" stroke="#111827" stroke-width="1.6" stroke-dasharray="5,3"/>
    <!-- High-contrast Fact Box -->
    <rect x="248" y="13" width="196" height="54" rx="3" fill="#182026" stroke="#B91C1C" stroke-width="1.5"/>
    <text x="258" y="32" font-family="Verdana, sans-serif" font-size="11" font-weight="700" fill="#FCA5A5">REKO DIQ · BALOCHISTAN</text>
    <text x="258" y="51" font-family="Verdana, sans-serif" font-size="11" font-weight="700" fill="#FFFFFF">8 Hostages Dead · Halted</text>
  </svg>`;
}

function svgMI6() {
  return `<svg viewBox="0 0 456 92" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="456" height="92" fill="#E5EDF4"/>
    <g stroke="#94A3B8" stroke-width="0.8" stroke-opacity="0.45">
      <line x1="0" y1="23" x2="456" y2="23"/><line x1="0" y1="46" x2="456" y2="46"/><line x1="0" y1="69" x2="456" y2="69"/>
      <line x1="91" y1="0" x2="91" y2="92"/><line x1="182" y1="0" x2="182" y2="92"/><line x1="273" y1="0" x2="273" y2="92"/>
    </g>
    <!-- UK SIS Shield -->
    <g transform="translate(22,13)">
      <path d="M30,2 L58,12 L58,37 C58,51 45,61 30,66 C15,61 2,51 2,37 L2,12 Z" fill="#16324F" stroke="#0F172A" stroke-width="1.6"/>
      <text x="30" y="40" text-anchor="middle" font-family="Verdana, sans-serif" font-size="12.5" font-weight="700" fill="#FFFFFF">MI6</text>
    </g>
    <line x1="112" y1="10" x2="112" y2="82" stroke="#1D4ED8" stroke-width="2.4" stroke-dasharray="6,3"/>
    <!-- Synthetic Disinformation Waves -->
    <path d="M262,24 C214,12 166,36 118,28" fill="none" stroke="#DC2626" stroke-width="2.2"/>
    <path d="M262,46 C214,46 166,38 118,46" fill="none" stroke="#DC2626" stroke-width="2.4" stroke-dasharray="6,3"/>
    <path d="M262,68 C214,80 166,56 118,64" fill="none" stroke="#DC2626" stroke-width="2.2"/>
    ${[[268,24],[298,18],[288,46],[268,68],[300,72]].map(([x,y]) =>
      `<circle cx="${x}" cy="${y}" r="5.5" fill="#991B1B" stroke="#FFFFFF" stroke-width="1.3"/>`
    ).join('')}
    <line x1="268" y1="24" x2="288" y2="46" stroke="#991B1B" stroke-width="1.4"/>
    <line x1="298" y1="18" x2="288" y2="46" stroke="#991B1B" stroke-width="1.4"/>
    <line x1="268" y1="68" x2="288" y2="46" stroke="#991B1B" stroke-width="1.4"/>
    <line x1="300" y1="72" x2="288" y2="46" stroke="#991B1B" stroke-width="1.4"/>
    <!-- High-Contrast Badge -->
    <rect x="318" y="16" width="126" height="60" rx="3" fill="#132030" stroke="#DC2626" stroke-width="1.4"/>
    <text x="381" y="38" text-anchor="middle" font-family="Verdana, sans-serif" font-size="11" font-weight="700" fill="#FCA5A5">AI DISINFO</text>
    <text x="381" y="59" text-anchor="middle" font-family="Verdana, sans-serif" font-size="11" font-weight="700" fill="#FFFFFF">2027 Alert</text>
  </svg>`;
}

function svgStanChart() {
  const hubs = ['HKG', 'SGP', 'IND', 'PAK', 'UAE', 'KEN', 'BWA'];
  return `<svg viewBox="0 0 456 92" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="456" height="92" fill="#E8EFEA"/>
    <!-- Banking Terminal Status Box -->
    <rect x="12" y="12" width="128" height="68" rx="4" fill="#14212B" stroke="#0F172A" stroke-width="1.5"/>
    <rect x="19" y="20" width="114" height="20" rx="2" fill="#991B1B"/>
    <text x="76" y="34" text-anchor="middle" font-family="Verdana, sans-serif" font-size="10.5" font-weight="700" fill="#FFFFFF">APP OFFLINE</text>
    <text x="76" y="62" text-anchor="middle" font-family="Verdana, sans-serif" font-size="11" font-weight="700" fill="#FDE68A">FX &amp; Web Down</text>
    <!-- All 7 Affected Markets Connected -->
    <line x1="156" y1="34" x2="424" y2="34" stroke="#B91C1C" stroke-width="2" stroke-dasharray="5,3"/>
    ${hubs.map((code, idx) => {
      const x = 166 + idx * 42;
      return `<g transform="translate(${x},34)">
        <circle cx="0" cy="0" r="8" fill="#DC2626" stroke="#FFFFFF" stroke-width="1.5"/>
        <line x1="-3" y1="-3" x2="3" y2="3" stroke="#FFFFFF" stroke-width="1.5"/>
        <line x1="3" y1="-3" x2="-3" y2="3" stroke="#FFFFFF" stroke-width="1.5"/>
        <rect x="-18" y="14" width="36" height="19" rx="2" fill="#1E293B"/>
        <text x="0" y="27" text-anchor="middle" font-family="Verdana, sans-serif" font-size="10.5" font-weight="700" fill="#FFFFFF">${code}</text>
      </g>`;
    }).join('')}
  </svg>`;
}

function svgNZ() {
  return `<svg viewBox="0 0 456 92" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="456" height="92" fill="#F1ECE3"/>
    <!-- Multi-party Coalition Hemicycle Arch (No text crossing dashed line) -->
    <g transform="translate(96,64)">
      <path d="M-74,0 A74,52 0 0,1 -16,-50" fill="none" stroke="#1D4ED8" stroke-width="16"/>
      <path d="M-15,-50 A74,52 0 0,1 -3,-51.9" fill="none" stroke="#D97706" stroke-width="16"/>
      <path d="M3,-51.9 A74,52 0 0,1 54,-35" fill="none" stroke="#DC2626" stroke-width="16"/>
      <path d="M55,-34 A74,52 0 0,1 74,0" fill="none" stroke="#15803D" stroke-width="16"/>
      <line x1="0" y1="-60" x2="0" y2="-8" stroke="#111827" stroke-width="2" stroke-dasharray="3,2"/>
      <rect x="-58" y="4" width="116" height="20" rx="3" fill="#111827"/>
      <text x="0" y="18" text-anchor="middle" font-family="Verdana, sans-serif" font-size="10.5" font-weight="700" fill="#FFFFFF">1 SEAT SHORT</text>
    </g>
    <!-- Hamilton East Recount Tally Card -->
    <g transform="translate(192,10)">
      <rect width="252" height="72" rx="3" fill="#FFFFFF" stroke="#64748B" stroke-width="1.2"/>
      <text x="12" y="20" font-family="Verdana, sans-serif" font-size="11" font-weight="700" fill="#111827">HAMILTON EAST RECOUNT</text>
      <text x="12" y="41" font-family="Verdana, sans-serif" font-size="11" font-weight="700" fill="#B91C1C">LAB</text>
      <rect x="48" y="30" width="122" height="13" rx="2" fill="#DC2626"/>
      <text x="176" y="41" font-family="Verdana, sans-serif" font-size="11" font-weight="700" fill="#111827">16,223</text>
      <text x="12" y="61" font-family="Verdana, sans-serif" font-size="11" font-weight="700" fill="#1D4ED8">NAT</text>
      <rect x="48" y="50" width="114" height="13" rx="2" fill="#2563EB"/>
      <text x="176" y="61" font-family="Verdana, sans-serif" font-size="11" font-weight="700" fill="#334155">16,034</text>
    </g>
  </svg>`;
}

const CARD_SVGS = {
  pakistan: svgPakistan,
  mi6: svgMI6,
  stanchart: svgStanChart,
  nz: svgNZ
};

function buildHtml() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1024px;
    height: 1024px;
    overflow: hidden;
    background: #F7F1E5;
    color: #151412;
    font-family: Georgia, 'Times New Roman', serif;
  }
  .page {
    width: 1024px;
    height: 1024px;
    padding: 15px 22px 13px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    border: 3px solid #1E1B18;
  }
  .masthead {
    text-align: center;
    border-bottom: 3px double #1E1B18;
    padding-bottom: 6px;
  }
  .meta-top {
    display: flex;
    justify-content: space-between;
    font-family: Verdana, Arial, sans-serif;
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.5px;
    color: #3A352E;
    border-bottom: 1px solid #BDB3A0;
    padding-bottom: 4px;
    margin-bottom: 4px;
  }
  .title {
    font-size: 45px;
    font-weight: 900;
    letter-spacing: 3.5px;
    line-height: 1.02;
    color: #121110;
  }
  .subbar {
    margin-top: 5px;
    border-top: 1px solid #1E1B18;
    padding-top: 4px;
    display: flex;
    justify-content: space-between;
    font-family: Verdana, Arial, sans-serif;
    font-size: 10.5px;
    font-weight: 700;
    color: #8B1E1E;
    letter-spacing: 0.4px;
  }
  .lead {
    background: #EFE7D6;
    border: 1.5px solid #2C2620;
    padding: 10px 14px;
    display: grid;
    grid-template-columns: 506px 436px;
    gap: 14px;
    height: 288px;
    align-items: stretch;
  }
  .lead-left {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .lead-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    border-bottom: 1.5px solid #8B1E1E;
    padding-bottom: 5px;
  }
  .kicker {
    font-family: Verdana, Arial, sans-serif;
    font-size: 10.5px;
    font-weight: 700;
    color: #8B1E1E;
  }
  .src-pill {
    font-family: Verdana, Arial, sans-serif;
    font-size: 11px;
    font-weight: 700;
    background: #8B1E1E;
    color: #FFFDF9;
    padding: 2px 8px;
    border-radius: 2px;
  }
  .lead-h1 {
    font-size: 26.5px;
    font-weight: 800;
    line-height: 1.15;
    color: #11100E;
  }
  .lead-body {
    font-size: 14.2px;
    line-height: 1.37;
    color: #201E1B;
  }
  .lead-foot {
    font-family: Verdana, Arial, sans-serif;
    font-size: 10px;
    font-weight: 700;
    color: #1F2D3A;
    border-top: 1px solid #C5BBA8;
    padding-top: 5px;
    white-space: nowrap;
  }
  .lead-right {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .lead-art {
    height: 240px;
    border: 1.2px solid #4A4238;
    overflow: hidden;
  }
  .lead-cap {
    font-family: Verdana, Arial, sans-serif;
    font-size: 10.5px;
    font-weight: 700;
    color: #3A352E;
    text-align: right;
  }
  .divider {
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: Verdana, Arial, sans-serif;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1px;
    color: #1E1B18;
  }
  .divider::before, .divider::after {
    content: "";
    flex: 1;
    border-top: 2px solid #1E1B18;
  }
  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 270px 270px;
    gap: 12px;
  }
  .card {
    background: #FBF8F1;
    border: 1.2px solid #3A332B;
    padding: 9px 12px 11px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .card-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #D5CCB9;
    padding-bottom: 4px;
  }
  .card-reg {
    font-family: Verdana, Arial, sans-serif;
    font-size: 10px;
    font-weight: 700;
    color: #16324F;
  }
  .card-src {
    font-family: Verdana, Arial, sans-serif;
    font-size: 10.5px;
    font-weight: 700;
    color: #8B1E1E;
  }
  .card-art {
    height: 86px;
    border: 1px solid #C8BFA8;
    overflow: hidden;
  }
  .card-h2 {
    font-size: 17.5px;
    font-weight: 800;
    line-height: 1.16;
    color: #121110;
  }
  .card-p {
    font-size: 12.8px;
    line-height: 1.32;
    color: #24211D;
  }
  .footer {
    border-top: 2px solid #1E1B18;
    padding-top: 4px;
    display: flex;
    justify-content: space-between;
    font-family: Verdana, Arial, sans-serif;
    font-size: 10.5px;
    font-weight: 700;
    color: #3A352E;
  }
</style>
</head>
<body>
  <div class="page">
    <header class="masthead">
      <div class="meta-top">
        <span>${EDITION.volume}</span>
        <span>${EDITION.dateFull}</span>
        <span>${EDITION.cutoff}</span>
      </div>
      <div class="title">${EDITION.title}</div>
      <div class="subbar">
        <span>${EDITION.bannerLeft}</span>
        <span>${EDITION.bannerCenter}</span>
        <span>${EDITION.bannerRight}</span>
      </div>
    </header>

    <section class="lead">
      <div class="lead-left">
        <div class="lead-meta">
          <span class="kicker">${LEAD.kicker}</span>
          <span class="src-pill">${LEAD.source}</span>
        </div>
        <h1 class="lead-h1">${LEAD.headline}</h1>
        <p class="lead-body">${LEAD.body}</p>
        <div class="lead-foot">${LEAD.keyFacts}</div>
      </div>
      <div class="lead-right">
        <div class="lead-art">${svgHormuz()}</div>
        <div class="lead-cap">${LEAD.caption}</div>
      </div>
    </section>

    <div class="divider">WORLD BUREAU DISPATCHES · SUNDAY, 6 DECEMBER 2026 (UTC)</div>

    <section class="grid">
      ${CARDS.map(c => `
        <article class="card">
          <div class="card-top">
            <span class="card-reg">${c.region}</span>
            <span class="card-src">${c.source}</span>
          </div>
          <div class="card-art">${CARD_SVGS[c.id]()}</div>
          <h2 class="card-h2">${c.headline}</h2>
          <p class="card-p">${c.body}</p>
        </article>
      `).join('')}
    </section>

    <footer class="footer">
      <span>THE WORLD DISPATCH · SUNDAY, 6 DECEMBER 2026 (UTC)</span>
      <span>SOURCES: AL JAZEERA · AFP · AP · REUTERS · BLOOMBERG</span>
    </footer>
  </div>
</body>
</html>`;
}

fs.writeFileSync(TMP_HTML, buildHtml(), 'utf8');
execFileSync(CHROME, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--force-device-scale-factor=1',
  '--window-size=1024,1024',
  `--screenshot=${OUT_PNG}`,
  `file:///${TMP_HTML.replace(/\\/g, '/')}`
], { stdio: 'pipe' });

const png = fs.readFileSync(OUT_PNG);
console.log(`Rendered entry.png: ${png.length} bytes, ${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`);
