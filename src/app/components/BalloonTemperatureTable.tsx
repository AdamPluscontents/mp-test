import { Thermometer, AlertTriangle, CheckCircle, XCircle, Sun, Snowflake } from 'lucide-react';

interface TemperatureScenario {
  title: string;
  type: 'hot' | 'cold';
  wrongSituations: {
    text: string;
    icon: 'car' | 'outdoor';
  }[];
  correctSituation?: {
    text: string;
  };
}

const temperatureScenarios: TemperatureScenario[] = [
  {
    title: 'Vysoké teploty',
    type: 'hot',
    wrongSituations: [
      {
        text: 'Nenechávejte balónky v létě dlouho v autě',
        icon: 'car'
      },
      {
        text: 'Je jim tam smutno a proto (a taky kvůli vysokým teplotám) rády praskají!',
        icon: 'outdoor'
      }
    ]
  },
  {
    title: 'Nízké teploty',
    type: 'cold',
    wrongSituations: [
      {
        text: 'Nenechávejte je dlouho samotné ani při nízkých teplotách',
        icon: 'outdoor'
      },
      {
        text: 'V chladu se helium stáhne = balón vypadá polovyfouknutý',
        icon: 'outdoor'
      }
    ],
    correctSituation: {
      text: 'V teple se helium opět roztáhne a balónek se zase vypne'
    }
  }
];

// Hot car with balloons bursting
const HotCarWrong = () => (
  <svg width="120" height="100" viewBox="0 0 120 100" className="drop-shadow-lg">
    {/* Sun */}
    <circle cx="100" cy="15" r="12" fill="#FFA726" opacity="0.9">
      <animate attributeName="r" values="12;14;12" dur="2s" repeatCount="indefinite" />
    </circle>
    {/* Sun rays */}
    <g stroke="#FFA726" strokeWidth="2" opacity="0.7">
      <line x1="100" y1="3" x2="100" y2="0" />
      <line x1="112" y1="15" x2="115" y2="15" />
      <line x1="88" y1="15" x2="85" y2="15" />
      <line x1="107" y1="8" x2="110" y2="5" />
      <line x1="93" y1="22" x2="90" y2="25" />
    </g>
    
    {/* Hot car */}
    <rect x="15" y="50" width="70" height="30" rx="5" fill="#FF5722" stroke="#D84315" strokeWidth="2" opacity="0.9"/>
    <rect x="20" y="40" width="25" height="12" rx="2" fill="#FF7043" stroke="#D84315" strokeWidth="1"/>
    <rect x="50" y="40" width="25" height="12" rx="2" fill="#FF7043" stroke="#D84315" strokeWidth="1"/>
    
    {/* Wheels */}
    <circle cx="30" cy="80" r="7" fill="#333"/>
    <circle cx="70" cy="80" r="7" fill="#333"/>
    
    {/* Heat waves */}
    <g stroke="#FF6B35" strokeWidth="2" fill="none" opacity="0.6">
      <path d="M 25 30 Q 27 35 25 40" strokeDasharray="2,2">
        <animate attributeName="d" values="M 25 30 Q 27 35 25 40;M 25 30 Q 23 35 25 40;M 25 30 Q 27 35 25 40" dur="1.5s" repeatCount="indefinite" />
      </path>
      <path d="M 50 28 Q 52 33 50 38" strokeDasharray="2,2">
        <animate attributeName="d" values="M 50 28 Q 52 33 50 38;M 50 28 Q 48 33 50 38;M 50 28 Q 52 33 50 38" dur="1.3s" repeatCount="indefinite" />
      </path>
      <path d="M 75 30 Q 77 35 75 40" strokeDasharray="2,2">
        <animate attributeName="d" values="M 75 30 Q 77 35 75 40;M 75 30 Q 73 35 75 40;M 75 30 Q 77 35 75 40" dur="1.7s" repeatCount="indefinite" />
      </path>
    </g>
    
    {/* Bursting balloon inside */}
    <g opacity="0.8">
      <ellipse cx="50" cy="35" rx="8" ry="9" fill="#E91E63" opacity="0.3" strokeDasharray="2,2" stroke="#E91E63"/>
      {/* Burst lines */}
      <line x1="50" y1="35" x2="45" y2="30" stroke="#E91E63" strokeWidth="2" opacity="0.7"/>
      <line x1="50" y1="35" x2="55" y2="30" stroke="#E91E63" strokeWidth="2" opacity="0.7"/>
      <line x1="50" y1="35" x2="45" y2="40" stroke="#E91E63" strokeWidth="2" opacity="0.7"/>
      <line x1="50" y1="35" x2="55" y2="40" stroke="#E91E63" strokeWidth="2" opacity="0.7"/>
      {/* Pop effect */}
      <text x="50" y="38" fontSize="16" fontWeight="bold" fill="#E91E63" textAnchor="middle">💥</text>
    </g>
    
    {/* Thermometer showing high temp */}
    <rect x="95" y="45" width="8" height="30" rx="4" fill="#FF5722" stroke="#D84315" strokeWidth="1"/>
    <circle cx="99" cy="77" r="5" fill="#D84315"/>
    <rect x="97" y="50" width="4" height="20" fill="#D84315"/>
    
    {/* Warning */}
    <circle cx="15" cy="15" r="12" fill="#ff4444" opacity="0.95"/>
    <text x="15" y="22" fontSize="18" fontWeight="bold" fill="white" textAnchor="middle">✗</text>
  </svg>
);

// Sad balloons in heat
const HotOutdoorWrong = () => (
  <svg width="120" height="100" viewBox="0 0 120 100" className="drop-shadow-lg">
    {/* Hot sun */}
    <circle cx="25" cy="15" r="14" fill="#FFA726" opacity="0.9">
      <animate attributeName="r" values="14;16;14" dur="2s" repeatCount="indefinite" />
    </circle>
    {/* Sun rays */}
    <g stroke="#FFA726" strokeWidth="2.5" opacity="0.7">
      <line x1="25" y1="1" x2="25" y2="5" />
      <line x1="39" y1="15" x2="43" y2="15" />
      <line x1="11" y1="15" x2="7" y2="15" />
      <line x1="33" y1="7" x2="37" y2="3" />
      <line x1="17" y1="23" x2="13" y2="27" />
    </g>
    
    {/* Heat waves */}
    <g stroke="#FF6B35" strokeWidth="2" fill="none" opacity="0.6">
      <path d="M 60 10 Q 62 15 60 20" strokeDasharray="2,2">
        <animate attributeName="d" values="M 60 10 Q 62 15 60 20;M 60 10 Q 58 15 60 20;M 60 10 Q 62 15 60 20" dur="1.5s" repeatCount="indefinite" />
      </path>
      <path d="M 80 12 Q 82 17 80 22" strokeDasharray="2,2">
        <animate attributeName="d" values="M 80 12 Q 82 17 80 22;M 80 12 Q 78 17 80 22;M 80 12 Q 82 17 80 22" dur="1.3s" repeatCount="indefinite" />
      </path>
      <path d="M 100 10 Q 102 15 100 20" strokeDasharray="2,2">
        <animate attributeName="d" values="M 100 10 Q 102 15 100 20;M 100 10 Q 98 15 100 20;M 100 10 Q 102 15 100 20" dur="1.7s" repeatCount="indefinite" />
      </path>
    </g>
    
    {/* Overinflated balloon about to burst */}
    <ellipse cx="60" cy="55" rx="16" ry="18" fill="#E91E63" opacity="0.7" stroke="#C2185B" strokeWidth="2" strokeDasharray="3,3"/>
    <ellipse cx="52" cy="45" rx="5" ry="7" fill="white" opacity="0.4"/>
    <path d="M 60 73 Q 58 76 60 78" fill="#C2185B"/>
    <line x1="60" y1="78" x2="60" y2="90" stroke="#666" strokeWidth="1.5"/>
    
    {/* Stressed/cracking effect */}
    <line x1="55" y1="50" x2="58" y2="53" stroke="#8B0000" strokeWidth="1" opacity="0.6"/>
    <line x1="65" y1="48" x2="68" y2="51" stroke="#8B0000" strokeWidth="1" opacity="0.6"/>
    
    {/* Second balloon - sad face */}
    <ellipse cx="95" cy="60" rx="14" ry="15" fill="#9C27B0" opacity="0.6"/>
    <circle cx="91" cy="56" r="2" fill="#333"/>
    <circle cx="99" cy="56" r="2" fill="#333"/>
    <path d="M 90 67 Q 95 64 100 67" stroke="#333" strokeWidth="1.5" fill="none"/>
    <path d="M 95 75 Q 93 77 95 78" fill="#7B1FA2"/>
    <line x1="95" y1="78" x2="95" y2="90" stroke="#666" strokeWidth="1.5"/>
    
    {/* Warning */}
    <circle cx="105" cy="15" r="12" fill="#ff4444" opacity="0.95"/>
    <text x="105" y="22" fontSize="18" fontWeight="bold" fill="white" textAnchor="middle">✗</text>
  </svg>
);

// Cold weather - deflated balloon
const ColdOutdoorWrong = () => (
  <svg width="120" height="100" viewBox="0 0 120 100" className="drop-shadow-lg">
    {/* Snowflake */}
    <g stroke="#42A5F5" strokeWidth="2" fill="none" opacity="0.8">
      <line x1="20" y1="10" x2="20" y2="25" />
      <line x1="12.5" y1="17.5" x2="27.5" y2="17.5" />
      <line x1="14.5" y1="12.5" x2="25.5" y2="22.5" />
      <line x1="25.5" y1="12.5" x2="14.5" y2="22.5" />
    </g>
    
    {/* Cold wind lines */}
    <g stroke="#90CAF9" strokeWidth="2" opacity="0.5">
      <line x1="50" y1="15" x2="70" y2="15" strokeDasharray="4,4">
        <animate attributeName="x1" values="50;55;50" dur="2s" repeatCount="indefinite" />
        <animate attributeName="x2" values="70;75;70" dur="2s" repeatCount="indefinite" />
      </line>
      <line x1="45" y1="25" x2="65" y2="25" strokeDasharray="4,4">
        <animate attributeName="x1" values="45;50;45" dur="1.8s" repeatCount="indefinite" />
        <animate attributeName="x2" values="65;70;65" dur="1.8s" repeatCount="indefinite" />
      </line>
    </g>
    
    {/* Deflated/shrunken balloon - sad */}
    <ellipse cx="60" cy="60" rx="10" ry="11" fill="#E91E63" opacity="0.5" stroke="#C2185B" strokeWidth="2"/>
    <ellipse cx="55" cy="55" rx="3" ry="4" fill="white" opacity="0.3"/>
    
    {/* Wrinkles showing deflation */}
    <path d="M 52 60 Q 54 62 56 60" stroke="#C2185B" strokeWidth="1" fill="none" opacity="0.6"/>
    <path d="M 58 65 Q 60 67 62 65" stroke="#C2185B" strokeWidth="1" fill="none" opacity="0.6"/>
    
    {/* Sad face on balloon */}
    <circle cx="57" cy="58" r="1.5" fill="#8B0000"/>
    <circle cx="63" cy="58" r="1.5" fill="#8B0000"/>
    <path d="M 56 65 Q 60 63 64 65" stroke="#8B0000" strokeWidth="1" fill="none"/>
    
    <path d="M 60 71 Q 58 73 60 74" fill="#C2185B"/>
    <line x1="60" y1="74" x2="60" y2="85" stroke="#666" strokeWidth="1.5"/>
    
    {/* Another sad deflated balloon */}
    <ellipse cx="90" cy="65" rx="9" ry="10" fill="#2196F3" opacity="0.5" stroke="#1976D2" strokeWidth="2"/>
    <circle cx="87" cy="63" r="1.5" fill="#0D47A1"/>
    <circle cx="93" cy="63" r="1.5" fill="#0D47A1"/>
    <path d="M 86 69 Q 90 67 94 69" stroke="#0D47A1" strokeWidth="1" fill="none"/>
    <path d="M 90 75 Q 88 77 90 78" fill="#1976D2"/>
    <line x1="90" y1="78" x2="90" y2="90" stroke="#666" strokeWidth="1.5"/>
    
    {/* Thermometer showing low temp */}
    <rect x="100" y="45" width="8" height="30" rx="4" fill="#42A5F5" stroke="#1976D2" strokeWidth="1"/>
    <circle cx="104" cy="77" r="5" fill="#1976D2"/>
    <rect x="102" y="65" width="4" height="7" fill="#1976D2"/>
    
    {/* Warning */}
    <circle cx="105" cy="15" r="12" fill="#ff4444" opacity="0.95"/>
    <text x="105" y="22" fontSize="18" fontWeight="bold" fill="white" textAnchor="middle">✗</text>
  </svg>
);

// Correct - balloon in warm environment reinflates
const WarmCorrect = () => (
  <svg width="120" height="100" viewBox="0 0 120 100" className="drop-shadow-lg">
    {/* House/warm indoor */}
    <rect x="30" y="40" width="60" height="45" fill="#FFE0B2" stroke="#F57C00" strokeWidth="2" rx="3"/>
    <path d="M 25 40 L 60 15 L 95 40" fill="#FF9800" stroke="#F57C00" strokeWidth="2"/>
    
    {/* Windows */}
    <rect x="40" y="50" width="15" height="15" fill="#FFECB3" stroke="#F57C00" strokeWidth="1"/>
    <rect x="65" y="50" width="15" height="15" fill="#FFECB3" stroke="#F57C00" strokeWidth="1"/>
    <line x1="47.5" y1="50" x2="47.5" y2="65" stroke="#F57C00" strokeWidth="1"/>
    <line x1="40" y1="57.5" x2="55" y2="57.5" stroke="#F57C00" strokeWidth="1"/>
    <line x1="72.5" y1="50" x2="72.5" y2="65" stroke="#F57C00" strokeWidth="1"/>
    <line x1="65" y1="57.5" x2="80" y2="57.5" stroke="#F57C00" strokeWidth="1"/>
    
    {/* Door */}
    <rect x="45" y="70" width="12" height="15" fill="#F57C00" stroke="#E65100" strokeWidth="1" rx="1"/>
    <circle cx="54" cy="77" r="1" fill="#FFE0B2"/>
    
    {/* Happy fully inflated balloons inside */}
    <ellipse cx="50" cy="30" rx="9" ry="10" fill="#E91E63" opacity="0.9"/>
    <ellipse cx="45" cy="25" rx="3" ry="4" fill="white" opacity="0.5"/>
    {/* Happy face */}
    <circle cx="48" cy="28" r="1" fill="#fff"/>
    <circle cx="52" cy="28" r="1" fill="#fff"/>
    <path d="M 46 32 Q 50 34 54 32" stroke="#fff" strokeWidth="1" fill="none"/>
    <path d="M 50 40 Q 48 42 50 43" fill="#C2185B"/>
    <line x1="50" y1="43" x2="50" y2="50" stroke="#666" strokeWidth="1.5"/>
    
    <ellipse cx="70" cy="28" rx="8" ry="9" fill="#2196F3" opacity="0.9"/>
    <ellipse cx="66" cy="24" rx="3" ry="4" fill="white" opacity="0.5"/>
    {/* Happy face */}
    <circle cx="68" cy="26" r="1" fill="#fff"/>
    <circle cx="72" cy="26" r="1" fill="#fff"/>
    <path d="M 66 30 Q 70 32 74 30" stroke="#fff" strokeWidth="1" fill="none"/>
    <path d="M 70 37 Q 68 39 70 40" fill="#1976D2"/>
    <line x1="70" y1="40" x2="70" y2="48" stroke="#666" strokeWidth="1.5"/>
    
    {/* Thermometer showing moderate temp */}
    <rect x="100" y="50" width="8" height="25" rx="4" fill="#4CAF50" stroke="#2E7D32" strokeWidth="1"/>
    <circle cx="104" cy="77" r="5" fill="#2E7D32"/>
    <rect x="102" y="60" width="4" height="13" fill="#2E7D32"/>
    
    {/* Temperature label */}
    <text x="104" y="92" fontSize="10" fontWeight="bold" fill="#2E7D32" textAnchor="middle">20°C</text>
    
    {/* Arrow showing expansion */}
    <g stroke="#4CAF50" strokeWidth="2" fill="none">
      <line x1="45" y1="25" x2="40" y2="20" markerEnd="url(#arrowGreen)"/>
      <line x1="55" y1="25" x2="60" y2="20" markerEnd="url(#arrowGreen)"/>
    </g>
    <defs>
      <marker id="arrowGreen" markerWidth="10" markerHeight="10" refX="5" refY="3" orient="auto" markerUnits="strokeWidth">
        <path d="M0,0 L0,6 L9,3 z" fill="#4CAF50" />
      </marker>
    </defs>
    
    {/* Check mark */}
    <circle cx="15" cy="15" r="12" fill="#4CAF50" opacity="0.95"/>
    <text x="15" y="22" fontSize="18" fontWeight="bold" fill="white" textAnchor="middle">✓</text>
  </svg>
);

const getIllustration = (type: 'hot' | 'cold', icon?: 'car' | 'outdoor', isCorrect?: boolean) => {
  if (isCorrect && type === 'cold') {
    return <WarmCorrect />;
  }
  
  if (type === 'hot') {
    if (icon === 'car') {
      return <HotCarWrong />;
    }
    return <HotOutdoorWrong />;
  }
  
  if (type === 'cold') {
    return <ColdOutdoorWrong />;
  }
  
  return null;
};

export function BalloonTemperatureTable() {
  return (
    <div className="my-12 bg-gradient-to-br from-orange-50 via-yellow-50 to-blue-50 p-8 rounded-2xl border-2 border-orange-200">
      <div className="flex items-center justify-center gap-3 mb-4">
        <AlertTriangle className="w-8 h-8 text-orange-600" />
        <h3 className="text-2xl font-bold text-center text-gray-900">
          ⚠️ Balónky mohou prasknout!
        </h3>
      </div>
      
      <p className="text-center text-gray-700 mb-8 max-w-2xl mx-auto font-medium">
        Jak se tomu vyhnout:
      </p>
      
      <div className="space-y-8">
        {temperatureScenarios.map((scenario, index) => (
          <div 
            key={index}
            className="bg-white rounded-xl shadow-lg overflow-hidden"
          >
            {/* Header */}
            <div 
              className={`text-white p-4 ${
                scenario.type === 'hot' 
                  ? 'bg-gradient-to-r from-orange-500 to-red-500' 
                  : 'bg-gradient-to-r from-blue-500 to-cyan-500'
              }`}
            >
              <div className="flex items-center justify-center gap-3">
                {scenario.type === 'hot' ? (
                  <Sun className="w-6 h-6" />
                ) : (
                  <Snowflake className="w-6 h-6" />
                )}
                <h4 className="text-xl font-bold text-center">
                  {scenario.title}
                </h4>
              </div>
            </div>
            
            {/* Wrong situations */}
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {scenario.wrongSituations.map((situation, sitIndex) => (
                  <div key={sitIndex} className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                    <div className="flex items-center justify-center gap-2 mb-4">
                      <XCircle className="w-5 h-5 text-red-600" />
                      <h5 className="font-bold text-red-900">Špatně ❌</h5>
                    </div>
                    
                    <div className="flex justify-center mb-4">
                      {getIllustration(scenario.type, situation.icon)}
                    </div>
                    
                    <p className="text-red-700 font-medium text-center">
                      {situation.text}
                    </p>
                  </div>
                ))}
              </div>
              
              {/* Correct situation (for cold temp) */}
              {scenario.correctSituation && (
                <div className="mt-6 bg-green-50 rounded-xl p-6 border-2 border-green-200">
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <h5 className="font-bold text-green-900">Správně ✅</h5>
                  </div>
                  
                  <div className="flex justify-center mb-4">
                    {getIllustration('cold', undefined, true)}
                  </div>
                  
                  <p className="text-green-700 font-medium text-center text-lg">
                    {scenario.correctSituation.text}
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Info boxes */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Ideal temperature */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 p-6 rounded-lg">
          <div className="flex items-start gap-4">
            <Thermometer className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
            <div>
              <h5 className="font-bold text-gray-900 mb-2 text-lg flex items-center gap-2">
                🌡️ Ideální teplota
              </h5>
              <p className="text-gray-800 text-lg font-medium">
                Pro uchování balónků je ideální pokojová teplota <strong className="text-green-700">15-20°C</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Important note */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-500 p-6 rounded-lg">
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
            <div>
              <h5 className="font-bold text-gray-900 mb-2 text-lg">💡 Tip</h5>
              <p className="text-gray-800">
                Balónky jsou citlivé na extrémní teploty. V létě je přenášejte v klimatizovaném autě 
                a v zimě je co nejdříve přeneste do teplé místnosti.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
