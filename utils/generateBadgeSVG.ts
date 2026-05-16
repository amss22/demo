import type { BadgeFormData } from "./generateMetadata";

const BADGE_COLORS = {
  purple: { primary: "#7c3aed", secondary: "#a855f7", glow: "#c084fc" },
  pink: { primary: "#be185d", secondary: "#ec4899", glow: "#f472b6" },
  cyan: { primary: "#0e7490", secondary: "#22d3ee", glow: "#67e8f9" },
};

/**
 * Generate an SVG badge card for the NFT image
 * Returns a base64-encoded data URI
 */
export function generateBadgeSVG(formData: BadgeFormData): string {
  const color = BADGE_COLORS.purple;
  const initials = formData.recipientName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const shortEvent =
    formData.eventName.length > 28
      ? formData.eventName.slice(0, 28) + "…"
      : formData.eventName;

  const shortAchievement =
    formData.achievementTitle.length > 26
      ? formData.achievementTitle.slice(0, 26) + "…"
      : formData.achievementTitle;

  const shortName =
    formData.recipientName.length > 22
      ? formData.recipientName.slice(0, 22) + "…"
      : formData.recipientName;

  const mintDate = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 560" width="400" height="560">
  <defs>
    <!-- Background gradient -->
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#04040f"/>
      <stop offset="50%" style="stop-color:#0d0d1a"/>
      <stop offset="100%" style="stop-color:#111124"/>
    </linearGradient>

    <!-- Neon border gradient -->
    <linearGradient id="borderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${color.primary}"/>
      <stop offset="50%" style="stop-color:${color.secondary}"/>
      <stop offset="100%" style="stop-color:#ec4899"/>
    </linearGradient>

    <!-- Avatar gradient -->
    <linearGradient id="avatarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${color.primary}"/>
      <stop offset="100%" style="stop-color:#ec4899"/>
    </linearGradient>

    <!-- Holographic top band -->
    <linearGradient id="holoGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:${color.primary};stop-opacity:0.8"/>
      <stop offset="33%" style="stop-color:#ec4899;stop-opacity:0.6"/>
      <stop offset="66%" style="stop-color:#22d3ee;stop-opacity:0.6"/>
      <stop offset="100%" style="stop-color:${color.secondary};stop-opacity:0.8"/>
    </linearGradient>

    <!-- Glow filter -->
    <filter id="glow">
      <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>

    <!-- Soft glow filter -->
    <filter id="softGlow">
      <feGaussianBlur stdDeviation="8" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>

    <!-- Card clip path -->
    <clipPath id="cardClip">
      <rect width="400" height="560" rx="24"/>
    </clipPath>
  </defs>

  <!-- Card base -->
  <g clip-path="url(#cardClip)">
    <!-- Background -->
    <rect width="400" height="560" fill="url(#bgGrad)"/>

    <!-- Subtle grid pattern -->
    <g opacity="0.06">
      ${Array.from({ length: 12 }, (_, i) => `<line x1="${i * 36}" y1="0" x2="${i * 36}" y2="560" stroke="${color.secondary}" stroke-width="0.5"/>`).join("")}
      ${Array.from({ length: 16 }, (_, i) => `<line x1="0" y1="${i * 36}" x2="400" y2="${i * 36}" stroke="${color.secondary}" stroke-width="0.5"/>`).join("")}
    </g>

    <!-- Holographic top band -->
    <rect x="0" y="0" width="400" height="6" fill="url(#holoGrad)"/>

    <!-- Ambient glow circles -->
    <circle cx="50" cy="80" r="120" fill="${color.primary}" opacity="0.06"/>
    <circle cx="350" cy="450" r="100" fill="#ec4899" opacity="0.06"/>
    <circle cx="380" cy="100" r="80" fill="#22d3ee" opacity="0.04"/>

    <!-- Top logo area -->
    <text x="200" y="52" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="${color.secondary}" text-anchor="middle" letter-spacing="3" opacity="0.9">CAMPUSPASS</text>

    <!-- Star/badge icon -->
    <text x="200" y="44" font-family="Arial" font-size="10" fill="${color.secondary}" text-anchor="middle" opacity="0.5">✦ ─────────────────── ✦</text>

    <!-- Avatar circle -->
    <circle cx="200" cy="150" r="60" fill="url(#avatarGrad)" opacity="0.15" filter="url(#softGlow)"/>
    <circle cx="200" cy="150" r="56" fill="url(#bgGrad)"/>
    <circle cx="200" cy="150" r="56" fill="none" stroke="url(#borderGrad)" stroke-width="2" filter="url(#glow)"/>

    <!-- Initials text -->
    <text x="200" y="162" font-family="Arial, sans-serif" font-size="36" font-weight="700" fill="url(#borderGrad)" text-anchor="middle" filter="url(#glow)">${initials}</text>

    <!-- Decorative dots around avatar -->
    <circle cx="200" cy="88" r="3" fill="${color.secondary}" opacity="0.7" filter="url(#glow)"/>
    <circle cx="148" cy="105" r="2" fill="${color.secondary}" opacity="0.5"/>
    <circle cx="252" cy="105" r="2" fill="${color.secondary}" opacity="0.5"/>
    <circle cx="144" cy="150" r="2.5" fill="#ec4899" opacity="0.6"/>
    <circle cx="256" cy="150" r="2.5" fill="#ec4899" opacity="0.6"/>

    <!-- Recipient name -->
    <text x="200" y="240" font-family="Arial, sans-serif" font-size="22" font-weight="700" fill="#f8fafc" text-anchor="middle">${shortName}</text>

    <!-- "has achieved" label -->
    <text x="200" y="268" font-family="Arial, sans-serif" font-size="11" fill="#94a3b8" text-anchor="middle" letter-spacing="1.5">HAS ACHIEVED</text>

    <!-- Divider line -->
    <line x1="80" y1="282" x2="320" y2="282" stroke="url(#borderGrad)" stroke-width="1" opacity="0.4"/>

    <!-- Achievement title area -->
    <rect x="40" y="296" width="320" height="74" rx="12" fill="${color.primary}" opacity="0.12"/>
    <rect x="40" y="296" width="320" height="74" rx="12" fill="none" stroke="${color.secondary}" stroke-width="1" opacity="0.3"/>

    <!-- Achievement title -->
    <text x="200" y="326" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="${color.glow}" text-anchor="middle" filter="url(#glow)">${shortAchievement}</text>
    <text x="200" y="350" font-family="Arial, sans-serif" font-size="11" fill="#94a3b8" text-anchor="middle">Achievement Title</text>

    <!-- Event section -->
    <text x="200" y="400" font-family="Arial, sans-serif" font-size="13" fill="#94a3b8" text-anchor="middle" letter-spacing="1">AT EVENT</text>
    <text x="200" y="422" font-family="Arial, sans-serif" font-size="15" font-weight="600" fill="#f8fafc" text-anchor="middle">${shortEvent}</text>

    <!-- Bottom info row -->
    <rect x="24" y="458" width="352" height="52" rx="10" fill="rgba(13,13,26,0.6)"/>
    <rect x="24" y="458" width="352" height="52" rx="10" fill="none" stroke="${color.primary}" stroke-width="1" opacity="0.2"/>

    <!-- UGF badge -->
    <rect x="36" y="468" width="100" height="28" rx="6" fill="${color.primary}" opacity="0.2"/>
    <text x="86" y="487" font-family="Arial, sans-serif" font-size="10" font-weight="600" fill="${color.secondary}" text-anchor="middle">⚡ UGF Gasless</text>

    <!-- Date -->
    <text x="376" y="482" font-family="Arial, sans-serif" font-size="10" fill="#94a3b8" text-anchor="end">${mintDate}</text>
    <text x="376" y="497" font-family="Arial, sans-serif" font-size="9" fill="#475569" text-anchor="end">Base Sepolia</text>

    <!-- Bottom holographic band -->
    <rect x="0" y="554" width="400" height="6" fill="url(#holoGrad)"/>
  </g>

  <!-- Border glow overlay -->
  <rect width="400" height="560" rx="24" fill="none" stroke="url(#borderGrad)" stroke-width="2" filter="url(#glow)" opacity="0.8"/>
</svg>`;

  const base64 = btoa(unescape(encodeURIComponent(svg)));
  return `data:image/svg+xml;base64,${base64}`;
}

/**
 * Convert SVG data URI to raw SVG string for display
 */
export function dataUriToSvg(dataUri: string): string {
  if (dataUri.startsWith("data:image/svg+xml;base64,")) {
    const base64 = dataUri.replace("data:image/svg+xml;base64,", "");
    return decodeURIComponent(escape(atob(base64)));
  }
  return "";
}
