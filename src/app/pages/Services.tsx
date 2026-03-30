import { ServiceCard } from '../components/ServiceCard';
import { Palette, Package, Sparkles, Users, Clock, Heart, Calculator, Lightbulb, ArrowRight } from 'lucide-react';
import decorationImage from 'figma:asset/e814016d71703a571b9d44b634a17c0ebf6b62d0.png';
import partyPackageImage from 'figma:asset/fbacc2d0ff5e1884db010e0a115fd41c6026b159.png';
import customDesignImage from 'figma:asset/dd1d06eed0977fb60798434c47d85a8be0c4d568.png';
import partyBuilderImage from 'figma:asset/9ece77e1792494a449e1392787ef84af9235950f.png';
import { Link } from 'react-router';

export function Services() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-[#E91E63] via-[#E91E63] to-[#C2185B] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-white rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Sparkles className="w-16 h-16 mx-auto mb-6" />
          <h1 className="text-5xl md:text-6xl mb-6">Naše služby</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-95 leading-relaxed">
            Profesionální přístup k vašim oslavám. Od návrhu po realizaci - 
            postaráme se o každý detail.
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl mb-4">Co nabízíme</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Komplexní služby pro vaši dokonalou oslavu
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ServiceCard
              icon={Palette}
              title="Dekorace prostor"
              description="Kompletní profesionální výzdoba prostoru na klíč. Nabízíme balonkové dekorace, květinovou výzdobu, prostorové instalace, tvorbu fotokoutků s dekoračním pozadím a personifikaci. Vyberte si z našich balíčků nebo individuální návrh. Spolupracujeme s lokálními prostory pro oslavy a zajistíme transparentní nabídku i instalaci. K dispozici je také půjčovna dekorací."
              image={decorationImage}
            />
            <ServiceCard
              icon={Package}
              title="Party balíčky"
              description="Výhodné kompletní party balíčky pro vaši oslavu. Obsahují vše potřebné - talíře, kelímky, ubrousky, ubrus, balónky, dekorace a další doplňky v jednom balení. Tematické balíčky šité na míru pro narozeninové oslavy, dětské party i rodinné akce. Ušetříte čas i peníze díky vše-v-jednom řešení s výhodnou cenou. Ideální pro ty, kdo chtějí mít vše perfektně sladěné a připravené."
              image={partyPackageImage}
            />
            <ServiceCard
              icon={Sparkles}
              title="Individuální návrh"
              description="Připravíme vizualizaci i zrealizujeme individuální nápady podle vašich představ. Specializujeme se na svatby, tematické večírky, firemní akce a další výjimečné události. Tyto akce umíme zrealizovat kompletně na klíč - od návrhu přes realizaci až po úklid. Každý detail je šitý na míru vašim požadavkům a vytváříme unikátní atmosféru, kterou nikde jinde nenajdete."
              image={customDesignImage}
            />
          </div>
        </div>
      </section>

      {/* Party Builder CTA */}
      <section className="py-16 bg-gradient-to-br from-[#FCE4EC] to-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FCE4EC] border-2 border-[#F8BBD0] rounded-3xl p-8 md:p-10 shadow-lg">
            <div className="flex items-start gap-4 mb-6">
              <div className="flex-shrink-0 w-10 h-10 bg-white rounded-full flex items-center justify-center border-2 border-[#E91E63]">
                <Lightbulb className="w-5 h-5 text-[#E91E63]" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl mb-3 flex items-center gap-2">
                  <span>✨</span> Chcete si předběžně zkalkulovat svou plánovanou akci?
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Můžete nám poslat svou představu, kterou vyplníte v našem <strong className="text-[#E91E63]">Party Builderu</strong>. 
                  Po dokončení pošlete poptávku našemu koordinátorovi, který vás bude kontaktovat s nabídkou na míru.
                </p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mt-8">
              <Link 
                to="/party-builder"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#E91E63] to-[#C2185B] text-white px-8 py-4 rounded-full hover:shadow-xl hover:scale-105 transition-all text-lg"
              >
                <Calculator className="w-5 h-5" />
                Otevřít Party Builder
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-[#FCE4EC]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl mb-4">Jak to funguje</h2>
            <p className="text-xl text-gray-600">4 jednoduché kroky k vaší dokonalé oslavě</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: 1,
                title: 'Konzultace',
                description: 'Domluvte si s námi schůzku nebo vyplňte online formulář',
                icon: Users,
              },
              {
                step: 2,
                title: 'Návrh',
                description: 'Vytvoříme pro vás návrh a rozpočet na míru',
                icon: Palette,
              },
              {
                step: 3,
                title: 'Realizace',
                description: 'Připravíme vše potřebné a doručíme k vám',
                icon: Package,
              },
              {
                step: 4,
                title: 'Oslava',
                description: 'Užijte si dokonalou oslavu s vašimi blízkými',
                icon: Heart,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="text-center">
                  <div className="relative inline-block mb-4">
                    <div className="w-20 h-20 bg-gradient-to-br from-[#E91E63] to-[#C2185B] rounded-full flex items-center justify-center text-white text-2xl shadow-lg">
                      {item.step}
                    </div>
                    <div className="absolute -top-2 -right-2 w-10 h-10 bg-[#FCE4EC] rounded-full flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#E91E63]" />
                    </div>
                  </div>
                  <h3 className="text-xl mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl mb-4">Ceník dekorace prostor</h2>
            <p className="text-xl text-gray-600">Vyberte si balíček, který vám nejlépe vyhovuje</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Základní',
                price: '4 990',
                description: 'Pro menší prostory a intimní oslavy',
                features: [
                  'Konzultace online',
                  'Návrh dekorace',
                  'Balónková výzdoba',
                  'Dekorace stolu',
                  'Instalace (do 2 hodin)',
                ],
              },
              {
                name: 'Premium',
                price: '9 990',
                description: 'Nejoblíbenější volba pro kompletní výzdobu',
                features: [
                  'Osobní konzultace',
                  'Detailní 3D návrh',
                  'Kompletní balónková instalace',
                  'Foto pozadí',
                  'Dekorace celého prostoru',
                  'Instalace (do 4 hodin)',
                  'Úklid po akci',
                ],
                popular: true,
              },
              {
                name: 'VIP',
                price: '19 990',
                description: 'Luxusní výzdoba pro výjimečné události',
                features: [
                  'VIP osobní konzultace',
                  'Exkluzivní 3D návrh',
                  'Prémiová balónková instalace',
                  'Profesionální foto pozadí',
                  'Kompletní výzdoba + květiny',
                  'Instalace bez časového limitu',
                  'Úklid po akci',
                  'Fotodokumentace',
                ],
              },
            ].map((tier) => (
              <div
                key={tier.name}
                className={`bg-white rounded-2xl shadow-lg p-8 transition-all hover:shadow-2xl hover:-translate-y-2 ${
                  tier.popular ? 'ring-2 ring-[#E91E63] relative' : ''
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#E91E63] text-white px-4 py-1 rounded-full text-sm">
                    Nejoblíbenější
                  </div>
                )}
                
                <h3 className="text-2xl mb-2">{tier.name}</h3>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-4xl text-[#E91E63]">{tier.price}</span>
                  <span className="text-gray-500">Kč</span>
                </div>
                <p className="text-gray-600 mb-6">{tier.description}</p>
                
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Heart className="w-5 h-5 text-[#E91E63] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className="w-full bg-[#E91E63] text-white py-3 rounded-full hover:bg-[#C2185B] transition">
                  Objednat
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#E91E63] to-[#C2185B] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Clock className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl mb-6">Připraveni vytvořit vaši oslavu?</h2>
          <p className="text-xl mb-8 opacity-95">
            Kontaktujte nás ještě dnes a domluvte si bezplatnou konzultaci s naším týmem.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-[#E91E63] px-8 py-4 rounded-full hover:bg-gray-50 transition text-lg">
              Objednat konzultaci
            </button>
            <button className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full hover:bg-white/20 transition border-2 border-white/30 text-lg">
              +420 123 456 789
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}