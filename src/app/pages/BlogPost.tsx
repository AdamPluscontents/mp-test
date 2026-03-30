import { useParams, Link } from 'react-router';
import { getPostBySlug, getRelatedPosts } from '../data/blog-posts';
import { BlogCard } from '../components/BlogCard';
import { BlogImage } from '../components/BlogImage';
import { BalloonSizeTable } from '../components/BalloonSizeTable';
import { BalloonFlightTimeTable } from '../components/BalloonFlightTimeTable';
import { HeliumBottleTable } from '../components/HeliumBottleTable';
import { BalloonSafetyTable } from '../components/BalloonSafetyTable';
import { BalloonTemperatureTable } from '../components/BalloonTemperatureTable';
import { BalloonDecorationsAdvancedTable } from '../components/BalloonDecorationsAdvancedTable';
import { BalloonMenuGallery } from '../components/BalloonMenuGallery';
import { Calendar, Clock, User, Tag, ArrowLeft, Share2, Heart } from 'lucide-react';
import { useState } from 'react';

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;
  const [isLiked, setIsLiked] = useState(false);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl mb-4">Článek nenalezen</h1>
          <Link to="/blog" className="text-[#E91E63] hover:underline">
            ← Zpět na blog
          </Link>
        </div>
      </div>
    );
  }

  const relatedPosts = getRelatedPosts(post.id, 3);

  // Convert markdown to HTML
  const formatContent = (content: string): string => {
    return content
      // H2 headings (##)
      .replace(/^## (.+)$/gm, '<h2 class="text-3xl font-bold mt-12 mb-6 text-gray-900">$1</h2>')
      // H3 headings (###)
      .replace(/^### (.+)$/gm, '<h3 class="text-2xl font-bold mt-8 mb-4 text-gray-900">$1</h3>')
      // H1 headings (#) - shouldn't be used but just in case
      .replace(/^# (.+)$/gm, '<h1 class="text-4xl font-bold mt-8 mb-6 text-gray-900">$1</h1>')
      // Bold text
      .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-gray-900">$1</strong>')
      // Unordered lists
      .replace(/^- (.+)$/gm, '<li class="ml-6 text-gray-700">$1</li>')
      // Wrap consecutive <li> in <ul>
      .replace(/(<li[^>]*>.*<\/li>\s*)+/g, (match) => `<ul class="my-6 space-y-2 list-disc">${match}</ul>`)
      // Paragraphs (lines that aren't already HTML)
      .replace(/^(?!<[h|u|l|s])(.+)$/gm, '<p class="text-gray-700 leading-relaxed mb-6">$1</p>')
      // Clean up empty paragraphs
      .replace(/<p[^>]*>\s*<\/p>/g, '');
  };

  // Split content by special components
  const renderContent = () => {
    let content = post.content;
    const elements: JSX.Element[] = [];
    let currentIndex = 0;
    
    // Process all special components
    const components = [
      { tag: '[BALLOON_SIZE_TABLE]', component: <BalloonSizeTable key="balloon-size" /> },
      { tag: '[BALLOON_FLIGHT_TIME_TABLE]', component: <BalloonFlightTimeTable key="balloon-flight" /> },
      { tag: '[HELIUM_BOTTLE_TABLE]', component: <HeliumBottleTable key="helium-bottle" /> },
      { tag: '[BALLOON_SAFETY_TABLE]', component: <BalloonSafetyTable key="balloon-safety" /> },
      { tag: '[BALLOON_TEMPERATURE_TABLE]', component: <BalloonTemperatureTable key="balloon-temperature" /> },
      { tag: '[BALLOON_DECORATIONS_TABLE]', component: <BalloonDecorationsAdvancedTable key="balloon-decorations" /> },
      { tag: '[BALLOON_MENU_GALLERY]', component: <BalloonMenuGallery key="balloon-menu-gallery" /> }
    ];
    
    // Find all component positions
    const positions: { index: number; tag: string; component: JSX.Element }[] = [];
    components.forEach(({ tag, component }) => {
      let index = content.indexOf(tag);
      while (index !== -1) {
        positions.push({ index, tag, component });
        index = content.indexOf(tag, index + 1);
      }
    });
    
    // Sort by position
    positions.sort((a, b) => a.index - b.index);
    
    // If no special components, render normally
    if (positions.length === 0) {
      return (
        <div 
          className="prose prose-lg max-w-none
            prose-headings:font-bold
            prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6
            prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4
            prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-6
            prose-ul:my-6 prose-ul:space-y-2
            prose-li:text-gray-700
            prose-strong:text-gray-900 prose-strong:font-semibold
            prose-a:text-[#E91E63] prose-a:no-underline hover:prose-a:underline
          "
          dangerouslySetInnerHTML={{ __html: formatContent(post.content) }}
        />
      );
    }
    
    // Build elements with components
    positions.forEach(({ index, tag, component }, i) => {
      // Add text before this component
      const textBefore = content.substring(currentIndex, index);
      if (textBefore.trim()) {
        elements.push(
          <div 
            key={`text-${i}`}
            dangerouslySetInnerHTML={{ __html: formatContent(textBefore) }} 
          />
        );
      }
      
      // Add component
      elements.push(component);
      
      currentIndex = index + tag.length;
    });
    
    // Add remaining text after last component
    const remainingText = content.substring(currentIndex);
    if (remainingText.trim()) {
      elements.push(
        <div 
          key="text-final"
          dangerouslySetInnerHTML={{ __html: formatContent(remainingText) }} 
        />
      );
    }
    
    return (
      <div className="prose prose-lg max-w-none
        prose-headings:font-bold
        prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6
        prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4
        prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-6
        prose-ul:my-6 prose-ul:space-y-2
        prose-li:text-gray-700
        prose-strong:text-gray-900 prose-strong:font-semibold
        prose-a:text-[#E91E63] prose-a:no-underline hover:prose-a:underline
      ">
        {elements}
      </div>
    );
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Back Button */}
      <div className="bg-gray-50 border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link 
            to="/blog" 
            className="inline-flex items-center gap-2 text-gray-600 hover:text-[#E91E63] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Zpět na blog
          </Link>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative h-[50vh] min-h-[400px] bg-gray-200">
        <BlogImage
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        
        {/* Category Badge */}
        <div className="absolute top-6 left-6">
          <span className="inline-block bg-[#E91E63] text-white px-4 py-2 rounded-full text-sm font-medium">
            {post.category}
          </span>
        </div>
      </div>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Title */}
        <header className="mb-8">
          <h1 className="text-4xl md:text-5xl mb-6 leading-tight">
            {post.title}
          </h1>
          
          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-6">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{post.readTime} čtení</span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <Tag className="w-4 h-4 text-gray-400" />
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4 pt-6 border-t">
            <button
              onClick={() => setIsLiked(!isLiked)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition ${
                isLiked
                  ? 'bg-[#E91E63] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-white' : ''}`} />
              <span>{isLiked ? 'Oblíbeno' : 'Oblíbit'}</span>
            </button>
            <button
              onClick={handleShare}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
            >
              <Share2 className="w-4 h-4" />
              <span>Sdílet</span>
            </button>
          </div>
        </header>

        {/* Article Content */}
        {renderContent()}

        {/* CTA in Article */}
        <div className="my-12 p-8 bg-gradient-to-r from-[#FCE4EC] to-[#F8BBD0] rounded-2xl">
          <div className="text-center">
            <h3 className="text-2xl mb-4">Inspirovali jsme vás?</h3>
            <p className="text-gray-700 mb-6">
              Prohlédněte si naše produkty a party balíčky pro realizaci vašich nápadů!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/catalog"
                className="bg-[#E91E63] text-white px-6 py-3 rounded-full hover:bg-[#C2185B] transition"
              >
                Prohlédnout produkty
              </Link>
              <Link
                to="/party-builder"
                className="bg-white text-[#E91E63] px-6 py-3 rounded-full hover:bg-gray-50 transition"
              >
                Spustit Party Builder
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl mb-8">Mohlo by vás zajímat</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost) => (
                <Link key={relatedPost.id} to={`/blog/${relatedPost.slug}`}>
                  <BlogCard
                    title={relatedPost.title}
                    excerpt={relatedPost.excerpt}
                    image={relatedPost.image}
                    date={relatedPost.date}
                    category={relatedPost.category}
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter CTA */}
      <section className="py-16 bg-gradient-to-r from-[#E91E63] to-[#C2185B] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-4">
            Nechte si posílat nové články
          </h2>
          <p className="text-xl mb-8 opacity-95">
            Přihlaste se k odběru našeho newsletteru a získejte tipy a inspiraci přímo do emailu!
          </p>
          <form className="max-w-md mx-auto flex gap-3">
            <input
              type="email"
              placeholder="Váš email"
              className="flex-1 px-4 py-3 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <button
              type="submit"
              className="bg-white text-[#E91E63] px-6 py-3 rounded-full hover:bg-gray-100 transition font-medium whitespace-nowrap"
            >
              Přihlásit se
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}