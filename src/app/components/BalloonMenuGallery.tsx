import { Sparkles } from 'lucide-react';
import balloonMenuImage from 'figma:asset/86930e5380a68a24e9aa8b82f57ea53485b6bc56.png';

interface BalloonTypeItem {
  name: string;
  description: string;
  suitableFor: string[];
  color: string;
  emoji: string;
}

const balloonTypes: BalloonTypeItem[] = [
  {
    name: 'Stolní centerpiece',
    description: 'Kompaktní stolní dekorace v personalizovaných barvách s monogramem nebo číslem. Ideální pro každý stůl.',
    suitableFor: ['Svatby', 'Narozeniny', 'Firemní akce', 'Rauty'],
    color: '#E91E63',
    emoji: '🎪'
  },
  {
    name: 'Svítící čísla a písmena',
    description: '3D balónková čísla nebo písmena ve stylu marquee. Efektní středobod každé oslavy.',
    suitableFor: ['Narozeniny', 'Výročí', 'Jubilea', 'Promoce'],
    color: '#2196F3',
    emoji: '5️⃣'
  },
  {
    name: 'Fóliové balónky',
    description: 'Speciální fóliové balónky ve tvaru květin, hvězd nebo srdcí. Dlouhodobě drží tvar.',
    suitableFor: ['Svatby', 'Valentýn', 'Baby shower', 'Doplňky'],
    color: '#FFD700',
    emoji: '🌸'
  },
  {
    name: 'Grab & Go balíčky',
    description: 'Předpřipravené balónkové sestavy připravené k vyzvednutí. Rychlé řešení na poslední chvíli.',
    suitableFor: ['Express oslavy', 'Překvapení', 'Dárky', 'Spontánní party'],
    color: '#9C27B0',
    emoji: '🎁'
  },
  {
    name: 'Balónková brána',
    description: 'Elegantní oblouk z balónků různých velikostí. Dokonalý rám pro focení nebo vchod.',
    suitableFor: ['Vchody', 'Fotopozadí', 'Svatby', 'Oslavy'],
    color: '#4CAF50',
    emoji: '🌈'
  },
  {
    name: 'Balónkové sloupy',
    description: 'Vysoké sloupy z balónků s personalizovaným topperem. Označují důležitá místa.',
    suitableFor: ['Navigace', 'Vchody', 'Rohy tance', 'Označení stolů'],
    color: '#00BCD4',
    emoji: '🏛️'
  },
  {
    name: 'Organická girlanda',
    description: 'Přirozená, neuspořádaná girlanda v různých velikostech balónků. Moderní a stylová.',
    suitableFor: ['Stoly', 'Zdi', 'Stropy', 'Venkovní prostory'],
    color: '#FF5722',
    emoji: '🎨'
  },
  {
    name: 'Balónková stěna',
    description: 'Hustá stěna plná balónků vytváří dokonalé pozadí. Instagram-worthy fotopozadí.',
    suitableFor: ['Fotokoutky', 'Candy bar', 'Hlavní stěna', 'Branding'],
    color: '#3F51B5',
    emoji: '🧱'
  },
  {
    name: 'Balónková základna',
    description: 'Velké fóliové číslo nebo písmeno s balónkovou základnou. Stabilní a efektní.',
    suitableFor: ['Milestone narozeniny', 'Výročí', 'Jubilea', 'Promoce'],
    color: '#F06292',
    emoji: '🔢'
  },
  {
    name: 'Třpytivá stěna',
    description: 'Kombinace balónků s třpytivými závěsy nebo fólií. Luxusní glamour efekt.',
    suitableFor: ['Galavečery', 'Silvester', 'Glamour party', 'VIP eventy'],
    color: '#FFB300',
    emoji: '✨'
  },
  {
    name: 'Chiara stěna',
    description: 'Speciální balónková stěna s neónovým nápisem nebo monogramem. Moderní a elegantní.',
    suitableFor: ['Svatby', 'Baby shower', 'Branding', 'Firemní akce'],
    color: '#EC407A',
    emoji: '💕'
  },
  {
    name: 'Balónkový obruč',
    description: 'Kruhová dekorace z balónků na kovové konstrukci. Závěsná nebo stojící varianta.',
    suitableFor: ['Baby shower', 'Fotokoutky', 'Závěsné dekorace', 'Svatby'],
    color: '#AB47BC',
    emoji: '⭕'
  },
  {
    name: 'Cedule + brána',
    description: 'Kombinace personalizované cedule s balónkovou bránou. Vítá hosty stylově.',
    suitableFor: ['Vchody', 'Welcome zóny', 'Směrovky', 'Svatby'],
    color: '#26A69A',
    emoji: '🪧'
  },
  {
    name: 'Balónková kytice',
    description: 'Elegantní svazek balónků s heliovou náplní a těžítkem. Klasika, která vždy potěší.',
    suitableFor: ['Dárky', 'Stolní dekorace', 'Rohy místnosti', 'Doplňky'],
    color: '#66BB6A',
    emoji: '💐'
  },
  {
    name: 'Balónková mozaika',
    description: 'Čísla nebo písmena složená z malých balónků. Unikátní 3D dekorace plná detailů.',
    suitableFor: ['Milestone oslavy', 'Narozeniny', 'Výročí', 'Firemní eventy'],
    color: '#42A5F5',
    emoji: '🔤'
  }
];

export function BalloonMenuGallery() {
  return (
    <div className="my-12">
      {/* Header with main menu image */}
      <div className="bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 p-8 rounded-2xl mb-8">
        <div className="flex items-center justify-center gap-3 mb-6">
          <Sparkles className="w-8 h-8 text-[#E91E63]" />
          <h3 className="text-3xl font-bold text-center text-gray-900">
            🎈 Kompletní nabídka balónkových dekorací
          </h3>
        </div>
        
        <p className="text-center text-gray-700 mb-8 max-w-3xl mx-auto text-lg">
          Prozkoumejte všechny možnosti, co lze vytvořit z balónků. Od jednoduchých kytic 
          až po velkolepé instalace – inspirujte se profesionálním průvodcem!
        </p>

        {/* Main Balloon Menu Image */}
        <div className="max-w-2xl mx-auto rounded-xl overflow-hidden shadow-2xl bg-white">
          <img 
            src={balloonMenuImage} 
            alt="Kompletní nabídka balónkových dekorací - The Balloon Menu" 
            className="w-full h-auto"
          />
        </div>
      </div>

      {/* Gallery of balloon types */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {balloonTypes.map((type, index) => (
          <div 
            key={index}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-1 border-t-4"
            style={{ borderTopColor: type.color }}
          >
            {/* Header with emoji and color */}
            <div 
              className="p-4 flex items-center gap-3"
              style={{ backgroundColor: `${type.color}10` }}
            >
              <div 
                className="text-4xl w-14 h-14 flex items-center justify-center rounded-full"
                style={{ backgroundColor: `${type.color}20` }}
              >
                {type.emoji}
              </div>
              <h4 className="text-xl font-bold text-gray-900 flex-1">
                {type.name}
              </h4>
            </div>
            
            {/* Content */}
            <div className="p-5">
              {/* Description */}
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                {type.description}
              </p>
              
              {/* Suitable for */}
              <div className="border-t pt-4">
                <h5 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <span>📍</span>
                  Kam se hodí:
                </h5>
                <div className="flex flex-wrap gap-2">
                  {type.suitableFor.map((place, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-3 py-1.5 rounded-full font-medium"
                      style={{ 
                        backgroundColor: `${type.color}15`,
                        color: type.color,
                        border: `1px solid ${type.color}30`
                      }}
                    >
                      {place}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Footer accent line */}
            <div 
              className="h-1"
              style={{ backgroundColor: type.color }}
            />
          </div>
        ))}
      </div>

      {/* Pro tip box */}
      <div className="mt-10 bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100 border-l-4 border-[#E91E63] p-8 rounded-xl">
        <div className="flex items-start gap-4">
          <div className="text-4xl">💡</div>
          <div className="flex-1">
            <h5 className="font-bold text-gray-900 mb-3 text-xl">Profesionální tipy pro kombinování dekorací</h5>
            
            <div className="space-y-3 text-gray-800">
              <p>
                <strong className="text-[#E91E63]">Pro kompletní zážitek:</strong> Zkombinujte <strong>balónkovou bránu</strong> u vchodu, 
                <strong> balónkovou stěnu</strong> jako fotopozadí a <strong>stolní centerpieces</strong> na každém stole.
              </p>
              
              <p>
                <strong className="text-[#E91E63]">Barevná harmonie:</strong> Používejte max. 3-4 barvy, které se opakují 
                ve všech typech dekorací. Vytvoříte tak profesionální a ucelený vzhled.
              </p>
              
              <p>
                <strong className="text-[#E91E63]">Budget tip:</strong> Pokud máte omezený rozpočet, vsaďte na jeden 
                efektní prvek (velká brána nebo stěna) a doplňte jednodušší <strong>Grab & Go balíčky</strong> 
                nebo <strong>balónkové kytice</strong>.
              </p>
              
              <p>
                <strong className="text-[#E91E63]">Profesionální instalace:</strong> Pro složitější dekorace 
                (brány, stěny, organické girlady) doporučujeme oslovit naše zkušené dekoratérky, 
                které zajistí perfektní výsledek bez starostí!
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button className="bg-[#E91E63] text-white px-6 py-3 rounded-full hover:bg-[#C2185B] transition font-medium shadow-md">
                Prohlédnout produkty
              </button>
              <button className="bg-white text-[#E91E63] px-6 py-3 rounded-full hover:bg-gray-50 transition font-medium shadow-md border-2 border-[#E91E63]">
                Kontaktovat dekoratérky
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats section */}
      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-pink-500 to-pink-600 text-white p-6 rounded-xl text-center">
          <div className="text-4xl font-bold mb-2">15+</div>
          <div className="text-sm opacity-90">Typů dekorací</div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-xl text-center">
          <div className="text-4xl font-bold mb-2">∞</div>
          <div className="text-sm opacity-90">Barevných kombinací</div>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-xl text-center">
          <div className="text-4xl font-bold mb-2">100%</div>
          <div className="text-sm opacity-90">Personalizace</div>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-6 rounded-xl text-center">
          <div className="text-4xl font-bold mb-2">✨</div>
          <div className="text-sm opacity-90">WOW efekt zaručen</div>
        </div>
      </div>
    </div>
  );
}
