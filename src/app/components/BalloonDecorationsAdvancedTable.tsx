import { Sparkles } from 'lucide-react';

interface DecorationItem {
  name: string;
  description: string;
  suitableFor: string[];
  icon: 'balloon-wall' | 'balloon-bouquet' | 'balloon-mosaic' | 'balloon-hoop' | 'table-centerpiece' | 'shimmer-wall';
  color: string;
}

const decorations: DecorationItem[] = [
  {
    name: 'Balónková stěna',
    description: 'Hustá stěna plná balónků vytváří dokonalé pozadí pro focení. Lze vytvořit v různých barevných kombinacích.',
    suitableFor: ['Fotopozadí', 'Instagram stěny', 'Candy bary', 'Velké oslavy'],
    icon: 'balloon-wall',
    color: '#9C27B0'
  },
  {
    name: 'Balónková kytice',
    description: 'Elegantní svazek balónků s heliovou náplní, zavázaný s těžítkem. Dokonalá dekorace na stůl nebo podlahu.',
    suitableFor: ['Stolní dekorace', 'Rohy místnosti', 'Dárky', 'Vchody'],
    icon: 'balloon-bouquet',
    color: '#E91E63'
  },
  {
    name: 'Balónková mozaika',
    description: 'Čísla nebo písmena vytvořená z malých balónků. Velmi efektní a jedinečná 3D dekorace.',
    suitableFor: ['Narozeniny', 'Výročí', 'Milníky', 'Promoce'],
    icon: 'balloon-mosaic',
    color: '#2196F3'
  },
  {
    name: 'Balónkový obruč',
    description: 'Kruhová dekorace z balónků na zlatém nebo dřevěném rámu. Skvělá jako závěsná dekorace nebo pozadí.',
    suitableFor: ['Baby shower', 'Svatby', 'Závěsné dekorace', 'Fotokoutky'],
    icon: 'balloon-hoop',
    color: '#FFD700'
  },
  {
    name: 'Stolní centerpiece',
    description: 'Kompaktní stolní dekorace s balónky různých velikostí. Ideální pro slavnostní stoly a rauty.',
    suitableFor: ['Svatební stoly', 'Rauty', 'Konference', 'Oslavy'],
    icon: 'table-centerpiece',
    color: '#FF5722'
  },
  {
    name: 'Třpytivá stěna',
    description: 'Kombinace balónků s třpytivými závěsy nebo fólií vytváří luxusní a efektní pozadí.',
    suitableFor: ['Glamour party', 'Silvester', 'Galavečery', 'VIP eventy'],
    icon: 'shimmer-wall',
    color: '#FFD700'
  }
];

// Balloon Wall - dense wall of balloons
const BalloonWall = ({ color }: { color: string }) => (
  <svg width="140" height="100" viewBox="0 0 140 100" className="drop-shadow-md">
    <defs>
      <radialGradient id="wallBalloon1" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor={color} stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#7B1FA2" stopOpacity="1"/>
      </radialGradient>
      <radialGradient id="wallBalloon2" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor="#2196F3" stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#1565C0" stopOpacity="1"/>
      </radialGradient>
      <radialGradient id="wallBalloon3" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor="#FFD700" stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#FFA000" stopOpacity="1"/>
      </radialGradient>
      <radialGradient id="wallBalloon4" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor="#4CAF50" stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#2E7D32" stopOpacity="1"/>
      </radialGradient>
    </defs>
    
    {/* Dense grid pattern - back layer */}
    {/* Row 1 */}
    <ellipse cx="15" cy="15" rx="7" ry="8" fill="url(#wallBalloon1)" opacity="0.85"/>
    <ellipse cx="30" cy="15" rx="7" ry="8" fill="url(#wallBalloon2)" opacity="0.85"/>
    <ellipse cx="45" cy="15" rx="7" ry="8" fill="url(#wallBalloon3)" opacity="0.85"/>
    <ellipse cx="60" cy="15" rx="7" ry="8" fill="url(#wallBalloon4)" opacity="0.85"/>
    <ellipse cx="75" cy="15" rx="7" ry="8" fill="url(#wallBalloon1)" opacity="0.85"/>
    <ellipse cx="90" cy="15" rx="7" ry="8" fill="url(#wallBalloon2)" opacity="0.85"/>
    <ellipse cx="105" cy="15" rx="7" ry="8" fill="url(#wallBalloon3)" opacity="0.85"/>
    <ellipse cx="120" cy="15" rx="7" ry="8" fill="url(#wallBalloon4)" opacity="0.85"/>
    
    {/* Row 2 - offset */}
    <ellipse cx="22" cy="28" rx="7" ry="8" fill="url(#wallBalloon2)" opacity="0.9"/>
    <ellipse cx="37" cy="28" rx="7" ry="8" fill="url(#wallBalloon3)" opacity="0.9"/>
    <ellipse cx="52" cy="28" rx="7" ry="8" fill="url(#wallBalloon1)" opacity="0.9"/>
    <ellipse cx="67" cy="28" rx="7" ry="8" fill="url(#wallBalloon4)" opacity="0.9"/>
    <ellipse cx="82" cy="28" rx="7" ry="8" fill="url(#wallBalloon2)" opacity="0.9"/>
    <ellipse cx="97" cy="28" rx="7" ry="8" fill="url(#wallBalloon3)" opacity="0.9"/>
    <ellipse cx="112" cy="28" rx="7" ry="8" fill="url(#wallBalloon1)" opacity="0.9"/>
    <ellipse cx="127" cy="28" rx="7" ry="8" fill="url(#wallBalloon4)" opacity="0.9"/>
    
    {/* Row 3 */}
    <ellipse cx="15" cy="41" rx="7" ry="8" fill="url(#wallBalloon3)" opacity="0.95"/>
    <ellipse cx="13" cy="38" rx="2" ry="2.5" fill="white" opacity="0.6"/>
    <ellipse cx="30" cy="41" rx="7" ry="8" fill="url(#wallBalloon1)" opacity="0.95"/>
    <ellipse cx="45" cy="41" rx="7" ry="8" fill="url(#wallBalloon4)" opacity="0.95"/>
    <ellipse cx="60" cy="41" rx="7" ry="8" fill="url(#wallBalloon2)" opacity="0.95"/>
    <ellipse cx="75" cy="41" rx="7" ry="8" fill="url(#wallBalloon3)" opacity="0.95"/>
    <ellipse cx="90" cy="41" rx="7" ry="8" fill="url(#wallBalloon1)" opacity="0.95"/>
    <ellipse cx="105" cy="41" rx="7" ry="8" fill="url(#wallBalloon4)" opacity="0.95"/>
    <ellipse cx="120" cy="41" rx="7" ry="8" fill="url(#wallBalloon2)" opacity="0.95"/>
    
    {/* Row 4 - offset */}
    <ellipse cx="22" cy="54" rx="7" ry="8" fill="url(#wallBalloon4)"/>
    <ellipse cx="37" cy="54" rx="7" ry="8" fill="url(#wallBalloon2)"/>
    <ellipse cx="52" cy="54" rx="7" ry="8" fill="url(#wallBalloon3)"/>
    <ellipse cx="50" cy="51" rx="2" ry="2.5" fill="white" opacity="0.7"/>
    <ellipse cx="67" cy="54" rx="7" ry="8" fill="url(#wallBalloon1)"/>
    <ellipse cx="82" cy="54" rx="7" ry="8" fill="url(#wallBalloon4)"/>
    <ellipse cx="97" cy="54" rx="7" ry="8" fill="url(#wallBalloon2)"/>
    <ellipse cx="112" cy="54" rx="7" ry="8" fill="url(#wallBalloon3)"/>
    <ellipse cx="127" cy="54" rx="7" ry="8" fill="url(#wallBalloon1)"/>
    
    {/* Row 5 */}
    <ellipse cx="15" cy="67" rx="7" ry="8" fill="url(#wallBalloon2)"/>
    <ellipse cx="30" cy="67" rx="7" ry="8" fill="url(#wallBalloon4)"/>
    <ellipse cx="45" cy="67" rx="7" ry="8" fill="url(#wallBalloon1)"/>
    <ellipse cx="60" cy="67" rx="7" ry="8" fill="url(#wallBalloon3)"/>
    <ellipse cx="75" cy="67" rx="7" ry="8" fill="url(#wallBalloon2)"/>
    <ellipse cx="90" cy="67" rx="7" ry="8" fill="url(#wallBalloon4)"/>
    <ellipse cx="105" cy="67" rx="7" ry="8" fill="url(#wallBalloon1)"/>
    <ellipse cx="120" cy="67" rx="7" ry="8" fill="url(#wallBalloon3)"/>
    
    {/* Row 6 - offset */}
    <ellipse cx="22" cy="80" rx="7" ry="8" fill="url(#wallBalloon1)"/>
    <ellipse cx="37" cy="80" rx="7" ry="8" fill="url(#wallBalloon3)"/>
    <ellipse cx="52" cy="80" rx="7" ry="8" fill="url(#wallBalloon4)"/>
    <ellipse cx="67" cy="80" rx="7" ry="8" fill="url(#wallBalloon2)"/>
    <ellipse cx="82" cy="80" rx="7" ry="8" fill="url(#wallBalloon1)"/>
    <ellipse cx="80" cy="77" rx="2" ry="2.5" fill="white" opacity="0.7"/>
    <ellipse cx="97" cy="80" rx="7" ry="8" fill="url(#wallBalloon3)"/>
    <ellipse cx="112" cy="80" rx="7" ry="8" fill="url(#wallBalloon4)"/>
  </svg>
);

// Balloon Bouquet - cluster with weight
const BalloonBouquet = ({ color }: { color: string }) => (
  <svg width="140" height="100" viewBox="0 0 140 100" className="drop-shadow-md">
    <defs>
      <radialGradient id="bouquetBalloon1" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor={color} stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#C2185B" stopOpacity="1"/>
      </radialGradient>
      <radialGradient id="bouquetBalloon2" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor="#FFD700" stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#FFA000" stopOpacity="1"/>
      </radialGradient>
      <radialGradient id="bouquetBalloon3" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor="#FF6B9D" stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#F06292" stopOpacity="1"/>
      </radialGradient>
    </defs>
    
    {/* Strings converging to weight */}
    <line x1="50" y1="25" x2="70" y2="85" stroke="#888" strokeWidth="1" opacity="0.5"/>
    <line x1="70" y1="18" x2="70" y2="85" stroke="#888" strokeWidth="1" opacity="0.5"/>
    <line x1="90" y1="25" x2="70" y2="85" stroke="#888" strokeWidth="1" opacity="0.5"/>
    <line x1="60" y1="35" x2="70" y2="85" stroke="#888" strokeWidth="1" opacity="0.5"/>
    <line x1="80" y1="35" x2="70" y2="85" stroke="#888" strokeWidth="1" opacity="0.5"/>
    
    {/* Weight base */}
    <rect x="60" y="85" width="20" height="12" fill="#555" rx="2"/>
    <rect x="62" y="83" width="16" height="4" fill="#666" rx="1"/>
    
    {/* Ribbon bow */}
    <ellipse cx="70" cy="80" rx="8" ry="3" fill="#E91E63" opacity="0.7"/>
    <path d="M 62 80 Q 58 75 62 73" fill="#C2185B"/>
    <path d="M 78 80 Q 82 75 78 73" fill="#C2185B"/>
    
    {/* Balloons - back layer */}
    <ellipse cx="60" cy="35" rx="9" ry="10" fill="url(#bouquetBalloon2)" opacity="0.85"/>
    <ellipse cx="80" cy="35" rx="9" ry="10" fill="url(#bouquetBalloon3)" opacity="0.85"/>
    
    {/* Front balloons */}
    <ellipse cx="50" cy="25" rx="11" ry="12" fill="url(#bouquetBalloon1)" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.15))"/>
    <ellipse cx="45" cy="19" rx="3.5" ry="4.5" fill="white" opacity="0.7"/>
    <ellipse cx="44" cy="17" rx="1.5" ry="2" fill="white" opacity="0.95"/>
    
    <ellipse cx="70" cy="18" rx="13" ry="14" fill="url(#bouquetBalloon2)" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.15))"/>
    <ellipse cx="65" cy="12" rx="4" ry="5" fill="white" opacity="0.75"/>
    <ellipse cx="64" cy="10" rx="1.5" ry="2.5" fill="white" opacity="0.95"/>
    
    <ellipse cx="90" cy="25" rx="11" ry="12" fill="url(#bouquetBalloon3)" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.15))"/>
    <ellipse cx="86" cy="19" rx="3.5" ry="4.5" fill="white" opacity="0.7"/>
    
    {/* Small accent balloon */}
    <ellipse cx="65" cy="30" rx="7" ry="8" fill="url(#bouquetBalloon1)" opacity="0.9"/>
    <ellipse cx="75" cy="30" rx="7" ry="8" fill="url(#bouquetBalloon3)" opacity="0.9"/>
  </svg>
);

// Balloon Mosaic - number made of small balloons
const BalloonMosaic = ({ color }: { color: string }) => (
  <svg width="140" height="100" viewBox="0 0 140 100" className="drop-shadow-md">
    <defs>
      <radialGradient id="mosaicBalloon1" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor={color} stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#1565C0" stopOpacity="1"/>
      </radialGradient>
      <radialGradient id="mosaicBalloon2" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor="#E91E63" stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#C2185B" stopOpacity="1"/>
      </radialGradient>
    </defs>
    
    {/* Number "2" formed by small balloons */}
    {/* Top curve */}
    <ellipse cx="50" cy="20" rx="5" ry="5.5" fill="url(#mosaicBalloon1)"/>
    <ellipse cx="60" cy="18" rx="5" ry="5.5" fill="url(#mosaicBalloon2)"/>
    <ellipse cx="70" cy="18" rx="5" ry="5.5" fill="url(#mosaicBalloon1)"/>
    <ellipse cx="80" cy="20" rx="5" ry="5.5" fill="url(#mosaicBalloon2)"/>
    
    {/* Right side going down */}
    <ellipse cx="85" cy="28" rx="5" ry="5.5" fill="url(#mosaicBalloon1)"/>
    <ellipse cx="88" cy="36" rx="5" ry="5.5" fill="url(#mosaicBalloon2)"/>
    <ellipse cx="87" cy="44" rx="5" ry="5.5" fill="url(#mosaicBalloon1)"/>
    
    {/* Diagonal */}
    <ellipse cx="80" cy="52" rx="5" ry="5.5" fill="url(#mosaicBalloon2)"/>
    <ellipse cx="72" cy="58" rx="5" ry="5.5" fill="url(#mosaicBalloon1)"/>
    <ellipse cx="64" cy="64" rx="5" ry="5.5" fill="url(#mosaicBalloon2)"/>
    <ellipse cx="56" cy="70" rx="5" ry="5.5" fill="url(#mosaicBalloon1)"/>
    
    {/* Bottom */}
    <ellipse cx="48" cy="75" rx="5" ry="5.5" fill="url(#mosaicBalloon2)"/>
    <ellipse cx="56" cy="78" rx="5" ry="5.5" fill="url(#mosaicBalloon1)"/>
    <ellipse cx="64" cy="80" rx="5" ry="5.5" fill="url(#mosaicBalloon2)"/>
    <ellipse cx="72" cy="80" rx="5" ry="5.5" fill="url(#mosaicBalloon1)"/>
    <ellipse cx="80" cy="78" rx="5" ry="5.5" fill="url(#mosaicBalloon2)"/>
    <ellipse cx="88" cy="75" rx="5" ry="5.5" fill="url(#mosaicBalloon1)"/>
    
    {/* Highlights on select balloons */}
    <ellipse cx="67" cy="16" rx="1.5" ry="2" fill="white" opacity="0.8"/>
    <ellipse cx="82" cy="18" rx="1.5" ry="2" fill="white" opacity="0.8"/>
    <ellipse cx="60" cy="76" rx="1.5" ry="2" fill="white" opacity="0.8"/>
  </svg>
);

// Balloon Hoop/Ring - circular decoration
const BalloonHoop = ({ color }: { color: string }) => (
  <svg width="140" height="100" viewBox="0 0 140 100" className="drop-shadow-md">
    <defs>
      <radialGradient id="hoopBalloon1" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor={color} stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#FFA000" stopOpacity="1"/>
      </radialGradient>
      <radialGradient id="hoopBalloon2" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor="#E91E63" stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#C2185B" stopOpacity="1"/>
      </radialGradient>
      <radialGradient id="hoopBalloon3" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor="#FFB6C1" stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#F8BBD0" stopOpacity="1"/>
      </radialGradient>
    </defs>
    
    {/* Gold hoop frame */}
    <circle cx="70" cy="50" r="35" stroke={color} strokeWidth="3" fill="none" opacity="0.5"/>
    <circle cx="70" cy="50" r="32" stroke="#FFA000" strokeWidth="1" fill="none" opacity="0.7"/>
    
    {/* Hanging string */}
    <line x1="70" y1="15" x2="70" y2="5" stroke="#888" strokeWidth="2"/>
    <circle cx="70" cy="5" r="3" fill="#888"/>
    
    {/* Balloons around the hoop - top */}
    <ellipse cx="70" cy="18" rx="8" ry="9" fill="url(#hoopBalloon2)" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.15))"/>
    <ellipse cx="67" cy="14" rx="2.5" ry="3" fill="white" opacity="0.7"/>
    
    {/* Top left */}
    <ellipse cx="48" cy="25" rx="7" ry="8" fill="url(#hoopBalloon1)"/>
    <ellipse cx="46" cy="22" rx="2" ry="2.5" fill="white" opacity="0.7"/>
    
    {/* Top right */}
    <ellipse cx="92" cy="25" rx="7" ry="8" fill="url(#hoopBalloon1)"/>
    
    {/* Left side */}
    <ellipse cx="38" cy="42" rx="7" ry="8" fill="url(#hoopBalloon3)"/>
    <ellipse cx="35" cy="55" rx="8" ry="9" fill="url(#hoopBalloon2)"/>
    
    {/* Right side */}
    <ellipse cx="102" cy="42" rx="7" ry="8" fill="url(#hoopBalloon3)"/>
    <ellipse cx="105" cy="55" rx="8" ry="9" fill="url(#hoopBalloon2)"/>
    
    {/* Bottom left */}
    <ellipse cx="48" cy="72" rx="7" ry="8" fill="url(#hoopBalloon1)"/>
    
    {/* Bottom right */}
    <ellipse cx="92" cy="72" rx="7" ry="8" fill="url(#hoopBalloon1)"/>
    
    {/* Bottom center - feature balloon */}
    <ellipse cx="70" cy="82" rx="9" ry="10" fill="url(#hoopBalloon2)" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.15))"/>
    <ellipse cx="67" cy="77" rx="3" ry="3.5" fill="white" opacity="0.7"/>
    
    {/* Flower accent in center */}
    <circle cx="70" cy="50" r="8" fill={color} opacity="0.3"/>
    <circle cx="65" cy="46" r="4" fill="#FFB6C1" opacity="0.7"/>
    <circle cx="75" cy="46" r="4" fill="#FFB6C1" opacity="0.7"/>
    <circle cx="65" cy="54" r="4" fill="#FFB6C1" opacity="0.7"/>
    <circle cx="75" cy="54" r="4" fill="#FFB6C1" opacity="0.7"/>
    <circle cx="70" cy="50" r="3" fill="#FFD700"/>
  </svg>
);

// Table Centerpiece - compact table decoration
const TableCenterpiece = ({ color }: { color: string }) => (
  <svg width="140" height="100" viewBox="0 0 140 100" className="drop-shadow-md">
    <defs>
      <radialGradient id="centerBalloon1" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor={color} stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#D84315" stopOpacity="1"/>
      </radialGradient>
      <radialGradient id="centerBalloon2" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor="#FFD700" stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#FFA000" stopOpacity="1"/>
      </radialGradient>
      <radialGradient id="centerBalloon3" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor="#E91E63" stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#C2185B" stopOpacity="1"/>
      </radialGradient>
    </defs>
    
    {/* Base weight/vase */}
    <ellipse cx="70" cy="92" rx="18" ry="6" fill="#888" opacity="0.5"/>
    <rect x="60" y="82" width="20" height="12" fill="#666" rx="2"/>
    <path d="M 62 82 L 60 88 L 80 88 L 78 82 Z" fill="#555"/>
    
    {/* Sticks/stems */}
    <line x1="55" y1="82" x2="55" y2="45" stroke="#888" strokeWidth="1.5" opacity="0.4"/>
    <line x1="70" y1="82" x2="70" y2="35" stroke="#888" strokeWidth="1.5" opacity="0.4"/>
    <line x1="85" y1="82" x2="85" y2="45" stroke="#888" strokeWidth="1.5" opacity="0.4"/>
    
    {/* Back layer balloons */}
    <ellipse cx="60" cy="50" rx="8" ry="9" fill="url(#centerBalloon2)" opacity="0.85"/>
    <ellipse cx="80" cy="50" rx="8" ry="9" fill="url(#centerBalloon3)" opacity="0.85"/>
    
    {/* Front balloons */}
    <ellipse cx="55" cy="40" rx="10" ry="11" fill="url(#centerBalloon1)" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.15))"/>
    <ellipse cx="51" cy="35" rx="3" ry="4" fill="white" opacity="0.7"/>
    
    <ellipse cx="70" cy="30" rx="12" ry="13" fill="url(#centerBalloon2)" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.15))"/>
    <ellipse cx="66" cy="24" rx="4" ry="5" fill="white" opacity="0.75"/>
    <ellipse cx="65" cy="22" rx="1.5" ry="2.5" fill="white" opacity="0.95"/>
    
    <ellipse cx="85" cy="40" rx="10" ry="11" fill="url(#centerBalloon3)" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.15))"/>
    <ellipse cx="82" cy="35" rx="3" ry="4" fill="white" opacity="0.7"/>
    
    {/* Decorative elements - stars/sparkles */}
    <text x="45" y="25" fontSize="12" fill="#FFD700" opacity="0.8">✨</text>
    <text x="90" y="35" fontSize="12" fill="#FFD700" opacity="0.8">✨</text>
    <text x="68" y="18" fontSize="10" fill="#FFD700" opacity="0.8">✨</text>
  </svg>
);

// Shimmer Wall - balloons with glitter backdrop
const ShimmerWall = ({ color }: { color: string }) => (
  <svg width="140" height="100" viewBox="0 0 140 100" className="drop-shadow-md">
    <defs>
      <radialGradient id="shimmerBalloon1" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor={color} stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#FFA000" stopOpacity="1"/>
      </radialGradient>
      <radialGradient id="shimmerBalloon2" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor="#FFD700" stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#F57C00" stopOpacity="1"/>
      </radialGradient>
      <linearGradient id="shimmerCurtain" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFD700" stopOpacity="0.3"/>
        <stop offset="50%" stopColor="#FFA000" stopOpacity="0.2"/>
        <stop offset="100%" stopColor="#FF6F00" stopOpacity="0.3"/>
      </linearGradient>
    </defs>
    
    {/* Shimmer/glitter backdrop */}
    <rect x="10" y="10" width="120" height="85" fill="url(#shimmerCurtain)"/>
    
    {/* Vertical shimmer lines */}
    <line x1="25" y1="10" x2="25" y2="95" stroke="#FFD700" strokeWidth="2" opacity="0.4"/>
    <line x1="45" y1="10" x2="45" y2="95" stroke="#FFA000" strokeWidth="2" opacity="0.3"/>
    <line x1="65" y1="10" x2="65" y2="95" stroke="#FFD700" strokeWidth="2" opacity="0.4"/>
    <line x1="85" y1="10" x2="85" y2="95" stroke="#FFA000" strokeWidth="2" opacity="0.3"/>
    <line x1="105" y1="10" x2="105" y2="95" stroke="#FFD700" strokeWidth="2" opacity="0.4"/>
    <line x1="125" y1="10" x2="125" y2="95" stroke="#FFA000" strokeWidth="2" opacity="0.3"/>
    
    {/* Sparkle effects */}
    <text x="20" y="25" fontSize="8" fill="#FFD700" opacity="0.9">✦</text>
    <text x="50" y="35" fontSize="10" fill="#FFF" opacity="0.8">✦</text>
    <text x="95" y="30" fontSize="8" fill="#FFD700" opacity="0.9">✦</text>
    <text x="115" y="45" fontSize="10" fill="#FFF" opacity="0.8">✦</text>
    <text x="30" y="65" fontSize="8" fill="#FFD700" opacity="0.9">✦</text>
    <text x="80" y="75" fontSize="10" fill="#FFF" opacity="0.8">✦</text>
    <text x="110" y="80" fontSize="8" fill="#FFD700" opacity="0.9">✦</text>
    
    {/* Balloons in front */}
    {/* Left cluster */}
    <ellipse cx="35" cy="50" rx="10" ry="11" fill="url(#shimmerBalloon1)" filter="drop-shadow(0 3px 6px rgba(0,0,0,0.2))"/>
    <ellipse cx="31" cy="44" rx="3.5" ry="4.5" fill="white" opacity="0.8"/>
    
    <ellipse cx="25" cy="65" rx="9" ry="10" fill="url(#shimmerBalloon2)" filter="drop-shadow(0 3px 6px rgba(0,0,0,0.2))"/>
    <ellipse cx="22" cy="60" rx="3" ry="4" fill="white" opacity="0.8"/>
    
    {/* Center cluster */}
    <ellipse cx="70" cy="40" rx="12" ry="13" fill="url(#shimmerBalloon1)" filter="drop-shadow(0 3px 6px rgba(0,0,0,0.2))"/>
    <ellipse cx="65" cy="33" rx="4" ry="5.5" fill="white" opacity="0.85"/>
    <ellipse cx="64" cy="31" rx="1.5" ry="2.5" fill="white" opacity="0.95"/>
    
    <ellipse cx="85" cy="55" rx="10" ry="11" fill="url(#shimmerBalloon2)" filter="drop-shadow(0 3px 6px rgba(0,0,0,0.2))"/>
    <ellipse cx="82" cy="50" rx="3" ry="4" fill="white" opacity="0.8"/>
    
    {/* Right cluster */}
    <ellipse cx="110" cy="50" rx="10" ry="11" fill="url(#shimmerBalloon1)" filter="drop-shadow(0 3px 6px rgba(0,0,0,0.2))"/>
    <ellipse cx="107" cy="45" rx="3" ry="4" fill="white" opacity="0.8"/>
    
    <ellipse cx="115" cy="68" rx="9" ry="10" fill="url(#shimmerBalloon2)" filter="drop-shadow(0 3px 6px rgba(0,0,0,0.2))"/>
  </svg>
);

const getIllustration = (icon: DecorationItem['icon'], color: string) => {
  switch (icon) {
    case 'balloon-wall':
      return <BalloonWall color={color} />;
    case 'balloon-bouquet':
      return <BalloonBouquet color={color} />;
    case 'balloon-mosaic':
      return <BalloonMosaic color={color} />;
    case 'balloon-hoop':
      return <BalloonHoop color={color} />;
    case 'table-centerpiece':
      return <TableCenterpiece color={color} />;
    case 'shimmer-wall':
      return <ShimmerWall color={color} />;
  }
};

export function BalloonDecorationsAdvancedTable() {
  return (
    <div className="my-12 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 p-8 rounded-2xl">
      <div className="flex items-center justify-center gap-3 mb-4">
        <Sparkles className="w-8 h-8 text-[#E91E63]" />
        <h3 className="text-2xl font-bold text-center text-gray-900">
          🎨 Co můžete vytvořit
        </h3>
      </div>
      
      <p className="text-center text-gray-700 mb-8 max-w-2xl mx-auto">
        Pokročilé balónkové dekorace pro nezapomenutelné oslavy
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {decorations.map((decoration, index) => (
          <div 
            key={index}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-1"
          >
            {/* Illustration */}
            <div className="bg-gray-50 p-6 flex items-center justify-center min-h-[120px]">
              {getIllustration(decoration.icon, decoration.color)}
            </div>
            
            {/* Content */}
            <div className="p-6">
              {/* Title */}
              <div className="flex items-center gap-2 mb-3">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: decoration.color }}
                />
                <h4 className="text-xl font-bold text-gray-900">
                  {decoration.name}
                </h4>
              </div>
              
              {/* Description */}
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                {decoration.description}
              </p>
              
              {/* Suitable for */}
              <div className="border-t pt-4">
                <h5 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <span>📍</span>
                  Kam se hodí:
                </h5>
                <div className="flex flex-wrap gap-2">
                  {decoration.suitableFor.map((place, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-3 py-1 rounded-full"
                      style={{ 
                        backgroundColor: `${decoration.color}15`,
                        color: decoration.color,
                        border: `1px solid ${decoration.color}30`
                      }}
                    >
                      {place}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Footer accent */}
            <div 
              className="h-1"
              style={{ backgroundColor: decoration.color }}
            />
          </div>
        ))}
      </div>

      {/* Info box */}
      <div className="mt-8 bg-gradient-to-r from-purple-100 to-pink-100 border-l-4 border-[#E91E63] p-6 rounded-lg">
        <div className="flex items-start gap-4">
          <Sparkles className="w-6 h-6 text-[#E91E63] flex-shrink-0 mt-1" />
          <div>
            <h5 className="font-bold text-gray-900 mb-2 text-lg">💡 Profesionální tip!</h5>
            <p className="text-gray-800 mb-2">
              Pro nejlepší výsledek kombinujte různé typy dekorací. Například <strong>balónková stěna</strong> na pozadí 
              s <strong>balónkovou kyticí</strong> u vchodu a <strong>stolní centerpiece</strong> na každém stole vytvoří komplexní zážitek.
            </p>
            <p className="text-gray-800">
              <strong>Doporučení:</strong> Pokud chcete efektní výsledek bez starostí, <strong>oslovte naše dekoratérky</strong>, 
              které vám vytvoří profesionální instalaci na míru podle vašich představ!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
