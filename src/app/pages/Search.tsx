import { useSearchParams, Link } from 'react-router';
import { Search as SearchIcon, ArrowLeft } from 'lucide-react';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';

export function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  // Funkce pro vyhledávání produktů
  const searchProducts = (searchQuery: string) => {
    if (!searchQuery.trim()) return [];

    const lowerQuery = searchQuery.toLowerCase();
    
    return Object.values(products).filter(product => {
      // Vyhledávání v názvu, kategorii a popisu
      return (
        product.name.toLowerCase().includes(lowerQuery) ||
        product.category.toLowerCase().includes(lowerQuery) ||
        product.description.toLowerCase().includes(lowerQuery) ||
        product.sku.toLowerCase().includes(lowerQuery) ||
        product.features?.some(feature => feature.toLowerCase().includes(lowerQuery))
      );
    });
  };

  const results = searchProducts(query);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#FCE4EC]/20">
      {/* Header */}
      <section className="bg-gradient-to-br from-[#E91E63] to-[#C2185B] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Zpět na domovskou stránku
          </Link>
          
          <div className="flex items-center gap-4 mb-4">
            <SearchIcon className="w-10 h-10" />
            <h1 className="text-4xl md:text-5xl">Výsledky vyhledávání</h1>
          </div>
          
          {query && (
            <p className="text-xl opacity-95">
              Hledáte: <span className="font-semibold">"{query}"</span>
            </p>
          )}
        </div>
      </section>

      {/* Results */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {!query ? (
            <div className="bg-white rounded-xl shadow-lg p-12 text-center">
              <SearchIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2 text-gray-900">Zadejte vyhledávací dotaz</h2>
              <p className="text-gray-600">
                Použijte vyhledávací pole v navigaci pro hledání produktů a témat.
              </p>
            </div>
          ) : results.length === 0 ? (
            <div className="bg-white rounded-xl shadow-lg p-12 text-center">
              <SearchIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2 text-gray-900">Žádné výsledky</h2>
              <p className="text-gray-600 mb-6">
                Bohužel jsme nenašli žádné produkty pro "{query}". Zkuste použít jiná klíčová slova.
              </p>
              
              {/* Návrhy */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h3 className="text-lg font-semibold mb-4">Možná vás zaujme:</h3>
                <div className="flex flex-wrap gap-2 justify-center">
                  <Link 
                    to="/search?q=valentýn" 
                    className="px-4 py-2 bg-[#FCE4EC] text-[#E91E63] rounded-full hover:bg-[#F8BBD0] transition"
                  >
                    Valentýn
                  </Link>
                  <Link 
                    to="/search?q=narozeniny" 
                    className="px-4 py-2 bg-[#FCE4EC] text-[#E91E63] rounded-full hover:bg-[#F8BBD0] transition"
                  >
                    Narozeniny
                  </Link>
                  <Link 
                    to="/search?q=balónky" 
                    className="px-4 py-2 bg-[#FCE4EC] text-[#E91E63] rounded-full hover:bg-[#F8BBD0] transition"
                  >
                    Balónky
                  </Link>
                  <Link 
                    to="/search?q=svatba" 
                    className="px-4 py-2 bg-[#FCE4EC] text-[#E91E63] rounded-full hover:bg-[#F8BBD0] transition"
                  >
                    Svatba
                  </Link>
                  <Link 
                    to="/search?q=party" 
                    className="px-4 py-2 bg-[#FCE4EC] text-[#E91E63] rounded-full hover:bg-[#F8BBD0] transition"
                  >
                    Party dekorace
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900">
                  Nalezeno {results.length} {results.length === 1 ? 'produkt' : results.length < 5 ? 'produkty' : 'produktů'}
                </h2>
                <p className="text-gray-600">Pro vyhledávací dotaz "{query}"</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {results.map(product => (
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
            </>
          )}
        </div>
      </section>
    </div>
  );
}
