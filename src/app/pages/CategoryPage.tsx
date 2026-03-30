import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { ProductCard } from '../components/ProductCard';
import { categories } from '../components/MegaMenu';
import { SlidersHorizontal, Grid3x3, List } from 'lucide-react';
import { getProductsByCategory } from '../data/products';

export function CategoryPage() {
  const { categorySlug, subcategorySlug } = useParams();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('popular');

  const category = categories.find(c => c.slug === categorySlug);
  const subcategory = category?.subcategories.find(s => s.slug === subcategorySlug);

  // Produkty pro různé kategorie
  const getMockProducts = () => {
    if (categorySlug === 'materialy-stuhy') {
      // Načteme produkty z centrální databáze
      const categoryProducts = getProductsByCategory('materiály');
      return categoryProducts.map(product => ({
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
        category: product.category.split('/')[1]?.trim() || product.category,
        rating: product.rating,
        reviews: product.reviews,
        inStock: product.inStock,
      }));
    }
    
    if (categorySlug === 'balonky-helium') {
      // Načteme produkty pro balonky a helium - všechny produkty z těchto kategorií
      const balloonProducts = getProductsByCategory('balonky');
      const heliumProducts = getProductsByCategory('helium');
      const allProducts = [...balloonProducts, ...heliumProducts];
      
      return allProducts.map(product => ({
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
        category: product.category.split('/')[1]?.trim() || product.category,
        rating: product.rating,
        reviews: product.reviews,
        inStock: product.inStock,
      }));
    }
    
    if (categorySlug === 'sezonni-oslavy' && subcategorySlug === 'valentyn') {
      // Načteme produkty pro Valentýn
      const valentineProducts = getProductsByCategory('valentýn');
      return valentineProducts.map(product => ({
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
        category: product.category.split('/')[1]?.trim() || product.category,
        rating: product.rating,
        reviews: product.reviews,
        inStock: product.inStock,
      }));
    }
    
    // Prázdné pole pro ostatní kategorie zatím
    return [];
  };

  const mockProducts = getMockProducts();

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Link to="/" className="hover:text-[#E91E63] transition">
              Domů
            </Link>
            <span>/</span>
            <Link to="/catalog" className="hover:text-[#E91E63] transition">
              Katalog
            </Link>
            <span>/</span>
            <Link to={`/catalog/${categorySlug}`} className="hover:text-[#E91E63] transition">
              {category?.name}
            </Link>
            {subcategory && (
              <>
                <span>/</span>
                <span className="text-[#E91E63]">{subcategory.name}</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="bg-gradient-to-br from-[#E91E63] to-[#C2185B] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl mb-3">
            {subcategory?.name || category?.name}
          </h1>
          <p className="text-xl opacity-95">
            {mockProducts.length} produktů k dispozici
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white rounded-2xl border border-gray-200 p-6 sticky top-24">
              <div className="flex items-center gap-2 mb-6">
                <SlidersHorizontal className="w-5 h-5 text-[#E91E63]" />
                <h2 className="text-lg">Filtry</h2>
              </div>

              {/* Subcategories */}
              {!subcategory && category && (
                <div className="mb-6">
                  <h3 className="mb-3 text-sm text-gray-500 uppercase tracking-wide">
                    Podkategorie
                  </h3>
                  <div className="space-y-2">
                    {category.subcategories.map((sub) => (
                      <Link
                        key={sub.slug}
                        to={`/catalog/${categorySlug}/${sub.slug}`}
                        className="block px-3 py-2 rounded-lg hover:bg-[#FCE4EC] hover:text-[#E91E63] transition text-sm"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Price Range */}
              <div className="mb-6">
                <h3 className="mb-3 text-sm text-gray-500 uppercase tracking-wide">
                  Cena
                </h3>
                <div className="space-y-2">
                  {['Do 100 Kč', '100-200 Kč', '200-500 Kč', 'Nad 500 Kč'].map((range) => (
                    <label key={range} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-[#E91E63] border-gray-300 rounded focus:ring-[#E91E63]"
                      />
                      <span className="text-sm">{range}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Availability */}
              <div className="mb-6">
                <h3 className="mb-3 text-sm text-gray-500 uppercase tracking-wide">
                  Dostupnost
                </h3>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-[#E91E63] border-gray-300 rounded focus:ring-[#E91E63]"
                  />
                  <span className="text-sm">Pouze skladem</span>
                </label>
              </div>

              {/* Special Offers */}
              <div>
                <h3 className="mb-3 text-sm text-gray-500 uppercase tracking-wide">
                  Speciální nabídky
                </h3>
                <label className="flex items-center gap-2 cursor-pointer mb-2">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-[#E91E63] border-gray-300 rounded focus:ring-[#E91E63]"
                  />
                  <span className="text-sm">Sleva</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-[#E91E63] border-gray-300 rounded focus:ring-[#E91E63]"
                  />
                  <span className="text-sm">Novinky</span>
                </label>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <main className="flex-1">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-200">
              <div className="text-gray-600">
                Zobrazeno <span className="font-medium">{mockProducts.length}</span> produktů
              </div>

              <div className="flex items-center gap-4">
                {/* Sort */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#E91E63]"
                >
                  <option value="popular">Nejoblíbenější</option>
                  <option value="price-asc">Cena: od nejnižší</option>
                  <option value="price-desc">Cena: od nejvyšší</option>
                  <option value="newest">Nejnovější</option>
                  <option value="rating">Nejlépe hodnocené</option>
                </select>

                {/* View Mode */}
                <div className="flex gap-2">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg transition ${
                      viewMode === 'grid'
                        ? 'bg-[#E91E63] text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <Grid3x3 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg transition ${
                      viewMode === 'list'
                        ? 'bg-[#E91E63] text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <List className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Products */}
            <div className={viewMode === 'grid' ? 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6' : 'space-y-4'}>
              {mockProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  originalPrice={product.originalPrice}
                  image={product.image}
                  category={product.category}
                  rating={product.rating}
                  reviews={product.reviews}
                  inStock={product.inStock}
                  sale={product.sale}
                  viewMode={viewMode}
                />
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}