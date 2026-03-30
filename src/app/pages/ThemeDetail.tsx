import { useParams, Link, Navigate } from 'react-router';
import { ArrowLeft, ShoppingCart, Heart, Share2, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { FootballTheme } from './FootballTheme';
import { UnicornTheme } from './UnicornTheme';
import { JusticeLeagueTheme } from './JusticeLeagueTheme';
import gardenPartyImage from 'figma:asset/74cdd38b970c680db97c6b1365c5dd3ffa9c8cac.png';
import elegantImage from 'figma:asset/da1fb904a2d131be2351422032d55186fa30b093.png';

interface ThemeData {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  colors: string[];
  includes: string[];
  perfectFor: string[];
  priceFrom: string;
  popularProducts: {
    id: string;
    name: string;
    price: string;
    image: string;
  }[];
}

const themesData: Record<string, ThemeData> = {
  'unicorn': {
    slug: 'unicorn',
    title: 'Unicorn Dreams',
    description: 'Magické jednorožce pro nezapomenutelný dětský den',
    longDescription: 'Ponořte se do kouzelného světa jednorožců s naším kompletním tematickým balíčkem. Pastelové barvy, třpytky a magické detaily vytvoří nezapomenutelnou atmosféru pro vaši malou princeznu.',
    image: 'https://images.unsplash.com/photo-1770804007254-7a449ac1ac38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bmljb3JuJTIwcGFydHklMjBkZWNvcmF0aW9uc3xlbnwxfHx8fDE3NzQwNzY2NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    colors: ['#FFB6D9', '#E0BBE4', '#957DAD', '#FEC8D8', '#FFDFD3'],
    includes: [
      'Balónková girlanda v pastelových barvách',
      'Jednorožcové papírové talíře a kelímky',
      'Párty klobouky s jednorožci',
      'Třpytivé ubrousky',
      'Dekorace na dort',
      'Jednorožcové košíčky na cukrovinky',
      'Fotorekvizity',
      'Happy Birthday nápis'
    ],
    perfectFor: [
      'Dětské narozeniny (3-8 let)',
      'Baby shower pro holčičku',
      'První narozeniny',
      'Tematická party pro děti'
    ],
    priceFrom: '1 299 Kč',
    popularProducts: [
      {
        id: '1',
        name: 'Jednorožcový party set',
        price: '599 Kč',
        image: 'https://images.unsplash.com/photo-1770804007254-7a449ac1ac38?w=400'
      },
      {
        id: '2',
        name: 'Pastelové balónky mix',
        price: '299 Kč',
        image: 'https://images.unsplash.com/photo-1732831629066-4fd643d9c129?w=400'
      },
      {
        id: '3',
        name: 'Jednorožcová dekorace na dort',
        price: '159 Kč',
        image: 'https://images.unsplash.com/photo-1770804007254-7a449ac1ac38?w=400'
      }
    ]
  },
  'boho-wedding': {
    slug: 'boho-wedding',
    title: 'Boho Wedding',
    description: 'Romantická boho svatba plná přirozenosti',
    longDescription: 'Přirozená elegance a romantika v každém detailu. Naše boho svatební kolekce nabízí jemné barvy, přírodní materiály a nezapomenutelný vintage nádech.',
    image: 'https://images.unsplash.com/photo-1642685657866-45a4c48f43ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2hvJTIwd2VkZGluZyUyMGRlY29yYXRpb258ZW58MXx8fHwxNzc0MDc2NjUyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    colors: ['#D4A373', '#FAEBD7', '#8B7355', '#F5E6D3', '#C9ADA7'],
    includes: [
      'Přírodní jutová dekorace',
      'Krajkové prvky',
      'Suché květiny a pampové trávy',
      'Dřevěné cedule',
      'Vintage svícny',
      'Přírodní ubrousky',
      'Makramé závěsy',
      'Rustikální servírování'
    ],
    perfectFor: [
      'Venkovní svatby',
      'Rustikální svatby',
      'Intimate wedding',
      'Garden party svatba'
    ],
    priceFrom: '2 499 Kč',
    popularProducts: []
  },
  'tropical': {
    slug: 'tropical',
    title: 'Tropical Paradise',
    description: 'Exotická party s tropickým nádechem',
    longDescription: 'Přeneste své hosty na tropický ostrov! Plameňáci, ananasy a palmové listy vytvoří perfektní letní atmosféru.',
    image: 'https://images.unsplash.com/photo-1761574030105-c5b4dc65a76d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMHBhcnR5JTIwdhlmZX8ZW58MXx8fHwxNzc0MDc2NjUyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    colors: ['#FF6B9D', '#FFA07A', '#90EE90', '#FFD700', '#87CEEB'],
    includes: [
      'Tropické balónky (plameňáci, ananasy)',
      'Palmové listy dekorace',
      'Havajské květinové girlandy',
      'Exotické papírové talíře',
      'Brčka s plameňáky',
      'Tropické ubrousky',
      'Dekorace na stůl',
      'Fotorekvizity'
    ],
    perfectFor: [
      'Letní party',
      'Pool party',
      'Narozeniny v létě',
      'Garden party'
    ],
    priceFrom: '899 Kč',
    popularProducts: []
  },
  'garden': {
    slug: 'garden',
    title: 'Garden Party',
    description: 'Zahradní oslava v přírodním prostředí',
    longDescription: 'Spojte krásu přírody s elegantní dekorací. Naše zahradní kolekce je dokonalá pro venkovní oslavy.',
    image: gardenPartyImage,
    colors: ['#98D8C8', '#F7DC6F', '#F8B195', '#C7CEEA', '#B4E7CE'],
    includes: [
      'Květinové girlandy',
      'Zahradní balónky',
      'Přírodní dekorace na stoly',
      'Papírové květiny',
      'Servítky s květinovým vzorem',
      'Venkovní osvětlení',
      'Dřevěné cedule',
      'Lucerny'
    ],
    perfectFor: [
      'Venkovní oslavy',
      'Zahradní party',
      'Baby shower',
      'Rodinné oslavy'
    ],
    priceFrom: '1 199 Kč',
    popularProducts: []
  },
  'elegant': {
    slug: 'elegant',
    title: 'Elegant Celebration',
    description: 'Elegantní oslava s rafinovanými detaily',
    longDescription: 'Luxus a elegance v každém detailu. Pro ty, kteří hledají sofistikované řešení své oslavy.',
    image: elegantImage,
    colors: ['#D4AF37', '#FFFFFF', '#000000', '#C0C0C0', '#F5F5F5'],
    includes: [
      'Zlaté a stříbrné balónky',
      'Elegantní prostírání',
      'Luxusní ubrousky',
      'Skleněné svícny',
      'Zlaté dekorace',
      'Elegantní girlandy',
      'Svíčky',
      'Dekorativní prvky'
    ],
    perfectFor: [
      'Výročí',
      'Milestone narozeniny',
      'Firemní akce',
      'Slavnostní večery'
    ],
    priceFrom: '1 799 Kč',
    popularProducts: []
  },
  'romantic': {
    slug: 'romantic',
    title: 'Romantic Bliss',
    description: 'Romantika se svíčkami a jemnými barvami',
    longDescription: 'Vytvořte romantickou atmosféru plnou svíček, růží a jemných odstínů. Ideální pro intimní oslavy.',
    image: 'https://images.unsplash.com/photo-1534944456488-c284cf2c8e08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMGNhbmRsZXMlMjBkZWNvcmF0aW9ufGVufDF8fHx8MTc3NDA3NjY1NHww&ixlib=rb-4.1.0&q=80&w=1080',
    colors: ['#FFB6C1', '#FFF0F5', '#E6E6FA', '#FADADD', '#F0E68C'],
    includes: [
      'Romantické svíčky',
      'Růžové plátky',
      'Jemné textilie',
      'Světelné řetězy',
      'Elegantní vázy',
      'Romantické girlandy',
      'Parfémované svíčky',
      'Dekorativní lampiony'
    ],
    perfectFor: [
      'Zásnuby',
      'Výročí',
      'Romantické večery',
      'Svatby'
    ],
    priceFrom: '1 499 Kč',
    popularProducts: []
  },
  'pink-dreams': {
    slug: 'pink-dreams',
    title: 'Pink Dreams',
    description: 'Růžová pohádka pro malé i velké princezny',
    longDescription: 'Ponořte se do světa růžových snů! Dokonalé téma pro všechny milovnice růžové barvy.',
    image: 'https://images.unsplash.com/photo-1765684145185-387b6c69bef1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaW5rJTIwcGFydHklMjBiYWxsb29ucyUyMGNlbGVicmF0aW9ufGVufDF8fHx8MTc3NDA3NjY1M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    colors: ['#FFB6D9', '#FF69B4', '#FFC0CB', '#FFB3BA', '#FFAEC9'],
    includes: [
      'Růžové balónky všech odstínů',
      'Růžové papírové dekorace',
      'Princess party set',
      'Růžové ubrousky a kelímky',
      'Glitter dekorace',
      'Růžové girlandy',
      'Fotorekvizity',
      'Party klobouky'
    ],
    perfectFor: [
      'Holčičí narozeniny',
      'Baby shower',
      'První narozeniny',
      'Princess party'
    ],
    priceFrom: '999 Kč',
    popularProducts: []
  },
  'pastel-rainbow': {
    slug: 'pastel-rainbow',
    title: 'Pastel Rainbow',
    description: 'Jemné pastelové barvy plné radosti',
    longDescription: 'Jemná duhová paleta, která přináší radost bez přílišné křiklavosti. Moderní a stylové řešení.',
    image: 'https://images.unsplash.com/photo-1732831629066-4fd643d9c129?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0ZWwlMjBiYWxsb29uc3xlbnwxfHx8fDE3NzQwNzYxMzV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    colors: ['#FFB6D9', '#B4E7CE', '#FDE2E4', '#FAD2E1', '#E2ECE9'],
    includes: [
      'Pastelové balónky duha',
      'Rainbow girlandy',
      'Pastelové papírové dekorace',
      'Duhové ubrousky',
      'Pastelové party hračky',
      'Rainbow konfety',
      'Duhové světelné řetězy',
      'Pastelové party klobouky'
    ],
    perfectFor: [
      'Dětské oslavy',
      'Baby shower',
      'První narozeniny',
      'Unicorn party'
    ],
    priceFrom: '899 Kč',
    popularProducts: []
  },
  'colorful-fiesta': {
    slug: 'colorful-fiesta',
    title: 'Colorful Fiesta',
    description: 'Barevná exploze plná energie a zábavy',
    longDescription: 'Živá mexická fiesta s explozí barev! Pompony, vlaječky a nezapomenutelná atmosféra.',
    image: 'https://images.unsplash.com/photo-1759397576098-c1f33b34088f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMHBhcnR5JTIwc3RyZWFtZXJzfGVufDF8fHx8MTc3NDA3NjY1NHww&ixlib=rb-4.1.0&q=80&w=1080',
    colors: ['#FF6B6B', '#FFD93D', '#6BCF7F', '#4ECDC4', '#FF8ED4'],
    includes: [
      'Barevné pompomy',
      'Mexické vlaječky',
      'Živé papírové dekorace',
      'Fiesta balónky',
      'Barevné ubrousky',
      'Papírové květiny',
      'Konfety',
      'Fiesta girlandy'
    ],
    perfectFor: [
      'Tematické party',
      'Narozeniny dospělých',
      'Letní oslavy',
      'Mexická party'
    ],
    priceFrom: '799 Kč',
    popularProducts: []
  },
  'sweet-dessert': {
    slug: 'sweet-dessert',
    title: 'Sweet Dessert',
    description: 'Sladký candy bar pro milovníky dortů',
    longDescription: 'Sladký ráj plný dortů, cupcakes a candy baru. Pro všechny, kdo milují sladkosti!',
    image: 'https://images.unsplash.com/photo-1672698977671-9eb551549dcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNzZXJ0JTIwdGFibGUlMjBwYXJ0eXxlbnwxfHx8fDE3NzQwNzY2NTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    colors: ['#FFB3D9', '#FFDAB9', '#E6E6FA', '#F0E68C', '#FFE4E1'],
    includes: [
      'Candy bar dekorace',
      'Skleněné nádoby na sladkosti',
      'Cupcake stojany',
      'Sladké papírové košíčky',
      'Dekorativní cedulky',
      'Sladké balónky',
      'Třpytivé prvky',
      'Party sáčky na sladkosti'
    ],
    perfectFor: [
      'Dětské narozeniny',
      'Baby shower',
      'Sweet sixteen',
      'Candy bar party'
    ],
    priceFrom: '1 099 Kč',
    popularProducts: []
  },
  'fairy-lights': {
    slug: 'fairy-lights',
    title: 'Fairy Lights Magic',
    description: 'Kouzelná atmosféra se světelnými řetězy',
    longDescription: 'Magické světlo, které promění každý prostor v pohádku. Dokonalé pro večerní oslavy.',
    image: 'https://images.unsplash.com/photo-1671207548553-6c4dc64fbeaf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWlyeSUyMGxpZ2h0cyUyMGRlY29yYXRpb258ZW58MXx8fHwxNzc0MDc2NjU1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    colors: ['#FFD700', '#FFFFFF', '#FFA500', '#FFFF99', '#FFF8DC'],
    includes: [
      'LED světelné řetězy',
      'Hvězdičky na baterie',
      'Lampiony',
      'Svíčky LED',
      'Světelné dekorace',
      'Závěsná světla',
      'Jemné balónky',
      'Třpytivé prvky'
    ],
    perfectFor: [
      'Večerní oslavy',
      'Svatby',
      'Romantické večery',
      'Garden party'
    ],
    priceFrom: '1 399 Kč',
    popularProducts: []
  },
  'champagne': {
    slug: 'champagne',
    title: 'Champagne Celebration',
    description: 'Luxusní oslava se šampaňským a elegancí',
    longDescription: 'Sofistikovaná elegance pro slavnostní příležitosti. Zlaté akcenty a šampaňské tóny.',
    image: 'https://images.unsplash.com/photo-1647905555465-0f9004fbdaed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGFtcGFnbmUlMjBjZWxlYnJhdGlvbiUyMHRvYXN0fGVufDF8fHx8MTc3NDA3NjY1NXww&ixlib=rb-4.1.0&q=80&w=1080',
    colors: ['#D4AF37', '#FFF8DC', '#FFD700', '#F5DEB3', '#FFFFF0'],
    includes: [
      'Zlaté balónky',
      'Champagne skleničky',
      'Luxusní ubrousky',
      'Zlaté dekorace',
      'Elegantní prostírání',
      'Svícny',
      'Konfety zlaté',
      'Slavnostní girlandy'
    ],
    perfectFor: [
      'Silvestr',
      'Výročí',
      'Milestone oslavy',
      'Firemní akce'
    ],
    priceFrom: '1 699 Kč',
    popularProducts: []
  }
};

export function ThemeDetail() {
  const { themeSlug } = useParams<{ themeSlug: string }>();
  const [isLiked, setIsLiked] = useState(false);
  
  // Special handling for football theme
  if (themeSlug === 'fotbal') {
    return <FootballTheme />;
  }
  
  // Special handling for unicorn theme
  if (themeSlug === 'unicorn') {
    return <UnicornTheme />;
  }
  
  // Special handling for Justice League theme
  if (themeSlug === 'justice-league') {
    return <JusticeLeagueTheme />;
  }
  
  const theme = themeSlug ? themesData[themeSlug] : undefined;

  if (!theme) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl mb-4">Téma nenalezeno</h1>
          <Link to="/themes" className="text-[#E91E63] hover:underline">
            ← Zpět na témata
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Back Button */}
      <div className="bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link 
            to="/themes" 
            className="inline-flex items-center gap-2 text-gray-600 hover:text-[#E91E63] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Zpět na témata
          </Link>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative h-[60vh] min-h-[500px] bg-gray-200">
        <img 
          src={theme.image} 
          alt={theme.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        
        {/* Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-5xl md:text-6xl mb-4">{theme.title}</h1>
            <p className="text-2xl opacity-95 max-w-2xl">{theme.description}</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column - Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <section>
              <h2 className="text-3xl mb-4">O tomto tématu</h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                {theme.longDescription}
              </p>
            </section>

            {/* Color Palette */}
            <section>
              <h3 className="text-2xl mb-4">Barevná paleta</h3>
              <div className="flex gap-3 flex-wrap">
                {theme.colors.map((color, index) => (
                  <div key={index} className="text-center">
                    <div 
                      className="w-20 h-20 rounded-xl shadow-lg mb-2"
                      style={{ backgroundColor: color }}
                    />
                    <span className="text-sm text-gray-600 font-mono">{color}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* What's Included */}
            <section>
              <h3 className="text-2xl mb-4">Co balíček obsahuje</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {theme.includes.map((item, index) => (
                  <div key={index} className="flex items-start gap-3 bg-gray-50 p-4 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-[#E91E63] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Perfect For */}
            <section>
              <h3 className="text-2xl mb-4">Ideální pro</h3>
              <div className="flex flex-wrap gap-3">
                {theme.perfectFor.map((occasion, index) => (
                  <span
                    key={index}
                    className="bg-[#E91E63] text-white px-5 py-2 rounded-full text-sm font-medium"
                  >
                    {occasion}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column - Purchase Options */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-8 shadow-xl">
              <div className="text-center mb-6">
                <p className="text-gray-600 mb-2">Cena od</p>
                <div className="text-4xl font-bold text-[#E91E63] mb-4">{theme.priceFrom}</div>
                <p className="text-sm text-gray-600">
                  Cena závisí na velikosti oslavy a zvolených doplňcích
                </p>
              </div>

              <div className="space-y-3 mb-6">
                <button className="w-full bg-[#E91E63] text-white py-4 rounded-full hover:bg-[#C2185B] transition flex items-center justify-center gap-2 font-medium text-lg shadow-lg">
                  <ShoppingCart className="w-5 h-5" />
                  Přidat do košíku
                </button>
                
                <button 
                  onClick={() => setIsLiked(!isLiked)}
                  className={`w-full py-3 rounded-full transition flex items-center justify-center gap-2 ${
                    isLiked 
                      ? 'bg-[#E91E63] text-white' 
                      : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-[#E91E63]'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isLiked ? 'fill-white' : ''}`} />
                  {isLiked ? 'V oblíbených' : 'Přidat do oblíbených'}
                </button>

                <button className="w-full bg-white text-gray-700 py-3 rounded-full border-2 border-gray-200 hover:border-[#E91E63] transition flex items-center justify-center gap-2">
                  <Share2 className="w-5 h-5" />
                  Sdílet téma
                </button>
              </div>

              <div className="border-t pt-6">
                <h4 className="font-bold mb-3 text-gray-900">Potřebujete pomoc?</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Naše party expertky vám poradí s výběrem a přizpůsobí téma vašim představám.
                </p>
                <Link
                  to="/services"
                  className="block w-full text-center bg-white text-[#E91E63] py-3 rounded-full border-2 border-[#E91E63] hover:bg-[#E91E63] hover:text-white transition font-medium"
                >
                  Kontaktovat poradce
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <section className="mt-16 bg-gradient-to-r from-[#E91E63] to-[#C2185B] text-white rounded-2xl p-12 text-center">
          <h2 className="text-3xl md:text-4xl mb-4">
            Chcete personalizované téma?
          </h2>
          <p className="text-xl mb-8 opacity-95 max-w-2xl mx-auto">
            Použijte náš Party Builder a vytvořte si téma přesně podle vašich představ!
          </p>
          <Link
            to="/party-builder"
            className="inline-block bg-white text-[#E91E63] px-8 py-4 rounded-full hover:bg-gray-100 transition font-medium text-lg shadow-lg"
          >
            Spustit Party Builder
          </Link>
        </section>
      </div>

      {/* Related Themes */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-8 text-center">Podobná témata</h2>
          <div className="text-center text-gray-600">
            <Link to="/themes" className="text-[#E91E63] hover:underline">
              Prohlédnout všechna témata →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}