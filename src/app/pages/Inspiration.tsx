import { BlogCard } from '../components/BlogCard';
import { Lightbulb, Sparkles, TrendingUp } from 'lucide-react';

export function Inspiration() {
  const featuredPost = {
    title: 'Kompletní průvodce plánováním dětské narozeninové party',
    excerpt: 'Objevte naše nejlepší tipy a triky pro vytvoření nezapomenutelné dětské oslavy. Od výběru tématu po poslední detail.',
    image: 'https://images.unsplash.com/photo-1762912913371-ccc0a5fca0ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMGJpcnRoZGF5JTIwcGFydHl8ZW58MXx8fHwxNzc0MDA5MzU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    date: '20. března 2026',
    category: 'Průvodce',
  };

  const blogPosts = [
    {
      title: '10 tipů pro nezapomenutelnou dětskou party',
      excerpt: 'Objevte naše nejlepší tipy a triky, jak vytvořit oslavu, na kterou budou děti vzpomínat celý rok.',
      image: 'https://images.unsplash.com/photo-1762912913371-ccc0a5fca0ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMGJpcnRoZGF5JTIwcGFydHl8ZW58MXx8fHwxNzc0MDA5MzU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      date: '15. března 2026',
      category: 'Tipy & Triky',
    },
    {
      title: 'Jak naplánovat dokonalou zahradní svatbu',
      excerpt: 'Kompletní průvodce plánováním venkovní svatby - od výběru místa po poslední detail.',
      image: 'https://images.unsplash.com/photo-1623316711571-8c5609fb4041?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYXJkZW4lMjBwYXJ0eSUyMG91dGRvb3J8ZW58MXx8fHwxNzc0MDc2NjUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      date: '10. března 2026',
      category: 'Svatby',
    },
    {
      title: 'Trendy v party dekoracích pro rok 2026',
      excerpt: 'Podívejte se na nejžhavější trendy v dekoracích pro tento rok a nechte se inspirovat.',
      image: 'https://images.unsplash.com/photo-1759397576098-c1f33b34088f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMHBhcnR5JTIwc3RyZWFtZXJzfGVufDF8fHx8MTc3NDA3NjY1NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      date: '5. března 2026',
      category: 'Trendy',
    },
    {
      title: 'Boho svatba: Romantický průvodce stylem',
      excerpt: 'Vše, co potřebujete vědět o boho svatbách - od dekorací po outfit.',
      image: 'https://images.unsplash.com/photo-1642685657866-45a4c48f43ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2hvJTIwd2VkZGluZyUyMGRlY29yYXRpb258ZW58MXx8fHwxNzc0MDc2NjUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      date: '1. března 2026',
      category: 'Svatby',
    },
    {
      title: 'Tropická party: Jak vytvořit exotickou atmosféru',
      excerpt: 'Tipy a triky pro vytvoření dokonalé tropické oslavy plné barev a radosti.',
      image: 'https://images.unsplash.com/photo-1761574030105-c5b4dc65a76d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMHBhcnR5JTIwdGhlbWV8ZW58MXx8fHwxNzc0MDc2NjUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      date: '25. února 2026',
      category: 'Témata',
    },
    {
      title: 'Baby shower v pastelových barvách',
      excerpt: 'Nádherné nápady pro baby shower s jemnými pastely a elegantními detaily.',
      image: 'https://images.unsplash.com/photo-1732831629066-4fd643d9c129?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0ZWwlMjBiYWxsb29uc3xlbnwxfHx8fDE3NzQwNzYxMzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      date: '20. února 2026',
      category: 'Baby Shower',
    },
    {
      title: 'Jak vytvořit fotogenické pozadí pro party',
      excerpt: 'Naučte se vytvořit perfektní photo booth pozadí, které bude hvězdou každé fotky.',
      image: 'https://images.unsplash.com/photo-1765684145185-387b6c69bef1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaW5rJTIwcGFydHklMjBiYWxsb29ucyUyMGNlbGVicmF0aW9ufGVufDF8fHx8MTc3NDA3NjY1M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      date: '15. února 2026',
      category: 'DIY',
    },
    {
      title: 'Romantická výzdoba se svíčkami a světly',
      excerpt: 'Jak použít osvětlení k vytvoření magické a romantické atmosféry.',
      image: 'https://images.unsplash.com/photo-1534944456488-c284cf2c8e08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMGNhbmRsZXMlMjBkZWNvcmF0aW9ufGVufDF8fHx8MTc3NDA3NjY1NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      date: '10. února 2026',
      category: 'Tipy & Triky',
    },
    {
      title: 'Elegantní narozeninová oslava pro dospělé',
      excerpt: 'Stylové nápady pro sofistikovanou narozeninovou party bez dětských motivů.',
      image: 'https://images.unsplash.com/photo-1763828028975-afa6ae9d04de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwYmlydGhkYXklMjBwYXJ0eXxlbnwxfHx8fDE3NzQwNjE4NjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      date: '5. února 2026',
      category: 'Narozeniny',
    },
  ];

  const categories = [
    'Všechny',
    'Tipy & Triky',
    'Svatby',
    'Narozeniny',
    'Baby Shower',
    'Trendy',
    'DIY',
    'Témata',
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-[#E91E63] via-[#E91E63] to-[#C2185B] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-40 h-40 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-56 h-56 bg-white rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Lightbulb className="w-16 h-16 mx-auto mb-6" />
          <h1 className="text-5xl md:text-6xl mb-6">Inspirace & Blog</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-95 leading-relaxed">
            Objevte nové nápady, tipy a trendy pro vaši dokonalou oslavu. 
            Nechte se inspirovat našimi příběhy a radami.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 bg-gradient-to-b from-white to-[#FCE4EC]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="w-6 h-6 text-[#E91E63]" />
            <h2 className="text-2xl text-[#E91E63]">Doporučujeme</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 bg-white rounded-3xl shadow-xl overflow-hidden">
            <div className="h-96 md:h-auto">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <div className="inline-block bg-[#E91E63] text-white px-4 py-1 rounded-full text-sm mb-4 self-start">
                {featuredPost.category}
              </div>
              <h3 className="text-3xl md:text-4xl mb-4">{featuredPost.title}</h3>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">{featuredPost.excerpt}</p>
              <div className="flex items-center gap-4 text-gray-500 mb-6">
                <span>{featuredPost.date}</span>
                <span>•</span>
                <span>10 min čtení</span>
              </div>
              <button className="self-start bg-[#E91E63] text-white px-8 py-3 rounded-full hover:bg-[#C2185B] transition">
                Číst článek
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 bg-white border-b border-gray-100 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-3 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                className="px-4 py-2 rounded-full border-2 border-[#E91E63] text-[#E91E63] hover:bg-[#E91E63] hover:text-white transition whitespace-nowrap"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 bg-gradient-to-b from-white to-[#FCE4EC]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-8">
            <TrendingUp className="w-6 h-6 text-[#E91E63]" />
            <h2 className="text-3xl">Nejnovější články</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <BlogCard
                key={post.title}
                title={post.title}
                excerpt={post.excerpt}
                image={post.image}
                date={post.date}
                category={post.category}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-[#E91E63] text-white px-8 py-3 rounded-full hover:bg-[#C2185B] transition">
              Načíst další články
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#E91E63] to-[#C2185B] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Sparkles className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl mb-6">
            Nechte si posílat inspiraci
          </h2>
          <p className="text-xl mb-8 opacity-95">
            Přihlaste se k odběru našeho newsletteru a získejte nejnovější tipy, 
            trendy a exkluzivní slevy přímo do emailu.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="váš@email.cz"
              className="flex-1 px-6 py-4 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-[#E91E63] px-8 py-4 rounded-full hover:bg-gray-50 transition whitespace-nowrap">
              Odebírat
            </button>
          </div>
          <p className="text-sm mt-4 opacity-75">
            Žádný spam, jen krásné nápady pro vaše oslavy 💕
          </p>
        </div>
      </section>
    </div>
  );
}
