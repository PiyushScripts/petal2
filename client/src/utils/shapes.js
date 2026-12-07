// SVG artwork for shape elements (circles, borders, illustrated stickers...).
// Returns an SVG string: CanvasElement renders it with dangerouslySetInnerHTML.
// Only colours from the design go into the string, and colorValue() keeps them safe.
const colorValue = (value, fallback) => (typeof value === 'string' && /^(#[0-9a-fA-F]{3,8}|none|[a-zA-Z]+|rgba?\([\d.,\s%]+\))$/.test(value) ? value : fallback);

export function renderSvgElement(raw) {
  const el = { ...raw, fill: colorValue(raw.fill, undefined), stroke: colorValue(raw.stroke, undefined), stroke2: colorValue(raw.stroke2, undefined), strokeWidth: Number(raw.strokeWidth) || undefined };
  if (el.shapeType === 'circle') {
    return `<svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none"><circle cx="50" cy="50" r="48" fill="${el.fill || 'none'}" stroke="${el.stroke || '#2C2A29'}" stroke-width="${el.strokeWidth || 2}"/></svg>`;
  }
  if (el.shapeType === 'rect') {
    return `<svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none"><rect width="100" height="100" fill="${el.fill || 'none'}" stroke="${el.stroke || '#2C2A29'}" stroke-width="${el.strokeWidth || 2}"/></svg>`;
  }
  if (el.shapeType === 'arch') {
    return `<svg width="100%" height="100%" viewBox="0 0 100 150" preserveAspectRatio="none"><path d="M0,50 A50,50 0 0,1 100,50 L100,150 L0,150 Z" fill="${el.fill || 'none'}" stroke="${el.stroke || '#2C2A29'}" stroke-width="${el.strokeWidth || 2}"/></svg>`;
  }
  if (el.shapeType === 'border') {
    return `<svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none"><rect x="2" y="2" width="96" height="96" fill="${el.fill || 'none'}" stroke="${el.stroke || '#2C2A29'}" stroke-width="${el.strokeWidth || 2}"/></svg>`;
  }
  if (el.shapeType === 'floral') {
    return `<svg width="100%" height="100%" viewBox="0 0 100 100" fill="${el.fill || '#7C5CFC'}"><path d="M50,10 C55,30 75,30 80,50 C75,70 55,70 50,90 C45,70 25,70 20,50 C25,30 45,30 50,10 Z"/></svg>`;
  }
  if (el.shapeType === 'star') {
    return `<svg width="100%" height="100%" viewBox="0 0 100 100" fill="${el.fill || '#E8A9C1'}"><polygon points="50,5 64,36 98,39 72,61 80,95 50,77 20,95 28,61 2,39 36,36"/></svg>`;
  }
  if (el.shapeType === 'blob') {
    return `<svg width="100%" height="100%" viewBox="0 0 100 100" fill="${el.fill || '#E8E3F5'}"><path d="M30,10 Q70,5 85,35 T60,85 T15,65 Z"/></svg>`;
  }
  if (el.shapeType === 'line') {
    return `<svg width="100%" height="100%" viewBox="0 0 100 2" preserveAspectRatio="none"><line x1="0" y1="1" x2="100" y2="1" stroke="${el.stroke || '#2C2A29'}" stroke-width="${el.strokeWidth || 2}"/></svg>`;
  }
  if (el.shapeType === 'floral-door') {
    return `<svg width="100%" height="100%" viewBox="0 0 200 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Door Frame -->
      <rect x="50" y="70" width="100" height="180" rx="4" fill="#6A9AB0" stroke="#3A6B82" stroke-width="3"/>
      <line x1="100" y1="70" x2="100" y2="250" stroke="#3A6B82" stroke-width="2"/>
      <circle cx="90" cy="160" r="4" fill="#D4AF37"/>
      <circle cx="110" cy="160" r="4" fill="#D4AF37"/>
      <path d="M40,250 L160,250 L150,270 L50,270 Z" fill="#D5C5B5"/>
      <!-- Floral Archway Vines -->
      <path d="M20,250 C20,100 60,30 100,30 C140,30 180,100 180,250" stroke="#5A8F69" stroke-width="12" stroke-linecap="round" fill="none"/>
      <path d="M25,240 C25,110 65,40 100,40 C135,40 175,110 175,240" stroke="#7CB08B" stroke-width="6" stroke-linecap="round" fill="none"/>
      <!-- Pink Blossoms -->
      <circle cx="35" cy="180" r="8" fill="#E88D96"/><circle cx="45" cy="130" r="9" fill="#E8A9C1"/><circle cx="65" cy="70" r="10" fill="#E88D96"/>
      <circle cx="100" cy="30" r="11" fill="#E8A9C1"/><circle cx="135" cy="70" r="10" fill="#E88D96"/><circle cx="155" cy="130" r="9" fill="#E8A9C1"/>
      <circle cx="165" cy="180" r="8" fill="#E88D96"/><circle cx="55" cy="210" r="7" fill="#F4DFC8"/><circle cx="145" cy="210" r="7" fill="#F4DFC8"/>
    </svg>`;
  }
  if (el.shapeType === 'teacup-cake') {
    return `<svg width="100%" height="100%" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Pink Cake Stand -->
      <ellipse cx="100" cy="130" rx="60" ry="12" fill="#E88D96"/>
      <path d="M90,130 L95,170 L105,170 L110,130 Z" fill="#E88D96"/>
      <ellipse cx="100" cy="170" rx="30" ry="6" fill="#D87882"/>
      <!-- Cake -->
      <rect x="60" y="80" width="80" height="48" rx="6" fill="#FFF5F7" stroke="#E88D96" stroke-width="2"/>
      <path d="M60,95 Q70,105 80,95 T100,95 T120,95 T140,95 L140,80 L60,80 Z" fill="#E8A9C1"/>
      <circle cx="80" cy="74" r="6" fill="#E88D96"/><circle cx="100" cy="72" r="7" fill="#7C5CFC"/><circle cx="120" cy="74" r="6" fill="#E88D96"/>
      <!-- Teacup -->
      <path d="M140,150 C140,170 170,170 170,150 Z" fill="#FFFFFF" stroke="#7C5CFC" stroke-width="2"/>
      <path d="M170,152 C178,152 178,164 170,164" stroke="#7C5CFC" stroke-width="2" fill="none"/>
      <ellipse cx="155" cy="170" rx="20" ry="4" fill="#E8E3F5" stroke="#7C5CFC" stroke-width="1.5"/>
    </svg>`;
  }
  if (el.shapeType === 'coffee-croissant') {
    return `<svg width="100%" height="100%" viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Line Art Moka Pot & Coffee -->
      <path d="M40,120 L48,50 L72,50 L80,120 Z" stroke="#2C2A29" stroke-width="2.5" fill="none"/>
      <path d="M45,85 L75,85" stroke="#2C2A29" stroke-width="2"/>
      <path d="M48,50 L60,35 L72,50 Z" stroke="#2C2A29" stroke-width="2" fill="none"/>
      <circle cx="60" cy="30" r="3" fill="#2C2A29"/>
      <path d="M72,65 C85,65 85,95 72,95" stroke="#2C2A29" stroke-width="2.5" fill="none"/>
      <!-- Coffee Cup -->
      <path d="M110,90 C110,120 145,120 145,90 Z" stroke="#2C2A29" stroke-width="2.5" fill="#FFFFFF"/>
      <ellipse cx="127.5" cy="90" rx="17.5" ry="5" stroke="#2C2A29" stroke-width="2" fill="#D5C5B5"/>
      <ellipse cx="127.5" cy="122" rx="25" ry="5" stroke="#2C2A29" stroke-width="2" fill="none"/>
      <!-- Croissant -->
      <path d="M150,55 C165,45 185,55 180,70 C175,85 155,80 150,55 Z" stroke="#2C2A29" stroke-width="2" fill="#F4DFC8"/>
    </svg>`;
  }
  if (el.shapeType === 'feast-table') {
    return `<svg width="100%" height="100%" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Oval Framed Badge -->
      <ellipse cx="100" cy="100" rx="85" ry="65" fill="#FFFFFF" stroke="#4A7C59" stroke-width="3"/>
      <ellipse cx="100" cy="100" rx="79" ry="59" fill="none" stroke="#E8A9C1" stroke-width="1.5" stroke-dasharray="4 3"/>
      <!-- Wine & Grapes Accent -->
      <path d="M35,60 L40,30 L45,30 L50,60 L46,110 L39,110 Z" fill="#4A7C59"/>
      <circle cx="160" cy="65" r="5" fill="#7C5CFC"/><circle cx="168" cy="68" r="5" fill="#7C5CFC"/><circle cx="164" cy="74" r="5" fill="#7C5CFC"/>
    </svg>`;
  }
  if (el.shapeType === 'botanical-wreath') {
    return `<svg width="100%" height="100%" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="75" stroke="#5A8F69" stroke-width="2" stroke-dasharray="6 4"/>
      <path d="M30,100 C30,50 70,25 100,25 C130,25 170,50 170,100" stroke="#7CB08B" stroke-width="2" fill="none"/>
      <circle cx="60" cy="45" r="6" fill="#E88D96"/><circle cx="140" cy="45" r="6" fill="#E88D96"/>
      <circle cx="35" cy="90" r="5" fill="#E8A9C1"/><circle cx="165" cy="90" r="5" fill="#E8A9C1"/>
    </svg>`;
  }
  // === NEW UNIQUE ILLUSTRATIONS ===
  if (el.shapeType === 'balloon-arch') {
    return `<svg width="100%" height="100%" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Colorful balloon bunch -->
      <!-- Strings -->
      <path d="M150,195 C148,170 135,155 120,140" stroke="#8B7B6B" stroke-width="1.5" fill="none"/>
      <path d="M150,195 C150,168 150,150 150,130" stroke="#8B7B6B" stroke-width="1.5" fill="none"/>
      <path d="M150,195 C152,170 165,155 180,140" stroke="#8B7B6B" stroke-width="1.5" fill="none"/>
      <path d="M150,195 C142,175 118,160 95,145" stroke="#8B7B6B" stroke-width="1.5" fill="none"/>
      <path d="M150,195 C158,175 182,160 205,145" stroke="#8B7B6B" stroke-width="1.5" fill="none"/>
      <path d="M150,195 C136,180 100,170 70,150" stroke="#8B7B6B" stroke-width="1.5" fill="none"/>
      <path d="M150,195 C164,180 200,170 230,150" stroke="#8B7B6B" stroke-width="1.5" fill="none"/>
      <!-- Balloons -->
      <ellipse cx="120" cy="118" rx="22" ry="26" fill="#E88D96"/><path d="M120,144 L118,150 L122,150 Z" fill="#D87882"/>
      <ellipse cx="150" cy="104" rx="22" ry="26" fill="#7C5CFC"/><path d="M150,130 L148,136 L152,136 Z" fill="#6A4AE0"/>
      <ellipse cx="180" cy="118" rx="22" ry="26" fill="#5A8F69"/><path d="M180,144 L178,150 L182,150 Z" fill="#4A7F59"/>
      <ellipse cx="95" cy="128" rx="20" ry="24" fill="#F4C543"/><path d="M95,152 L93,158 L97,158 Z" fill="#E0B030"/>
      <ellipse cx="205" cy="128" rx="20" ry="24" fill="#E88D96"/><path d="M205,152 L203,158 L207,158 Z" fill="#D87882"/>
      <ellipse cx="70" cy="135" rx="18" ry="22" fill="#7C5CFC"/><path d="M70,157 L68,163 L72,163 Z" fill="#6A4AE0"/>
      <ellipse cx="230" cy="135" rx="18" ry="22" fill="#F4DFC8"/><path d="M230,157 L228,163 L232,163 Z" fill="#E0C5A0"/>
      <!-- Confetti dots -->
      <circle cx="40" cy="50" r="4" fill="#E88D96"/><circle cx="260" cy="40" r="5" fill="#7C5CFC"/>
      <circle cx="55" cy="80" r="3" fill="#F4C543"/><circle cx="245" cy="75" r="3" fill="#5A8F69"/>
      <circle cx="30" cy="115" r="3" fill="#7C5CFC"/><circle cx="270" cy="110" r="4" fill="#E88D96"/>
    </svg>`;
  }
  if (el.shapeType === 'birthday-hat') {
    return `<svg width="100%" height="100%" viewBox="0 0 240 220" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Party hat -->
      <polygon points="120,20 60,185 180,185" fill="#7C5CFC"/>
      <polygon points="120,20 70,185 100,185" fill="#6A4AE0" opacity="0.5"/>
      <!-- Stripes -->
      <line x1="90" y1="110" x2="150" y2="110" stroke="#E8A9C1" stroke-width="3"/>
      <line x1="80" y1="145" x2="160" y2="145" stroke="#F4C543" stroke-width="3"/>
      <!-- Pompom -->
      <circle cx="120" cy="20" r="12" fill="#F4C543"/>
      <circle cx="112" cy="14" r="5" fill="#FFFFFF" opacity="0.6"/>
      <!-- Brim -->
      <ellipse cx="120" cy="185" rx="60" ry="10" fill="#E8A9C1"/>
      <!-- Streamers -->
      <path d="M180,185 C200,170 210,145 230,130" stroke="#E88D96" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M60,185 C40,170 30,145 10,130" stroke="#7C5CFC" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M180,185 C195,155 215,135 235,105" stroke="#F4C543" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <!-- Stars -->
      <circle cx="215" cy="125" r="5" fill="#F4C543"/><circle cx="25" cy="125" r="5" fill="#E88D96"/>
      <circle cx="235" cy="100" r="4" fill="#E8A9C1"/><circle cx="10" cy="95" r="4" fill="#7C5CFC"/>
    </svg>`;
  }
  if (el.shapeType === 'champagne-glasses') {
    return `<svg width="100%" height="100%" viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Left glass -->
      <path d="M60,30 L48,100 C48,120 72,120 72,100 Z" fill="${el.fill || '#E8F4F8'}" stroke="${el.stroke || '#B8D4DC'}" stroke-width="2"/>
      <line x1="60" y1="120" x2="60" y2="175" stroke="${el.stroke || '#B8D4DC'}" stroke-width="2"/>
      <line x1="44" y1="175" x2="76" y2="175" stroke="${el.stroke || '#B8D4DC'}" stroke-width="2.5"/>
      <!-- Right glass -->
      <path d="M140,30 L128,100 C128,120 152,120 152,100 Z" fill="${el.fill || '#E8F4F8'}" stroke="${el.stroke || '#B8D4DC'}" stroke-width="2"/>
      <line x1="140" y1="120" x2="140" y2="175" stroke="${el.stroke || '#B8D4DC'}" stroke-width="2"/>
      <line x1="124" y1="175" x2="156" y2="175" stroke="${el.stroke || '#B8D4DC'}" stroke-width="2.5"/>
      <!-- Bubbles left -->
      <circle cx="57" cy="90" r="2.5" fill="${el.stroke || '#B8D4DC'}"/>
      <circle cx="64" cy="75" r="2" fill="${el.stroke || '#B8D4DC'}"/>
      <circle cx="55" cy="60" r="1.5" fill="${el.stroke || '#B8D4DC'}"/>
      <!-- Bubbles right -->
      <circle cx="137" cy="90" r="2.5" fill="${el.stroke || '#B8D4DC'}"/>
      <circle cx="144" cy="75" r="2" fill="${el.stroke || '#B8D4DC'}"/>
      <circle cx="135" cy="60" r="1.5" fill="${el.stroke || '#B8D4DC'}"/>
      <!-- Clink mark -->
      <path d="M75,35 L125,35" stroke="${el.stroke || '#B8D4DC'}" stroke-width="1.5" stroke-dasharray="3 2"/>
      <path d="M95,15 L100,5 L105,15" stroke="#F4C543" stroke-width="2" fill="none"/>
      <circle cx="100" cy="4" r="3" fill="#F4C543"/>
      <!-- Hearts/sparkles -->
      <text x="85" y="12" font-size="14" fill="#E8A9C1" font-family="serif">♥</text>
    </svg>`;
  }
  if (el.shapeType === 'confetti-burst') {
    return `<svg width="100%" height="100%" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Stars and confetti scattered -->
      <rect x="30" y="30" width="12" height="12" rx="2" fill="#E88D96" transform="rotate(20 36 36)"/>
      <rect x="250" y="20" width="10" height="10" rx="2" fill="#7C5CFC" transform="rotate(-15 255 25)"/>
      <rect x="60" y="70" width="8" height="8" rx="1" fill="#F4C543" transform="rotate(35 64 74)"/>
      <rect x="220" y="60" width="8" height="8" rx="1" fill="#5A8F69" transform="rotate(-30 224 64)"/>
      <rect x="15" y="120" width="10" height="10" rx="2" fill="#7C5CFC" transform="rotate(45 20 125)"/>
      <rect x="265" y="110" width="9" height="9" rx="2" fill="#E88D96" transform="rotate(-20 269 114)"/>
      <circle cx="150" cy="25" r="8" fill="#E8A9C1"/>
      <circle cx="90" cy="45" r="6" fill="#7C5CFC"/>
      <circle cx="210" cy="40" r="7" fill="#F4C543"/>
      <circle cx="40" cy="155" r="6" fill="#5A8F69"/>
      <circle cx="260" cy="150" r="7" fill="#E88D96"/>
      <!-- Central star burst -->
      <polygon points="150,60 157,80 178,80 162,93 168,113 150,101 132,113 138,93 122,80 143,80" fill="#F4C543"/>
      <!-- Streamers -->
      <path d="M30,180 C50,160 70,170 90,150" stroke="#E88D96" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M200,170 C220,150 240,165 260,145" stroke="#7C5CFC" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M100,190 C120,170 140,180 160,160" stroke="#5A8F69" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    </svg>`;
  }
  if (el.shapeType === 'butterfly') {
    return `<svg width="100%" height="100%" viewBox="0 0 240 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Left wings -->
      <path d="M120,100 C120,100 50,50 30,80 C10,110 60,140 120,100" fill="#E88D96" opacity="0.85"/>
      <path d="M120,100 C120,100 55,120 50,155 C45,185 100,175 120,100" fill="#E8A9C1" opacity="0.85"/>
      <!-- Right wings -->
      <path d="M120,100 C120,100 190,50 210,80 C230,110 180,140 120,100" fill="#7C5CFC" opacity="0.85"/>
      <path d="M120,100 C120,100 185,120 190,155 C195,185 140,175 120,100" fill="#A080F8" opacity="0.85"/>
      <!-- Wing details -->
      <circle cx="75" cy="88" r="8" fill="#FFFFFF" opacity="0.4"/>
      <circle cx="165" cy="88" r="8" fill="#FFFFFF" opacity="0.4"/>
      <circle cx="80" cy="145" r="6" fill="#FFFFFF" opacity="0.3"/>
      <circle cx="160" cy="145" r="6" fill="#FFFFFF" opacity="0.3"/>
      <!-- Body -->
      <ellipse cx="120" cy="100" rx="5" ry="25" fill="#2C2A29"/>
      <!-- Antennae -->
      <path d="M118,75 C110,55 95,45 90,35" stroke="#2C2A29" stroke-width="1.5" fill="none"/>
      <path d="M122,75 C130,55 145,45 150,35" stroke="#2C2A29" stroke-width="1.5" fill="none"/>
      <circle cx="90" cy="34" r="4" fill="#E88D96"/>
      <circle cx="150" cy="34" r="4" fill="#7C5CFC"/>
      <!-- Small flowers -->
      <circle cx="35" cy="165" r="8" fill="#E8A9C1" opacity="0.6"/>
      <circle cx="205" cy="165" r="8" fill="#A080F8" opacity="0.6"/>
      <circle cx="20" cy="145" r="5" fill="#E88D96" opacity="0.5"/>
      <circle cx="220" cy="145" r="5" fill="#7C5CFC" opacity="0.5"/>
    </svg>`;
  }
  if (el.shapeType === 'sun-arch') {
    return `<svg width="100%" height="100%" viewBox="0 0 260 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Large sun circle -->
      <circle cx="130" cy="110" r="65" fill="${el.fill || '#FFF5D6'}" stroke="#F4C543" stroke-width="4"/>
      <!-- Sun rays -->
      <line x1="130" y1="30" x2="130" y2="12" stroke="#F4C543" stroke-width="3" stroke-linecap="round"/>
      <line x1="196" y1="54" x2="208" y2="42" stroke="#F4C543" stroke-width="3" stroke-linecap="round"/>
      <line x1="218" y1="120" x2="236" y2="120" stroke="#F4C543" stroke-width="3" stroke-linecap="round"/>
      <line x1="196" y1="186" x2="208" y2="198" stroke="#F4C543" stroke-width="3" stroke-linecap="round"/>
      <line x1="130" y1="190" x2="130" y2="200" stroke="#F4C543" stroke-width="3" stroke-linecap="round"/>
      <line x1="64" y1="186" x2="52" y2="198" stroke="#F4C543" stroke-width="3" stroke-linecap="round"/>
      <line x1="42" y1="120" x2="24" y2="120" stroke="#F4C543" stroke-width="3" stroke-linecap="round"/>
      <line x1="64" y1="54" x2="52" y2="42" stroke="#F4C543" stroke-width="3" stroke-linecap="round"/>
      <!-- Inner face details -->
      <circle cx="113" cy="100" r="6" fill="#E88D96"/>
      <circle cx="147" cy="100" r="6" fill="#E88D96"/>
      <path d="M112,120 Q130,135 148,120" stroke="#E88D96" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <!-- Small stars around -->
      <polygon points="50,35 53,45 63,45 55,51 58,61 50,55 42,61 45,51 37,45 47,45" fill="#F4C543" transform="scale(0.6) translate(30,-20)"/>
      <polygon points="215,25 218,35 228,35 220,41 223,51 215,45 207,51 210,41 202,35 212,35" fill="#F4C543" transform="scale(0.6) translate(155,15)"/>
    </svg>`;
  }
  if (el.shapeType === 'wedding-rings') {
    return `<svg width="100%" height="100%" viewBox="0 0 220 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Left ring -->
      <circle cx="85" cy="90" r="45" stroke="${el.stroke || '#D4AF37'}" stroke-width="8" fill="none"/>
      <circle cx="85" cy="90" r="45" stroke="${el.stroke || '#D4AF37'}" stroke-width="8" fill="none" opacity="0.3"/>
      <!-- Right ring (overlapping) -->
      <circle cx="135" cy="90" r="45" stroke="${el.stroke2 || '#E8A9C1'}" stroke-width="8" fill="none"/>
      <!-- Diamond on left -->
      <polygon points="85,50 92,62 85,75 78,62" fill="#B8D4F0" stroke="#8AB0D0" stroke-width="1.5"/>
      <!-- Small flowers -->
      <circle cx="47" cy="58" r="5" fill="#E8A9C1"/><circle cx="123" cy="58" r="5" fill="#E88D96"/>
      <circle cx="47" cy="122" r="5" fill="#5A8F69"/><circle cx="123" cy="122" r="5" fill="#7CB08B"/>
      <!-- Botanical branch -->
      <path d="M155,50 C170,55 178,70 175,90 C172,110 160,122 155,130" stroke="#5A8F69" stroke-width="2" fill="none"/>
      <ellipse cx="170" cy="65" rx="8" ry="5" fill="#7CB08B" transform="rotate(-20 170 65)"/>
      <ellipse cx="175" cy="90" rx="8" ry="5" fill="#7CB08B"/>
      <ellipse cx="168" cy="115" rx="8" ry="5" fill="#7CB08B" transform="rotate(20 168 115)"/>
    </svg>`;
  }
  if (el.shapeType === 'heart-vines') {
    return `<svg width="100%" height="100%" viewBox="0 0 220 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Large central heart -->
      <path d="M110,160 C110,160 30,110 30,65 A40,40 0 0,1 110,55 A40,40 0 0,1 190,65 C190,110 110,160 110,160 Z" fill="${el.fill || '#FFD6DD'}" stroke="${el.stroke || '#E88D96'}" stroke-width="2"/>
      <!-- Inner heart highlight -->
      <path d="M110,140 C110,140 55,105 55,75 A28,28 0 0,1 110,70 A28,28 0 0,1 165,75 C165,105 110,140 110,140 Z" fill="none" stroke="#FFFFFF" stroke-width="1.5" opacity="0.5"/>
      <!-- Vines -->
      <path d="M30,65 C15,50 8,30 20,15" stroke="#5A8F69" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M190,65 C205,50 212,30 200,15" stroke="#5A8F69" stroke-width="2" fill="none" stroke-linecap="round"/>
      <!-- Leaves on vines -->
      <ellipse cx="18" cy="42" rx="7" ry="4" fill="#7CB08B" transform="rotate(-40 18 42)"/>
      <ellipse cx="12" cy="22" rx="7" ry="4" fill="#5A8F69" transform="rotate(-60 12 22)"/>
      <ellipse cx="202" cy="42" rx="7" ry="4" fill="#7CB08B" transform="rotate(40 202 42)"/>
      <ellipse cx="208" cy="22" rx="7" ry="4" fill="#5A8F69" transform="rotate(60 208 22)"/>
      <!-- Small flowers -->
      <circle cx="20" cy="10" r="6" fill="#E88D96"/>
      <circle cx="200" cy="10" r="6" fill="#E8A9C1"/>
      <circle cx="50" cy="180" r="5" fill="#E88D96"/>
      <circle cx="170" cy="180" r="5" fill="#E8A9C1"/>
    </svg>`;
  }
  if (el.shapeType === 'baby-mobile') {
    return `<svg width="100%" height="100%" viewBox="0 0 280 220" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Main horizontal bar -->
      <line x1="50" y1="40" x2="230" y2="40" stroke="#8B7B6B" stroke-width="4" stroke-linecap="round"/>
      <!-- Hanging string from ceiling -->
      <line x1="140" y1="5" x2="140" y2="40" stroke="#8B7B6B" stroke-width="2"/>
      <!-- Hanging items strings -->
      <line x1="75" y1="40" x2="75" y2="80" stroke="#B0A090" stroke-width="1.5"/>
      <line x1="140" y1="40" x2="140" y2="90" stroke="#B0A090" stroke-width="1.5"/>
      <line x1="205" y1="40" x2="205" y2="80" stroke="#B0A090" stroke-width="1.5"/>
      <line x1="107" y1="40" x2="95" y2="120" stroke="#B0A090" stroke-width="1.5"/>
      <line x1="175" y1="40" x2="175" y2="115" stroke="#B0A090" stroke-width="1.5"/>
      <!-- Star -->
      <polygon points="75,80 79,93 93,93 82,101 86,114 75,107 64,114 68,101 57,93 71,93" fill="#F4C543" stroke="#E0B030" stroke-width="1"/>
      <!-- Moon -->
      <path d="M130,90 A24,24 0 1,1 130,138 A16,16 0 1,0 130,90 Z" fill="#E8A9C1"/>
      <!-- Cloud -->
      <ellipse cx="205" cy="88" rx="20" ry="12" fill="#E8E3F5"/>
      <circle cx="190" cy="88" r="10" fill="#E8E3F5"/>
      <circle cx="220" cy="88" r="10" fill="#E8E3F5"/>
      <!-- Small heart -->
      <path d="M95,120 C95,120 78,108 78,99 A12,12 0 0,1 95,98 A12,12 0 0,1 112,99 C112,108 95,120 95,120 Z" fill="#E88D96"/>
      <!-- Small star -->
      <polygon points="175,115 178,123 187,123 180,128 183,137 175,132 167,137 170,128 163,123 172,123" fill="#7C5CFC" transform="scale(0.7) translate(77,50)"/>
      <!-- Dots trail -->
      <circle cx="110" cy="175" r="4" fill="#E8A9C1"/>
      <circle cx="140" cy="185" r="5" fill="#5A8F69"/>
      <circle cx="170" cy="175" r="4" fill="#F4C543"/>
    </svg>`;
  }
  if (el.shapeType === 'stork') {
    return `<svg width="100%" height="100%" viewBox="0 0 240 220" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Cloud -->
      <ellipse cx="120" cy="35" rx="55" ry="30" fill="#F0F8FF"/>
      <circle cx="85" cy="35" r="22" fill="#F0F8FF"/>
      <circle cx="155" cy="35" r="22" fill="#F0F8FF"/>
      <!-- Bundle / baby sling -->
      <ellipse cx="120" cy="100" rx="35" ry="28" fill="#E8F0FF" stroke="#7C5CFC" stroke-width="2"/>
      <path d="M85,100 C85,70 155,70 155,100" stroke="#7C5CFC" stroke-width="3" fill="none"/>
      <!-- Baby face -->
      <circle cx="120" cy="96" r="14" fill="#FAD5B5"/>
      <circle cx="115" cy="93" r="2.5" fill="#5C4033"/>
      <circle cx="125" cy="93" r="2.5" fill="#5C4033"/>
      <path d="M115,101 Q120,106 125,101" stroke="#E88D96" stroke-width="1.5" fill="none"/>
      <!-- Stork body -->
      <path d="M155,95 C175,85 195,90 200,100 C205,110 195,120 185,115 C180,112 175,105 170,110 L155,115 Z" fill="#FFFFFF" stroke="#D0D0D0" stroke-width="2"/>
      <!-- Stork head & neck -->
      <path d="M190,100 C195,85 205,75 210,65" stroke="#2C2A29" stroke-width="4" fill="none" stroke-linecap="round"/>
      <ellipse cx="214" cy="62" rx="10" ry="7" fill="#FFFFFF" stroke="#2C2A29" stroke-width="2"/>
      <!-- Beak -->
      <path d="M220,60 L232,58 L220,65 Z" fill="#E88D96"/>
      <!-- Stork wing -->
      <path d="M160,100 C165,75 195,70 195,95" fill="#F0F0F0" stroke="#D0D0D0" stroke-width="1.5"/>
      <!-- Legs -->
      <line x1="155" y1="120" x2="148" y2="170" stroke="#E88D96" stroke-width="3" stroke-linecap="round"/>
      <line x1="165" y1="120" x2="172" y2="170" stroke="#E88D96" stroke-width="3" stroke-linecap="round"/>
      <line x1="148" y1="170" x2="135" y2="175" stroke="#E88D96" stroke-width="2"/>
      <line x1="172" y1="170" x2="185" y2="175" stroke="#E88D96" stroke-width="2"/>
      <!-- Stars -->
      <circle cx="40" cy="50" r="4" fill="#F4C543"/>
      <circle cx="200" cy="170" r="4" fill="#E8A9C1"/>
      <circle cx="30" cy="130" r="3" fill="#7C5CFC"/>
    </svg>`;
  }
  if (el.shapeType === 'mortarboard') {
    return `<svg width="100%" height="100%" viewBox="0 0 260 220" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Cap top (flat board) -->
      <polygon points="130,30 230,75 130,120 30,75" fill="${el.fill || '#2C2A29'}" stroke="#1A1817" stroke-width="2"/>
      <!-- Cap top highlight -->
      <polygon points="130,30 230,75 130,120 30,75" fill="none" stroke="#D4AF37" stroke-width="1" opacity="0.5"/>
      <!-- Cap side/cylinder -->
      <path d="M70,75 L70,110 C70,122 98,130 130,130 C162,130 190,122 190,110 L190,75" fill="${el.fill || '#2C2A29'}" stroke="#1A1817" stroke-width="2"/>
      <!-- Tassel string -->
      <line x1="130" y1="30" x2="185" y2="55" stroke="#D4AF37" stroke-width="2"/>
      <line x1="185" y1="55" x2="185" y2="120" stroke="#D4AF37" stroke-width="2"/>
      <!-- Tassel end -->
      <rect x="178" y="120" width="14" height="25" rx="3" fill="#D4AF37"/>
      <line x1="179" y1="145" x2="175" y2="165" stroke="#D4AF37" stroke-width="1.5"/>
      <line x1="182" y1="145" x2="181" y2="167" stroke="#D4AF37" stroke-width="1.5"/>
      <line x1="185" y1="145" x2="187" y2="167" stroke="#D4AF37" stroke-width="1.5"/>
      <line x1="188" y1="145" x2="193" y2="165" stroke="#D4AF37" stroke-width="1.5"/>
      <!-- Diploma scroll -->
      <rect x="50" y="150" width="100" height="60" rx="4" fill="#FFF9F0" stroke="#D4AF37" stroke-width="1.5"/>
      <line x1="65" y1="165" x2="135" y2="165" stroke="#D4AF37" stroke-width="1"/>
      <line x1="65" y1="175" x2="135" y2="175" stroke="#E8A9C1" stroke-width="1"/>
      <line x1="65" y1="185" x2="115" y2="185" stroke="#D4AF37" stroke-width="1"/>
      <circle cx="100" cy="200" r="8" fill="#E88D96"/>
      <!-- Stars -->
      <circle cx="215" cy="155" r="5" fill="#F4C543"/>
      <circle cx="235" cy="130" r="4" fill="#D4AF37"/>
      <circle cx="220" cy="105" r="3" fill="#F4C543"/>
    </svg>`;
  }
  if (el.shapeType === 'wine-glass') {
    return `<svg width="100%" height="100%" viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Wine glass bowl -->
      <path d="M65,25 L55,110 C55,140 145,140 145,110 L135,25 Z" fill="${el.fill || '#F9E8E8'}" stroke="${el.stroke || '#C0A0A0'}" stroke-width="2"/>
      <!-- Wine fill -->
      <path d="M68,90 L60,110 C60,135 140,135 140,110 L132,90 Z" fill="#B8506A" opacity="0.7"/>
      <!-- Stem -->
      <line x1="100" y1="140" x2="100" y2="190" stroke="${el.stroke || '#C0A0A0'}" stroke-width="3"/>
      <!-- Base -->
      <ellipse cx="100" cy="192" rx="42" ry="8" fill="${el.stroke || '#C0A0A0'}"/>
      <!-- Grapes -->
      <circle cx="155" cy="85" r="8" fill="#7C5CFC" opacity="0.8"/>
      <circle cx="168" cy="90" r="8" fill="#7C5CFC" opacity="0.8"/>
      <circle cx="160" cy="100" r="8" fill="#6A4AE0" opacity="0.8"/>
      <circle cx="148" cy="97" r="8" fill="#7C5CFC" opacity="0.8"/>
      <circle cx="162" cy="112" r="7" fill="#6A4AE0" opacity="0.7"/>
      <!-- Grape leaf -->
      <path d="M165,75 C175,60 185,65 180,78 C185,65 185,55 172,55 C158,55 158,68 165,75 Z" fill="#5A8F69"/>
      <!-- Stem curl -->
      <path d="M163,75 C165,68 168,65 170,60" stroke="#5A8F69" stroke-width="1.5" fill="none"/>
      <!-- Decorative dots -->
      <circle cx="38" cy="60" r="4" fill="#E88D96"/>
      <circle cx="30" cy="100" r="3" fill="#E8A9C1"/>
      <circle cx="40" cy="140" r="3" fill="#E88D96"/>
    </svg>`;
  }
  if (el.shapeType === 'envelope-seal') {
    return `<svg width="100%" height="100%" viewBox="0 0 260 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Envelope body -->
      <rect x="25" y="45" width="210" height="140" rx="6" fill="#FFFDF8" stroke="${el.stroke || '#D4AF37'}" stroke-width="2"/>
      <!-- Envelope flap open -->
      <path d="M25,45 L130,115 L235,45 Z" fill="#FFF5E0" stroke="${el.stroke || '#D4AF37'}" stroke-width="1.5"/>
      <!-- Envelope fold lines -->
      <path d="M25,185 L120,115" stroke="${el.stroke || '#D4AF37'}" stroke-width="1.5" opacity="0.5"/>
      <path d="M235,185 L140,115" stroke="${el.stroke || '#D4AF37'}" stroke-width="1.5" opacity="0.5"/>
      <!-- Wax seal -->
      <circle cx="130" cy="120" r="22" fill="#E88D96"/>
      <circle cx="130" cy="120" r="17" fill="#D87882"/>
      <!-- Monogram on seal -->
      <text x="123" y="126" font-size="16" fill="#FFFFFF" font-family="serif" font-weight="bold">✦</text>
      <!-- Botanical sprig -->
      <path d="M25,160 C40,145 55,150 65,140" stroke="#5A8F69" stroke-width="2" fill="none"/>
      <ellipse cx="48" cy="148" rx="7" ry="4" fill="#7CB08B" transform="rotate(-30 48 148)"/>
      <circle cx="65" cy="140" r="5" fill="#E88D96"/>
      <path d="M195,160 C210,145 220,150 230,140" stroke="#5A8F69" stroke-width="2" fill="none"/>
      <ellipse cx="213" cy="148" rx="7" ry="4" fill="#7CB08B" transform="rotate(30 213 148)"/>
      <circle cx="195" cy="160" r="5" fill="#E8A9C1"/>
      <!-- Small stars -->
      <circle cx="45" cy="60" r="3" fill="#F4C543"/>
      <circle cx="215" cy="65" r="3" fill="#D4AF37"/>
    </svg>`;
  }
  if (el.shapeType === 'moon-stars') {
    return `<svg width="100%" height="100%" viewBox="0 0 260 220" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Large crescent moon -->
      <path d="M130,20 A70,70 0 1,1 130,160 A48,48 0 1,0 130,20 Z" fill="${el.fill || '#F4C543'}" opacity="0.9"/>
      <!-- Moon glow -->
      <path d="M130,20 A70,70 0 1,1 130,160 A48,48 0 1,0 130,20 Z" fill="none" stroke="${el.fill || '#F4C543'}" stroke-width="8" opacity="0.2"/>
      <!-- Large stars -->
      <polygon points="195,30 199,42 212,42 202,50 206,62 195,55 184,62 188,50 178,42 191,42" fill="${el.fill || '#F4C543'}"/>
      <polygon points="45,80 48,90 59,90 50,96 53,106 45,100 37,106 40,96 31,90 42,90" fill="#E8A9C1"/>
      <polygon points="220,90 223,98 232,98 225,103 228,112 220,107 212,112 215,103 208,98 217,98" fill="#FFFFFF" opacity="0.8"/>
      <!-- Medium stars -->
      <circle cx="60" cy="40" r="5" fill="#E8A9C1"/>
      <circle cx="200" cy="140" r="5" fill="#FFFFFF" opacity="0.9"/>
      <circle cx="30" cy="130" r="4" fill="#F4C543" opacity="0.8"/>
      <circle cx="240" cy="60" r="4" fill="#E8A9C1"/>
      <!-- Small dots -->
      <circle cx="50" cy="170" r="3" fill="#FFFFFF" opacity="0.6"/>
      <circle cx="210" cy="175" r="3" fill="#F4C543" opacity="0.7"/>
      <circle cx="235" cy="150" r="2.5" fill="#E8A9C1" opacity="0.6"/>
      <circle cx="25" cy="60" r="2.5" fill="#FFFFFF" opacity="0.5"/>
      <!-- Sparkle lines -->
      <line x1="195" y1="25" x2="195" y2="15" stroke="#F4C543" stroke-width="1.5" opacity="0.8"/>
      <line x1="190" y1="30" x2="180" y2="30" stroke="#F4C543" stroke-width="1.5" opacity="0.8"/>
      <line x1="200" y1="30" x2="210" y2="30" stroke="#F4C543" stroke-width="1.5" opacity="0.8"/>
      <line x1="195" y1="35" x2="195" y2="45" stroke="#F4C543" stroke-width="1.5" opacity="0.8"/>
    </svg>`;
  }
  return '';
}
