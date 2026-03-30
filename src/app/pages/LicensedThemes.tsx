import { Link } from 'react-router';
import { ArrowLeft, Sparkles } from 'lucide-react';

// Import všech licenčních témat
import justiceLeagueImg from 'figma:asset/df00b61fc7372b848e458af73335ffdf0d562d44.png';
import harryPotterImg from 'figma:asset/63694aa8e0d9e24580c424aea680e78261f59cbe.png';
import spidermanImg from 'figma:asset/f3792fd7009727cf28e88715c31d08b52bd5f96d.png';
import stitchImg from 'figma:asset/53fdbb1d1418ede13e2c15862a41cc135228fdd5.png';
import pawPatrolImg from 'figma:asset/1062be9ce0bfdad34d796d6b62029abb36b3bbd4.png';
import avengersImg from 'figma:asset/6d1d4f424d5e2d4c603c950c6642dd42e899b099.png';
import carsImg from 'figma:asset/701163d21f9c493d3c8049c9d9cf517af505a538.png';
import wednesdayImg from 'figma:asset/69b863a00dd9023866197c2e92a49a1c6427bda1.png';
import unicornImage from 'figma:asset/33a85d41edce1f15b69ddcc01261780474aab253.png';

export function LicensedThemes() {
  const licensedThemes = [
    { 
      name: 'Justice League', 
      slug: 'justice-league', 
      image: justiceLeagueImg,
      description: 'Superhrdinové DC Comics - Batman, Superman, Wonder Woman a další'
    },
    { 
      name: 'Harry Potter', 
      slug: 'harry-potter', 
      image: harryPotterImg,
      description: 'Magický svět čarodějů a kouzelníků z Bradavic'
    },
    { 
      name: 'Spiderman', 
      slug: 'spiderman', 
      image: spidermanImg,
      description: 'Pavoučí superhrdina z Marvel univerza'
    },
    { 
      name: 'Stitch', 
      slug: 'stitch', 
      image: stitchImg,
      description: 'Modrý mimozemšťan z Disney filmu Lilo & Stitch'
    },
    { 
      name: 'Paw Patrol', 
      slug: 'paw-patrol', 
      image: pawPatrolImg,
      description: 'Statečná psí hlídka připravená pomoci'
    },
    { 
      name: 'Avengers', 
      slug: 'avengers', 
      image: avengersImg,
      description: 'Nejsilnější hrdinové Marvel - Iron Man, Captain America a další'
    },
    { 
      name: 'Cars', 
      slug: 'cars', 
      image: carsImg,
      description: 'Blesk McQueen a přátelé z oblíbeného filmu'
    },
    { 
      name: 'Wednesday', 
      slug: 'wednesday', 
      image: wednesdayImg,
      description: 'Temná gothická atmosféra z oblíbeného seriálu'
    },
    { 
      name: 'Unicorn', 
      slug: 'unicorn-licence', 
      image: unicornImage,
      description: 'Magičtí jednorožci plní duhových barev'
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#FCE4EC]/20">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-[#E91E63] via-[#E91E63] to-[#C2185B] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-40 right-20 w-48 h-48 bg-white rounded-full blur-3xl animate-pulse delay-75" />
          <div className="absolute bottom-20 left-1/3 w-40 h-40 bg-white rounded-full blur-3xl animate-pulse delay-150" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link 
            to="/themes/kids" 
            className="inline-flex items-center gap-2 text-white/90 hover:text-white transition mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            Zpět na dětská témata
          </Link>
          
          <div className="text-center">
            <Sparkles className="w-16 h-16 mx-auto mb-6 animate-pulse" />
            <h1 className="text-5xl md:text-6xl mb-6">Licenční témata</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-95 leading-relaxed">
              Oblíbené postavy z filmů, seriálů a pohádek pro nezapomenutelnou oslavu
            </p>
          </div>
        </div>
      </section>

      {/* Licenční témata Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {licensedThemes.map((theme) => (
              <Link
                key={theme.slug}
                to={`/themes/${theme.slug}`}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="aspect-square overflow-hidden bg-gray-50">
                  <img
                    src={theme.image}
                    alt={theme.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl mb-2 group-hover:text-[#E91E63] transition-colors">
                    {theme.name}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {theme.description}
                  </p>
                  <div className="mt-4 text-[#E91E63] group-hover:gap-2 flex items-center gap-1 transition-all font-medium">
                    Zobrazit detaily
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#E91E63] to-[#C2185B] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Sparkles className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl mb-6">
            Chybí vám nějaké téma?
          </h2>
          <p className="text-xl mb-8 opacity-95">
            Kontaktujte nás a můžeme pro vás zajistit speciální licenční téma podle vašich představ.
          </p>
          <Link 
            to="/services"
            className="inline-block bg-white text-[#E91E63] px-8 py-4 rounded-full hover:bg-gray-50 transition text-lg font-medium"
          >
            Kontaktovat nás
          </Link>
        </div>
      </section>
    </div>
  );
}
