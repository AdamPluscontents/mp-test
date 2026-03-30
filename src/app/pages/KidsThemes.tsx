import { ThemeCard } from '../components/ThemeCard';
import { Sparkles, Baby, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';
import footballImage from 'figma:asset/fb9b68498a7478f3d44a86d9df695d50e3ad8cb6.png';
import unicornImage from 'figma:asset/33a85d41edce1f15b69ddcc01261780474aab253.png';
import dinosaurImage from 'figma:asset/7660ae06372fa50ec0c412c5180d09aac1400bdd.png';
import constructionImage from 'figma:asset/27284d4decd5fcc81f5716acf77b6f99156291d3.png';
import carsPartyImage from 'figma:asset/589627920848e06fa7e367985095559711c98780.png';
import horsesImage from 'figma:asset/b23e309368424b06f0ecd415d7c6c3995b526b40.png';
import minionsImage from 'figma:asset/f6cbed82fb3f67ee938952749f9c6e6b1a852eaa.png';
import gabbysHouseImage from 'figma:asset/ce372b02b0b7a2514b5a24e0c628ef904cdc5cb9.png';
import piratesImage from 'figma:asset/451c5cdb4cbcabf28a924eda99d78db61271a8f3.png';
import dogPartyImage from 'figma:asset/0b2947c49a62e077f0eb94d08531957280e42f97.png';
import witchPartyImage from 'figma:asset/119914105c062ba399a40cb4db7a59d7531b3a77.png';
import colorPartyImage from 'figma:asset/ac0424d90c3c4c188b57a7c41c5be9506c1ea54d.png';
import babyBearImage from 'figma:asset/577f8e52d6a0b0af66d820428e651f25433f8c43.png';
import princessImage from 'figma:asset/e363a25d6348a3974107652d4d1fad2709301297.png';
import spaceImage from 'figma:asset/14f6d6e69e0ab720c16b8ec0490056b4df24e472.png';
import superheroImage from 'figma:asset/ece12b3146dcd956867f51276f26a5f5f4cc79d5.png';
import safariImage from 'figma:asset/7556770cf79682f262991220c5784bc86a6a4fc9.png';

// Import licenčních témat
import justiceLeagueImg from 'figma:asset/df00b61fc7372b848e458af73335ffdf0d562d44.png';
import harryPotterImg from 'figma:asset/63694aa8e0d9e24580c424aea680e78261f59cbe.png';
import spidermanImg from 'figma:asset/f3792fd7009727cf28e88715c31d08b52bd5f96d.png';
import stitchImg from 'figma:asset/53fdbb1d1418ede13e2c15862a41cc135228fdd5.png';
import pawPatrolImg from 'figma:asset/1062be9ce0bfdad34d796d6b62029abb36b3bbd4.png';
import avengersImg from 'figma:asset/6d1d4f424d5e2d4c603c950c6642dd42e899b099.png';
import carsImg from 'figma:asset/701163d21f9c493d3c8049c9d9cf517af505a538.png';
import wednesdayImg from 'figma:asset/69b863a00dd9023866197c2e92a49a1c6427bda1.png';

export function KidsThemes() {
  const licenceThemes = [
    { name: 'Justice League', slug: 'justice-league', image: justiceLeagueImg },
    { name: 'Harry Potter', slug: 'harry-potter', image: harryPotterImg },
    { name: 'Spiderman', slug: 'spiderman', image: spidermanImg },
    { name: 'Stitch', slug: 'stitch', image: stitchImg },
    { name: 'Paw Patrol', slug: 'paw-patrol', image: pawPatrolImg },
    { name: 'Avengers', slug: 'avengers', image: avengersImg },
    { name: 'Cars', slug: 'cars', image: carsImg },
    { name: 'Wednesday', slug: 'wednesday', image: wednesdayImg },
    { name: 'Unicorn', slug: 'unicorn-licence', image: unicornImage },
  ];

  const kidsThemes = [
    {
      title: 'Fotbalová party',
      description: 'Kompletní výbava pro fotbalové fanoušky všech věkových kategorií',
      image: footballImage,
      link: '/themes/fotbal',
      featured: true,
    },
    {
      title: 'Jednorožci',
      description: 'Magické jednorožce pro nezapomenutelný dětský den',
      image: unicornImage,
      link: '/themes/unicorn',
    },
    {
      title: 'Dinosauří dobrodružství',
      description: 'Pravěké safari pro malé badatele a milovníky dinosaurů',
      image: dinosaurImage,
      link: '/themes/dinosaurs',
    },
    {
      title: 'Pirátské dobrodružství',
      description: 'Plavba za pokladem s piráty a tajemnými mapami',
      image: piratesImage,
      link: '/themes/pirates',
    },
    {
      title: 'Vesmírná mise',
      description: 'Let do vesmíru s raketami, planetami a astronauty',
      image: spaceImage,
      link: '/themes/space',
    },
    {
      title: 'Princezny a víly',
      description: 'Kouzelné království pro malé princezny a víly',
      image: princessImage,
      link: '/themes/princess',
    },
    {
      title: 'Superhrdinové',
      description: 'Síla superhrdinů pro odvážné zachránce světa',
      image: superheroImage,
      link: '/themes/superheroes',
    },
    {
      title: 'Safari a džungle',
      description: 'Divoké safari s exotickými zvířaty a tropickou džunglí',
      image: safariImage,
      link: '/themes/safari',
    },
    {
      title: 'Stavební party',
      description: 'Bagry, jeřáby a stavební stroje pro malé stavitele',
      image: constructionImage,
      link: '/themes/construction',
    },
    {
      title: 'Party s auty',
      description: 'Závodní dráha plná rychlých aut a závodní atmosféry',
      image: carsPartyImage,
      link: '/themes/cars-party',
    },
    {
      title: 'Party s koníky',
      description: 'Kouzelný svět koní a westernové dobrodružství',
      image: horsesImage,
      link: '/themes/horses',
    },
    {
      title: 'Mimoni party',
      description: 'Veselí mimoni pro výjimečnou oslavu plnou zábavy',
      image: minionsImage,
      link: '/themes/minions',
    },
    {
      title: 'Gabby\'s Dollhouse party',
      description: 'Kouzelný svět Gabby a jejích kočičích přátel',
      image: gabbysHouseImage,
      link: '/themes/gabbys-house',
    },
    {
      title: 'Party s pejsky',
      description: 'Roztomilí psíci a štěňátka pro milovníky čtyřnohých kamarádů',
      image: dogPartyImage,
      link: '/themes/dogs',
    },
    {
      title: 'Čarodějnická party',
      description: 'Kouzla, čarodějky a magické předměty pro malé čaroděje',
      image: witchPartyImage,
      link: '/themes/witch',
    },
    {
      title: 'Barevný piknik',
      description: 'Duha barev a živých odstínů pro kreativní malíře',
      image: colorPartyImage,
      link: '/themes/colors',
    },
    {
      title: 'Baby medvídci',
      description: 'Roztomilí medvídci a pasteloví kamarádi pro nejmenší',
      image: babyBearImage,
      link: '/themes/baby-bear',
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
            <Baby className="w-16 h-16 mx-auto mb-6 animate-pulse" />
            <h1 className="text-5xl md:text-6xl mb-6">Témata pro děti</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-95 leading-relaxed">
              Kouzelná témata pro nezapomenutelné dětské oslavy plné radosti a dobrodružství
            </p>
          </div>
        </div>
      </section>

      {/* Oblíbená licenční témata */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="w-5 h-5 text-[#E91E63]" />
            <h2 className="text-xl font-semibold text-gray-900">Oblíbená licenční témata</h2>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8">
            {licenceThemes.slice(0, 6).map((theme) => (
              <Link
                key={theme.slug}
                to={`/themes/${theme.slug}`}
                className="group flex flex-col items-center text-center"
              >
                <div className="w-28 h-28 rounded-full overflow-hidden mb-3 border-2 border-gray-200 group-hover:border-[#E91E63] transition-all transform group-hover:scale-105 shadow-md">
                  <img
                    src={theme.image}
                    alt={theme.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-sm font-medium text-gray-700 group-hover:text-[#E91E63] transition-colors">
                  {theme.name}
                </span>
              </Link>
            ))}
          </div>
          
          {/* Odkaz na další licenční témata */}
          <div className="mt-8 text-center">
            <Link
              to="/themes/kids/licensed"
              className="inline-flex items-center gap-2 text-[#E91E63] hover:text-[#C2185B] font-medium transition-colors group"
            >
              <span>Další licenční témata</span>
              <svg 
                className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Další témata */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white via-[#FCE4EC]/10 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8">Další témata</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {kidsThemes.map((theme) => (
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
            Potřebujete speciální téma?
          </h2>
          <p className="text-xl mb-8 opacity-95">
            Náš tým designérů vám rád vytvoří vlastní téma přesně podle přání vašeho dítěte.
            Kontaktujte nás a promluvme si o vašich představách.
          </p>
          <button className="bg-white text-[#E91E63] px-8 py-4 rounded-full hover:bg-gray-50 transition text-lg">
            Domluvit konzultaci
          </button>
        </div>
      </section>
    </div>
  );
}