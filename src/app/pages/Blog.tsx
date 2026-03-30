import { Link } from 'react-router';
import { blogPosts } from '../data/blog-posts';
import { BlogCard } from '../components/BlogCard';
import { Calendar, Tag, Search } from 'lucide-react';
import { useState } from 'react';

export function Blog() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Všechny');
  const [searchQuery, setSearchQuery] = useState('');

  // Get unique categories
  const categories = ['Všechny', ...Array.from(new Set(blogPosts.map(post => post.category)))];

  // Filter posts
  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'Všechny' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#FCE4EC]/20">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#E91E63] to-[#C2185B] text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl mb-6">Party Blog & Inspirace</h1>
            <p className="text-xl md:text-2xl mb-8 opacity-95 max-w-3xl mx-auto">
              Objevte tipy, triky a inspiraci pro vaši dokonalou oslavu
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Hledat články..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-full bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-4">
            <Tag className="w-5 h-5 text-[#E91E63]" />
            <span className="font-medium">Kategorie:</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full transition ${
                  selectedCategory === category
                    ? 'bg-[#E91E63] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-xl text-gray-600">Žádné články nenalezeny.</p>
            </div>
          ) : (
            <>
              <div className="mb-8 flex items-center justify-between">
                <h2 className="text-2xl">
                  {selectedCategory === 'Všechny' ? 'Všechny články' : selectedCategory}
                  <span className="text-gray-500 ml-2">({filteredPosts.length})</span>
                </h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post) => (
                  <Link key={post.id} to={`/blog/${post.slug}`}>
                    <BlogCard
                      title={post.title}
                      excerpt={post.excerpt}
                      image={post.image}
                      date={post.date}
                      category={post.category}
                    />
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#E91E63] to-[#C2185B] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-4">
            Připraveni vytvořit svou oslavu?
          </h2>
          <p className="text-xl mb-8 opacity-95">
            Využijte naše tipy a nápady z blogu a objednejte si kompletní party balíček!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/catalog"
              className="bg-white text-[#E91E63] px-8 py-4 rounded-full hover:bg-gray-100 transition text-lg font-medium"
            >
              Prohlédnout produkty
            </Link>
            <Link
              to="/party-builder"
              className="border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white/10 transition text-lg font-medium"
            >
              Spustit Party Builder
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}