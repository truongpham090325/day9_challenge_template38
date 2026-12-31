import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const VISUALS_DIR = path.join(ROOT, 'assets', 'visuals');
const TMP_DIR = path.join(ROOT, '.tmp-visuals');

function findBrowser() {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
  ];
  for (const exe of candidates) {
    if (fs.existsSync(exe)) return exe;
  }
  throw new Error('No Chrome/Edge found.');
}

function getBase64Image(filePath) {
  const b64 = fs.readFileSync(filePath).toString('base64');
  return `data:image/png;base64,${b64}`;
}

/**
 * 05-vinfast-no-phone.png (1152×864)
 * Pure sunlit/studio high-tech EV factory backdrop with cobalt architectural lighting,
 * brushed aluminum CNC control console, sculptural 3D-matte smartphone, and beveled
 * matte-crimson 3D prohibition ring matching 03 & 09.
 */
function buildVinFastNoPhoneHTML() {
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<style>
  html, body { margin: 0; padding: 0; width: 1152px; height: 864px; overflow: hidden; background: #dde6f3; }
  svg.art { position: absolute; inset: 0; width: 1152px; height: 864px; display: block; }
</style>
</head>
<body>
  <svg class="art" viewBox="0 0 1152 864" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <filter id="bgBokeh" x="-15%" y="-15%" width="130%" height="130%">
        <feGaussianBlur stdDeviation="5.5" />
      </filter>
      <filter id="softShadow" x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="26" stdDeviation="22" flood-color="#071226" flood-opacity="0.34" />
      </filter>
      <filter id="ringShadow" x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="22" stdDeviation="16" flood-color="#0A1628" flood-opacity="0.36" />
      </filter>
      <filter id="floorBlur" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="16" />
      </filter>
      <filter id="glowBlue" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="10" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>

      <linearGradient id="factoryWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E7EFFA"/>
        <stop offset="55%" stop-color="#CFDCEB"/>
        <stop offset="100%" stop-color="#B1C3DA"/>
      </linearGradient>
      <linearGradient id="beamNavy" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#273D66"/>
        <stop offset="100%" stop-color="#132342"/>
      </linearGradient>
      <linearGradient id="robotSilver" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#F8FAFC"/>
        <stop offset="55%" stop-color="#CBD5E1"/>
        <stop offset="100%" stop-color="#94A3B8"/>
      </linearGradient>

      <!-- Brushed CNC Console gradients -->
      <linearGradient id="consoleTop" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#F1F5FB"/>
        <stop offset="45%" stop-color="#D7E1EE"/>
        <stop offset="100%" stop-color="#B8C7DC"/>
      </linearGradient>
      <linearGradient id="consoleFront" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#223556"/>
        <stop offset="100%" stop-color="#0E1B33"/>
      </linearGradient>
      <linearGradient id="screenGlass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#1E3A6E"/>
        <stop offset="55%" stop-color="#102347"/>
        <stop offset="100%" stop-color="#0A1730"/>
      </linearGradient>

      <!-- Matte 3D Phone gradients -->
      <linearGradient id="phoneBody" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#4A5B75"/>
        <stop offset="28%" stop-color="#253349"/>
        <stop offset="100%" stop-color="#0D1626"/>
      </linearGradient>
      <linearGradient id="phoneEdge" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#A6B7CE"/>
        <stop offset="50%" stop-color="#586B87"/>
        <stop offset="100%" stop-color="#1E2B40"/>
      </linearGradient>
      <linearGradient id="phoneScreen" x1="0.1" y1="0" x2="0.9" y2="1">
        <stop offset="0%" stop-color="#3B82F6"/>
        <stop offset="48%" stop-color="#1D4ED8"/>
        <stop offset="100%" stop-color="#0F2A6B"/>
      </linearGradient>
      <linearGradient id="glassShine" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.34"/>
        <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.06"/>
        <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
      </linearGradient>

      <!-- Matte-Crimson 3D Clay Prohibition Ring -->
      <linearGradient id="crimson3D" x1="0.15" y1="0.05" x2="0.85" y2="0.95">
        <stop offset="0%" stop-color="#EF4444"/>
        <stop offset="38%" stop-color="#D93236"/>
        <stop offset="78%" stop-color="#B91C22"/>
        <stop offset="100%" stop-color="#8F141A"/>
      </linearGradient>
      <linearGradient id="crimsonBevel" x1="0.1" y1="0" x2="0.9" y2="1">
        <stop offset="0%" stop-color="#FF9E9E" stop-opacity="0.65"/>
        <stop offset="45%" stop-color="#FFFFFF" stop-opacity="0"/>
        <stop offset="100%" stop-color="#5C0A0E" stop-opacity="0.45"/>
      </linearGradient>
    </defs>

    <!-- Soft-Focus High-Tech EV Factory Interior Backdrop -->
    <rect width="1152" height="630" fill="url(#factoryWall)"/>
    <g filter="url(#bgBokeh)">
      <!-- Architectural ceiling beams & recessed LED strips -->
      <rect x="0" y="0" width="1152" height="72" fill="#DCE6F4"/>
      <polygon points="0,72 1152,72 1040,145 112,145" fill="#C4D4EA"/>
      <rect x="130" y="96" width="240" height="14" rx="7" fill="#FFFFFF"/>
      <rect x="456" y="96" width="240" height="14" rx="7" fill="#FFFFFF"/>
      <rect x="782" y="96" width="240" height="14" rx="7" fill="#FFFFFF"/>

      <!-- Deep navy architectural structural columns -->
      <rect x="44" y="65" width="76" height="560" fill="url(#beamNavy)"/>
      <rect x="1032" y="65" width="76" height="560" fill="url(#beamNavy)"/>
      <!-- Cobalt precision ambient wall light lines -->
      <rect x="120" y="185" width="912" height="8" rx="4" fill="#1464F4" opacity="0.62"/>
      <rect x="120" y="340" width="912" height="4" rx="2" fill="#60A5FA" opacity="0.45"/>

      <!-- Left Robotic Assembly Arm (shifted cleanly toward left edge) -->
      <g transform="translate(36, 260)">
        <rect x="20" y="235" width="136" height="96" rx="18" fill="#1E3A6E"/>
        <rect x="44" y="160" width="88" height="84" rx="16" fill="url(#robotSilver)"/>
        <path d="M88 166 L156 54 L230 92" fill="none" stroke="url(#robotSilver)" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="88" cy="166" r="30" fill="#1464F4"/>
        <circle cx="156" cy="54" r="24" fill="#1464F4"/>
        <circle cx="230" cy="92" r="16" fill="#334155"/>
      </g>

      <!-- Right Robotic Assembly Arm (shifted cleanly toward right edge) -->
      <g transform="translate(886, 260)">
        <rect x="74" y="235" width="136" height="96" rx="18" fill="#1E3A6E"/>
        <rect x="98" y="160" width="88" height="84" rx="16" fill="url(#robotSilver)"/>
        <path d="M142 166 L74 54 L0 92" fill="none" stroke="url(#robotSilver)" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="142" cy="166" r="30" fill="#1464F4"/>
        <circle cx="74" cy="54" r="24" fill="#1464F4"/>
        <circle cx="0" cy="92" r="16" fill="#334155"/>
      </g>

      <!-- Clean recessed glass gallery bay behind center -->
      <rect x="330" y="210" width="492" height="310" rx="16" fill="#E8F0FA" opacity="0.65"/>
      <line x1="494" y1="210" x2="494" y2="520" stroke="#CBD8EC" stroke-width="4"/>
      <line x1="658" y1="210" x2="658" y2="520" stroke="#CBD8EC" stroke-width="4"/>
      <rect x="332" y="520" width="488" height="36" rx="10" fill="#1E3154" opacity="0.72"/>
    </g>

    <!-- Industrial CNC Control Console Surface at bottom -->
    <g>
      <polygon points="-40,612 1192,612 1240,874 -80,874" fill="url(#consoleTop)"/>
      <rect x="0" y="604" width="1152" height="10" fill="#F8FBFF" opacity="0.9"/>
      <rect x="110" y="626" width="932" height="6" rx="3" fill="#1464F4" filter="url(#glowBlue)" opacity="0.72"/>

      <!-- Left CNC tactile status screen -->
      <g transform="translate(88, 658)">
        <rect x="0" y="0" width="276" height="154" rx="18" fill="url(#consoleFront)"/>
        <rect x="14" y="14" width="248" height="126" rx="11" fill="url(#screenGlass)"/>
        <path d="M32 96 L78 72 L122 86 L168 48 L216 66 L244 40" fill="none" stroke="#38BDF8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>
        <rect x="32" y="114" width="66" height="10" rx="5" fill="#1464F4"/>
        <rect x="110" y="114" width="44" height="10" rx="5" fill="#38BDF8" opacity="0.6"/>
        <circle cx="232" cy="119" r="6" fill="#22C55E"/>
      </g>

      <!-- Right CNC tactile industrial pushbuttons & emergency stop knob -->
      <g transform="translate(796, 662)">
        <rect x="0" y="0" width="268" height="150" rx="20" fill="#CBD6E6" stroke="#FFFFFF" stroke-width="2"/>
        <circle cx="56" cy="54" r="24" fill="#1E293B"/>
        <circle cx="56" cy="50" r="18" fill="#1464F4"/>
        <ellipse cx="52" cy="43" rx="8" ry="4" fill="#93C5FD" opacity="0.65"/>

        <circle cx="128" cy="54" r="24" fill="#1E293B"/>
        <circle cx="128" cy="50" r="18" fill="#38BDF8"/>
        <ellipse cx="124" cy="43" rx="8" ry="4" fill="#E0F2FE" opacity="0.7"/>

        <circle cx="208" cy="64" r="34" fill="#FACC15" stroke="#CA8A04" stroke-width="3"/>
        <circle cx="208" cy="58" r="23" fill="#DC2626"/>
        <ellipse cx="202" cy="49" rx="10" ry="5" fill="#FCA5A5" opacity="0.55"/>

        <rect x="34" y="106" width="120" height="14" rx="7" fill="#94A3B8"/>
        <rect x="34" y="106" width="76" height="14" rx="7" fill="#1464F4"/>
        <circle cx="110" cy="113" r="12" fill="#FFFFFF" stroke="#64748B" stroke-width="2"/>
      </g>

      <ellipse cx="576" cy="738" rx="236" ry="30" fill="#0A1628" opacity="0.34" filter="url(#floorBlur)"/>
    </g>

    <!-- Sculptural 3D Matte Smartphone -->
    <g transform="translate(576, 424) rotate(-8)" filter="url(#softShadow)">
      <rect x="-126" y="-232" width="268" height="474" rx="44" fill="url(#phoneEdge)"/>
      <rect x="-134" y="-238" width="268" height="474" rx="44" fill="url(#phoneBody)" stroke="#64748B" stroke-width="2.5"/>
      <rect x="-118" y="-218" width="236" height="434" rx="32" fill="url(#phoneScreen)"/>
      <rect x="-36" y="-204" width="72" height="16" rx="8" fill="#0B1324"/>

      <g opacity="0.92">
        <rect x="-96" y="-154" width="192" height="72" rx="18" fill="#FFFFFF" fill-opacity="0.18"/>
        <circle cx="-64" cy="-118" r="18" fill="#38BDF8"/>
        <rect x="-34" y="-130" width="106" height="12" rx="6" fill="#FFFFFF" fill-opacity="0.88"/>
        <rect x="-34" y="-110" width="74" height="9" rx="4.5" fill="#BFDBFE" fill-opacity="0.72"/>

        <rect x="-96" y="-66" width="192" height="72" rx="18" fill="#FFFFFF" fill-opacity="0.15"/>
        <circle cx="-64" cy="-30" r="18" fill="#60A5FA"/>
        <rect x="-34" y="-42" width="96" height="12" rx="6" fill="#FFFFFF" fill-opacity="0.82"/>
        <rect x="-34" y="-22" width="64" height="9" rx="4.5" fill="#BFDBFE" fill-opacity="0.65"/>

        <rect x="-96" y="132" width="192" height="62" rx="20" fill="#0B1324" fill-opacity="0.34"/>
        <rect x="-80" y="145" width="34" height="34" rx="10" fill="#38BDF8"/>
        <rect x="-36" y="145" width="34" height="34" rx="10" fill="#60A5FA"/>
        <rect x="8" y="145" width="34" height="34" rx="10" fill="#93C5FD"/>
        <rect x="52" y="145" width="34" height="34" rx="10" fill="#E0F2FE"/>
      </g>

      <path d="M-118 -186 C-118 -206 -104 -218 -86 -218 L60 -218 L-118 80 Z" fill="url(#glassShine)"/>
    </g>

    <!-- Sculptural 3D Matte-Crimson Prohibition Ring & Slash -->
    <g filter="url(#ringShadow)">
      <path
        d="M576 116
           C404.8 116 266 254.8 266 426
           C266 597.2 404.8 736 576 736
           C747.2 736 886 597.2 886 426
           C886 254.8 747.2 116 576 116 Z
           M332 426
           C332 291.2 441.2 182 576 182
           C629.5 182 679 199.3 719.3 228.5
           L378.5 569.3
           C349.3 529 332 479.5 332 426 Z
           M576 670
           C522.5 670 473 652.7 432.7 623.5
           L773.5 282.7
           C802.7 323 820 372.5 820 426
           C820 560.8 710.8 670 576 670 Z"
        fill="url(#crimson3D)"
        fill-rule="evenodd"
      />
      <circle cx="576" cy="426" r="292" fill="none" stroke="url(#crimsonBevel)" stroke-width="10"/>
      <circle cx="576" cy="426" r="261" fill="none" stroke="#6B0F14" stroke-opacity="0.32" stroke-width="4"/>
    </g>
  </svg>
</body>
</html>`;
}

/**
 * 07-vinhomes-no-running.png (1152×864)
 * Pure sunlit luxury Vinhomes resort pool backdrop (imperial navy cabanas, champagne gold
 * accents, tropical greenery, sparkling turquoise water, wet limestone deck), sculptural
 * 3D-matte running/slipping figure with water splashes, and beveled crimson 3D prohibition ring.
 */
function buildVinhomesNoRunningHTML() {
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<style>
  html, body { margin: 0; padding: 0; width: 1152px; height: 864px; overflow: hidden; background: #ede7db; }
  svg.art { position: absolute; inset: 0; width: 1152px; height: 864px; display: block; }
</style>
</head>
<body>
  <svg class="art" viewBox="0 0 1152 864" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <filter id="bgBokeh" x="-15%" y="-15%" width="130%" height="130%">
        <feGaussianBlur stdDeviation="4.5"/>
      </filter>
      <filter id="dropSoft" x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="4" dy="22" stdDeviation="16" flood-color="#14234A" flood-opacity="0.28"/>
      </filter>
      <filter id="puddleBlur" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="12"/>
      </filter>

      <linearGradient id="resortSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FBF7ED"/>
        <stop offset="100%" stop-color="#EFE6D5"/>
      </linearGradient>
      <linearGradient id="limestoneDeck" x1="0" y1="0" x2="0.15" y2="1">
        <stop offset="0%" stop-color="#F6F0E4"/>
        <stop offset="45%" stop-color="#EAE0CE"/>
        <stop offset="100%" stop-color="#D7C8B0"/>
      </linearGradient>
      <linearGradient id="poolWater" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#60D1E0"/>
        <stop offset="52%" stop-color="#2FA5BC"/>
        <stop offset="100%" stop-color="#1D7E9B"/>
      </linearGradient>
      <linearGradient id="wetPuddle" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#9BE8F5" stop-opacity="0.72"/>
        <stop offset="55%" stop-color="#53C7D8" stop-opacity="0.48"/>
        <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.65"/>
      </linearGradient>

      <linearGradient id="figureNavy" x1="0.15" y1="0" x2="0.85" y2="1">
        <stop offset="0%" stop-color="#2D48A3"/>
        <stop offset="48%" stop-color="#162B75"/>
        <stop offset="100%" stop-color="#0C1948"/>
      </linearGradient>
      <linearGradient id="figureHighlight" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#F6D365"/>
        <stop offset="100%" stop-color="#D49B1A"/>
      </linearGradient>

      <linearGradient id="crimson3D" x1="0.15" y1="0.05" x2="0.85" y2="0.95">
        <stop offset="0%" stop-color="#EF4444"/>
        <stop offset="38%" stop-color="#D93236"/>
        <stop offset="78%" stop-color="#B91C22"/>
        <stop offset="100%" stop-color="#8F141A"/>
      </linearGradient>
      <linearGradient id="crimsonBevel" x1="0.1" y1="0" x2="0.9" y2="1">
        <stop offset="0%" stop-color="#FFA8A8" stop-opacity="0.6"/>
        <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0"/>
        <stop offset="100%" stop-color="#5C0A0E" stop-opacity="0.42"/>
      </linearGradient>
    </defs>

    <!-- Sunlit Resort Architecture Backdrop (refined soft bokeh) -->
    <rect width="1152" height="490" fill="url(#resortSky)"/>
    <g filter="url(#bgBokeh)">
      <!-- Sunlit Mediterranean-modern villa facade -->
      <rect x="276" y="76" width="600" height="310" fill="#F4ECDC"/>
      <rect x="440" y="16" width="272" height="176" fill="#E8DCC6"/>
      <!-- Warm diagonal architectural shadow -->
      <polygon points="276,76 460,76 340,386 276,386" fill="#DFD1B8" opacity="0.55"/>

      <!-- Left Vinhomes Imperial Navy & Gold Cabana -->
      <rect x="0" y="0" width="296" height="340" fill="#162B75"/>
      <rect x="0" y="34" width="256" height="270" fill="#1E3585"/>
      <circle cx="88" cy="144" r="64" fill="#D49B1A" opacity="0.88"/>
      <rect x="22" y="266" width="206" height="38" rx="14" fill="#EFE7D8"/>

      <!-- Right Vinhomes Imperial Navy & Gold Cabana -->
      <rect x="856" y="0" width="296" height="340" fill="#162B75"/>
      <rect x="884" y="40" width="268" height="264" fill="#1E3585"/>
      <rect x="884" y="40" width="268" height="16" fill="#D49B1A"/>
      <rect x="916" y="264" width="206" height="38" rx="14" fill="#EFE7D8"/>

      <!-- Lush Resort Tropical Foliage -->
      <g fill="#4F7B52" opacity="0.85">
        <ellipse cx="332" cy="242" rx="46" ry="82" transform="rotate(-18 332 242)"/>
        <ellipse cx="372" cy="260" rx="38" ry="66" transform="rotate(14 372 260)"/>
        <ellipse cx="808" cy="244" rx="46" ry="82" transform="rotate(16 808 244)"/>
        <ellipse cx="768" cy="262" rx="36" ry="64" transform="rotate(-14 768 262)"/>
      </g>
      <rect x="320" y="300" width="58" height="62" rx="12" fill="#DDD2BF"/>
      <rect x="764" y="300" width="58" height="62" rx="12" fill="#DDD2BF"/>

      <!-- Midground Shimmering Turquoise Pool -->
      <rect x="0" y="362" width="1152" height="128" fill="url(#poolWater)"/>
      <path d="M60 408 Q240 392 420 412 T800 404 T1120 412" fill="none" stroke="#C5F5FC" stroke-width="5" opacity="0.6"/>
      <path d="M120 444 Q320 432 520 448 T960 440" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="0.38"/>
    </g>

    <!-- Warm Golden Sunlight Wash & Soft Palm Leaf Shadow -->
    <polygon points="0,0 520,0 240,864 0,864" fill="#FFF8E2" opacity="0.16"/>

    <!-- Crisp Foreground Sunlit Turquoise Pool Water Edge + Wet Limestone Coping -->
    <g>
      <polygon points="0,468 386,468 206,864 0,864" fill="url(#poolWater)" opacity="0.96"/>
      <path d="M24 540 Q120 520 220 546 T340 538" fill="none" stroke="#BDF3FA" stroke-width="4" opacity="0.65"/>
      <path d="M12 625 Q105 606 196 632 T285 620" fill="none" stroke="#BDF3FA" stroke-width="3.5" opacity="0.52"/>
      <path d="M40 726 Q118 712 198 730" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="0.4"/>

      <polygon points="328,468 1152,468 1152,864 150,864" fill="url(#limestoneDeck)"/>
      <polygon points="328,468 352,468 176,864 150,864" fill="#162B75" opacity="0.92"/>
      <line x1="286" y1="564" x2="1152" y2="564" stroke="#C8B79D" stroke-width="2" opacity="0.72"/>
      <line x1="234" y1="680" x2="1152" y2="680" stroke="#C8B79D" stroke-width="2" opacity="0.72"/>
      <line x1="178" y1="802" x2="1152" y2="802" stroke="#C8B79D" stroke-width="2" opacity="0.72"/>
      <line x1="620" y1="468" x2="540" y2="864" stroke="#C8B79D" stroke-width="2" opacity="0.62"/>
      <line x1="890" y1="468" x2="870" y2="864" stroke="#C8B79D" stroke-width="2" opacity="0.62"/>

      <ellipse cx="592" cy="706" rx="206" ry="44" fill="url(#wetPuddle)"/>
      <ellipse cx="540" cy="698" rx="96" ry="16" fill="#FFFFFF" opacity="0.52"/>
      <ellipse cx="576" cy="730" rx="224" ry="26" fill="#2A241B" opacity="0.28" filter="url(#puddleBlur)"/>
    </g>

    <!-- Sculptural 3D-Matte Stylized Running & Slipping Figure (tightly scaled inside ring for maximum 2s clarity) -->
    <g transform="translate(576, 426) scale(0.84) translate(-576, -426)" filter="url(#dropSoft)">
      <path d="M388 334 C412 326 434 328 456 336" fill="none" stroke="url(#figureHighlight)" stroke-width="11" stroke-linecap="round" opacity="0.92"/>
      <path d="M368 378 C398 372 422 374 446 382" fill="none" stroke="url(#figureHighlight)" stroke-width="10" stroke-linecap="round" opacity="0.78"/>

      <circle cx="628" cy="242" r="44" fill="url(#figureNavy)"/>
      <ellipse cx="614" cy="226" rx="16" ry="10" fill="#6D87DC" opacity="0.46" transform="rotate(-24 614 226)"/>

      <path d="M582 296 C600 282 628 292 630 318 L602 448 C596 472 564 476 546 460 L530 444 C518 430 520 410 532 390 Z" fill="url(#figureNavy)"/>

      <path d="M562 324 L478 308 L442 362" fill="none" stroke="url(#figureNavy)" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M614 334 L694 374 L742 332" fill="none" stroke="url(#figureNavy)" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>

      <path d="M578 448 L674 510 L718 622" fill="none" stroke="url(#figureNavy)" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M546 446 L464 532 L416 618" fill="none" stroke="url(#figureNavy)" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/>

      <g fill="#67D8EA" opacity="0.95">
        <path d="M708 656 C738 622 762 632 746 664 C736 680 714 674 708 656 Z"/>
        <path d="M664 672 C678 644 702 650 694 676 C688 690 668 686 664 672 Z"/>
        <circle cx="766" cy="616" r="12"/>
        <circle cx="788" cy="650" r="9"/>
        <path d="M448 648 C422 618 400 630 414 660 C424 674 442 666 448 648 Z"/>
        <circle cx="394" cy="612" r="10"/>
      </g>
      <g fill="#FFFFFF" opacity="0.88">
        <circle cx="732" cy="645" r="4.5"/>
        <circle cx="763" cy="612" r="4"/>
        <circle cx="424" cy="642" r="4"/>
      </g>
    </g>

    <!-- Sculptural 3D Matte-Crimson Prohibition Ring & Slash -->
    <g filter="url(#dropSoft)">
      <path
        d="M576 116
           C404.8 116 266 254.8 266 426
           C266 597.2 404.8 736 576 736
           C747.2 736 886 597.2 886 426
           C886 254.8 747.2 116 576 116 Z
           M332 426
           C332 291.2 441.2 182 576 182
           C629.5 182 679 199.3 719.3 228.5
           L378.5 569.3
           C349.3 529 332 479.5 332 426 Z
           M576 670
           C522.5 670 473 652.7 432.7 623.5
           L773.5 282.7
           C802.7 323 820 372.5 820 426
           C820 560.8 710.8 670 576 670 Z"
        fill="url(#crimson3D)"
        fill-rule="evenodd"
      />
      <circle cx="576" cy="426" r="292" fill="none" stroke="url(#crimsonBevel)" stroke-width="10"/>
      <circle cx="576" cy="426" r="261" fill="none" stroke="#6B0F14" stroke-opacity="0.3" stroke-width="4"/>
    </g>
  </svg>
</body>
</html>`;
}

function renderHtmlToPng(browserExe, htmlContent, tmpName, outPath) {
  const htmlPath = path.join(TMP_DIR, `${tmpName}.html`);
  fs.writeFileSync(htmlPath, htmlContent, 'utf8');
  execFileSync(
    browserExe,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      '--window-size=1152,864',
      `--screenshot=${outPath}`,
      pathToFileURL(htmlPath).href
    ],
    { stdio: 'pipe' }
  );
}

function main() {
  const browserExe = findBrowser();
  fs.mkdirSync(TMP_DIR, { recursive: true });
  fs.mkdirSync(VISUALS_DIR, { recursive: true });

  const out05 = path.join(VISUALS_DIR, '05-vinfast-no-phone.png');
  const out07 = path.join(VISUALS_DIR, '07-vinhomes-no-running.png');

  renderHtmlToPng(browserExe, buildVinFastNoPhoneHTML(), '05-vinfast-no-phone', out05);
  renderHtmlToPng(browserExe, buildVinhomesNoRunningHTML(), '07-vinhomes-no-running', out07);

  fs.rmSync(TMP_DIR, { recursive: true, force: true });
  console.log('Generated studio visuals:', out05, out07);
}

main();
