import { ThemeCard } from '../components/ThemeCard';
import { Sparkles, Baby, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import footballImage from 'figma:asset/fb9b68498a7478f3d44a86d9df695d50e3ad8cb6.png';
import casinoImage from 'figma:asset/bfbf2da699057916d800e88923586e624515ed6e.png';

export function Themes() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-[#E91E63] via-[#E91E63] to-[#C2185B] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-40 right-20 w-48 h-48 bg-white rounded-full blur-3xl animate-pulse delay-75" />
          <div className="absolute bottom-20 left-1/3 w-40 h-40 bg-white rounded-full blur-3xl animate-pulse delay-150" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Sparkles className="w-16 h-16 mx-auto mb-6 animate-pulse" />
          <h1 className="text-5xl md:text-6xl mb-6">Tematické party</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-95 leading-relaxed">
            Objevte naše krásná témata a nechte se inspirovat. Každé téma je pečlivě
            navrženo s láskou k detailu.
          </p>
        </div>
      </section>

      {/* Categories Selection */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white via-[#FCE4EC]/10 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">Vyberte kategorii</h2>
            <p className="text-xl text-gray-600">
              Prozkoumejte témata rozdělená podle věkové kategorie
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Kids Category */}
            <Link
              to="/themes/kids"
              className="group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02]"
            >
              <div className="relative h-96">
                <img
                  src={footballImage}
                  alt="Témata pro děti"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#E91E63]/90 via-[#E91E63]/50 to-transparent" />
              </div>
              
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8">
                <Baby className="w-20 h-20 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-4xl mb-3">Témata pro děti</h3>
                <p className="text-xl text-center mb-6 opacity-95">
                  Kouzelná témata pro nezapomenutelné dětské oslavy
                </p>
                <div className="flex items-center gap-2 text-lg">
                  <span>Prozkoumat</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </div>
              </div>

              {/* Badge */}
              <div className="absolute top-6 right-6 bg-white text-[#E91E63] px-4 py-2 rounded-full text-sm font-medium">
                10 témat
              </div>
            </Link>

            {/* Adults Category */}
            <Link
              to="/themes/adults"
              className="group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02]"
            >
              <div className="relative h-96">
                <img
                  src={casinoImage}
                  alt="Témata pro dospělé"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#E91E63]/90 via-[#E91E63]/50 to-transparent" />
              </div>
              
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8">
                <Users className="w-20 h-20 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-4xl mb-3">Témata pro dospělé</h3>
                <p className="text-xl text-center mb-6 opacity-95">
                  Elegantní témata pro svatby a výjimečné oslavy
                </p>
                <div className="flex items-center gap-2 text-lg">
                  <span>Prozkoumat</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </div>
              </div>

              {/* Badge */}
              <div className="absolute top-6 right-6 bg-white text-[#E91E63] px-4 py-2 rounded-full text-sm font-medium">
                10 témat
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-[#FCE4EC] rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-[#E91E63]" />
              </div>
              <h3 className="text-xl mb-3">Široká nabídka</h3>
              <p className="text-gray-600">
                20 různých témat pro všechny věkové kategorie a příležitosti
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-[#FCE4EC] rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-[#E91E63]" />
              </div>
              <h3 className="text-xl mb-3">Kompletní výbava</h3>
              <p className="text-gray-600">
                Každé téma obsahuje kompletní sadu dekorací a doplňků
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-[#FCE4EC] rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-[#E91E63]" />
              </div>
              <h3 className="text-xl mb-3">Na míru</h3>
              <p className="text-gray-600">
                Možnost přizpůsobení tématu vašim představám
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#E91E63] to-[#C2185B] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Sparkles className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl mb-6">
            Potřebujete poradit?
          </h2>
          <p className="text-xl mb-8 opacity-95">
            Náš tým expertů vám pomůže vybrat perfektní téma pro vaši oslavu.
            Kontaktujte nás a promluvme si o vašich představách.
          </p>
          <button className="bg-white text-[#E91E63] px-8 py-4 rounded-full hover:bg-gray-50 transition text-lg">
            Kontaktovat nás
          </button>
        </div>
      </section>
    </div>
  );
}