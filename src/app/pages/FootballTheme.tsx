import { Link } from 'react-router';
import { ArrowLeft, ShoppingCart, Package, CheckCircle, Trophy, Star } from 'lucide-react';
import { useState } from 'react';
import { footballProducts, footballPackages, FootballProduct, FootballPackage } from '../data/football-products';
import footballHeroImage from 'figma:asset/fb9b68498a7478f3d44a86d9df695d50e3ad8cb6.png';

export function FootballTheme() {
  const [selectedTab, setSelectedTab] = useState<'products' | 'packages'>('packages');
  const [selectedCategory, setSelectedCategory] = useState<'all' | string>('all');

  const categories = [
    { id: 'all', name: 'Vše', icon: '🏆' },
    { id: 'balonky', name: 'Balónky', icon: '🎈' },
    { id: 'stolovani', name: 'Stolování', icon: '🍽️' },
    { id: 'dekorace', name: 'Dekorace', icon: '🎨' },
    { id: 'doplnky', name: 'Doplňky', icon: '🎉' },
    { id: 'dort', name: 'Dort', icon: '🎂' }
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? footballProducts 
    : footballProducts.filter(p => p.category === selectedCategory);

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

      {/* Hero Section */}
      <div className="relative h-[70vh] min-h-[600px] bg-gray-200">
        <img 
          src={footballHeroImage}
          alt="Fotbalová party dekorace"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <Trophy className="w-12 h-12 text-yellow-400" />
              <span className="bg-yellow-400 text-black px-4 py-1.5 rounded-full text-sm font-bold">
                BESTSELLER
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl mb-4">Fotbalová party 🏆</h1>
            <p className="text-2xl opacity-95 max-w-3xl">
              Kompletní výbava pro fotbalové fanoušky všech věkových kategorií. 
              Vyberte si jednotlivé produkty nebo ušetřete s našimi balíčky!
            </p>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="sticky top-20 z-20 bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-4">
            <button
              onClick={() => setSelectedTab('packages')}
              className={`px-6 py-4 font-medium transition-all flex items-center gap-2 border-b-2 ${
                selectedTab === 'packages'
                  ? 'border-[#E91E63] text-[#E91E63]'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <Package className="w-5 h-5" />
              Party balíčky
              <span className="bg-green-500 text-white text-xs px-2 py-0.5 rounded-full">
                Ušetřete až 500 Kč
              </span>
            </button>
            <button
              onClick={() => setSelectedTab('products')}
              className={`px-6 py-4 font-medium transition-all flex items-center gap-2 border-b-2 ${
                selectedTab === 'products'
                  ? 'border-[#E91E63] text-[#E91E63]'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <ShoppingCart className="w-5 h-5" />
              Jednotlivé produkty
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {selectedTab === 'packages' ? (
          <div>
            {/* Packages Header */}
            <div className="text-center mb-12">
              <h2 className="text-4xl mb-4">Fotbalové party balíčky</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Vyberme kompletní balíček a ušetřete. Každý balíček obsahuje vše potřebné 
                pro skvělou fotbalovou oslavu!
              </p>
            </div>

            {/* Packages Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {footballPackages.map((pkg) => (
                <PackageCard key={pkg.id} package={pkg} />
              ))}
            </div>

            {/* Why Packages CTA */}
            <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8 mb-12">
              <div className="flex items-start gap-6">
                <div className="bg-green-500 text-white w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 text-2xl">
                  💰
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">
                    Proč si vybrat balíček?
                  </h3>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <span className="font-semibold">Ušetříte peníze</span>
                      </div>
                      <p className="text-sm text-gray-600">
                        Až o 30% levnější než nákup jednotlivě
                      </p>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <span className="font-semibold">Ušetříte čas</span>
                      </div>
                      <p className="text-sm text-gray-600">
                        Vše potřebné na jednom místě
                      </p>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <span className="font-semibold">Sladění barev</span>
                      </div>
                      <p className="text-sm text-gray-600">
                        Profesionálně sladěné produkty
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div>
            {/* Category Filter */}
            <div className="mb-8">
              <h2 className="text-2xl mb-4">Vyberte kategorii</h2>
              <div className="flex flex-wrap gap-3">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-5 py-2.5 rounded-full transition-all flex items-center gap-2 ${
                      selectedCategory === cat.id
                        ? 'bg-[#E91E63] text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <span>{cat.icon}</span>
                    <span className="font-medium">{cat.name}</span>
                    {cat.id !== 'all' && (
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        selectedCategory === cat.id
                          ? 'bg-white/20 text-white'
                          : 'bg-gray-200 text-gray-600'
                      }`}>
                        {footballProducts.filter(p => p.category === cat.id).length}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <section className="bg-gradient-to-r from-green-600 via-blue-600 to-green-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Trophy className="w-16 h-16 mx-auto mb-6 text-yellow-300" />
          <h2 className="text-4xl md:text-5xl mb-6">
            Připraveni na vítěznou oslavu?
          </h2>
          <p className="text-xl mb-8 opacity-95">
            Máte otázky? Náš tým vám rád poradí s výběrem produktů nebo balíčku!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/party-builder"
              className="bg-white text-green-600 px-8 py-4 rounded-full hover:bg-gray-100 transition text-lg font-medium shadow-lg"
            >
              Vytvořit vlastní party
            </Link>
            <Link
              to="/services"
              className="bg-yellow-400 text-gray-900 px-8 py-4 rounded-full hover:bg-yellow-300 transition text-lg font-medium shadow-lg"
            >
              Kontaktovat poradce
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function PackageCard({ package: pkg }: { package: FootballPackage }) {
  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-1 border-2 border-gray-100">
      {/* Image */}
      <div className="relative h-64">
        <img 
          src={pkg.image} 
          alt={pkg.name}
          className="w-full h-full object-cover"
        />
        {/* Savings Badge */}
        <div className="absolute top-4 right-4 bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-full font-bold shadow-lg">
          Ušetříte {pkg.savings} Kč
        </div>
        {/* People count */}
        <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-1.5 rounded-full text-sm">
          Pro {pkg.forPeople} osob
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
        <p className="text-gray-600 mb-4">{pkg.description}</p>

        {/* Price */}
        <div className="flex items-baseline gap-3 mb-4">
          <span className="text-4xl font-bold text-[#E91E63]">{pkg.price} Kč</span>
          <span className="text-xl text-gray-400 line-through">{pkg.originalPrice} Kč</span>
        </div>

        {/* Includes */}
        <div className="mb-6">
          <h4 className="font-semibold mb-3 text-gray-900">Co obsahuje:</h4>
          <ul className="space-y-2">
            {pkg.includes.slice(0, 5).map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
            {pkg.includes.length > 5 && (
              <li className="text-sm text-[#E91E63] font-medium">
                + {pkg.includes.length - 5} dalších položek
              </li>
            )}
          </ul>
        </div>

        {/* CTA */}
        <button className="w-full bg-[#E91E63] text-white py-3 rounded-full hover:bg-[#C2185B] transition flex items-center justify-center gap-2 font-medium shadow-lg">
          <ShoppingCart className="w-5 h-5" />
          Přidat do košíku
        </button>
      </div>
    </div>
  );
}

function ProductCard({ product }: { product: FootballProduct }) {
  const categoryIcons = {
    dekorace: '🎨',
    stolovani: '🍽️',
    balonky: '🎈',
    doplnky: '🎉',
    dort: '🎂'
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1">
      {/* Image */}
      <div className="relative h-48 bg-gray-100">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover"
        />
        {/* Category badge */}
        <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
          <span>{categoryIcons[product.category]}</span>
        </div>
        {/* Stock indicator */}
        {product.stock < 20 && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
            Zbývá {product.stock} ks
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold mb-2 text-gray-900 line-clamp-2 min-h-[3rem]">
          {product.name}
        </h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {product.description}
        </p>

        {/* Price and CTA */}
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-[#E91E63]">
            {product.price} Kč
          </span>
          <button className="bg-[#E91E63] text-white p-2 rounded-full hover:bg-[#C2185B] transition shadow-md">
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}