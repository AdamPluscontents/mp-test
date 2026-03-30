import { useParams, Link } from 'react-router';
import { Cake, Baby, PartyPopper, Sparkles, Heart, Smile, ArrowRight, SlidersHorizontal, X } from 'lucide-react';
import { getProductsByCategory } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useState } from 'react';

// Import obrázků pro kategorie
import pinkPartyImage from 'figma:asset/5ada42d848121c5df931cbcc548662c537c4295e.png';
import weddingImage from 'figma:asset/9aec044170a23de907d418fb60f7bb6a2c16e32b.png';
import weddingImage2 from 'figma:asset/ae19d6c29de5a24349c34d0e12cd4b627ea316b3.png';
import bacheloretteImage from 'figma:asset/a6f93ae5b3c6f6f27f941ce8fd6e10a40dfcee3b.png';
import birthdayImage from 'figma:asset/25a9801f11ca582afb3faf9af7165abd0b950a42.png';
import babyKidsImage from 'figma:asset/80cbb572310edb7cc8d7d30edb78fcf73499d4c4.png';
import stPatrickImage from 'figma:asset/d69152cbf4c269a504ce285626433b07cbc802d4.png';

// Import obrázků pro Valentýnské podkategorie
import valentineDecorImage from 'figma:asset/9c3374b98d46bec4080ffa20155dad9f68fa1785.png';
import valentineCelebrationImage from 'figma:asset/99160f6b5ce43e6e9975a1d3cc60056c57b105e4.png';
import valentineGiftsImage from 'figma:asset/d1bff689e948449eaeb822ccdb27e6645647502f.png';
import valentineBalloonsImage from 'figma:asset/4a74d2086db1f9b65ea26e6de5e921328ac42d52.png';

// Speciální struktura pro Valentýnské podkategorie
const valentineSubcategories = {
  'dekorace': {
    name: 'Dekorace na Valentýn',
    slug: 'dekorace',
    image: valentineDecorImage,
    description: 'Kompletní valentýnská výzdoba - talíře, kelímky, ubrousky a dekorace',
  },
  'oslava': {
    name: 'Valentýnská oslava',
    slug: 'oslava',
    image: valentineCelebrationImage,
    description: 'Vše pro romantickou valentýnskou oslavu a party',
  },
  'darky': {
    name: 'Dárky k Valentýnu',
    slug: 'darky',
    image: valentineGiftsImage,
    description: 'Originální valentýnské dárky a překvapení pro milované',
  },
  'balonky': {
    name: 'Valentýnské balonky',
    slug: 'balonky',
    image: valentineBalloonsImage,
    description: 'Romantické balónky pro Valentýna - srdíčka a medvídci',
  },
};

const celebrationData = {
  narozeniny: {
    title: 'Narozeniny',
    icon: Cake,
    image: birthdayImage,
    description: 'Vše pro nezapomenutelné narozeninové oslavy',
    subcategories: {
      '1-rok': 'První narozeniny',
      '2-10-let': 'Narozeniny 2-10 let',
      'teens-party': 'Teens party',
      '18-narozeniny': '18. narozeniny',
      'kulatiny': 'Kulatiny',
      'pro-ni': 'Narozeniny pro ni',
      'pro-neho': 'Narozeniny pro něho',
    },
  },
  baby: {
    title: 'Baby',
    icon: Baby,
    image: babyKidsImage,
    description: 'Oslavy pro nejmenší',
    subcategories: {
      'baby-shower': 'Baby shower',
      'krtiny': 'Křtiny',
      'gender-party': 'Gender party',
    },
  },
  'party-oslavy': {
    title: 'Party & oslavy',
    icon: PartyPopper,
    image: pinkPartyImage,
    description: 'Firemní akce, eventy a speciální oslavy',
    subcategories: {
      'eventy-firemni': 'Eventy & firemní akce',
      'promoce': 'Promoce',
      'plesy': 'Plesy',
      'teambuilding': 'Teambuilding',
      'festival': 'Festival',
    },
  },
  'sezonni-oslavy': {
    title: 'Sezónní oslavy',
    icon: Sparkles,
    image: stPatrickImage,
    description: 'Oslavy podle ročních období a svátků',
    subcategories: {
      'valentyn': 'Valentýn',
      'sv-patrik': 'Sv. Patrik',
      'velikonoce': 'Velikonoce',
      'den-zen': 'Den žen',
      'den-deti': 'Den dětí',
      'den-otcu': 'Den otců',
      'grilovani': 'Grilování',
      'piknik': 'Piknik',
      'halloween': 'Halloween',
      'vanoce': 'Vánoce',
      'silvestr': 'Silvestr',
      'karneval': 'Karneval',
    },
  },
  svatby: {
    title: 'Svatby',
    icon: Heart,
    image: weddingImage,
    description: 'Kompletní svatební dekorace',
    subcategories: {
      'svatba-bila': 'Svatba v bílé',
      'zahradni-svatba': 'Zahradní svatba',
      'zamecka': 'Zámecká svatba',
      'boho-svatba': 'Boho svatba',
      'rustikalni': 'Rustikální svatba',
    },
  },
  rozlucka: {
    title: 'Rozlučka se svobodou',
    icon: Smile,
    image: bacheloretteImage,
    description: 'Party před svatbou',
    subcategories: {
      'pro-ni': 'Rozlučka pro ni',
      'pro-neho': 'Rozlučka pro něho',
    },
  },
};

export function CelebrationTypes() {
  const { categorySlug, subcategorySlug, subSubcategorySlug } = useParams();

  const category = categorySlug ? celebrationData[categorySlug as keyof typeof celebrationData] : null;
  const subcategoryTitle = subcategorySlug && category ? category.subcategories[subcategorySlug as keyof typeof category.subcategories] : null;
  
  // Speciální případ pro Valentýn s podkategoriemi
  const isValentine = categorySlug === 'sezonni-oslavy' && subcategorySlug === 'valentyn';
  const valentineSubcategory = subSubcategorySlug ? valentineSubcategories[subSubcategorySlug as keyof typeof valentineSubcategories] : null;

  // Filtry
  const [filterOpen, setFilterOpen] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1500]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc' | 'rating'>('popular');

  // Funkce pro filtrování produktů
  const filterProducts = (products: any[]) => {
    return products.filter(product => {
      if (product.price < priceRange[0] || product.price > priceRange[1]) return false;
      if (onlyInStock && !product.inStock) return false;
      if (selectedCategory && !product.category.toLowerCase().includes(selectedCategory.toLowerCase())) return false;
      return true;
    });
  };

  // Funkce pro řazení produktů
  const sortProducts = (products: any[]) => {
    const sorted = [...products];
    switch (sortBy) {
      case 'price-asc':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return sorted.sort((a, b) => b.price - a.price);
      case 'rating':
        return sorted.sort((a, b) => b.rating - a.rating);
      default:
        return sorted.sort((a, b) => b.reviews - a.reviews);
    }
  };

  if (!category) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-[#FCE4EC]/20">
        {/* Hero */}
        <section className="bg-gradient-to-br from-[#E91E63] to-[#C2185B] text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <PartyPopper className="w-16 h-16 mx-auto mb-6" />
            <h1 className="text-5xl md:text-6xl mb-6">Typy oslav</h1>
            <p className="text-xl opacity-95 max-w-2xl mx-auto">
              Najděte vše pro vaši speciální oslavu - narozeniny, svatby, baby shower a mnoho dalšího
            </p>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {Object.entries(celebrationData).map(([slug, data]) => {
                return (
                  <Link
                    key={slug}
                    to={`/celebrations/${slug}`}
                    className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                  >
                    {/* Obrázek kategorie */}
                    <div className="h-64 overflow-hidden">
                      <img
                        src={data.image}
                        alt={data.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    
                    {/* Obsah karty */}
                    <div className="p-6">
                      <h2 className="text-2xl mb-3 group-hover:text-[#E91E63] transition">
                        {data.title}
                      </h2>
                      
                      {/* Podkategorie */}
                      <ul className="space-y-2 text-sm text-gray-600 mb-4">
                        {Object.entries(data.subcategories).slice(0, 4).map(([subSlug, subTitle]) => (
                          <li key={subSlug} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-[#E91E63] rounded-full" />
                            {subTitle}
                          </li>
                        ))}
                        {Object.entries(data.subcategories).length > 4 && (
                          <li className="text-[#E91E63]">
                            + {Object.entries(data.subcategories).length - 4} dalších
                          </li>
                        )}
                      </ul>
                      
                      {/* CTA */}
                      <div className="mt-4 text-[#E91E63] group-hover:gap-2 flex items-center gap-1 transition-all font-medium">
                        Prozkoumat celou kategorii
                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    );
  }

  const IconComponent = category.icon;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <div className="mb-6 text-sm text-gray-600">
        <Link to="/celebrations" className="hover:text-[#E91E63]">Typy oslav</Link>
        {' / '}
        <Link to={`/celebrations/${categorySlug}`} className="hover:text-[#E91E63]">{category.title}</Link>
        {subcategoryTitle && (
          <>
            {' / '}
            {isValentine && !subSubcategorySlug ? (
              <span className="text-gray-900">{subcategoryTitle}</span>
            ) : (
              <Link to={`/celebrations/${categorySlug}/${subcategorySlug}`} className="hover:text-[#E91E63]">
                {subcategoryTitle}
              </Link>
            )}
          </>
        )}
        {valentineSubcategory && (
          <>
            {' / '}
            <span className="text-gray-900">{valentineSubcategory.name}</span>
          </>
        )}
      </div>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <IconComponent className="w-10 h-10 text-[#E91E63]" />
          <h1 className="text-3xl font-bold">
            {valentineSubcategory ? valentineSubcategory.name : (subcategoryTitle || category.title)}
          </h1>
        </div>
        <p className="text-gray-600">
          {valentineSubcategory ? valentineSubcategory.description : category.description}
        </p>
      </div>

      {/* Subcategories */}
      {!subcategorySlug && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
          {Object.entries(category.subcategories).map(([slug, title]) => (
            <Link
              key={slug}
              to={`/celebrations/${categorySlug}/${slug}`}
              className="p-4 border border-gray-200 rounded-lg hover:border-[#E91E63] hover:shadow-md transition text-center group"
            >
              <p className="font-semibold text-gray-900 group-hover:text-[#E91E63] transition">
                {title}
              </p>
            </Link>
          ))}
        </div>
      )}

      {/* Valentýnské podkategorie s obrázky */}
      {isValentine && !subSubcategorySlug && (
        <>
          {/* SEO sekce */}
          <div className="bg-gradient-to-r from-[#FCE4EC] to-[#F8BBD0] rounded-2xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">Valentýnské dekorace a dárky - Kompletní sortiment</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Objevte náš široký výběr valentýnských dekorací, romantických dárků a party doplňků. 
              Nabízíme kompletní sortiment pro nezapomenutelný Valentýn - od elegantních talířů a kelímků 
              s nápisem "Love" přes roztomilé fóliové balónky ve tvaru medvídků až po romantické doplňky 
              a dekorace pro vaši valentýnskou oslavu. Vše skladem s rychlým dodáním!
            </p>
            <p className="text-sm text-gray-600">
              <strong>Klíčové produkty:</strong> Valentýnské balónky, Love party set, medvídkové balónky, 
              romantické dekorace, valentýnské dárky, konfety a party doplňky.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {Object.entries(valentineSubcategories).map(([slug, data]) => (
              <Link
                key={slug}
                to={`/celebrations/${categorySlug}/${subcategorySlug}/${slug}`}
                className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Obrázek podkategorie */}
                <div className="h-48 overflow-hidden">
                  <img
                    src={data.image}
                    alt={data.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                
                {/* Obsah karty */}
                <div className="p-4">
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-[#E91E63] transition">
                    {data.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {data.description}
                  </p>
                  
                  {/* CTA tlačítko */}
                  <div className="flex items-center gap-2 text-[#E91E63] font-medium text-sm group-hover:gap-3 transition-all">
                    <span>Zobrazit produkty</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* TOP Valentýnské produkty */}
          <div className="border-t border-gray-200 pt-12">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold mb-3 text-gray-900">TOP Valentýnské produkty</h2>
                <p className="text-gray-600">
                  Nejoblíbenější produkty z naší valentýnské kolekce - vyzkoušené zákazníky s nejlepším hodnocením
                </p>
              </div>
              
              {/* Tlačítko filtru */}
              <button
                onClick={() => setFilterOpen(!filterOpen)}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:border-[#E91E63] hover:bg-[#FCE4EC] transition"
              >
                <SlidersHorizontal className="w-5 h-5" />
                <span>Filtrovat</span>
              </button>
            </div>

            {/* Filtrační panel */}
            {filterOpen && (
              <div className="bg-white border border-gray-200 rounded-xl p-6 mb-8 shadow-lg">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold">Filtrovat produkty</h3>
                  <button
                    onClick={() => setFilterOpen(false)}
                    className="p-1 hover:bg-gray-100 rounded-full transition"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {/* Řazení */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Řadit podle
                    </label>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as any)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#E91E63] focus:ring-2 focus:ring-[#FCE4EC]"
                    >
                      <option value="popular">Nejoblíbenější</option>
                      <option value="price-asc">Cena: od nejnižší</option>
                      <option value="price-desc">Cena: od nejvyšší</option>
                      <option value="rating">Nejlépe hodnocené</option>
                    </select>
                  </div>

                  {/* Cenové rozpětí */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Cenové rozpětí
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min="0"
                        max="1500"
                        value={priceRange[0]}
                        onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#E91E63]"
                        placeholder="Od"
                      />
                      <span className="text-gray-500">-</span>
                      <input
                        type="number"
                        min="0"
                        max="1500"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#E91E63]"
                        placeholder="Do"
                      />
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {priceRange[0]} Kč - {priceRange[1]} Kč
                    </div>
                  </div>

                  {/* Typ produktu */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Typ produktu
                    </label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#E91E63] focus:ring-2 focus:ring-[#FCE4EC]"
                    >
                      <option value="">Všechny</option>
                      <option value="dekorace">Dekorace</option>
                      <option value="oslava">Oslava</option>
                      <option value="dárky">Dárky</option>
                      <option value="balonky">Balónky</option>
                    </select>
                  </div>

                  {/* Dostupnost */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Dostupnost
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={onlyInStock}
                        onChange={(e) => setOnlyInStock(e.target.checked)}
                        className="w-4 h-4 text-[#E91E63] border-gray-300 rounded focus:ring-[#E91E63]"
                      />
                      <span className="text-sm text-gray-700">Pouze skladem</span>
                    </label>
                  </div>
                </div>

                {/* Reset filtry */}
                <div className="mt-6 pt-6 border-t border-gray-200 flex justify-end">
                  <button
                    onClick={() => {
                      setPriceRange([0, 1500]);
                      setSelectedCategory('');
                      setOnlyInStock(false);
                      setSortBy('popular');
                    }}
                    className="px-4 py-2 text-gray-700 hover:text-[#E91E63] transition"
                  >
                    Resetovat filtry
                  </button>
                </div>
              </div>
            )}
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {sortProducts(filterProducts(getProductsByCategory('valentýn')))
                .slice(0, 8) // Zobrazit prvních 8 TOP produktů
                .map(product => (
                  <ProductCard
                    key={product.id}
                    id={product.id}
                    name={product.name}
                    price={product.price}
                    originalPrice={product.originalPrice}
                    image={product.image}
                    category={product.category.split('/')[1]?.trim() || product.category}
                    rating={product.rating}
                    reviews={product.reviews}
                    inStock={product.inStock}
                  />
                ))}
            </div>
          </div>
        </>
      )}

      {/* Products Section */}
      {subSubcategorySlug && isValentine && valentineSubcategory && (
        <div className="border-t border-gray-200 pt-8">
          <h2 className="text-2xl font-bold mb-6">Produkty</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {getProductsByCategory('valentýn')
              .filter(product => {
                const productSubcategory = product.category.split('/')[1]?.trim().toLowerCase();
                // Mapování slugů na kategorie produktů
                const categoryMap: { [key: string]: string[] } = {
                  'dekorace': ['dekorace na valentýn'],
                  'oslava': ['valentýnská oslava'],
                  'darky': ['dárky k valentýnu'],
                  'balonky': ['valentýnské balonky'],
                };
                return categoryMap[subSubcategorySlug]?.includes(productSubcategory || '') || false;
              })
              .map(product => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  originalPrice={product.originalPrice}
                  image={product.image}
                  category={product.category.split('/')[1]?.trim() || product.category}
                  rating={product.rating}
                  reviews={product.reviews}
                  inStock={product.inStock}
                />
              ))}
          </div>
        </div>
      )}

      {/* Products pro non-Valentýn kategorie */}
      {subcategorySlug && !isValentine && (
        <div className="border-t border-gray-200 pt-8">
          <h2 className="text-2xl font-bold mb-6">Produkty</h2>
          <div className="bg-[#FCE4EC] rounded-lg p-12 text-center">
            <p className="text-gray-600">
              Produkty pro tuto kategorii budou zobrazeny zde.
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Tato sekce bude propojena s produktovým katalogem.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}