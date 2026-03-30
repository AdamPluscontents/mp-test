import { Link } from 'react-router';
import { ArrowLeft, ShoppingCart, Heart, Share2, CheckCircle, Star } from 'lucide-react';
import { useState } from 'react';
import justiceLeagueImg from 'figma:asset/df00b61fc7372b848e458af73335ffdf0d562d44.png';

export function JusticeLeagueTheme() {
  const [isLiked, setIsLiked] = useState(false);
  const [selectedSize, setSelectedSize] = useState('medium');

  const sizeOptions = [
    { id: 'small', name: 'Malá party', guests: 'do 10 hostů', price: '899 Kč' },
    { id: 'medium', name: 'Střední party', guests: '10-20 hostů', price: '1 299 Kč' },
    { id: 'large', name: 'Velká party', guests: '20+ hostů', price: '1 799 Kč' },
  ];

  const includes = [
    'Balónková sada Justice League (Batman, Superman, Wonder Woman)',
    'Papírové talíře a kelímky s motivy hrdinů',
    'Párty ubrousky s logem Justice League',
    'Narozeninový banner "Happy Birthday"',
    'Dekorace na dort se superhrdiny',
    'Párty klobouky s maskami hrdinů',
    'Fotorekvizity (masky, štíty, symboly)',
    'Dárkové tašky pro hosty',
  ];

  const perfectFor = [
    'Chlapecké narozeniny 4-10 let',
    'Superhero party',
    'Tematická oslava pro fanoušky DC',
    'Kamarádská párty',
  ];

  const relatedProducts = [
    {
      id: 'jl-001',
      name: 'Justice League party set komplet',
      price: '599 Kč',
      image: justiceLeagueImg,
    },
    {
      id: 'jl-002',
      name: 'Superhero balónky mix',
      price: '249 Kč',
      image: justiceLeagueImg,
    },
    {
      id: 'jl-003',
      name: 'Batman maska party dekorace',
      price: '159 Kč',
      image: justiceLeagueImg,
    },
    {
      id: 'jl-004',
      name: 'Wonder Woman štít fotorekvizita',
      price: '189 Kč',
      image: justiceLeagueImg,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Back Button */}
      <div className="bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link 
            to="/themes/kids" 
            className="inline-flex items-center gap-2 text-gray-600 hover:text-[#E91E63] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Zpět na dětská témata
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-blue-900 via-gray-900 to-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left - Image */}
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={justiceLeagueImg} 
                  alt="Justice League Party"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute top-4 right-4 bg-[#E91E63] text-white px-4 py-2 rounded-full text-sm font-medium flex items-center gap-1">
                <Star className="w-4 h-4 fill-white" />
                <span>Bestseller</span>
              </div>
            </div>

            {/* Right - Info */}
            <div>
              <div className="inline-block bg-blue-600 text-white px-4 py-1 rounded-full text-sm mb-4">
                Licenční téma
              </div>
              <h1 className="text-5xl md:text-6xl mb-4">Justice League</h1>
              <p className="text-xl md:text-2xl opacity-90 mb-6">
                Superhrdinská liga pro zachránce světa
              </p>
              <p className="text-lg opacity-80 leading-relaxed">
                Oslavte narozeniny s nejsilnějšími superhrdiny DC! Batman, Superman, Wonder Woman 
                a další členové Justice League vytvoří nezapomenutelnou atmosféru pro malé hrdiny. 
                Kompletní party výbava s autentickými motivy a barvami pro epickou oslavu.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column - Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* SEO Description */}
            <section>
              <h2 className="text-3xl mb-4">O tématu Justice League</h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                Justice League party téma je perfektní volbou pro všechny malé fanoušky DC superhrdinů. 
                Naše kolekce obsahuje kompletní výbavu s motivy Batmana, Supermana, Wonder Woman, Flash, 
                Aquamana a dalších oblíbených hrdinů.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                Každý detail je navržen s láskou k originálu - od ikonických log až po charakteristické 
                barvy jednotlivých hrdinů. Vytvořte atmosféru, která přenese děti přímo do Halls of Justice!
              </p>
            </section>

            {/* Color Palette */}
            <section>
              <h3 className="text-2xl mb-4">Barevná paleta</h3>
              <div className="flex gap-3 flex-wrap">
                {[
                  { color: '#1A5490', name: 'Batman Blue' },
                  { color: '#DC143C', name: 'Superman Red' },
                  { color: '#FFD700', name: 'Wonder Woman Gold' },
                  { color: '#000000', name: 'Hero Black' },
                  { color: '#C0C0C0', name: 'Justice Silver' },
                ].map((item, index) => (
                  <div key={index} className="text-center">
                    <div 
                      className="w-20 h-20 rounded-xl shadow-lg mb-2"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm text-gray-600">{item.name}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* What's Included */}
            <section>
              <h3 className="text-2xl mb-4">Co balíček obsahuje</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {includes.map((item, index) => (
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
                {perfectFor.map((occasion, index) => (
                  <span
                    key={index}
                    className="bg-[#E91E63] text-white px-5 py-2 rounded-full text-sm font-medium"
                  >
                    {occasion}
                  </span>
                ))}
              </div>
            </section>

            {/* Tips */}
            <section className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-2xl mb-4 text-blue-900">Tipy pro perfektní Justice League party</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold">•</span>
                  <span>Vytvořte "Hall of Justice" vstupní zónu s bannery a balónky</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold">•</span>
                  <span>Připravte superhero training camp s překážkovou dráhou</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold">•</span>
                  <span>Rozdejte dětem masky jejich oblíbených hrdinů hned na začátku</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold">•</span>
                  <span>Nachystejte "superhero missions" - úkoly pro děti</span>
                </li>
              </ul>
            </section>
          </div>

          {/* Right Column - Purchase Options */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 shadow-xl">
              {/* Size Selection */}
              <div className="mb-6">
                <h4 className="font-bold mb-3 text-gray-900">Velikost party</h4>
                <div className="space-y-2">
                  {sizeOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setSelectedSize(option.id)}
                      className={`w-full p-4 rounded-lg border-2 transition text-left ${
                        selectedSize === option.id
                          ? 'border-[#E91E63] bg-pink-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-medium text-gray-900">{option.name}</div>
                          <div className="text-sm text-gray-600">{option.guests}</div>
                        </div>
                        <div className="font-bold text-[#E91E63]">{option.price}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="text-center mb-6 pb-6 border-b">
                <p className="text-sm text-gray-600 mb-2">Celková cena</p>
                <div className="text-4xl font-bold text-[#E91E63]">
                  {sizeOptions.find(opt => opt.id === selectedSize)?.price}
                </div>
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

              <div className="bg-white rounded-lg p-4 mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium">Skladem - expedice do 24h</span>
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium">Doprava zdarma nad 1500 Kč</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium">Možnost vrácení do 14 dnů</span>
                </div>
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

        {/* Related Products */}
        <section className="mt-16">
          <h2 className="text-3xl mb-8">Související produkty</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition"
              >
                <div className="aspect-square bg-gray-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-gray-900 mb-2 group-hover:text-[#E91E63] transition">
                    {product.name}
                  </h3>
                  <p className="text-lg font-bold text-[#E91E63]">{product.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-12 text-center">
          <h2 className="text-3xl md:text-4xl mb-4">
            Objevte další superhero témata
          </h2>
          <p className="text-xl mb-8 opacity-95 max-w-2xl mx-auto">
            Máme spoustu dalších licenčních témat s vašimi oblíbenými hrdiny!
          </p>
          <Link
            to="/themes/kids"
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-full hover:bg-gray-100 transition font-medium text-lg shadow-lg"
          >
            Prohlédnout všechna témata
          </Link>
        </section>
      </div>
    </div>
  );
}
