import { ThemeCard } from '../components/ThemeCard';
import { Sparkles, Users, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';
import casinoImage from 'figma:asset/bfbf2da699057916d800e88923586e624515ed6e.png';
import whiteDreamsImage from 'figma:asset/c2457e1bb76e0a736f89d0a4fb44fbc1cf427052.png';
import disco80sImage from 'figma:asset/1d27d898fe9e962bb744d640221761e079c1ef1e.png';
import neonPartyImage from 'figma:asset/ead99fc42555c0801647a463ca278c8746270932.png';
import goldenWeddingImage from 'figma:asset/8531748ca865c3fc9833f60284f234792eb51636.png';
import greatGatsbyImage from 'figma:asset/433ed7cf853c7e0aa4a26ab5cdc282077c7db4ef.png';
import gardenPartyImage from 'figma:asset/74cdd38b970c680db97c6b1365c5dd3ffa9c8cac.png';
import elegantImage from 'figma:asset/da1fb904a2d131be2351422032d55186fa30b093.png';

export function AdultsThemes() {
  const adultsThemes = [
    {
      title: 'Casino Night',
      description: 'Glamour a vzrušení kasina ve stylu Las Vegas',
      image: casinoImage,
      link: '/themes/casino',
      featured: true,
    },
    {
      title: 'Bílá nostalgie',
      description: 'Elegance a časová nadčasovost v čistě bílém provedení',
      image: whiteDreamsImage,
      link: '/themes/white-dreams',
    },
    {
      title: 'Disco 80. léta',
      description: 'Návrat do éry disca s disco koulemi a retro atmosférou',
      image: disco80sImage,
      link: '/themes/disco-80s',
    },
    {
      title: 'Neonová party',
      description: 'Moderní neonová party s LED dekoracemi a svítícími doplňky',
      image: neonPartyImage,
      link: '/themes/neon-party',
    },
    {
      title: 'Zlatá svatba',
      description: 'Luxusní zlatá elegance pro výjimečné chvíle',
      image: goldenWeddingImage,
      link: '/themes/golden-wedding',
    },
    {
      title: '30. léta - Great Gatsby',
      description: 'Okouzlující atmosféra roaring twenties v Art Deco stylu',
      image: greatGatsbyImage,
      link: '/themes/great-gatsby',
    },
    {
      title: 'Boho Wedding',
      description: 'Romantická boho svatba plná přirozenosti a bohémského šarmu',
      image: 'https://images.unsplash.com/photo-1642685657866-45a4c48f43ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2hvJTIwd2VkZGluZyUyMGRlY29yYXRpb258ZW58MXx8fHwxNzc0MDc2NjUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      link: '/themes/boho-wedding',
    },
    {
      title: 'Tropický ráj',
      description: 'Exotická party s tropickým nádechem a barevnými květinami',
      image: 'https://images.unsplash.com/photo-1761574030105-c5b4dc65a76d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMHBhcnR5JTIwdGhlbWV8ZW58MXx8fHwxNzc0MDc2NjUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      link: '/themes/tropical',
    },
    {
      title: 'Garden Party',
      description: 'Zahradní oslava v přírodním prostředí s vintage prvky',
      image: gardenPartyImage,
      link: '/themes/garden',
    },
    {
      title: 'Elegantní oslava',
      description: 'Rafinovaná elegance s luxusními detaily a sofistikovaným stylem',
      image: elegantImage,
      link: '/themes/elegant',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-[#E91E63] via-[#E91E63] to-[#C2185B] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-40 right-20 w-48 h-48 bg-white rounded-full blur-3xl animate-pulse delay-75" />
          <div className="absolute bottom-20 left-1/3 w-40 h-40 bg-white rounded-full blur-3xl animate-pulse delay-150" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link 
            to="/themes" 
            className="inline-flex items-center gap-2 text-white/90 hover:text-white transition mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            Zpět na témata
          </Link>
          
          <div className="text-center">
            <Users className="w-16 h-16 mx-auto mb-6 animate-pulse" />
            <h1 className="text-5xl md:text-6xl mb-6">Témata pro dospělé</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-95 leading-relaxed">
              Elegantní a stylová témata pro svatby, večírky a výjimečné oslavy
            </p>
          </div>
        </div>
      </section>

      {/* Themes Grid */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white via-[#FCE4EC]/10 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {adultsThemes.map((theme) => (
              <ThemeCard
                key={theme.title}
                title={theme.title}
                description={theme.description}
                image={theme.image}
                link={theme.link}
                featured={theme.featured}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#E91E63] to-[#C2185B] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Sparkles className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl mb-6">
            Potřebujete unikátní téma?
          </h2>
          <p className="text-xl mb-8 opacity-95">
            Náš tým designérů vám rád vytvoří vlastní téma přesně podle vašich představ.
            Kontaktujte nás a promluvme si o vaší vizi.
          </p>
          <button className="bg-white text-[#E91E63] px-8 py-4 rounded-full hover:bg-gray-50 transition text-lg">
            Domluvit konzultaci
          </button>
        </div>
      </section>
    </div>
  );
}