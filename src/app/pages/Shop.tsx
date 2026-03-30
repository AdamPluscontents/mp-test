import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { ProductCard } from '../components/ProductCard';
import { SlidersHorizontal } from 'lucide-react';

export function Shop() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || 'all');

  const allProducts = [
    {
      name: 'Růžové balonky - sada 20ks',
      price: 149,
      image: 'https://images.unsplash.com/photo-1765684145185-387b6c69bef1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaW5rJTIwYmFsbG9vbnMlMjBwYXJ0eXxlbnwxfHx8fDE3NzQwNzYxMzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'birthday',
    },
    {
      name: 'Zlatá party dekorace',
      price: 299,
      image: 'https://images.unsplash.com/photo-1769038934416-0292cbe5842a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwcGFydHklMjBkZWNvcmF0aW9uc3xlbnwxfHx8fDE3NzQwNzYxMzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'weddings',
    },
    {
      name: 'Papírové květiny - sada',
      price: 349,
      image: 'https://images.unsplash.com/photo-1759433582271-545cc6fd8f52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXBlciUyMGZsb3dlcnMlMjBkZWNvcmF0aW9ufGVufDF8fHx8MTc3NDA3NjE0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'weddings',
    },
    {
      name: 'Party nádobí - sada 16 kusů',
      price: 189,
      image: 'https://images.unsplash.com/photo-1561058318-2dd1655a97b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJ0eSUyMHRhYmxld2FyZSUyMHBsYXRlc3xlbnwxfHx8fDE3NzQwNzYxMzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'birthday',
    },
    {
      name: 'Pastelové balonky - mix',
      price: 179,
      image: 'https://images.unsplash.com/photo-1732831629066-4fd643d9c129?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0ZWwlMjBiYWxsb29uc3xlbnwxfHx8fDE3NzQwNzYxMzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'baby',
    },
    {
      name: 'Party girlanda',
      price: 129,
      image: 'https://images.unsplash.com/photo-1766086650841-d9aad4249c30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJ0eSUyMGJhbm5lciUyMGdhcmxhbmR8ZW58MXx8fHwxNzc0MDc2MTM2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'birthday',
    },
    {
      name: 'Elegantní svatební výzdoba',
      price: 599,
      image: 'https://images.unsplash.com/photo-1752857015591-c1b85c01c461?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd2VkZGluZyUyMGRlY29yYXRpb258ZW58MXx8fHwxNzczOTg2MzAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'weddings',
    },
    {
      name: 'Baby Shower dekorace - modrá',
      price: 249,
      image: 'https://images.unsplash.com/photo-1541014994-49ec4752a411?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWJ5JTIwc2hvd2VyJTIwZGVjb3JhdGlvbnxlbnwxfHx8fDE3NzQwNzYxMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'baby',
    },
    {
      name: 'Mix párty balónků',
      price: 199,
      image: 'https://images.unsplash.com/photo-1602328790041-ee36d98e677c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJ0eSUyMGJhbGxvb25zJTIwZGVjb3JhdGlvbnN8ZW58MXx8fHwxNzc0MDc2MTMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'birthday',
    },
    {
      name: 'Konfety - zlaté a růžové',
      price: 89,
      image: 'https://images.unsplash.com/photo-1643537243683-a61ba2e77cf1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25mZXR0aSUyMGNlbGVicmF0aW9ufGVufDF8fHx8MTc3NDAwMzgzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'birthday',
    },
    {
      name: 'Svatební výzdoba stolu',
      price: 449,
      image: 'https://images.unsplash.com/photo-1646075514021-398d0925d4a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwdGFibGUlMjBkZWNvcmF0aW9ufGVufDF8fHx8MTc3NDA0Njg2M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'weddings',
    },
    {
      name: 'Oslava narozenin - sada',
      price: 329,
      image: 'https://images.unsplash.com/photo-1650584997985-e713a869ee77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ0aGRheSUyMHBhcnR5JTIwY2VsZWJyYXRpb258ZW58MXx8fHwxNzc0MDc0NDY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'birthday',
    },
  ];

  const filteredProducts =
    selectedCategory === 'all'
      ? allProducts
      : allProducts.filter((p) => p.category === selectedCategory);

  const categories = [
    { id: 'all', name: 'Vše' },
    { id: 'weddings', name: 'Svatby' },
    { id: 'birthday', name: 'Narozeniny' },
    { id: 'baby', name: 'Baby Shower' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl mb-2">Naše produkty</h1>
          <p className="text-gray-600">
            Objevte naši kompletní kolekci party dekorací
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white rounded-lg p-6 sticky top-24">
              <div className="flex items-center gap-2 mb-4">
                <SlidersHorizontal className="w-5 h-5" />
                <h2 className="text-lg">Filtry</h2>
              </div>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition ${
                      selectedCategory === cat.id
                        ? 'bg-gray-900 text-white'
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <main className="flex-1">
            <div className="mb-6 text-gray-600">
              Zobrazeno {filteredProducts.length} produktů
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product, index) => (
                <ProductCard
                  key={index}
                  name={product.name}
                  price={product.price}
                  image={product.image}
                />
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
