import { Link } from 'react-router';
import { ThemeCard } from '../components/ThemeCard';
import { PartyPackageCard } from '../components/PartyPackageCard';
import { BlogCard } from '../components/BlogCard';
import { Heart, Sparkles, Package, Palette, Star, ArrowRight, MapPin } from 'lucide-react';
import heroBanner from 'figma:asset/e537cb1354619398c9992455e67c887740a9ddc8.png';
import horseParty from 'figma:asset/38157b3648705bbb04ca8efd4d3aafd5bc71c2a6.png';
import rainbowParty from 'figma:asset/76676ad312674a7ca75dbf126494b9c561e1a625.png';
import babyShower from 'figma:asset/f8173724fcdc2f35dba24cd530455a5d21452708.png';
import elegantWedding from 'figma:asset/b42d9046fedc41ff68b9133b0be5a537a52fbc5b.png';
import miniPartyImg from 'figma:asset/cd367dd638e6a63fc7350e55b67e1e1e700ac60b.png';
import dreamPartyImg from 'figma:asset/1840bf216835da3f9d6c6f29f24ea4c4c1209518.png';
import vipExperienceImg from 'figma:asset/dc226e16298b2fd6f2a14eafd7d64ef3d2e40bb1.png';
import { getFeaturedPosts } from '../data/blog-posts';

export function MagentaHome() {
  const themes = [
    {
      title: 'Party s koníky',
      description: 'Kouzelná oslava s koníky a přírodními barvami',
      image: horseParty,
      link: '/themes/horse-party',
    },
    {
      title: 'Duhová narozeninová party',
      description: 'Barevná oslava plná radosti a duhy',
      image: rainbowParty,
      link: '/themes/rainbow-party',
    },
    {
      title: 'Baby Shower',
      description: 'Něžné vítání miminka s roztomilými dekoracemi',
      image: babyShower,
      link: '/themes/baby-shower',
    },
    {
      title: 'Elegantní svatba',
      description: 'Luxusní svatba s nadčasovou elegancí',
      image: elegantWedding,
      link: '/themes/elegant-wedding',
    },
  ];

  const packages = [
    {
      name: 'Mini Party',
      price: 1990,
      description: 'Dokonalý začátek pro menší oslavy',
      image: miniPartyImg,
      features: [
        '20 ks balónků v barvě dle výběru',
        'Dekorativní girlanda 3m',
        'Papírové ubrousky a talíře (10 ks)',
        'Konfety a serpentýny',
      ],
    },
    {
      name: 'Dream Party',
      price: 3990,
      description: 'Kompletní výzdoba pro nezapomenutelný zážitek',
      image: dreamPartyImg,
      features: [
        'Vše z Mini Party balíčku',
        '50 ks premium balónků + fóliové tvary',
        'Stolní výzdoba a ubrousky (20 ks)',
        'Narozeninový banner',
        'Foto rekvizity (10 ks)',
        'LED světelný řetěz',
      ],
      popular: true,
    },
    {
      name: 'VIP Experience',
      price: 7990,
      description: 'Luxusní party balíček s kompletní dekorací',
      image: vipExperienceImg,
      features: [
        'Vše z Dream Party balíčku',
        'Balónková brána nebo instalace',
        'Kompletní stolní výzdoba (30 osob)',
        'Candy bar dekorace',
        'Papírové květiny a pozadí',
        'Osobní konzultace s designerem',
        'Dovoz a instalace ZDARMA',
      ],
    },
  ];

  // Get featured blog posts from our data
  const blogPosts = getFeaturedPosts(3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[75vh] min-h-[650px] flex items-center justify-center overflow-hidden">
        {/* Background Image - Stylové dívky s barevnými parukami */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${heroBanner})`,
          }}
        />
        {/* Růžový overlay */}
        <div className="absolute inset-0 bg-[#E91E63]/40" />
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          {/* Top badge */}
          <div className="mb-8">
            <span className="inline-block bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full text-sm md:text-base">
              Vytvářime nezapomenutelné zážitky...
            </span>
          </div>
          
          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl mb-6 font-bold leading-tight">
            Oslavte život<br />
            <span className="text-white">s láskou a radostí</span>
          </h1>
          
          {/* Subheading */}
          <p className="text-lg md:text-xl mb-10 max-w-3xl mx-auto leading-relaxed">
            Pomůžeme vám vytvořit dokonalou oslavu, která přinese<br className="hidden md:block" />
            úsměv všem vašim blízkým
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/party-builder"
              className="bg-white text-gray-900 px-8 py-4 rounded-full hover:bg-gray-100 transition text-lg font-medium w-full sm:w-auto"
            >
              Vytvořit oslavu
            </Link>
            <Link
              to="/catalog"
              className="border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white/10 transition text-lg font-medium w-full sm:w-auto"
            >
              Prozkoumat témata
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#FCE4EC] rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-[#E91E63]" />
              </div>
              <h3 className="text-xl mb-2">S láskou vytvořeno</h3>
              <p className="text-gray-600">
                Každý produkt pečlivě vybíráme s láskou k detailu
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#FCE4EC] rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="w-8 h-8 text-[#E91E63]" />
              </div>
              <h3 className="text-xl mb-2">Kompletní balíčky</h3>
              <p className="text-gray-600">
                Vše, co potřebujete pro oslavu na jednom místě
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#FCE4EC] rounded-full flex items-center justify-center mx-auto mb-4">
                <Palette className="w-8 h-8 text-[#E91E63]" />
              </div>
              <h3 className="text-xl mb-2">Kreativní návrhy</h3>
              <p className="text-gray-600">
                Nechte se inspirovat našimi unikátními tématy
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#FCE4EC] rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-[#E91E63]" />
              </div>
              <h3 className="text-xl mb-2">Výdejní místa v obchodních centrech</h3>
              <p className="text-gray-600">
                Nafoukneme balonky heliem
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Themes Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-[#FCE4EC]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl mb-4">Oblíbená témata</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Vyberte si ze širokého spektra tematických dekorací pro každou příležitost
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {themes.map((theme) => (
              <ThemeCard
                key={theme.title}
                title={theme.title}
                description={theme.description}
                image={theme.image}
                link={theme.link}
              />
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/themes"
              className="inline-flex items-center gap-2 text-[#E91E63] hover:text-[#C2185B] transition text-lg"
            >
              Zobrazit všechna témata
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Party Packages */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-[#FCE4EC] text-[#E91E63] px-4 py-2 rounded-full mb-4">
              <Star className="w-4 h-4" />
              <span className="text-sm">Nejoblíbenější volba</span>
            </div>
            <h2 className="text-4xl md:text-5xl mb-4">Party balíčky</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Ušetřete čas i peníze s našimi kompletními party balíčky
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <PartyPackageCard
                key={pkg.name}
                name={pkg.name}
                price={pkg.price}
                description={pkg.description}
                image={pkg.image}
                features={pkg.features}
                popular={pkg.popular}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Builder */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#E91E63] via-[#E91E63] to-[#C2185B] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Sparkles className="w-16 h-16 mx-auto mb-6 opacity-90" />
          <h2 className="text-4xl md:text-5xl mb-6">
            Vytvořte si vlastní jedinečnou oslavu
          </h2>
          <p className="text-xl mb-8 opacity-95 leading-relaxed">
            Použijte náš interaktivní Party Builder a vytvořte oslavu přesně podle vašich představ.
            Vyberte téma, barvy, dekorace a my vám sestavíme kompletní balíček.
          </p>
          <Link
            to="/party-builder"
            className="inline-flex items-center gap-2 bg-white text-[#E91E63] px-8 py-4 rounded-full hover:bg-gray-50 transition shadow-xl text-lg"
          >
            <Sparkles className="w-5 h-5" />
            Spustit Party Builder
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Blog/Inspiration */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl mb-4">Inspirace a tipy</h2>
              <p className="text-xl text-gray-600">
                Objevte nové nápady pro vaši další oslavu
              </p>
            </div>
            <Link
              to="/blog"
              className="hidden md:flex items-center gap-2 text-[#E91E63] hover:text-[#C2185B] transition"
            >
              Zobrazit vše
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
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

          <div className="text-center mt-8 md:hidden">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-[#E91E63] hover:text-[#C2185B] transition"
            >
              Zobrazit vše
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-[#FCE4EC]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl text-center mb-12">Co říkají naši zákazníci</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Petra',
                text: 'Narozeniny naší dcery byly díky MojeParty absolutně kouzelné! Všechno bylo perfektní, od dekorací po balónky. Děkujeme! 💕',
                rating: 5,
              },
              {
                name: 'Jan & Lucie',
                text: 'Naše svatba byla jako z pohádky. Boho téma bylo přesně to, co jsme chtěli. Perfektní služby!',
                rating: 5,
              },
              {
                name: 'Martina',
                text: 'Baby shower překonala všechna očekávání. Pastelové balónky a dekorace byly nádherné. Všichni hosté byli nadšení!',
                rating: 5,
              },
            ].map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-md">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-[#E91E63] fill-[#E91E63]" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <p className="text-[#E91E63]">– {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}