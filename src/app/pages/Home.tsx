import { Link } from 'react-router';
import { CategoryCard } from '../components/CategoryCard';
import { ProductCard } from '../components/ProductCard';
import { ArrowRight } from 'lucide-react';

export function Home() {
  const categories = [
    {
      title: 'Svatby',
      image: 'https://images.unsplash.com/photo-1646075514021-398d0925d4a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwdGFibGUlMjBkZWNvcmF0aW9ufGVufDF8fHx8MTc3NDA0Njg2M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      link: '/shop?category=weddings',
    },
    {
      title: 'Narozeniny',
      image: 'https://images.unsplash.com/photo-1650584997985-e713a869ee77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ0aGRheSUyMHBhcnR5JTIwY2VsZWJyYXRpb258ZW58MXx8fHwxNzc0MDc0NDY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      link: '/shop?category=birthday',
    },
    {
      title: 'Baby Shower',
      image: 'https://images.unsplash.com/photo-1541014994-49ec4752a411?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWJ5JTIwc2hvd2VyJTIwZGVjb3JhdGlvbnxlbnwxfHx8fDE3NzQwNzYxMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      link: '/shop?category=baby',
    },
  ];

  const featuredProducts = [
    {
      name: 'Růžové balonky - sada 20ks',
      price: 149,
      image: 'https://images.unsplash.com/photo-1765684145185-387b6c69bef1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaW5rJTIwYmFsbG9vbnMlMjBwYXJ0eXxlbnwxfHx8fDE3NzQwNzYxMzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Balonky',
    },
    {
      name: 'Zlatá party dekorace',
      price: 299,
      image: 'https://images.unsplash.com/photo-1769038934416-0292cbe5842a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwcGFydHklMjBkZWNvcmF0aW9uc3xlbnwxfHx8fDE3NzQwNzYxMzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Dekorace',
    },
    {
      name: 'Papírové květiny - sada',
      price: 349,
      image: 'https://images.unsplash.com/photo-1759433582271-545cc6fd8f52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXBlciUyMGZsb3dlcnMlMjBkZWNvcmF0aW9ufGVufDF8fHx8MTc3NDA3NjE0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Dekorace',
    },
    {
      name: 'Party nádobí - sada 16 kusů',
      price: 189,
      image: 'https://images.unsplash.com/photo-1561058318-2dd1655a97b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJ0eSUyMHRhYmxld2FyZSUyMHBsYXRlc3xlbnwxfHx8fDE3NzQwNzYxMzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Nádobí',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Banner - NOVÝ DESIGN */}
      <section className="relative h-[75vh] min-h-[650px] flex items-center justify-center overflow-hidden">
        {/* Pozadí s party dívkami */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1763970269026-01a644f662e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21lbiUyMGNlbGVicmF0aW5nJTIwcGFydHklMjBjb2xvcmZ1bCUyMGJhbGxvb25zJTIwZnVufGVufDF8fHx8MTc3NDIzNTMxOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)',
          }}
        />
        
        {/* Růžový overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#E91E63]/50 to-[#E91E63]/30" />
        
        {/* Obsah banneru */}
        <div className="relative z-10 text-center text-white px-4 py-8 max-w-5xl mx-auto">
          {/* Horní badge */}
          <div className="mb-10 animate-fadeIn">
            <span className="inline-block bg-white/25 backdrop-blur-md px-8 py-3 rounded-full text-base md:text-lg font-medium shadow-lg">
              ✨ Vytvářime nezapomenutelné zážitky...
            </span>
          </div>
          
          {/* Hlavní nadpis */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl mb-8 font-extrabold leading-tight tracking-tight drop-shadow-2xl">
            Oslavte život<br />
            <span className="text-white">s láskou a radostí</span>
          </h1>
          
          {/* Podnadpis */}
          <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-lg">
            Pomůžeme vám vytvořit dokonalou oslavu, která přinese<br className="hidden md:block" />
            úsměv všem vašim blízkým
          </p>
          
          {/* CTA tlačítka */}
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <Link
              to="/party-builder"
              className="bg-white text-[#E91E63] px-10 py-5 rounded-full hover:bg-gray-50 hover:scale-105 transition-all duration-300 text-lg font-bold shadow-2xl w-full sm:w-auto"
            >
              🎉 Vytvořit oslavu
            </Link>
            <Link
              to="/catalog"
              className="border-3 border-white bg-white/10 backdrop-blur-sm text-white px-10 py-5 rounded-full hover:bg-white/20 hover:scale-105 transition-all duration-300 text-lg font-bold shadow-xl w-full sm:w-auto"
            >
              Prozkoumat témata
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl text-center mb-12">
          Nakupujte podle kategorie
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category) => (
            <CategoryCard
              key={category.title}
              title={category.title}
              image={category.image}
              link={category.link}
            />
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl md:text-4xl">Naše oblíbené</h2>
            <Link
              to="/shop"
              className="text-gray-700 hover:text-gray-900 flex items-center gap-2 transition"
            >
              Zobrazit vše
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.name}
                name={product.name}
                price={product.price}
                image={product.image}
                category={product.category}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="bg-gray-900 rounded-2xl overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="p-8 md:p-12 text-white">
              <h2 className="text-3xl md:text-4xl mb-4">
                Přihlaste se k odběru novinek
              </h2>
              <p className="mb-6 opacity-90">
                Získejte exkluzivní slevy a inspiraci pro vaši další oslavu
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="váš@email.cz"
                  className="flex-1 px-4 py-3 rounded-lg text-gray-900"
                />
                <button className="bg-white text-gray-900 px-6 py-3 rounded-lg hover:bg-gray-100 transition">
                  Odebírat
                </button>
              </div>
            </div>
            <div className="h-64 md:h-full">
              <img
                src="https://images.unsplash.com/photo-1643537243683-a61ba2e77cf1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25mZXR0aSUyMGNlbGVicmF0aW9ufGVufDF8fHx8MTc3NDAwMzgzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Celebration"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
