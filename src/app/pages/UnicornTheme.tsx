import { Link } from 'react-router';
import { ArrowLeft, ShoppingCart, Package, CheckCircle, Sparkles, Star, Heart } from 'lucide-react';
import { useState } from 'react';
import { unicornProducts, unicornPackages, UnicornProduct, UnicornPackage } from '../data/unicorn-products';
import unicornHeroImage from 'figma:asset/33a85d41edce1f15b69ddcc01261780474aab253.png';

export function UnicornTheme() {
  const [selectedTab, setSelectedTab] = useState<'products' | 'packages'>('packages');
  const [selectedCategory, setSelectedCategory] = useState<'all' | string>('all');

  const categories = [
    { id: 'all', name: 'Vše', icon: '🦄' },
    { id: 'dekorace', name: 'Dekorace', icon: '✨' },
    { id: 'stolovani', name: 'Stolování', icon: '🍽️' },
    { id: 'balonky', name: 'Balónky', icon: '🎈' },
    { id: 'doplnky', name: 'Doplňky', icon: '🎁' },
    { id: 'dort', name: 'Dort', icon: '🎂' }
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? unicornProducts 
    : unicornProducts.filter(p => p.category === selectedCategory);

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
      <div className="relative h-[70vh] min-h-[600px] bg-gradient-to-br from-pink-100 to-purple-100">
        <img 
          src={unicornHeroImage}
          alt="Unicorn Dreams party dekorace"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-12 h-12 text-pink-300" />
              <span className="bg-pink-500 text-white px-4 py-1.5 rounded-full text-sm font-bold">
                NEJOBLÍBENĚJŠÍ U DĚTÍ
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl mb-4">Unicorn Dreams 🦄</h1>
            <p className="text-2xl opacity-95 max-w-3xl">
              Magická jednorožcová kolekce plná pastelových barev a třpytek. 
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
              <span className="bg-pink-500 text-white text-xs px-2 py-0.5 rounded-full">
                Ušetřete až 700 Kč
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
              <span className="bg-gray-200 text-gray-700 text-xs px-2 py-0.5 rounded-full">
                {unicornProducts.length}
              </span>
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
              <h2 className="text-4xl mb-4">Jednorožcové party balíčky</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Vyberme kompletní balíček a ušetřete. Každý balíček obsahuje vše potřebné 
                pro magickou jednorožcovou oslavu!
              </p>
            </div>

            {/* Packages Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {unicornPackages.map((pkg) => (
                <PackageCard key={pkg.id} package={pkg} />
              ))}
            </div>

            {/* Why Packages CTA */}
            <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-8 mb-12">
              <div className="flex items-start gap-6">
                <div className="bg-pink-500 text-white w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 text-2xl">
                  💰
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">
                    Proč si vybrat balíček?
                  </h3>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="w-5 h-5 text-pink-600" />
                        <span className="font-semibold">Ušetříte peníze</span>
                      </div>
                      <p className="text-sm text-gray-600">
                        Až o 30% levnější než nákup jednotlivě
                      </p>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="w-5 h-5 text-pink-600" />
                        <span className="font-semibold">Ušetříte čas</span>
                      </div>
                      <p className="text-sm text-gray-600">
                        Vše potřebné na jednom místě
                      </p>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="w-5 h-5 text-pink-600" />
                        <span className="font-semibold">Sladění barev</span>
                      </div>
                      <p className="text-sm text-gray-600">
                        Profesionálně sladěné pastelové produkty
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
                        {unicornProducts.filter(p => p.category === cat.id).length}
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
      <section className="bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Sparkles className="w-16 h-16 mx-auto mb-6 text-pink-200" />
          <h2 className="text-4xl md:text-5xl mb-6">
            Připraveni na magickou oslavu?
          </h2>
          <p className="text-xl mb-8 opacity-95">
            Máte otázky? Náš tým vám rád poradí s výběrem produktů nebo balíčku!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/party-builder"
              className="bg-white text-pink-600 px-8 py-4 rounded-full hover:bg-gray-100 transition text-lg font-medium shadow-lg"
            >
              Vytvořit vlastní party
            </Link>
            <Link
              to="/services"
              className="bg-purple-600 text-white px-8 py-4 rounded-full hover:bg-purple-700 transition text-lg font-medium shadow-lg"
            >
              Kontaktovat poradce
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function PackageCard({ package: pkg }: { package: UnicornPackage }) {
  return (
    <div className={`bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-1 ${
      pkg.isPopular ? 'border-2 border-pink-500' : 'border-2 border-gray-100'
    }`}>
      {/* Image */}
      <div className="relative h-64">
        <img 
          src={pkg.image} 
          alt={pkg.name}
          className="w-full h-full object-cover"
        />
        {/* Savings Badge */}
        <div className="absolute top-4 right-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-4 py-2 rounded-full font-bold shadow-lg">
          Ušetříte {pkg.savings} Kč
        </div>
        {/* Popular Badge */}
        {pkg.isPopular && (
          <div className="absolute top-4 left-4 bg-yellow-400 text-gray-900 px-3 py-1.5 rounded-full text-sm font-bold flex items-center gap-1">
            <Star className="w-4 h-4 fill-gray-900" />
            NEJOBLÍBENĚJŠÍ
          </div>
        )}
        {/* People count */}
        <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-1.5 rounded-full text-sm">
          Pro {pkg.forPeople} osob
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-2xl font-bold mb-2 text-gray-900">{pkg.name}</h3>
        <p className="text-gray-600 mb-4">{pkg.description}</p>

        {/* Price */}
        <div className="flex items-baseline gap-3 mb-4">
          <span className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            {pkg.price} Kč
          </span>
          <span className="text-gray-400 line-through text-lg">
            {pkg.originalPrice} Kč
          </span>
        </div>

        {/* What's included */}
        <div className="mb-6">
          <p className="text-sm font-semibold text-gray-700 mb-2">Balíček obsahuje:</p>
          <div className="space-y-1.5 max-h-48 overflow-y-auto">
            {pkg.includes.map((item, index) => (
              <div key={index} className="flex items-start gap-2 text-sm text-gray-600">
                <CheckCircle className="w-4 h-4 text-pink-500 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <button className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-3 rounded-full hover:shadow-lg transition font-medium flex items-center justify-center gap-2">
          <ShoppingCart className="w-5 h-5" />
          Přidat do košíku
        </button>
      </div>
    </div>
  );
}

function ProductCard({ product }: { product: UnicornProduct }) {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden border border-gray-100">
      {/* Image */}
      <div className="relative aspect-square bg-gradient-to-br from-pink-50 to-purple-50">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover"
        />
        {/* Like button */}
        <button
          onClick={() => setIsLiked(!isLiked)}
          className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition shadow-md"
        >
          <Heart
            className={`w-5 h-5 transition ${
              isLiked
                ? 'fill-pink-500 text-pink-500'
                : 'text-gray-400'
            }`}
          />
        </button>
        {/* Stock warning */}
        {product.stock < 30 && (
          <div className="absolute top-3 left-3 bg-red-500 text-white text-xs px-3 py-1 rounded-full font-medium">
            Pouze {product.stock} ks
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 min-h-[3rem] text-sm">
          {product.name}
        </h3>
        <p className="text-xs text-gray-600 mb-3 line-clamp-2 min-h-[2.5rem]">
          {product.description}
        </p>

        {/* Price and CTA */}
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            {product.price} Kč
          </span>
          <button className="bg-gradient-to-r from-pink-500 to-purple-500 text-white p-2.5 rounded-full hover:shadow-lg transition">
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
