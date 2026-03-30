interface BalloonSize {
  diameter: string;
  volume: string;
  usage: string;
  size: number; // relative size for visualization
}

const balloonSizes: BalloonSize[] = [
  { diameter: '12 cm', volume: '1 l', usage: 'Mini dekorace', size: 30 },
  { diameter: '23 cm', volume: '7 l', usage: 'Standardní velikost pro hélium', size: 50 },
  { diameter: '27 cm', volume: '10 l', usage: 'Větší balónky', size: 60 },
  { diameter: '28 cm', volume: '12 l', usage: 'Velké balónky', size: 65 },
  { diameter: '30 cm', volume: '15 l', usage: 'Jumbo balónky', size: 75 },
  { diameter: '35 cm', volume: '24 l', usage: 'XXL balónky', size: 90 },
];

export function BalloonSizeTable() {
  return (
    <div className="my-12 bg-gradient-to-br from-pink-50 to-purple-50 p-8 rounded-2xl">
      <h3 className="text-2xl font-bold mb-8 text-center text-gray-900">
        Tabulka velikostí balónků
      </h3>
      
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b-2 border-[#E91E63]">
              <th className="px-4 py-3 text-left font-semibold text-gray-900">Vizualizace</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-900">Průměr</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-900">Objem</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-900">Použití</th>
            </tr>
          </thead>
          <tbody>
            {balloonSizes.map((balloon, index) => (
              <tr 
                key={index} 
                className="border-b border-gray-200 hover:bg-white/50 transition"
              >
                {/* Balloon Visualization */}
                <td className="px-4 py-6 flex items-center justify-center">
                  <div className="relative flex items-end justify-center" style={{ height: '100px' }}>
                    {/* Balloon */}
                    <svg
                      width={balloon.size}
                      height={balloon.size * 1.2}
                      viewBox="0 0 100 120"
                      className="drop-shadow-md"
                    >
                      {/* Balloon body */}
                      <ellipse
                        cx="50"
                        cy="50"
                        rx="45"
                        ry="50"
                        fill={`hsl(${320 + index * 10}, 80%, ${70 - index * 5}%)`}
                        stroke="#fff"
                        strokeWidth="2"
                      />
                      {/* Shine effect */}
                      <ellipse
                        cx="35"
                        cy="35"
                        rx="15"
                        ry="20"
                        fill="white"
                        opacity="0.4"
                      />
                      {/* Knot */}
                      <path
                        d="M 50 100 Q 45 105 50 110 Q 55 105 50 100"
                        fill={`hsl(${320 + index * 10}, 70%, ${60 - index * 5}%)`}
                      />
                      {/* String */}
                      <line
                        x1="50"
                        y1="110"
                        x2="50"
                        y2="120"
                        stroke="#666"
                        strokeWidth="1"
                      />
                    </svg>
                  </div>
                </td>
                
                {/* Data */}
                <td className="px-4 py-6">
                  <span className="font-semibold text-[#E91E63] text-lg">
                    {balloon.diameter}
                  </span>
                </td>
                <td className="px-4 py-6">
                  <span className="text-gray-700">
                    {balloon.volume}
                  </span>
                </td>
                <td className="px-4 py-6">
                  <span className="text-gray-700">
                    {balloon.usage}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Legend */}
      <div className="mt-6 p-4 bg-white/50 rounded-lg">
        <p className="text-sm text-gray-600 text-center">
          💡 <strong>Tip:</strong> Vizualizace zobrazuje relativní velikosti balónků. 
          Pro nafukování héliem doporučujeme minimálně velikost 23 cm.
        </p>
      </div>
    </div>
  );
}
