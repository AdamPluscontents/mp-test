import { Clock, Star, Sparkles } from 'lucide-react';

interface BalloonType {
  type: string;
  flightTime: string;
  description: string;
  icon: 'latex' | 'foil' | 'bubble';
  color: string;
}

const balloonTypes: BalloonType[] = [
  { 
    type: 'Latexové balónky', 
    flightTime: '9-12 hodin', 
    description: 'Klasické gumové balónky',
    icon: 'latex',
    color: '#E91E63'
  },
  { 
    type: 'Foliové balónky', 
    flightTime: '4-14 dní', 
    description: 'Lesklé metalické balónky',
    icon: 'foil',
    color: '#9C27B0'
  },
  { 
    type: 'Bubliny z microfolie', 
    flightTime: '3-4 týdny', 
    description: 'Průhledné bubble balónky',
    icon: 'bubble',
    color: '#00BCD4'
  },
];

// Latex balloon SVG
const LatexBalloon = ({ color }: { color: string }) => (
  <svg width="80" height="100" viewBox="0 0 80 100" className="drop-shadow-lg">
    {/* Balloon body */}
    <ellipse
      cx="40"
      cy="40"
      rx="35"
      ry="40"
      fill={color}
      stroke="#fff"
      strokeWidth="2"
    />
    {/* Shine */}
    <ellipse
      cx="28"
      cy="28"
      rx="12"
      ry="16"
      fill="white"
      opacity="0.4"
    />
    {/* Knot */}
    <path
      d="M 40 80 Q 36 84 40 88 Q 44 84 40 80"
      fill={color}
      opacity="0.8"
    />
    {/* String */}
    <line
      x1="40"
      y1="88"
      x2="40"
      y2="100"
      stroke="#666"
      strokeWidth="1.5"
      strokeDasharray="2,2"
    />
  </svg>
);

// Foil balloon SVG (star shape)
const FoilBalloon = ({ color }: { color: string }) => (
  <svg width="80" height="100" viewBox="0 0 80 100" className="drop-shadow-lg">
    <defs>
      <linearGradient id="foilGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={color} stopOpacity="1" />
        <stop offset="50%" stopColor="#fff" stopOpacity="0.3" />
        <stop offset="100%" stopColor={color} stopOpacity="0.8" />
      </linearGradient>
      <filter id="metallic">
        <feGaussianBlur in="SourceAlpha" stdDeviation="2"/>
        <feOffset dx="1" dy="1" result="offsetblur"/>
        <feComponentTransfer>
          <feFuncA type="linear" slope="0.5"/>
        </feComponentTransfer>
        <feMerge>
          <feMergeNode/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    {/* Star shape */}
    <path
      d="M 40 10 L 47 30 L 68 30 L 52 43 L 58 63 L 40 50 L 22 63 L 28 43 L 12 30 L 33 30 Z"
      fill="url(#foilGradient)"
      stroke="#fff"
      strokeWidth="1.5"
      filter="url(#metallic)"
    />
    {/* Metallic highlights */}
    <path
      d="M 40 15 L 44 28 L 50 28 L 40 20 Z"
      fill="white"
      opacity="0.6"
    />
    {/* String */}
    <line
      x1="40"
      y1="63"
      x2="40"
      y2="100"
      stroke="#999"
      strokeWidth="1.5"
      strokeDasharray="2,2"
    />
  </svg>
);

// Bubble balloon SVG (transparent sphere)
const BubbleBalloon = ({ color }: { color: string }) => (
  <svg width="80" height="100" viewBox="0 0 80 100" className="drop-shadow-lg">
    <defs>
      <radialGradient id="bubbleGradient">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
        <stop offset="50%" stopColor={color} stopOpacity="0.3" />
        <stop offset="100%" stopColor={color} stopOpacity="0.6" />
      </radialGradient>
    </defs>
    {/* Main bubble */}
    <circle
      cx="40"
      cy="40"
      r="35"
      fill="url(#bubbleGradient)"
      stroke={color}
      strokeWidth="2.5"
      opacity="0.9"
    />
    {/* Large shine */}
    <ellipse
      cx="28"
      cy="25"
      rx="15"
      ry="18"
      fill="white"
      opacity="0.7"
    />
    {/* Small shine */}
    <circle
      cx="52"
      cy="32"
      r="6"
      fill="white"
      opacity="0.5"
    />
    {/* Tiny sparkle */}
    <circle
      cx="50"
      cy="50"
      r="3"
      fill="white"
      opacity="0.8"
    />
    {/* String */}
    <line
      x1="40"
      y1="75"
      x2="40"
      y2="100"
      stroke="#999"
      strokeWidth="1.5"
      strokeDasharray="2,2"
    />
  </svg>
);

export function BalloonFlightTimeTable() {
  const renderBalloonIcon = (icon: 'latex' | 'foil' | 'bubble', color: string) => {
    switch (icon) {
      case 'latex':
        return <LatexBalloon color={color} />;
      case 'foil':
        return <FoilBalloon color={color} />;
      case 'bubble':
        return <BubbleBalloon color={color} />;
    }
  };

  return (
    <div className="my-12 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-8 rounded-2xl">
      <h3 className="text-2xl font-bold mb-8 text-center text-gray-900">
        Doba létání balónků s héliem
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {balloonTypes.map((balloon, index) => (
          <div 
            key={index}
            className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all hover:-translate-y-1"
          >
            {/* Balloon graphic */}
            <div className="flex justify-center mb-4">
              {renderBalloonIcon(balloon.icon, balloon.color)}
            </div>
            
            {/* Type name */}
            <h4 className="text-xl font-bold text-center mb-2" style={{ color: balloon.color }}>
              {balloon.type}
            </h4>
            
            {/* Description */}
            <p className="text-sm text-gray-600 text-center mb-4">
              {balloon.description}
            </p>
            
            {/* Flight time */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-4 text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <Clock className="w-4 h-4 text-gray-600" />
                <span className="text-xs text-gray-600 uppercase font-medium">Doba létání</span>
              </div>
              <p className="text-2xl font-bold" style={{ color: balloon.color }}>
                {balloon.flightTime}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Additional info boxes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Tip box */}
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-l-4 border-yellow-400 p-4 rounded-lg">
          <div className="flex items-start gap-3">
            <Star className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <h5 className="font-bold text-gray-900 mb-1">💡 Tip pro delší výdrž</h5>
              <p className="text-sm text-gray-700">
                Použijte speciální gel Hi-Float! Balónek bude létat minimálně o 24 hodin déle.
              </p>
            </div>
          </div>
        </div>

        {/* Info box */}
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-400 p-4 rounded-lg">
          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h5 className="font-bold text-gray-900 mb-1">ℹ️ Faktory ovlivňující výdrž</h5>
              <p className="text-sm text-gray-700">
                Doba létání závisí na velikosti balónku, teplotě prostředí a kvalitě materiálu.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
