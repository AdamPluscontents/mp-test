import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { Star, Heart, ShoppingCart, Truck, Package, Shield, Share2, Plus, Minus, Check } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { getProductById, getRelatedProducts } from '../data/products';
import { useCart } from '../context/CartContext';

export function ProductDetail() {
  const { productId } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedTab, setSelectedTab] = useState<'description' | 'details' | 'reviews'>('description');
  const [addedToCart, setAddedToCart] = useState(false);
  const { addToCart } = useCart();
  
  // Nové stavy pro náfuk balónků
  const [inflationType, setInflationType] = useState<'none' | 'air' | 'helium'>('none');
  const [pickupLocation, setPickupLocation] = useState('vinohrady');

  // Načteme produkt podle ID z centrální databáze
  const productData = getProductById(Number(productId));
  
  // Fallback na default produkt pokud ID neexistuje
  const product = productData || {
    id: productId,
    name: 'Růžové latexové balonky - 30 cm',
    price: 89,
    originalPrice: 129,
    rating: 4.8,
    reviews: 124,
    inStock: true,
    sku: 'BAL-PINK-30',
    category: 'Balonky / Latexové balonky',
    image: 'https://images.unsplash.com/photo-1765684145185-387b6c69bef1?w=800',
    images: [
      'https://images.unsplash.com/photo-1765684145185-387b6c69bef1?w=800',
      'https://images.unsplash.com/photo-1646564424029-be5c10312735?w=800',
      'https://images.unsplash.com/photo-1732831629066-4fd643d9c129?w=800',
      'https://images.unsplash.com/photo-1602328790041-ee36d98e677c?w=800',
    ],
    description: `Krásné růžové latexové balonky v průměru 30 cm jsou ideální pro jakoukoli oslavu. 
    Vyrobeny z kvalitního latexu, který zajišťuje dlouhou výdrž a snadné nafouknutí. 
    
    Tyto balonky jsou dokonalé pro narozeninové oslavy, svatby, baby shower nebo jakoukoliv jinou slavnostní příležitost. 
    Jejich jemná růžová barva dodá každé události romantický a elegantní nádech.`,
    features: [
      'Průměr: 30 cm',
      'Materiál: 100% latex',
      'Balení: 10 kusů',
      'Barva: růžová (pastelová)',
      'Možnost nafouknutí vzduchem i héliem',
      'Biologicky rozložitelný materiál',
      'Výdrž: až 12 hodin s héliem, několik dní se vzduchem',
    ],
    specifications: {
      'Výrobce': 'PartyPro International',
      'Země původu': 'Evropská unie',
      'Materiál': 'Přírodní latex',
      'Velikost': '30 cm (nafouknutý)',
      'Hmotnost': '50 g (balení)',
      'Certifikace': 'EN 71 (bezpečnost hraček)',
    },
    shipping: {
      freeFrom: 500,
      deliveryTime: '1-3 pracovní dny',
      price: 79,
    },
  };

  // Načteme související produkty
  const relatedProductsData = getRelatedProducts(Number(productId), 4);
  const relatedProducts = relatedProductsData.length > 0 ? relatedProductsData : [
    {
      id: 2,
      name: 'Fóliový balónek číslo 1 - zlatý',
      price: 149,
      image: 'https://images.unsplash.com/photo-1769038934416-0292cbe5842a?w=600',
      category: 'Balonky',
      rating: 4.9,
      reviews: 89,
      inStock: true,
    },
    {
      id: 3,
      name: 'Balónková sada - Happy Birthday',
      price: 299,
      image: 'https://images.unsplash.com/photo-1602328790041-ee36d98e677c?w=600',
      category: 'Balonky',
      rating: 4.7,
      reviews: 156,
      inStock: true,
    },
    {
      id: 4,
      name: 'Pastelové balonky - mix barev',
      price: 119,
      image: 'https://images.unsplash.com/photo-1732831629066-4fd643d9c129?w=600',
      category: 'Balonky',
      rating: 4.6,
      reviews: 203,
      inStock: true,
    },
    {
      id: 6,
      name: 'Balónky ve tvaru hvězd',
      price: 179,
      image: 'https://images.unsplash.com/photo-1766086650841-d9aad4249c30?w=600',
      category: 'Balonky',
      rating: 4.8,
      reviews: 92,
      inStock: true,
    },
  ];

  const reviews = [
    {
      name: 'Petra K.',
      rating: 5,
      date: '15. března 2026',
      comment: 'Nádherné balonky, krásná barva a výborná kvalita! Naše dcera byla nadšená.',
      verified: true,
    },
    {
      name: 'Jana M.',
      rating: 5,
      date: '10. března 2026',
      comment: 'Perfektní balonky na baby shower. Vydržely celý den a vypadaly skvěle.',
      verified: true,
    },
    {
      name: 'Lucie H.',
      rating: 4,
      date: '5. března 2026',
      comment: 'Kvalitní produkt, jen bych ocenila větší balení.',
      verified: true,
    },
  ];

  const increaseQuantity = () => setQuantity(q => q + 1);
  const decreaseQuantity = () => setQuantity(q => (q > 1 ? q - 1 : 1));
  
  // Kontrola, zda je produkt balónek
  const isBalloonProduct = product.category?.toLowerCase().includes('balonky') || 
                           product.category?.toLowerCase().includes('balónky');
  
  // Ceny za náfuk
  const inflationPrices = {
    none: 0,
    air: 10,
    helium: 25,
  };
  
  // Výpočet celkové ceny produktu včetně náfuku
  const getTotalPrice = () => {
    const inflationPrice = inflationPrices[inflationType];
    return product.price + inflationPrice;
  };

  const handleAddToCart = () => {
    // Vytvoříme upravený produkt s cenou včetně náfuku
    const productWithInflation = {
      ...product,
      price: getTotalPrice(),
      inflationInfo: inflationType !== 'none' ? {
        type: inflationType,
        price: inflationPrices[inflationType],
        location: pickupLocation,
      } : undefined,
    };
    
    addToCart(productWithInflation, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Link to="/" className="hover:text-[#E91E63] transition">Domů</Link>
            <span>/</span>
            <Link to="/catalog" className="hover:text-[#E91E63] transition">Katalog</Link>
            <span>/</span>
            <Link to="/catalog/balonky" className="hover:text-[#E91E63] transition">Balonky</Link>
            <span>/</span>
            <span className="text-[#E91E63]">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Product Section */}
      <section className="py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Images */}
            <div>
              <div className="relative mb-4 rounded-2xl overflow-hidden bg-gray-100 aspect-square">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.originalPrice && (
                  <div className="absolute top-4 left-4 bg-[#E91E63] text-white px-4 py-2 rounded-full text-sm md:text-base">
                    Sleva {Math.round((1 - product.price / product.originalPrice) * 100)}%
                  </div>
                )}
              </div>

              <div className="grid grid-cols-4 gap-2 md:gap-4">
                {product.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative rounded-lg overflow-hidden aspect-square border-2 transition ${
                      selectedImage === index
                        ? 'border-[#E91E63]'
                        : 'border-gray-200 hover:border-[#E91E63]/50'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-4">
                <Link to="/catalog/balonky" className="text-sm text-[#E91E63] hover:underline">
                  {product.category}
                </Link>
              </div>

              <h1 className="text-2xl md:text-4xl mb-4">{product.name}</h1>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 md:w-5 md:h-5 ${
                          i < Math.floor(product.rating)
                            ? 'text-[#E91E63] fill-[#E91E63]'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs md:text-sm text-gray-600">
                    {product.rating} ({product.reviews} hodnocení)
                  </span>
                </div>
              </div>

              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-3xl md:text-5xl text-[#E91E63]">{product.price} Kč</span>
                {product.originalPrice && (
                  <span className="text-xl md:text-2xl text-gray-400 line-through">
                    {product.originalPrice} Kč
                  </span>
                )}
              </div>

              <p className="text-gray-600 mb-6 leading-relaxed text-sm md:text-base">
                {product.description.split('\\n')[0]}
              </p>

              {/* Balloon Inflation Service - pouze pro balónky */}
              {isBalloonProduct && (
                <div className="bg-gradient-to-br from-[#FCE4EC] to-[#F8BBD0] rounded-2xl p-6 mb-6 border-2 border-[#E91E63]/20">
                  <div className="flex items-center gap-2 mb-4">
                    <Package className="w-6 h-6 text-[#E91E63]" />
                    <h3 className="text-lg text-[#E91E63]">Předplacený náfuk při osobním odběru</h3>
                  </div>
                  
                  <p className="text-sm text-gray-700 mb-4">
                    Vyberte si náfuk balónků a při osobním odběru na našem odběrném místě budou balónky připravené nafouklé!
                  </p>

                  {/* Typ náfuku */}
                  <div className="space-y-3 mb-4">
                    <label className="flex items-start gap-3 p-4 bg-white rounded-xl cursor-pointer border-2 transition hover:border-[#E91E63] group">
                      <input
                        type="radio"
                        name="inflation"
                        value="none"
                        checked={inflationType === 'none'}
                        onChange={() => setInflationType('none')}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900 mb-1">Bez náfuku</div>
                        <p className="text-sm text-gray-600">Nafouknu si balónky sám/sama</p>
                      </div>
                      <span className="font-bold text-[#E91E63]">0 Kč</span>
                    </label>

                    <label className="flex items-start gap-3 p-4 bg-white rounded-xl cursor-pointer border-2 transition hover:border-[#E91E63] group">
                      <input
                        type="radio"
                        name="inflation"
                        value="air"
                        checked={inflationType === 'air'}
                        onChange={() => setInflationType('air')}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900 mb-1">Náfuk vzduchem</div>
                        <p className="text-sm text-gray-600">Balónky nafouklé vzduchem (na zavěšení nebo dekoraci)</p>
                      </div>
                      <span className="font-bold text-[#E91E63]">+10 Kč</span>
                    </label>

                    <label className="flex items-start gap-3 p-4 bg-white rounded-xl cursor-pointer border-2 transition hover:border-[#E91E63] group">
                      <input
                        type="radio"
                        name="inflation"
                        value="helium"
                        checked={inflationType === 'helium'}
                        onChange={() => setInflationType('helium')}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900 mb-1">Náfuk héliem ⭐</div>
                        <p className="text-sm text-gray-600">Balónky nafouklé héliem (budou létat!)</p>
                      </div>
                      <span className="font-bold text-[#E91E63]">+25 Kč</span>
                    </label>
                  </div>

                  {/* Výběr odběrného místa - zobrazíme pouze pokud je zvolen náfuk */}
                  {inflationType !== 'none' && (
                    <div className="bg-white rounded-xl p-4 border-2 border-[#E91E63]/30">
                      <label className="block text-sm font-semibold mb-3 text-gray-900">
                        Vyberte odběrné místo:
                      </label>
                      <select
                        value={pickupLocation}
                        onChange={(e) => setPickupLocation(e.target.value)}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E91E63] focus:border-transparent"
                      >
                        <option value="vinohrady">Praha - Vinohrady</option>
                        <option value="zizkov">Praha - Žižkov</option>
                        <option value="brno">Brno - Centrum</option>
                        <option value="bambule">Hračkářství Bambule - kterákoli pobočka</option>
                      </select>
                      
                      {/* Info o Bambule */}
                      {pickupLocation === 'bambule' && (
                        <div className="mt-3 bg-[#F3E5F5] rounded-lg p-4 border-2 border-purple-200">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                              <Package className="w-5 h-5 text-purple-600" />
                            </div>
                            <div>
                              <p className="font-semibold text-purple-900 mb-1">
                                🎉 Nafoukneme a vydáme v každém hračkářství Bambule!
                              </p>
                              <p className="text-sm text-purple-700">
                                Vaši objednávku s nafouknutými balónky si můžete vyzvednout v jakékoli pobočce Bambule po celé ČR. 
                                Po objednávce vám zašleme seznam poboček a vy si vyberete tu nejvhodnější!
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      <div className="mt-3 bg-[#FCE4EC] rounded-lg p-3">
                        <p className="text-sm text-gray-700">
                          <strong>Cena s náfukem:</strong>{' '}
                          <span className="text-xl text-[#E91E63] font-bold">
                            {getTotalPrice()} Kč
                          </span>
                          {inflationType !== 'none' && (
                            <span className="text-gray-600 ml-2">
                              (produkt {product.price} Kč + náfuk {inflationPrices[inflationType]} Kč)
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                  )}
                  
                  {/* Bonusy služby náfuku */}
                  {isBalloonProduct && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                      <div className="text-center p-4 bg-white rounded-xl border border-gray-100 hover:shadow-md transition">
                        <div className="w-12 h-12 bg-[#FCE4EC] rounded-full flex items-center justify-center mx-auto mb-3">
                          <Heart className="w-6 h-6 text-[#E91E63]" />
                        </div>
                        <h4 className="font-semibold text-gray-900 mb-1">S láskou vytvořeno</h4>
                        <p className="text-xs text-gray-600">
                          Každý balónek pečlivě nafouknutý s láskou k detailu
                        </p>
                      </div>
                      
                      <div className="text-center p-4 bg-white rounded-xl border border-gray-100 hover:shadow-md transition">
                        <div className="w-12 h-12 bg-[#FCE4EC] rounded-full flex items-center justify-center mx-auto mb-3">
                          <Package className="w-6 h-6 text-[#E91E63]" />
                        </div>
                        <h4 className="font-semibold text-gray-900 mb-1">Kompletní balíčky</h4>
                        <p className="text-xs text-gray-600">
                          Vše, co potřebujete pro oslavu na jednom místě
                        </p>
                      </div>
                      
                      <div className="text-center p-4 bg-white rounded-xl border border-gray-100 hover:shadow-md transition">
                        <div className="w-12 h-12 bg-[#FCE4EC] rounded-full flex items-center justify-center mx-auto mb-3">
                          <Star className="w-6 h-6 text-[#E91E63]" />
                        </div>
                        <h4 className="font-semibold text-gray-900 mb-1">Kreativní návrhy</h4>
                        <p className="text-xs text-gray-600">
                          Nechte se inspirovat našimi unikátními tématy
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Key Features */}
              <div className="bg-[#FCE4EC] rounded-xl p-6 mb-6">
                <h3 className="mb-3 text-[#E91E63]">Klíčové vlastnosti:</h3>
                <ul className="space-y-2">
                  {product.features.slice(0, 4).map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-[#E91E63] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quantity & Add to Cart */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-6">
                <div className="flex items-center border-2 border-gray-200 rounded-lg overflow-hidden w-full sm:w-auto">
                  <button
                    onClick={decreaseQuantity}
                    className="p-3 hover:bg-gray-100 transition"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <span className="px-8 text-lg flex-1 text-center">{quantity}</span>
                  <button
                    onClick={increaseQuantity}
                    className="p-3 hover:bg-gray-100 transition"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-[#E91E63] text-white py-4 px-6 rounded-lg hover:bg-[#C2185B] transition flex items-center justify-center gap-3 font-semibold text-base"
                >
                  <ShoppingCart className="w-6 h-6" />
                  <span>{addedToCart ? 'Přidáno do košíku' : 'Přidat do košíku'}</span>
                </button>

                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="hidden sm:flex w-14 h-14 border-2 border-gray-200 rounded-lg items-center justify-center hover:border-[#E91E63] hover:bg-[#FCE4EC] transition"
                >
                  <Heart
                    className={`w-6 h-6 ${
                      isFavorite ? 'text-[#E91E63] fill-[#E91E63]' : 'text-gray-400'
                    }`}
                  />
                </button>
              </div>

              {/* Shipping Info */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                  <Truck className="w-6 h-6 text-[#E91E63] flex-shrink-0" />
                  <div>
                    <div className="text-sm font-semibold">Doprava</div>
                    <div className="text-xs text-gray-500">
                      {product.shipping.deliveryTime}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                  <Package className="w-6 h-6 text-[#E91E63] flex-shrink-0" />
                  <div>
                    <div className="text-sm font-semibold">Skladem</div>
                    <div className="text-xs text-gray-500">Expedice do 24h</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                  <Shield className="w-6 h-6 text-[#E91E63] flex-shrink-0" />
                  <div>
                    <div className="text-sm font-semibold">Záruka</div>
                    <div className="text-xs text-gray-500">14 dní vrácení</div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button className="flex-1 border-2 border-gray-200 py-3 rounded-lg hover:border-[#E91E63] hover:text-[#E91E63] transition flex items-center justify-center gap-2 font-medium">
                  <Share2 className="w-5 h-5" />
                  <span>Sdílet</span>
                </button>
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="sm:hidden border-2 border-gray-200 py-3 px-6 rounded-lg hover:border-[#E91E63] hover:bg-[#FCE4EC] transition flex items-center justify-center gap-2"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      isFavorite ? 'text-[#E91E63] fill-[#E91E63]' : 'text-gray-400'
                    }`}
                  />
                  <span>Oblíbené</span>
                </button>
              </div>

              <div className="mt-6 text-sm text-gray-500">
                SKU: {product.sku}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tabs */}
          <div className="flex gap-6 border-b border-gray-200 mb-8">
            <button
              onClick={() => setSelectedTab('description')}
              className={`pb-4 px-2 transition border-b-2 ${
                selectedTab === 'description'
                  ? 'border-[#E91E63] text-[#E91E63]'
                  : 'border-transparent text-gray-600 hover:text-[#E91E63]'
              }`}
            >
              Popis produktu
            </button>
            <button
              onClick={() => setSelectedTab('details')}
              className={`pb-4 px-2 transition border-b-2 ${
                selectedTab === 'details'
                  ? 'border-[#E91E63] text-[#E91E63]'
                  : 'border-transparent text-gray-600 hover:text-[#E91E63]'
              }`}
            >
              Specifikace
            </button>
            <button
              onClick={() => setSelectedTab('reviews')}
              className={`pb-4 px-2 transition border-b-2 ${
                selectedTab === 'reviews'
                  ? 'border-[#E91E63] text-[#E91E63]'
                  : 'border-transparent text-gray-600 hover:text-[#E91E63]'
              }`}
            >
              Hodnocení ({product.reviews})
            </button>
          </div>

          {/* Tab Content */}
          <div>
            {selectedTab === 'description' && (
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {product.description}
                </p>
                <h3 className="text-xl mt-6 mb-4">Vlastnosti:</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-[#E91E63] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {selectedTab === 'details' && (
              <div className="grid md:grid-cols-2 gap-6">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex border-b border-gray-200 pb-3">
                    <span className="w-1/2 text-gray-600">{key}:</span>
                    <span className="w-1/2">{value}</span>
                  </div>
                ))}
              </div>
            )}

            {selectedTab === 'reviews' && (
              <div>
                <div className="mb-8">
                  <div className="flex items-center gap-6 mb-6">
                    <div className="text-center">
                      <div className="text-5xl mb-2">{product.rating}</div>
                      <div className="flex items-center gap-1 mb-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(product.rating)
                                ? 'text-[#E91E63] fill-[#E91E63]'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <div className="text-sm text-gray-500">{product.reviews} hodnocení</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  {reviews.map((review, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span>{review.name}</span>
                            {review.verified && (
                              <span className="text-xs bg-[#FCE4EC] text-[#E91E63] px-2 py-0.5 rounded-full">
                                Ověřený nákup
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < review.rating
                                      ? 'text-[#E91E63] fill-[#E91E63]'
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-sm text-gray-500">{review.date}</span>
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-8">Podobné produkty</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                image={product.image}
                category={product.category}
                rating={product.rating}
                reviews={product.reviews}
                inStock={product.inStock}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}