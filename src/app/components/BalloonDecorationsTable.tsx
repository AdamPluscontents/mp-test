import { Sparkles } from 'lucide-react';

interface DecorationItem {
  name: string;
  description: string;
  suitableFor: string[];
  icon: 'regular-garland' | 'organic-garland' | 'shapes' | 'letters' | 'arch' | 'columns';
  color: string;
}

const decorations: DecorationItem[] = [
  {
    name: 'Pravidelné girlandy',
    description: 'Klasická girlanda s balónky stejné velikosti pravidelně uspořádanými. Elegantní a symetrická dekorace.',
    suitableFor: ['Svatby', 'Firemní akce', 'Elegantní oslavy', 'Slavnostní večery'],
    icon: 'regular-garland',
    color: '#E91E63'
  },
  {
    name: 'Organické girlandy',
    description: 'Moderní girlanda s balónky různých velikostí v nepravidelném uspořádání. Vytváří přirozený, živý efekt.',
    suitableFor: ['Narozeniny', 'Baby shower', 'Moderní svatby', 'Instagram pozadí'],
    icon: 'organic-garland',
    color: '#9C27B0'
  },
  {
    name: 'Tvary na konstrukci',
    description: 'Balónky vytváří konkrétní tvary jako srdce, hvězdy nebo květiny upevněné na drátěnou konstrukci.',
    suitableFor: ['Valentýn', 'Svatby', 'Tematické party', 'Obchody a výstavy'],
    icon: 'shapes',
    color: '#FF5722'
  },
  {
    name: 'Písmena a číslice',
    description: 'Foliové nebo balónkové písmena a čísla tvořící nápisy, jména nebo věk oslavence.',
    suitableFor: ['Narozeniny', 'Výročí', 'Promoce', 'Novoroční party'],
    icon: 'letters',
    color: '#2196F3'
  },
  {
    name: 'Balónkové brány',
    description: 'Impozantní oblouk z balónků vytváří efektní vstupní bránu nebo pozadí pro focení.',
    suitableFor: ['Svatby', 'Velké oslavy', 'Firemní eventy', 'Zahradní party'],
    icon: 'arch',
    color: '#4CAF50'
  },
  {
    name: 'Balónkové sloupy',
    description: 'Vysoké sloupy z balónků ohraničují prostor nebo označují důležitá místa.',
    suitableFor: ['Vchody', 'Rauty', 'Fotokoutky', 'Vyznačení cesty'],
    icon: 'columns',
    color: '#FF9800'
  }
];

// Regular garland - uniform balloons in a line
const RegularGarland = ({ color }: { color: string }) => (
  <svg width="140" height="80" viewBox="0 0 140 80" className="drop-shadow-md">
    <defs>
      <radialGradient id="balloonGrad1" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.8"/>
        <stop offset="50%" stopColor={color} stopOpacity="0.9"/>
        <stop offset="100%" stopColor={color} stopOpacity="1"/>
      </radialGradient>
      <radialGradient id="balloonGrad2" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.8"/>
        <stop offset="50%" stopColor="#2196F3" stopOpacity="0.9"/>
        <stop offset="100%" stopColor="#1976D2" stopOpacity="1"/>
      </radialGradient>
      <radialGradient id="balloonGrad3" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.8"/>
        <stop offset="50%" stopColor="#FFD700" stopOpacity="0.9"/>
        <stop offset="100%" stopColor="#FFA000" stopOpacity="1"/>
      </radialGradient>
    </defs>
    
    {/* String with curve */}
    <path d="M 5 42 Q 20 38 35 42 Q 50 46 70 42 Q 85 38 105 42 Q 120 46 135 42" 
          stroke="#888" strokeWidth="1.5" fill="none" opacity="0.7"/>
    
    {/* Uniform balloons with realistic details */}
    {[
      { x: 20, color: 'url(#balloonGrad1)', tieColor: '#C2185B' },
      { x: 50, color: 'url(#balloonGrad2)', tieColor: '#1565C0' },
      { x: 80, color: 'url(#balloonGrad3)', tieColor: '#F57C00' },
      { x: 110, color: 'url(#balloonGrad1)', tieColor: '#C2185B' }
    ].map((balloon, i) => (
      <g key={i}>
        {/* String from garland to balloon */}
        <path d={`M ${balloon.x} 42 Q ${balloon.x-2} 32 ${balloon.x} 28`} 
              stroke="#888" strokeWidth="1" fill="none" opacity="0.6"/>
        
        {/* Balloon body */}
        <ellipse cx={balloon.x} cy="18" rx="10" ry="12" 
                 fill={balloon.color} 
                 filter="drop-shadow(0 2px 4px rgba(0,0,0,0.2))"/>
        
        {/* Highlight */}
        <ellipse cx={balloon.x - 3} cy="13" rx="3.5" ry="5" 
                 fill="white" opacity="0.6"/>
        <ellipse cx={balloon.x - 2} cy="11" rx="1.5" ry="2" 
                 fill="white" opacity="0.9"/>
        
        {/* Tie/knot */}
        <ellipse cx={balloon.x} cy="28" rx="2" ry="2.5" fill={balloon.tieColor}/>
        <path d={`M ${balloon.x} 30 Q ${balloon.x-1} 32 ${balloon.x} 34`} 
              stroke={balloon.tieColor} strokeWidth="1.5" fill="none"/>
      </g>
    ))}
  </svg>
);

// Organic garland - various sizes
const OrganicGarland = ({ color }: { color: string }) => (
  <svg width="140" height="90" viewBox="0 0 140 90" className="drop-shadow-md">
    <defs>
      <radialGradient id="orgBalloon1" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor={color} stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#C2185B" stopOpacity="1"/>
      </radialGradient>
      <radialGradient id="orgBalloon2" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor="#2196F3" stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#1565C0" stopOpacity="1"/>
      </radialGradient>
      <radialGradient id="orgBalloon3" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor="#FFD700" stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#FFA000" stopOpacity="1"/>
      </radialGradient>
      <radialGradient id="orgBalloon4" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor="#FF5722" stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#D84315" stopOpacity="1"/>
      </radialGradient>
      <radialGradient id="orgBalloon5" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor="#4CAF50" stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#2E7D32" stopOpacity="1"/>
      </radialGradient>
      <radialGradient id="orgBalloon6" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor="#9C27B0" stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#6A1B9A" stopOpacity="1"/>
      </radialGradient>
    </defs>
    
    {/* Back layer - smaller balloons */}
    <ellipse cx="25" cy="55" rx="7" ry="8" fill="url(#orgBalloon3)" opacity="0.7"/>
    <ellipse cx="23" cy="51" rx="2" ry="2.5" fill="white" opacity="0.6"/>
    
    <ellipse cx="70" cy="60" rx="6" ry="7" fill="url(#orgBalloon4)" opacity="0.7"/>
    
    <ellipse cx="115" cy="52" rx="7" ry="8" fill="url(#orgBalloon2)" opacity="0.7"/>
    
    {/* Middle layer - medium balloons */}
    <ellipse cx="18" cy="35" rx="10" ry="11" fill="url(#orgBalloon2)"/>
    <ellipse cx="14" cy="30" rx="3" ry="4" fill="white" opacity="0.7"/>
    
    <ellipse cx="50" cy="48" rx="8" ry="9" fill="url(#orgBalloon5)"/>
    <ellipse cx="47" cy="44" rx="2.5" ry="3" fill="white" opacity="0.7"/>
    
    <ellipse cx="95" cy="52" rx="9" ry="10" fill="url(#orgBalloon3)"/>
    <ellipse cx="92" cy="47" rx="2.5" ry="3.5" fill="white" opacity="0.7"/>
    
    <ellipse cx="130" cy="38" rx="8" ry="9" fill="url(#orgBalloon4)"/>
    <ellipse cx="127" cy="34" rx="2" ry="3" fill="white" opacity="0.7"/>
    
    {/* Front layer - large feature balloons */}
    <ellipse cx="40" cy="25" rx="14" ry="16" fill="url(#orgBalloon1)" filter="drop-shadow(0 2px 6px rgba(0,0,0,0.15))"/>
    <ellipse cx="34" cy="18" rx="4.5" ry="6" fill="white" opacity="0.75"/>
    <ellipse cx="33" cy="15" rx="2" ry="3" fill="white" opacity="0.95"/>
    
    <ellipse cx="72" cy="30" rx="12" ry="14" fill="url(#orgBalloon6)" filter="drop-shadow(0 2px 6px rgba(0,0,0,0.15))"/>
    <ellipse cx="67" cy="23" rx="4" ry="5" fill="white" opacity="0.75"/>
    <ellipse cx="66" cy="21" rx="1.5" ry="2.5" fill="white" opacity="0.95"/>
    
    <ellipse cx="108" cy="28" rx="13" ry="15" fill="url(#orgBalloon2)" filter="drop-shadow(0 2px 6px rgba(0,0,0,0.15))"/>
    <ellipse cx="103" cy="21" rx="4" ry="5.5" fill="white" opacity="0.75"/>
    <ellipse cx="102" cy="18" rx="1.5" ry="2.5" fill="white" opacity="0.95"/>
    
    {/* Additional small accents */}
    <ellipse cx="60" cy="18" rx="6" ry="7" fill="url(#orgBalloon3)"/>
    <ellipse cx="57" cy="15" rx="2" ry="2.5" fill="white" opacity="0.7"/>
    
    <ellipse cx="85" cy="45" rx="7" ry="8" fill="url(#orgBalloon1)"/>
    <ellipse cx="82" cy="41" rx="2" ry="3" fill="white" opacity="0.7"/>
  </svg>
);

// Heart shape on frame
const ShapeConstruction = ({ color }: { color: string }) => (
  <svg width="140" height="100" viewBox="0 0 140 100" className="drop-shadow-md">
    <defs>
      <radialGradient id="heartBalloon1" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor={color} stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#C2185B" stopOpacity="1"/>
      </radialGradient>
      <radialGradient id="heartBalloon2" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor="#FF5722" stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#D84315" stopOpacity="1"/>
      </radialGradient>
    </defs>
    
    {/* Wire frame outline (subtle) */}
    <path d="M 70 30 Q 55 15 40 20 Q 25 25 30 40 Q 35 55 70 85 Q 105 55 110 40 Q 115 25 100 20 Q 85 15 70 30" 
          stroke="#999" strokeWidth="1.5" fill="none" strokeDasharray="3,3" opacity="0.4"/>
    
    {/* More densely packed balloons forming heart shape */}
    {/* Top left curve - outer */}
    <ellipse cx="38" cy="25" rx="6" ry="7" fill="url(#heartBalloon1)" opacity="0.9"/>
    <ellipse cx="36" cy="22" rx="2" ry="2.5" fill="white" opacity="0.6"/>
    
    <ellipse cx="45" cy="20" rx="6" ry="7" fill="url(#heartBalloon2)" opacity="0.9"/>
    <ellipse cx="51" cy="18" rx="6" ry="7" fill="url(#heartBalloon1)" opacity="0.9"/>
    <ellipse cx="58" cy="18" rx="5" ry="6" fill="url(#heartBalloon2)" opacity="0.85"/>
    
    {/* Top center */}
    <ellipse cx="63" cy="20" rx="4" ry="5" fill="url(#heartBalloon1)" opacity="0.85"/>
    <ellipse cx="70" cy="28" rx="5" ry="6" fill="url(#heartBalloon2)" opacity="0.85"/>
    <ellipse cx="77" cy="20" rx="4" ry="5" fill="url(#heartBalloon1)" opacity="0.85"/>
    
    {/* Top right curve */}
    <ellipse cx="82" cy="18" rx="5" ry="6" fill="url(#heartBalloon2)" opacity="0.85"/>
    <ellipse cx="89" cy="18" rx="6" ry="7" fill="url(#heartBalloon1)" opacity="0.9"/>
    <ellipse cx="95" cy="20" rx="6" ry="7" fill="url(#heartBalloon2)" opacity="0.9"/>
    <ellipse cx="102" cy="25" rx="6" ry="7" fill="url(#heartBalloon1)" opacity="0.9"/>
    <ellipse cx="100" cy="22" rx="2" ry="2.5" fill="white" opacity="0.6"/>
    
    {/* Left side - descending */}
    <ellipse cx="33" cy="32" rx="6" ry="7" fill="url(#heartBalloon2)" opacity="0.9"/>
    <ellipse cx="34" cy="39" rx="6" ry="7" fill="url(#heartBalloon1)" opacity="0.9"/>
    <ellipse cx="37" cy="46" rx="6" ry="7" fill="url(#heartBalloon2)" opacity="0.9"/>
    <ellipse cx="42" cy="53" rx="5" ry="6" fill="url(#heartBalloon1)" opacity="0.85"/>
    
    {/* Right side - descending */}
    <ellipse cx="107" cy="32" rx="6" ry="7" fill="url(#heartBalloon2)" opacity="0.9"/>
    <ellipse cx="106" cy="39" rx="6" ry="7" fill="url(#heartBalloon1)" opacity="0.9"/>
    <ellipse cx="103" cy="46" rx="6" ry="7" fill="url(#heartBalloon2)" opacity="0.9"/>
    <ellipse cx="98" cy="53" rx="5" ry="6" fill="url(#heartBalloon1)" opacity="0.85"/>
    
    {/* Bottom filling - left side of point */}
    <ellipse cx="48" cy="60" rx="6" ry="7" fill="url(#heartBalloon2)" opacity="0.9"/>
    <ellipse cx="55" cy="66" rx="6" ry="7" fill="url(#heartBalloon1)" opacity="0.9"/>
    <ellipse cx="53" cy="63" rx="2" ry="2.5" fill="white" opacity="0.6"/>
    <ellipse cx="62" cy="72" rx="5" ry="6" fill="url(#heartBalloon2)" opacity="0.85"/>
    
    {/* Bottom center point */}
    <ellipse cx="70" cy="77" rx="6" ry="7" fill="url(#heartBalloon1)" opacity="0.95" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.2))"/>
    <ellipse cx="67" cy="73" rx="2.5" ry="3" fill="white" opacity="0.7"/>
    
    {/* Bottom filling - right side of point */}
    <ellipse cx="78" cy="72" rx="5" ry="6" fill="url(#heartBalloon2)" opacity="0.85"/>
    <ellipse cx="85" cy="66" rx="6" ry="7" fill="url(#heartBalloon1)" opacity="0.9"/>
    <ellipse cx="92" cy="60" rx="6" ry="7" fill="url(#heartBalloon2)" opacity="0.9"/>
  </svg>
);

// Foil number balloons
const LettersNumbers = ({ color }: { color: string }) => (
  <svg width="140" height="100" viewBox="0 0 140 100" className="drop-shadow-md">
    <defs>
      <linearGradient id="foilGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor={color} stopOpacity="0.7"/>
        <stop offset="50%" stopColor="#fff" stopOpacity="0.3"/>
        <stop offset="100%" stopColor={color} stopOpacity="0.7"/>
      </linearGradient>
    </defs>
    
    {/* Number 2 */}
    <path d="M 25 25 L 35 25 Q 45 25 45 35 Q 45 40 40 45 L 25 60 L 45 60 L 45 65 L 20 65 L 20 58 L 38 42 Q 40 40 40 35 Q 40 30 35 30 L 25 30 Z"
          fill="url(#foilGrad)" stroke={color} strokeWidth="2"/>
    <ellipse cx="33" cy="35" rx="3" ry="8" fill="white" opacity="0.3"/>
    
    {/* Number 5 */}
    <path d="M 65 25 L 85 25 L 85 30 L 70 30 L 70 42 L 82 42 Q 90 42 90 50 Q 90 58 82 58 L 70 58 L 70 53 L 80 53 Q 85 53 85 50 Q 85 47 80 47 L 65 47 Z"
          fill="url(#foilGrad)" stroke={color} strokeWidth="2"/>
    <ellipse cx="77" cy="48" rx="3" ry="6" fill="white" opacity="0.3"/>
    
    {/* Letter A */}
    <path d="M 105 65 L 110 45 L 120 45 L 125 65 L 120 65 L 118 57 L 107 57 L 105 65 Z M 108 52 L 117 52 L 112.5 35 Z"
          fill="url(#foilGrad)" stroke={color} strokeWidth="2"/>
    <ellipse cx="112" cy="48" rx="2" ry="5" fill="white" opacity="0.3"/>
    
    {/* Strings */}
    <line x1="32" y1="68" x2="32" y2="85" stroke="#666" strokeWidth="1.5"/>
    <line x1="75" y1="62" x2="75" y2="85" stroke="#666" strokeWidth="1.5"/>
    <line x1="112" y1="68" x2="112" y2="85" stroke="#666" strokeWidth="1.5"/>
  </svg>
);

// Balloon arch
const BalloonArch = ({ color }: { color: string }) => (
  <svg width="140" height="100" viewBox="0 0 140 100" className="drop-shadow-md">
    <defs>
      <radialGradient id="archBalloon1" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor={color} stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#2E7D32" stopOpacity="1"/>
      </radialGradient>
      <radialGradient id="archBalloon2" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor="#2196F3" stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#1565C0" stopOpacity="1"/>
      </radialGradient>
      <radialGradient id="archBalloon3" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor="#FFD700" stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#FFA000" stopOpacity="1"/>
      </radialGradient>
      <radialGradient id="archBalloon4" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor="#FF5722" stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#D84315" stopOpacity="1"/>
      </radialGradient>
      <radialGradient id="archBalloon5" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor="#E91E63" stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#C2185B" stopOpacity="1"/>
      </radialGradient>
    </defs>
    
    {/* Base stands with weight */}
    <rect x="8" y="90" width="24" height="8" fill="#555" rx="2"/>
    <rect x="12" y="88" width="16" height="4" fill="#666" rx="1"/>
    
    <rect x="108" y="90" width="24" height="8" fill="#555" rx="2"/>
    <rect x="112" y="88" width="16" height="4" fill="#666" rx="1"/>
    
    {/* Support poles (subtle) */}
    <line x1="20" y1="88" x2="20" y2="80" stroke="#777" strokeWidth="2" opacity="0.4"/>
    <line x1="120" y1="88" x2="120" y2="80" stroke="#777" strokeWidth="2" opacity="0.4"/>
    
    {/* Left base - multiple layers */}
    <ellipse cx="18" cy="85" rx="6" ry="7" fill="url(#archBalloon1)"/>
    <ellipse cx="16" cy="82" rx="2" ry="2.5" fill="white" opacity="0.6"/>
    
    <ellipse cx="24" cy="83" rx="6" ry="7" fill="url(#archBalloon2)"/>
    <ellipse cx="20" cy="75" rx="7" ry="8" fill="url(#archBalloon3)"/>
    <ellipse cx="26" cy="72" rx="6" ry="7" fill="url(#archBalloon4)"/>
    <ellipse cx="23" cy="65" rx="7" ry="8" fill="url(#archBalloon1)"/>
    
    {/* Left ascent */}
    <ellipse cx="27" cy="57" rx="7" ry="8" fill="url(#archBalloon2)"/>
    <ellipse cx="25" cy="54" rx="2" ry="3" fill="white" opacity="0.6"/>
    
    <ellipse cx="32" cy="49" rx="6" ry="7" fill="url(#archBalloon3)"/>
    <ellipse cx="36" cy="42" rx="7" ry="8" fill="url(#archBalloon4)"/>
    <ellipse cx="42" cy="35" rx="7" ry="8" fill="url(#archBalloon1)"/>
    
    {/* Left top curve */}
    <ellipse cx="48" cy="29" rx="7" ry="8" fill="url(#archBalloon2)"/>
    <ellipse cx="55" cy="24" rx="7" ry="8" fill="url(#archBalloon3)"/>
    <ellipse cx="62" cy="21" rx="6" ry="7" fill="url(#archBalloon4)"/>
    
    {/* Top center - feature balloons */}
    <ellipse cx="70" cy="18" rx="9" ry="10" fill="url(#archBalloon5)" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.15))"/>
    <ellipse cx="66" cy="13" rx="3" ry="4" fill="white" opacity="0.7"/>
    
    {/* Right top curve */}
    <ellipse cx="78" cy="21" rx="6" ry="7" fill="url(#archBalloon4)"/>
    <ellipse cx="85" cy="24" rx="7" ry="8" fill="url(#archBalloon3)"/>
    <ellipse cx="92" cy="29" rx="7" ry="8" fill="url(#archBalloon2)"/>
    
    {/* Right descent */}
    <ellipse cx="98" cy="35" rx="7" ry="8" fill="url(#archBalloon1)"/>
    <ellipse cx="104" cy="42" rx="7" ry="8" fill="url(#archBalloon4)"/>
    <ellipse cx="108" cy="49" rx="6" ry="7" fill="url(#archBalloon3)"/>
    <ellipse cx="113" cy="57" rx="7" ry="8" fill="url(#archBalloon2)"/>
    <ellipse cx="111" cy="54" rx="2" ry="3" fill="white" opacity="0.6"/>
    
    {/* Right base - multiple layers */}
    <ellipse cx="117" cy="65" rx="7" ry="8" fill="url(#archBalloon1)"/>
    <ellipse cx="114" cy="72" rx="6" ry="7" fill="url(#archBalloon4)"/>
    <ellipse cx="120" cy="75" rx="7" ry="8" fill="url(#archBalloon3)"/>
    <ellipse cx="116" cy="83" rx="6" ry="7" fill="url(#archBalloon2)"/>
    
    <ellipse cx="122" cy="85" rx="6" ry="7" fill="url(#archBalloon1)"/>
    <ellipse cx="120" cy="82" rx="2" ry="2.5" fill="white" opacity="0.6"/>
  </svg>
);

// Balloon columns
const BalloonColumns = ({ color }: { color: string }) => (
  <svg width="140" height="100" viewBox="0 0 140 100" className="drop-shadow-md">
    <defs>
      <radialGradient id="colBalloon1" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor={color} stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#E65100" stopOpacity="1"/>
      </radialGradient>
      <radialGradient id="colBalloon2" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor="#2196F3" stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#1565C0" stopOpacity="1"/>
      </radialGradient>
      <radialGradient id="colBalloon3" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor="#FFD700" stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#FFA000" stopOpacity="1"/>
      </radialGradient>
      <radialGradient id="colBalloon4" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9"/>
        <stop offset="60%" stopColor="#FF5722" stopOpacity="0.95"/>
        <stop offset="100%" stopColor="#D84315" stopOpacity="1"/>
      </radialGradient>
    </defs>
    
    {/* Left column */}
    <g>
      {/* Base with weight */}
      <rect x="18" y="88" width="24" height="10" fill="#555" rx="2"/>
      <rect x="22" y="86" width="16" height="4" fill="#666" rx="1"/>
      
      {/* Support pole */}
      <rect x="29" y="80" width="2" height="8" fill="#777" opacity="0.4"/>
      
      {/* Stacked balloons with spacing */}
      <ellipse cx="30" cy="80" rx="7" ry="8" fill="url(#colBalloon1)"/>
      <ellipse cx="28" cy="77" rx="2" ry="2.5" fill="white" opacity="0.6"/>
      
      <ellipse cx="30" cy="70" rx="7" ry="8" fill="url(#colBalloon2)"/>
      <ellipse cx="30" cy="60" rx="8" ry="9" fill="url(#colBalloon3)"/>
      <ellipse cx="27" cy="56" rx="2.5" ry="3" fill="white" opacity="0.6"/>
      
      <ellipse cx="30" cy="49" rx="7" ry="8" fill="url(#colBalloon1)"/>
      <ellipse cx="30" cy="39" rx="8" ry="9" fill="url(#colBalloon4)"/>
      <ellipse cx="30" cy="28" rx="7" ry="8" fill="url(#colBalloon2)"/>
      
      {/* Top accent balloon */}
      <ellipse cx="30" cy="18" rx="8" ry="9" fill="url(#colBalloon3)" filter="drop-shadow(0 2px 3px rgba(0,0,0,0.15))"/>
      <ellipse cx="27" cy="14" rx="3" ry="3.5" fill="white" opacity="0.7"/>
    </g>
    
    {/* Right column */}
    <g>
      {/* Base with weight */}
      <rect x="98" y="88" width="24" height="10" fill="#555" rx="2"/>
      <rect x="102" y="86" width="16" height="4" fill="#666" rx="1"/>
      
      {/* Support pole */}
      <rect x="109" y="80" width="2" height="8" fill="#777" opacity="0.4"/>
      
      {/* Stacked balloons with spacing */}
      <ellipse cx="110" cy="80" rx="7" ry="8" fill="url(#colBalloon1)"/>
      <ellipse cx="108" cy="77" rx="2" ry="2.5" fill="white" opacity="0.6"/>
      
      <ellipse cx="110" cy="70" rx="7" ry="8" fill="url(#colBalloon3)"/>
      <ellipse cx="110" cy="60" rx="8" ry="9" fill="url(#colBalloon2)"/>
      <ellipse cx="107" cy="56" rx="2.5" ry="3" fill="white" opacity="0.6"/>
      
      <ellipse cx="110" cy="49" rx="7" ry="8" fill="url(#colBalloon1)"/>
      <ellipse cx="110" cy="39" rx="8" ry="9" fill="url(#colBalloon4)"/>
      <ellipse cx="110" cy="28" rx="7" ry="8" fill="url(#colBalloon3)"/>
      
      {/* Top accent balloon */}
      <ellipse cx="110" cy="18" rx="8" ry="9" fill="url(#colBalloon2)" filter="drop-shadow(0 2px 3px rgba(0,0,0,0.15))"/>
      <ellipse cx="107" cy="14" rx="3" ry="3.5" fill="white" opacity="0.7"/>
    </g>
    
    {/* Connecting garland/ribbon */}
    <path d="M 38 22 Q 50 18 70 20 Q 90 18 102 22" stroke="#E91E63" strokeWidth="2" fill="none" opacity="0.6"/>
    <path d="M 38 24 Q 50 20 70 22 Q 90 20 102 24" stroke="#FFD700" strokeWidth="1.5" fill="none" opacity="0.5"/>
  </svg>
);

const getIllustration = (icon: DecorationItem['icon'], color: string) => {
  switch (icon) {
    case 'regular-garland':
      return <RegularGarland color={color} />;
    case 'organic-garland':
      return <OrganicGarland color={color} />;
    case 'shapes':
      return <ShapeConstruction color={color} />;
    case 'letters':
      return <LettersNumbers color={color} />;
    case 'arch':
      return <BalloonArch color={color} />;
    case 'columns':
      return <BalloonColumns color={color} />;
  }
};

export function BalloonDecorationsTable() {
  return (
    <div className="my-12 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 p-8 rounded-2xl">
      <div className="flex items-center justify-center gap-3 mb-4">
        <Sparkles className="w-8 h-8 text-[#E91E63]" />
        <h3 className="text-2xl font-bold text-center text-gray-900">
          🎨 Co můžete vytvořit
        </h3>
      </div>
      
      <p className="text-center text-gray-700 mb-8 max-w-2xl mx-auto">
        Základní dekorace z balónků pro každou příležitost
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
            <h5 className="font-bold text-gray-900 mb-2 text-lg">💡 Kombinujte a tvořte!</h5>
            <p className="text-gray-800 mb-2">
              Jednotlivé typy dekorací můžete krásně kombinovat. Například <strong>balónková brána</strong> u vchodu 
              s <strong>organickou girlandou</strong> na pozadí a <strong>písmeny</strong> s věkem oslavence vytvoří dokonalou scénu.
            </p>
            <p className="text-gray-800">
              <strong>Tip:</strong> U každé dekorace záleží na barevné kombinaci - zvolte 2-3 hlavní barvy 
              a držte se jich napříč všemi dekoracemi pro jednotný vzhled.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}