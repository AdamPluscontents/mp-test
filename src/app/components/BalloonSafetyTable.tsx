import { AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

interface SafetyTip {
  title: string;
  warning: string;
  solution: string;
  icon: 'hand' | 'bag' | 'weight' | 'car';
}

const safetyTips: SafetyTip[] = [
  {
    title: 'Nepouštějte je z ruky!',
    warning: 'Balónky odletí pryč',
    solution: 'Držte je pevně za provázek',
    icon: 'hand'
  },
  {
    title: 'Zabalte je do igelitového pytle',
    warning: 'Vítr odnese balónky',
    solution: 'Přenášejte v pytli',
    icon: 'bag'
  },
  {
    title: 'Přivažte k těžítku',
    warning: 'Balónky uletí z místa',
    solution: 'Zajistěte těžítkem',
    icon: 'weight'
  },
  {
    title: 'Pozor při vystupování z auta',
    warning: 'Balónky frnknou venku',
    solution: 'Přidržte je při otevření dveří',
    icon: 'car'
  }
];

// Wrong - balloons flying away from hand
const WrongHand = () => (
  <svg width="100" height="100" viewBox="0 0 100 100" className="drop-shadow-md">
    {/* Hand */}
    <path
      d="M 30 70 L 30 60 Q 30 55 35 55 L 40 55 L 40 50 Q 40 45 45 45 L 45 40 Q 45 35 50 35 L 50 50 L 55 50 Q 60 50 60 55 L 60 70 Q 60 75 55 75 L 35 75 Q 30 75 30 70 Z"
      fill="#FFD4A3"
      stroke="#333"
      strokeWidth="1.5"
    />
    {/* Fingers */}
    <rect x="33" y="60" width="4" height="8" fill="#FFD4A3" stroke="#333" strokeWidth="1"/>
    <rect x="38" y="57" width="4" height="11" fill="#FFD4A3" stroke="#333" strokeWidth="1"/>
    <rect x="43" y="55" width="4" height="13" fill="#FFD4A3" stroke="#333" strokeWidth="1"/>
    <rect x="48" y="57" width="4" height="11" fill="#FFD4A3" stroke="#333" strokeWidth="1"/>
    
    {/* Balloons flying away */}
    <g className="animate-bounce">
      <ellipse cx="60" cy="25" rx="8" ry="9" fill="#E91E63" opacity="0.8"/>
      <line x1="60" y1="34" x2="58" y2="45" stroke="#666" strokeWidth="1" strokeDasharray="2,2"/>
    </g>
    <g className="animate-bounce" style={{ animationDelay: '0.1s' }}>
      <ellipse cx="75" cy="20" rx="7" ry="8" fill="#9C27B0" opacity="0.8"/>
      <line x1="75" y1="28" x2="73" y2="40" stroke="#666" strokeWidth="1" strokeDasharray="2,2"/>
    </g>
    <g className="animate-bounce" style={{ animationDelay: '0.2s' }}>
      <ellipse cx="85" cy="15" rx="6" ry="7" fill="#2196F3" opacity="0.8"/>
      <line x1="85" y1="22" x2="83" y2="35" stroke="#666" strokeWidth="1" strokeDasharray="2,2"/>
    </g>
    
    {/* Warning mark */}
    <circle cx="20" cy="20" r="12" fill="#ff4444" opacity="0.9"/>
    <text x="20" y="27" fontSize="18" fontWeight="bold" fill="white" textAnchor="middle">✗</text>
  </svg>
);

// Correct - hand holding balloons
const CorrectHand = () => (
  <svg width="100" height="100" viewBox="0 0 100 100" className="drop-shadow-md">
    {/* Hand holding strings */}
    <path
      d="M 30 70 L 30 60 Q 30 55 35 55 L 40 55 L 40 50 Q 40 45 45 45 L 45 40 Q 45 35 50 35 L 50 50 L 55 50 Q 60 50 60 55 L 60 70 Q 60 75 55 75 L 35 75 Q 30 75 30 70 Z"
      fill="#FFD4A3"
      stroke="#333"
      strokeWidth="1.5"
    />
    {/* Closed fist */}
    <ellipse cx="45" cy="60" rx="15" ry="8" fill="#FFD4A3" stroke="#333" strokeWidth="1.5"/>
    
    {/* Strings from hand */}
    <line x1="45" y1="52" x2="50" y2="15" stroke="#666" strokeWidth="1.5"/>
    <line x1="48" y1="52" x2="65" y2="12" stroke="#666" strokeWidth="1.5"/>
    <line x1="42" y1="52" x2="35" y2="18" stroke="#666" strokeWidth="1.5"/>
    
    {/* Balloons above */}
    <ellipse cx="50" cy="10" rx="8" ry="9" fill="#E91E63" opacity="0.9"/>
    <ellipse cx="28" cy="8" rx="6" ry="7" fill="#FFD700" opacity="0.9"/>
    <ellipse cx="65" cy="7" rx="7" ry="8" fill="#9C27B0" opacity="0.9"/>
    <ellipse cx="35" cy="13" rx="6" ry="7" fill="#2196F3" opacity="0.9"/>
    
    {/* Check mark */}
    <circle cx="80" cy="20" r="12" fill="#4CAF50" opacity="0.9"/>
    <text x="80" y="27" fontSize="18" fontWeight="bold" fill="white" textAnchor="middle">✓</text>
  </svg>
);

// Wrong - balloons blowing away
const WrongBag = () => (
  <svg width="100" height="100" viewBox="0 0 100 100" className="drop-shadow-md">
    {/* Wind lines */}
    <line x1="10" y1="30" x2="25" y2="30" stroke="#999" strokeWidth="2" strokeDasharray="4,4"/>
    <line x1="10" y1="40" x2="30" y2="40" stroke="#999" strokeWidth="2" strokeDasharray="4,4"/>
    <line x1="10" y1="50" x2="25" y2="50" stroke="#999" strokeWidth="2" strokeDasharray="4,4"/>
    
    {/* Balloons flying away */}
    <g className="animate-bounce">
      <ellipse cx="65" cy="20" rx="9" ry="10" fill="#E91E63" opacity="0.8"/>
      <line x1="65" y1="30" x2="65" y2="45" stroke="#666" strokeWidth="1" strokeDasharray="2,2"/>
    </g>
    <g className="animate-bounce" style={{ animationDelay: '0.15s' }}>
      <ellipse cx="80" cy="15" rx="8" ry="9" fill="#9C27B0" opacity="0.8"/>
      <line x1="80" y1="24" x2="78" y2="40" stroke="#666" strokeWidth="1" strokeDasharray="2,2"/>
    </g>
    
    {/* Person struggling */}
    <circle cx="40" cy="60" r="8" fill="#FFD4A3" stroke="#333" strokeWidth="1.5"/>
    <line x1="40" y1="68" x2="40" y2="85" stroke="#333" strokeWidth="2"/>
    <line x1="40" y1="75" x2="50" y2="65" stroke="#333" strokeWidth="2"/>
    <line x1="40" y1="75" x2="30" y2="70" stroke="#333" strokeWidth="2"/>
    
    {/* Warning */}
    <circle cx="20" cy="20" r="12" fill="#ff4444" opacity="0.9"/>
    <text x="20" y="27" fontSize="18" fontWeight="bold" fill="white" textAnchor="middle">✗</text>
  </svg>
);

// Correct - balloons in bag
const CorrectBag = () => (
  <svg width="100" height="100" viewBox="0 0 100 100" className="drop-shadow-md">
    {/* Shopping bag */}
    <path
      d="M 25 35 L 30 85 Q 30 90 35 90 L 65 90 Q 70 90 70 85 L 75 35 Z"
      fill="#E3F2FD"
      stroke="#1976D2"
      strokeWidth="2"
      opacity="0.9"
    />
    
    {/* Bag handles */}
    <path
      d="M 35 35 Q 35 25 45 25 Q 55 25 55 35"
      fill="none"
      stroke="#1976D2"
      strokeWidth="2"
    />
    <path
      d="M 45 35 Q 45 25 55 25 Q 65 25 65 35"
      fill="none"
      stroke="#1976D2"
      strokeWidth="2"
    />
    
    {/* Balloons inside (visible through transparent bag) */}
    <ellipse cx="42" cy="55" rx="8" ry="9" fill="#E91E63" opacity="0.6"/>
    <ellipse cx="58" cy="50" rx="7" ry="8" fill="#9C27B0" opacity="0.6"/>
    <ellipse cx="50" cy="65" rx="7" ry="8" fill="#2196F3" opacity="0.6"/>
    
    {/* Check mark */}
    <circle cx="80" cy="20" r="12" fill="#4CAF50" opacity="0.9"/>
    <text x="80" y="27" fontSize="18" fontWeight="bold" fill="white" textAnchor="middle">✓</text>
  </svg>
);

// Wrong - balloons floating away
const WrongWeight = () => (
  <svg width="100" height="100" viewBox="0 0 100 100" className="drop-shadow-md">
    {/* Table/surface */}
    <rect x="10" y="75" width="80" height="5" fill="#8D6E63" stroke="#5D4037" strokeWidth="1"/>
    
    {/* Balloons flying away */}
    <g className="animate-bounce">
      <ellipse cx="30" cy="20" rx="9" ry="10" fill="#E91E63" opacity="0.8"/>
      <line x1="30" y1="30" x2="30" y2="50" stroke="#666" strokeWidth="1" strokeDasharray="2,2"/>
    </g>
    <g className="animate-bounce" style={{ animationDelay: '0.1s' }}>
      <ellipse cx="50" cy="15" rx="8" ry="9" fill="#9C27B0" opacity="0.8"/>
      <line x1="50" y1="24" x2="50" y2="45" stroke="#666" strokeWidth="1" strokeDasharray="2,2"/>
    </g>
    <g className="animate-bounce" style={{ animationDelay: '0.2s' }}>
      <ellipse cx="70" cy="18" rx="8" ry="9" fill="#2196F3" opacity="0.8"/>
      <line x1="70" y1="27" x2="70" y2="48" stroke="#666" strokeWidth="1" strokeDasharray="2,2"/>
    </g>
    
    {/* Warning */}
    <circle cx="20" cy="85" r="12" fill="#ff4444" opacity="0.9"/>
    <text x="20" y="92" fontSize="18" fontWeight="bold" fill="white" textAnchor="middle">✗</text>
  </svg>
);

// Correct - balloons tied to weight
const CorrectWeight = () => (
  <svg width="100" height="100" viewBox="0 0 100 100" className="drop-shadow-md">
    {/* Table */}
    <rect x="10" y="75" width="80" height="5" fill="#8D6E63" stroke="#5D4037" strokeWidth="1"/>
    
    {/* Weight */}
    <circle cx="50" cy="68" r="8" fill="#666" stroke="#333" strokeWidth="1.5"/>
    <text x="50" y="72" fontSize="10" fontWeight="bold" fill="white" textAnchor="middle">1kg</text>
    
    {/* Strings to balloons */}
    <line x1="50" y1="60" x2="35" y2="15" stroke="#666" strokeWidth="1.5"/>
    <line x1="50" y1="60" x2="50" y2="10" stroke="#666" strokeWidth="1.5"/>
    <line x1="50" y1="60" x2="65" y2="12" stroke="#666" strokeWidth="1.5"/>
    
    {/* Secured balloons */}
    <ellipse cx="35" cy="10" rx="8" ry="9" fill="#E91E63" opacity="0.9"/>
    <ellipse cx="50" cy="5" rx="8" ry="9" fill="#9C27B0" opacity="0.9"/>
    <ellipse cx="65" cy="7" rx="8" ry="9" fill="#2196F3" opacity="0.9"/>
    
    {/* Check mark */}
    <circle cx="80" cy="20" r="12" fill="#4CAF50" opacity="0.9"/>
    <text x="80" y="27" fontSize="18" fontWeight="bold" fill="white" textAnchor="middle">✓</text>
  </svg>
);

// Wrong - balloons escaping from car
const WrongCar = () => (
  <svg width="100" height="100" viewBox="0 0 100 100" className="drop-shadow-md">
    {/* Car */}
    <rect x="20" y="55" width="55" height="25" rx="5" fill="#2196F3" stroke="#1565C0" strokeWidth="2"/>
    <rect x="25" y="45" width="20" height="10" rx="2" fill="#64B5F6" stroke="#1565C0" strokeWidth="1"/>
    <rect x="50" y="45" width="20" height="10" rx="2" fill="#64B5F6" stroke="#1565C0" strokeWidth="1"/>
    
    {/* Wheels */}
    <circle cx="32" cy="80" r="6" fill="#333"/>
    <circle cx="63" cy="80" r="6" fill="#333"/>
    
    {/* Open door */}
    <rect x="75" y="50" width="15" height="30" rx="2" fill="#1976D2" stroke="#0D47A1" strokeWidth="1.5" opacity="0.8"/>
    
    {/* Balloons escaping */}
    <g className="animate-bounce">
      <ellipse cx="85" cy="25" rx="7" ry="8" fill="#E91E63" opacity="0.8"/>
      <line x1="85" y1="33" x2="82" y2="50" stroke="#666" strokeWidth="1" strokeDasharray="2,2"/>
    </g>
    <g className="animate-bounce" style={{ animationDelay: '0.1s' }}>
      <ellipse cx="92" cy="20" rx="6" ry="7" fill="#9C27B0" opacity="0.8"/>
      <line x1="92" y1="27" x2="88" y2="48" stroke="#666" strokeWidth="1" strokeDasharray="2,2"/>
    </g>
    
    {/* Warning */}
    <circle cx="15" cy="20" r="12" fill="#ff4444" opacity="0.9"/>
    <text x="15" y="27" fontSize="18" fontWeight="bold" fill="white" textAnchor="middle">✗</text>
  </svg>
);

// Correct - holding balloons when exiting car
const CorrectCar = () => (
  <svg width="100" height="100" viewBox="0 0 100 100" className="drop-shadow-md">
    {/* Car */}
    <rect x="15" y="55" width="50" height="25" rx="5" fill="#2196F3" stroke="#1565C0" strokeWidth="2"/>
    <rect x="20" y="45" width="18" height="10" rx="2" fill="#64B5F6" stroke="#1565C0" strokeWidth="1"/>
    <rect x="42" y="45" width="18" height="10" rx="2" fill="#64B5F6" stroke="#1565C0" strokeWidth="1"/>
    
    {/* Wheels */}
    <circle cx="27" cy="80" r="6" fill="#333"/>
    <circle cx="53" cy="80" r="6" fill="#333"/>
    
    {/* Person holding balloons */}
    <circle cx="75" cy="55" r="7" fill="#FFD4A3" stroke="#333" strokeWidth="1.5"/>
    <line x1="75" y1="62" x2="75" y2="80" stroke="#333" strokeWidth="2"/>
    <line x1="75" y1="68" x2="85" y2="60" stroke="#333" strokeWidth="2"/>
    <line x1="75" y1="68" x2="65" y2="63" stroke="#333" strokeWidth="2"/>
    
    {/* Hand holding strings */}
    <circle cx="85" cy="60" r="3" fill="#FFD4A3" stroke="#333" strokeWidth="1"/>
    
    {/* Strings */}
    <line x1="85" y1="57" x2="78" y2="15" stroke="#666" strokeWidth="1.5"/>
    <line x1="85" y1="57" x2="88" y2="20" stroke="#666" strokeWidth="1.5"/>
    
    {/* Secured balloons */}
    <ellipse cx="78" cy="10" rx="7" ry="8" fill="#E91E63" opacity="0.9"/>
    <ellipse cx="88" cy="15" rx="7" ry="8" fill="#9C27B0" opacity="0.9"/>
    
    {/* Check mark */}
    <circle cx="20" cy="20" r="12" fill="#4CAF50" opacity="0.9"/>
    <text x="20" y="27" fontSize="18" fontWeight="bold" fill="white" textAnchor="middle">✓</text>
  </svg>
);

const getIllustrations = (icon: SafetyTip['icon']) => {
  switch (icon) {
    case 'hand':
      return { wrong: <WrongHand />, correct: <CorrectHand /> };
    case 'bag':
      return { wrong: <WrongBag />, correct: <CorrectBag /> };
    case 'weight':
      return { wrong: <WrongWeight />, correct: <CorrectWeight /> };
    case 'car':
      return { wrong: <WrongCar />, correct: <CorrectCar /> };
  }
};

export function BalloonSafetyTable() {
  return (
    <div className="my-12 bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 p-8 rounded-2xl border-2 border-orange-200">
      <div className="flex items-center justify-center gap-3 mb-4">
        <AlertTriangle className="w-8 h-8 text-orange-600" />
        <h3 className="text-2xl font-bold text-center text-gray-900">
          🎈 Pořádně je držte!
        </h3>
      </div>
      
      <p className="text-center text-gray-700 mb-8 max-w-2xl mx-auto">
        Balónky nafouknuté heliem jsou povahy přelétavé. Jestli o ně nechcete přijít:
      </p>
      
      <div className="space-y-8">
        {safetyTips.map((tip, index) => {
          const illustrations = getIllustrations(tip.icon);
          
          return (
            <div 
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-4">
                <h4 className="text-xl font-bold text-center">
                  {tip.title}
                </h4>
              </div>
              
              {/* Comparison */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
                {/* Wrong way */}
                <div className="text-center">
                  <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                    <div className="flex items-center justify-center gap-2 mb-4">
                      <XCircle className="w-5 h-5 text-red-600" />
                      <h5 className="font-bold text-red-900">Špatně ❌</h5>
                    </div>
                    
                    <div className="flex justify-center mb-4">
                      {illustrations.wrong}
                    </div>
                    
                    <p className="text-red-700 font-medium">
                      {tip.warning}
                    </p>
                  </div>
                </div>
                
                {/* Correct way */}
                <div className="text-center">
                  <div className="bg-green-50 rounded-xl p-6 border-2 border-green-200">
                    <div className="flex items-center justify-center gap-2 mb-4">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <h5 className="font-bold text-green-900">Správně ✅</h5>
                    </div>
                    
                    <div className="flex justify-center mb-4">
                      {illustrations.correct}
                    </div>
                    
                    <p className="text-green-700 font-medium">
                      {tip.solution}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom warning box */}
      <div className="mt-8 bg-gradient-to-r from-amber-100 to-orange-100 border-l-4 border-orange-500 p-6 rounded-lg">
        <div className="flex items-start gap-4">
          <AlertTriangle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
          <div>
            <h5 className="font-bold text-gray-900 mb-2 text-lg">⚠️ Důležité upozornění</h5>
            <p className="text-gray-800 mb-2">
              <strong>Pozor při přepravě v autě:</strong> Balónky často frnknou při otevření dveří nebo oken! 
              Vždy je držte pevně za provázky.
            </p>
            <p className="text-gray-800">
              <strong>Tip:</strong> Ideální je přepravovat balónky v uzavřeném igelitovém pytli a vyjmout je až na místě akce.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
