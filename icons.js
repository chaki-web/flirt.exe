/* ============================================================
   ICON LIBRARY
   Inline SVG strings, keyed by name. Replaces emoji usage.
   All icons use currentColor / CSS variables so they theme
   correctly wherever they're placed.
   ============================================================ */

const ICONS = {
  rabbit: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="32" cy="40" rx="16" ry="14" fill="#FFD9EC"/>
    <path d="M20 24 C18 12, 22 4, 25 8 C27 14, 26 22, 25 26 Z" fill="#FFD9EC"/>
    <path d="M44 24 C46 12, 42 4, 39 8 C37 14, 38 22, 39 26 Z" fill="#FFD9EC"/>
    <path d="M22 25 C21 16, 23 10, 25 12 C26 16, 26 21, 25 25 Z" fill="#FF9FCB"/>
    <path d="M42 25 C43 16, 41 10, 39 12 C38 16, 38 21, 39 25 Z" fill="#FF9FCB"/>
    <circle cx="26" cy="38" r="2.4" fill="#5B3758"/>
    <circle cx="38" cy="38" r="2.4" fill="#5B3758"/>
    <ellipse cx="32" cy="44" rx="3" ry="2.2" fill="#FF8FC0"/>
    <path d="M28 47 Q32 50 36 47" stroke="#5B3758" stroke-width="1.6" stroke-linecap="round" fill="none"/>
  </svg>`,

  cat: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="32" cy="40" rx="16" ry="14" fill="#E7D9FF"/>
    <path d="M18 26 L24 14 L28 26 Z" fill="#E7D9FF"/>
    <path d="M46 26 L40 14 L36 26 Z" fill="#E7D9FF"/>
    <path d="M20 24 L24 18 L26 24 Z" fill="#C7A8FF"/>
    <path d="M44 24 L40 18 L38 24 Z" fill="#C7A8FF"/>
    <circle cx="26" cy="38" r="2.4" fill="#5B3758"/>
    <circle cx="38" cy="38" r="2.4" fill="#5B3758"/>
    <path d="M30 42 L34 42 L32 45 Z" fill="#FF8FC0"/>
    <path d="M22 41 L27 41 M22 44 L27 43 M37 41 L42 41 M37 43 L42 44" stroke="#5B3758" stroke-width="1.2" stroke-linecap="round"/>
  </svg>`,

  heart: `<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 21s-7.5-4.6-10-9.3C0.3 8.1 1.8 4.5 5.4 3.6c2.1-.5 4 .4 5.1 2 1.1-1.6 3-2.5 5.1-2 3.6.9 5.1 4.5 3.4 8.1C19.5 16.4 12 21 12 21z"/>
  </svg>`,

  star: `<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2l2.6 6.6L21 9.3l-5 4.6 1.4 7-5.4-3.6-5.4 3.6 1.4-7-5-4.6 6.4-.7z"/>
  </svg>`,

  "flower-small": `<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="2.6"/>
    <circle cx="12" cy="6" r="3"/>
    <circle cx="12" cy="18" r="3"/>
    <circle cx="6" cy="12" r="3"/>
    <circle cx="18" cy="12" r="3"/>
  </svg>`,

  sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="4.5"/>
    <path d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8l1.8-1.8M18 6l1.8-1.8"/>
  </svg>`,

  sunset: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 17h18M6 17a6 6 0 0112 0"/>
    <path d="M12 8v3M8.5 9.5l1.2 1.2M15.5 9.5l-1.2 1.2"/>
    <path d="M3 21h18"/>
  </svg>`,

  moon: `<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 14.5A8.5 8.5 0 119.5 4 7 7 0 0020 14.5z"/>
  </svg>`,

  cup: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 8h11v6a5 5 0 01-5 5H9a4 4 0 01-4-4V8z"/>
    <path d="M16 9h1.5a2.5 2.5 0 010 5H16"/>
    <path d="M8 4.5c0 1-1 1-1 2M12 4.5c0 1-1 1-1 2"/>
  </svg>`,

  coffee: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 9h11v6a4 4 0 01-4 4H9a4 4 0 01-4-4V9z"/>
    <path d="M16 10h1.2a2.2 2.2 0 010 4.4H16"/>
    <path d="M8 5.5c0 1-1 1-1 2M12 5.5c0 1-1 1-1 2"/>
  </svg>`,

  icecream: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 10a5 5 0 0110 0z"/>
    <path d="M8 10l4 11 4-11"/>
  </svg>`,

  corn: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 3c3 0 5 4 5 9s-2 9-5 9-5-4-5-9 2-9 5-9z"/>
    <path d="M9 7h6M8.5 11h7M8.5 15h7"/>
  </svg>`,

  bubbletea: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 8h12l-1.3 11.5a2 2 0 01-2 1.5H9.3a2 2 0 01-2-1.5L6 8z"/>
    <path d="M5 5h14v3H5z"/>
    <circle cx="10" cy="14" r="0.8" fill="currentColor"/>
    <circle cx="13" cy="16" r="0.8" fill="currentColor"/>
    <circle cx="11" cy="17.5" r="0.8" fill="currentColor"/>
  </svg>`,

  pizza: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 3l9 16H3z"/>
    <circle cx="11" cy="13" r="1" fill="currentColor"/>
    <circle cx="14" cy="16" r="1" fill="currentColor"/>
    <circle cx="9" cy="17" r="1" fill="currentColor"/>
  </svg>`,

  wrap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 12c0-4 3-8 8-8s8 4 8 8-3 8-8 8-8-4-8-8z"/>
    <path d="M6 10h12M6 14h12"/>
  </svg>`,

  sushi: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="9" width="16" height="8" rx="3"/>
    <path d="M4 13h16"/>
    <circle cx="12" cy="11" r="1" fill="currentColor"/>
  </svg>`,

  pasta: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 18c2-5 1-9-1-11M9 18c2-6 1-9-0.5-12M13 18c2-5 0.5-9-1-12M17 18c2-5 1-8 0-11"/>
    <ellipse cx="12" cy="19" rx="8" ry="2"/>
  </svg>`,

  rose: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="8" r="4.5"/>
    <path d="M12 12.5V21M9 21h6"/>
    <path d="M9 17c-2 0-3-1-3-2M15 17c2 0 3-1 3-2"/>
  </svg>`,

  sunflower: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="8" r="2.6" fill="currentColor" stroke="none"/>
    <circle cx="12" cy="4" r="2"/>
    <circle cx="12" cy="12" r="2"/>
    <circle cx="8" cy="8" r="2"/>
    <circle cx="16" cy="8" r="2"/>
    <path d="M12 12.5V21M9.5 21h5"/>
  </svg>`,

  tulip: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 11c0-4 2-6 4-7 2 1 4 3 4 7-1.5 1.5-2.5 1-4 1s-2.5.5-4-1z"/>
    <path d="M12 12v9M9 21h6M7 16c2 0 3-1.5 5-1.5"/>
  </svg>`,

  daisy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="8" r="1.8" fill="currentColor" stroke="none"/>
    <ellipse cx="12" cy="4.2" rx="1.6" ry="2.4"/>
    <ellipse cx="12" cy="11.8" rx="1.6" ry="2.4"/>
    <ellipse cx="8.2" cy="8" rx="2.4" ry="1.6"/>
    <ellipse cx="15.8" cy="8" rx="2.4" ry="1.6"/>
    <path d="M12 11.8V21M9.5 21h5"/>
  </svg>`,

  paw: `<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="15" r="4"/>
    <circle cx="6" cy="9" r="2.2"/>
    <circle cx="18" cy="9" r="2.2"/>
    <circle cx="9" cy="5.5" r="2"/>
    <circle cx="15" cy="5.5" r="2"/>
  </svg>`,

  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 12.5l4.5 4.5L19 7"/>
  </svg>`,

  arrowLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M15 18l-6-6 6-6"/>
  </svg>`,

  chevronLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 6l-5 6 5 6"/>
  </svg>`,

  chevronRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 6l5 6-5 6"/>
  </svg>`,

  arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 12h14M13 6l6 6-6 6"/>
  </svg>`,

  clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="9"/>
    <path d="M12 7v5l3.5 2"/>
  </svg>`
};

function getIcon(name, extraClass) {
  const svg = ICONS[name] || ICONS.heart;
  if (extraClass) {
    return svg.replace('<svg ', `<svg class="${extraClass}" `);
  }
  return svg;
}
