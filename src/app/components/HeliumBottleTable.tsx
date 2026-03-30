import { Package } from 'lucide-react';

interface BalloonCapacity {
  type: string;
  size: string;
  quantity: string;
  icon: 'latex-small' | 'latex-medium' | 'latex-large' | 'foil-star' | 'foil-number';
}

interface BottleData {
  volume: string;
  name: string;
  capacities: BalloonCapacity[];
  color: string;
}

const bottleData: BottleData[] = [
  {
    volume: '140 l',
    name: '20 balónků',
    color: '#4CAF50',
    capacities: [
      { type: 'Latexový', size: '23 cm', quantity: '18-22 ks', icon: 'latex-small' },
      { type: 'Latexový', size: '25 cm', quantity: '14-18 ks', icon: 'latex-small' },
      { type: 'Latexový', size: '28 cm', quantity: '9-11 ks', icon: 'latex-medium' },
      { type: 'Latexový', size: '30 cm', quantity: '8-9 ks', icon: 'latex-medium' },
      { type: 'Foliový', size: '45 cm', quantity: '9 ks', icon: 'foil-star' },
      { type: 'Foliová číslice', size: '100 cm', quantity: '2 ks', icon: 'foil-number' },
    ]
  },
  {
    volume: '250 l',
    name: '30 balónků',
    color: '#2196F3',
    capacities: [
      { type: 'Latexový', size: '23 cm', quantity: '28-32 ks', icon: 'latex-small' },
      { type: 'Latexový', size: '25 cm', quantity: '19-21 ks', icon: 'latex-small' },
      { type: 'Latexový', size: '30 cm', quantity: '15-17 ks', icon: 'latex-medium' },
      { type: 'Foliová číslice', size: '66 cm', quantity: '6-7 ks', icon: 'foil-number' },
      { type: 'Foliová číslice', size: '100 cm', quantity: '4-5 ks', icon: 'foil-number' },
    ]
  },
  {
    volume: '420 l',
    name: '50 balónků',
    color: '#9C27B0',
    capacities: [
      { type: 'Latexový', size: '23 cm', quantity: '48-52 ks', icon: 'latex-small' },
      { type: 'Latexový', size: '25 cm', quantity: '38-42 ks', icon: 'latex-medium' },
      { type: 'Latexový', size: '30 cm', quantity: '20-23 ks', icon: 'latex-large' },
      { type: 'Foliová číslice', size: '66 cm', quantity: '12-13 ks', icon: 'foil-number' },
      { type: 'Foliová číslice', size: '100 cm', quantity: '9-10 ks', icon: 'foil-number' },
    ]
  }
];

// Helium bottle SVG
const HeliumBottle = ({ color, size }: { color: string; size: 'small' | 'medium' | 'large' }) => {
  const heights = { small: 80, medium: 100, large: 120 };
  const height = heights[size];
  const width = height * 0.35;

  return (
    <svg width={width} height={height} viewBox="0 0 35 120" className="drop-shadow-lg">
      <defs>
        <linearGradient id={`bottleGradient-${size}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={color} stopOpacity="0.7" />
          <stop offset="50%" stopColor={color} stopOpacity="1" />
          <stop offset="100%" stopColor={color} stopOpacity="0.7" />
        </linearGradient>
      </defs>
      
      {/* Bottle cap */}
      <rect x="10" y="5" width="15" height="8" rx="2" fill="#333" />
      <circle cx="17.5" cy="9" r="2" fill="#666" />
      
      {/* Valve */}
      <rect x="15" y="13" width="5" height="5" fill="#555" />
      
      {/* Main bottle body */}
      <rect 
        x="5" 
        y="18" 
        width="25" 
        height={height - 28} 
        rx="3" 
        fill={`url(#bottleGradient-${size})`}
        stroke="#333"
        strokeWidth="1.5"
      />
      
      {/* Shine effect */}
      <rect 
        x="8" 
        y="22" 
        width="4" 
        height={height - 36} 
        rx="2" 
        fill="white"
        opacity="0.3"
      />
      
      {/* Warning label */}
      <rect x="10" y={height / 2 - 5} width="15" height="10" fill="white" opacity="0.8" />
      <text 
        x="17.5" 
        y={height / 2 + 1} 
        fontSize="6" 
        fontWeight="bold" 
        fill="#333" 
        textAnchor="middle"
      >
        He
      </text>
      
      {/* Base */}
      <ellipse cx="17.5" cy={height - 5} rx="12" ry="3" fill="#333" />
    </svg>
  );
};

// Balloon icons
const LatexBalloonSmall = () => (
  <svg width="24" height="28" viewBox="0 0 24 28" className="inline-block">
    <ellipse cx="12" cy="11" rx="10" ry="11" fill="#E91E63" opacity="0.8" />
    <ellipse cx="8" cy="7" rx="3" ry="4" fill="white" opacity="0.4" />
    <path d="M 12 22 Q 10 24 12 25 Q 14 24 12 22" fill="#C2185B" />
    <line x1="12" y1="25" x2="12" y2="28" stroke="#666" strokeWidth="1" />
  </svg>
);

const LatexBalloonMedium = () => (
  <svg width="28" height="32" viewBox="0 0 28 32" className="inline-block">
    <ellipse cx="14" cy="13" rx="12" ry="13" fill="#E91E63" opacity="0.8" />
    <ellipse cx="9" cy="8" rx="4" ry="5" fill="white" opacity="0.4" />
    <path d="M 14 26 Q 12 28 14 29 Q 16 28 14 26" fill="#C2185B" />
    <line x1="14" y1="29" x2="14" y2="32" stroke="#666" strokeWidth="1" />
  </svg>
);

const LatexBalloonLarge = () => (
  <svg width="32" height="36" viewBox="0 0 32 36" className="inline-block">
    <ellipse cx="16" cy="15" rx="14" ry="15" fill="#E91E63" opacity="0.8" />
    <ellipse cx="10" cy="9" rx="5" ry="6" fill="white" opacity="0.4" />
    <path d="M 16 30 Q 14 32 16 33 Q 18 32 16 30" fill="#C2185B" />
    <line x1="16" y1="33" x2="16" y2="36" stroke="#666" strokeWidth="1" />
  </svg>
);

const FoilStar = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" className="inline-block">
    <defs>
      <linearGradient id="starGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#9C27B0" />
        <stop offset="50%" stopColor="#E1BEE7" />
        <stop offset="100%" stopColor="#9C27B0" />
      </linearGradient>
    </defs>
    <path
      d="M 14 2 L 16 10 L 24 10 L 18 15 L 20 23 L 14 18 L 8 23 L 10 15 L 4 10 L 12 10 Z"
      fill="url(#starGrad)"
      stroke="#7B1FA2"
      strokeWidth="1"
    />
  </svg>
);

const FoilNumber = () => (
  <svg width="20" height="32" viewBox="0 0 20 32" className="inline-block">
    <defs>
      <linearGradient id="numGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#2196F3" />
        <stop offset="50%" stopColor="#BBDEFB" />
        <stop offset="100%" stopColor="#2196F3" />
      </linearGradient>
    </defs>
    {/* Number 1 shape */}
    <path
      d="M 8 4 L 12 4 L 12 28 L 16 28 L 16 30 L 4 30 L 4 28 L 8 28 Z"
      fill="url(#numGrad)"
      stroke="#1976D2"
      strokeWidth="1"
    />
  </svg>
);

const getBalloonIcon = (icon: BalloonCapacity['icon']) => {
  switch (icon) {
    case 'latex-small':
      return <LatexBalloonSmall />;
    case 'latex-medium':
      return <LatexBalloonMedium />;
    case 'latex-large':
      return <LatexBalloonLarge />;
    case 'foil-star':
      return <FoilStar />;
    case 'foil-number':
      return <FoilNumber />;
  }
};

export function HeliumBottleTable() {
  return (
    <div className="my-12 bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 p-8 rounded-2xl">
      <h3 className="text-2xl font-bold mb-4 text-center text-gray-900">
        Kolik balónků nafouknete z jedné heliové lahve?
      </h3>
      <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
        Přehled kapacity heliových lahví pro různé typy a velikosti balónků
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {bottleData.map((bottle, index) => {
          const bottleSize = index === 0 ? 'small' : index === 1 ? 'medium' : 'large';
          
          return (
            <div 
              key={bottle.volume}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-1"
            >
              {/* Header with bottle graphic */}
              <div 
                className="p-6 text-white text-center"
                style={{ background: `linear-gradient(135deg, ${bottle.color} 0%, ${bottle.color}dd 100%)` }}
              >
                <div className="flex justify-center mb-3">
                  <HeliumBottle color={bottle.color} size={bottleSize} />
                </div>
                <h4 className="text-2xl font-bold mb-1">{bottle.volume}</h4>
                <p className="text-sm opacity-90">({bottle.name})</p>
              </div>
              
              {/* Capacities list */}
              <div className="p-4">
                <div className="space-y-3">
                  {bottle.capacities.map((capacity, idx) => (
                    <div 
                      key={idx}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                    >
                      {/* Balloon icon + info */}
                      <div className="flex items-center gap-3 flex-1">
                        <div className="flex-shrink-0">
                          {getBalloonIcon(capacity.icon)}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {capacity.type}
                          </p>
                          <p className="text-xs text-gray-600">
                            {capacity.size}
                          </p>
                        </div>
                      </div>
                      
                      {/* Quantity */}
                      <div className="flex-shrink-0 ml-3">
                        <span 
                          className="text-lg font-bold px-3 py-1 rounded-full"
                          style={{ 
                            backgroundColor: `${bottle.color}22`,
                            color: bottle.color 
                          }}
                        >
                          {capacity.quantity}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Info boxes */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Tip */}
        <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border-l-4 border-amber-400 p-4 rounded-lg">
          <div className="flex items-start gap-3">
            <Package className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <h5 className="font-bold text-gray-900 mb-1">💡 Doporučení</h5>
              <p className="text-sm text-gray-700">
                Vždy si připravte o 10-15% více lahví, než je teoretická potřeba. 
                Některé balónky mohou prasknout při nafukování.
              </p>
            </div>
          </div>
        </div>

        {/* Note */}
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-400 p-4 rounded-lg">
          <div className="flex items-start gap-3">
            <div className="w-5 h-5 flex items-center justify-center text-blue-600 font-bold flex-shrink-0 mt-0.5">
              ℹ️
            </div>
            <div>
              <h5 className="font-bold text-gray-900 mb-1">Variabilita počtu</h5>
              <p className="text-sm text-gray-700">
                Rozmezí udává minimální a maximální počet při různé míře nafouknutí. 
                Méně nafouklý balónek = více kusů.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
