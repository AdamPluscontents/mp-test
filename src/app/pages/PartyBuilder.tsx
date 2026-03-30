import { useState } from 'react';
import { Sparkles, CheckCircle2, Mail, ArrowLeft, ArrowRight, Users, Scissors, UtensilsCrossed, Music, MapPin, Plus, Minus, ShoppingBag, ExternalLink, Info, Send } from 'lucide-react';
import { BirthdayIcon, WeddingIcon, BabyShowerIcon, AnniversaryIcon, GraduationIcon, OtherCelebrationIcon, EventIcon, BacheloretteIcon, PromoIcon } from '../components/PartyIcons';
import { Link } from 'react-router';
import casinoImage from 'figma:asset/bfbf2da699057916d800e88923586e624515ed6e.png';
import whiteDreamsImage from 'figma:asset/c2457e1bb76e0a736f89d0a4fb44fbc1cf427052.png';
import disco80sImage from 'figma:asset/1d27d898fe9e962bb744d640221761e079c1ef1e.png';
import neonPartyImage from 'figma:asset/ead99fc42555c0801647a463ca278c8746270932.png';
import goldenWeddingImage from 'figma:asset/8531748ca865c3fc9833f60284f234792eb51636.png';
import greatGatsbyImage from 'figma:asset/433ed7cf853c7e0aa4a26ab5cdc282077c7db4ef.png';

export function PartyBuilder() {
  const [step, setStep] = useState(1);
  const [showInquiryModal, setShowInquiryModal] = useState(false);
  const [contactInfo, setContactInfo] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [selections, setSelections] = useState({
    occasion: '',
    theme: '',
    colors: [] as string[],
    guestCount: '',
    budget: '',
    items: [] as Array<{ id: string; quantity: number }>,
  });
  const [servicesInquiry, setServicesInquiry] = useState({
    decorator: false,
    venue: false,
    catering: false,
    program: false,
    other: false,
  });

  const occasions = [
    { id: 'birthday', name: 'Narozeniny', icon: BirthdayIcon },
    { id: 'wedding', name: 'Svatba', icon: WeddingIcon },
    { id: 'baby-shower', name: 'Baby Shower', icon: BabyShowerIcon },
    { id: 'anniversary', name: 'Výročí', icon: AnniversaryIcon },
    { id: 'graduation', name: 'Promoce', icon: GraduationIcon },
    { id: 'event', name: 'Událost', icon: EventIcon },
    { id: 'bachelorette', name: 'Rozlučka se svobodou', icon: BacheloretteIcon },
    { id: 'promo', name: 'Promo akce', icon: PromoIcon },
    { id: 'other', name: 'Jiná oslava', icon: OtherCelebrationIcon },
  ];

  const themes = [
    { 
      id: 'casino', 
      name: 'Casino Night', 
      image: casinoImage,
      description: 'Glamour a vzrušení kasina ve stylu Las Vegas. Červená, černá a zlatá barevná kombinace s kartami, kostkami a žetony. Ideální pro firemní večírky, maturitní plesy nebo oslavy 30+. Doporučujeme: ruletu, poker stůl, koktejlový bar a dress code "black tie". Vytvoříme luxusní atmosféru pro nezapomenutelný večer.'
    },
    { 
      id: 'white-dreams', 
      name: 'Bílá nostalgie', 
      image: whiteDreamsImage,
      description: 'Elegance a časová nadčasovost v čistě bílém provedení. Jemné bílé hortenzie, krajky a svíčky vytvářejí romantickou atmosféru. Perfektní pro křtiny, první svaté přijímání, stříbrné svatby nebo elegantní garden party. Doporučujeme: živé květiny, skleněné dekorace a vintage porcelán pro vytvoření vznešené atmosféry.'
    },
    { 
      id: 'disco-80s', 
      name: 'Disco 80. léta', 
      image: disco80sImage,
      description: 'Návrat do éry disca s disco koulemi, barevnými balónky a retro atmosférou. Živé barvy, zrcadlové koule a taneční parkety. Ideální pro tematické narozeninové oslavy, firemní večírky nebo retro party. Doporučujeme: DJ s hity 80. let, neonové osvětlení, retro kostýmy a koktejlový bar s drink specialitami.'
    },
    { 
      id: 'neon-party', 
      name: 'Neonová party', 
      image: neonPartyImage,
      description: 'Moderní neonová party s LED dekoracemi a svítícími doplňky. UV světla, svítící brýle, neonové náramky a barevné balónky. Dokonalá pro maturitní party, studentské oslavy nebo moderní narozeninové večírky. Doporučujeme: blacklight osvětlení, neonové body painting, svítící drinky a fotobudku se speciálními LED efekty.'
    },
    { 
      id: 'golden-wedding', 
      name: 'Zlatá svatba', 
      image: goldenWeddingImage,
      description: 'Luxusní zlatá elegance pro výjimečné chvíle. Zlaté a krémové růže, jemný organza a zlaté detaily vytvářejí rafinovanou atmosféru. Ideální pro zlaté a stříbrné svatby, výročí nebo VIP oslavy. Doporučujeme: vysoké květinové dekorace, zlaté svícny, elegantní prostírání a šampaňské welcome drink.'
    },
    { 
      id: 'great-gatsby', 
      name: '30. léta - Great Gatsby', 
      image: greatGatsbyImage,
      description: 'Okouzlující atmosféra roaring twenties. Art deco styl, černozlaté balónky, vintage fotografie a hvězdné dekorace. Perfektní pro tematické večírky, kulatá výročí nebo stylové firemní akce. Doporučujeme: vintage kostýmy, jazz hudbu, perličkové šátky, fedora klobouky a koktejly z éry prohibice. Gatsby atmosféra zaručena!'
    },
  ];

  const colorPalettes = [
    { id: 'pink', name: 'Růžová láska', colors: ['#E91E63', '#FCE4EC', '#F8BBD0'] },
    { id: 'pastel', name: 'Pastelový sen', colors: ['#B39DDB', '#90CAF9', '#A5D6A7'] },
    { id: 'gold', name: 'Zlatá elegance', colors: ['#FFD700', '#FFF8DC', '#FFFFFF'] },
    { id: 'tropical', name: 'Tropický ráj', colors: ['#00BCD4', '#4CAF50', '#FFB300'] },
    { id: 'boho', name: 'Boho příroda', colors: ['#D7CCC8', '#A1887F', '#FFFFFF'] },
    { id: 'rainbow', name: 'Duhová radost', colors: ['#E91E63', '#9C27B0', '#2196F3', '#4CAF50'] },
  ];

  const partyItems = [
    { id: 'balloons', name: 'Balónky', price: 299, scalable: true },
    { id: 'garland', name: 'Girlandy', price: 199, scalable: true },
    { id: 'tableware', name: 'Nádobí', price: 349, scalable: true },
    { id: 'backdrop', name: 'Fotokoutek / Pozadí', price: 799, scalable: false },
    { id: 'flowers', name: 'Papírové květiny', price: 449, scalable: true },
    { id: 'lights', name: 'LED světla', price: 599, scalable: false },
    { id: 'props', name: 'Foto rekvizity', price: 249, scalable: true },
    { id: 'banner', name: 'Banner', price: 179, scalable: false },
    { id: 'helium', name: 'Helium + 50 balonků', price: 899, scalable: false },
    { id: 'table-flowers', name: 'Květinové aranže na stůl', price: 399, scalable: true, scaledPrice: 798 },
    { id: 'large-flowers', name: 'Velké květinové aranže', price: 999, scalable: true, scaledPrice: 1998 },
    { id: 'tablecloth', name: 'Ubrus látkový', price: 299, scalable: true },
    { id: 'napkins', name: 'Ubrousky', price: 49, scalable: true },
    { id: 'balloon-garland', name: 'Balonková organická girlanda 2m', price: 799, scalable: false },
  ];

  // Calculate guest multiplier based on guest count
  const getGuestMultiplier = () => {
    switch (selections.guestCount) {
      case '1-10': return 1;
      case '11-25': return 1.5;
      case '26-50': return 2;
      case '51-100': return 3;
      case '100+': return 4;
      default: return 1;
    }
  };

  const guestMultiplier = getGuestMultiplier();

  // Calculate item price with multiplier for scalable items
  const getItemPrice = (itemId: string) => {
    const item = partyItems.find(i => i.id === itemId);
    if (!item) return 0;
    return item.scalable ? Math.round(item.price * guestMultiplier) : item.price;
  };

  const totalPrice = selections.items.reduce((sum, item) => {
    return sum + getItemPrice(item.id) * item.quantity;
  }, 0);

  const nextStep = () => {
    if (step < 5) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const toggleColor = (colorId: string) => {
    setSelections(prev => ({
      ...prev,
      colors: prev.colors.includes(colorId)
        ? prev.colors.filter(c => c !== colorId)
        : [...prev.colors, colorId],
    }));
  };

  const toggleItem = (itemId: string) => {
    setSelections(prev => {
      const itemIndex = prev.items.findIndex(i => i.id === itemId);
      if (itemIndex !== -1) {
        const newItems = [...prev.items];
        newItems[itemIndex].quantity += 1;
        return { ...prev, items: newItems };
      } else {
        return { ...prev, items: [...prev.items, { id: itemId, quantity: 1 }] };
      }
    });
  };

  const updateQuantity = (itemId: string, change: number) => {
    setSelections(prev => {
      const itemIndex = prev.items.findIndex(i => i.id === itemId);
      if (itemIndex !== -1) {
        const newItems = [...prev.items];
        const newQuantity = newItems[itemIndex].quantity + change;
        
        if (newQuantity <= 0) {
          // Remove item if quantity becomes 0 or less
          return { ...prev, items: newItems.filter(i => i.id !== itemId) };
        } else {
          newItems[itemIndex].quantity = newQuantity;
          return { ...prev, items: newItems };
        }
      }
      return prev;
    });
  };

  const handleSendInquiry = () => {
    if (!contactInfo.name || !contactInfo.email || !contactInfo.phone) {
      alert('Prosím vyplňte všechny povinné údaje.');
      return;
    }

    // Sestavení detailního emailu
    const occasionName = occasions.find(o => o.id === selections.occasion)?.name || 'Nevybráno';
    const themeName = themes.find(t => t.id === selections.theme)?.name || 'Nevybráno';
    const themeDescription = themes.find(t => t.id === selections.theme)?.description || '';
    
    // Barevné palety
    const selectedColors = selections.colors
      .map(colorId => colorPalettes.find(p => p.id === colorId)?.name)
      .filter(Boolean)
      .join(', ') || 'Nevybráno';

    // Seznam produktů
    let productsDetail = '';
    if (selections.items.length > 0) {
      productsDetail = selections.items.map((item) => {
        const partyItem = partyItems.find(i => i.id === item.id);
        const unitPrice = getItemPrice(item.id);
        const totalItemPrice = unitPrice * item.quantity;
        const scaleInfo = partyItem?.scalable && guestMultiplier > 1 
          ? ` (škálováno pro ${selections.guestCount} hostů, základ: ${partyItem.price} Kč)` 
          : '';
        return `  • ${partyItem?.name} - ${item.quantity}× à ${unitPrice} Kč = ${totalItemPrice} Kč${scaleInfo}`;
      }).join('\n');
    } else {
      productsDetail = '  Žádné produkty nevybrány';
    }

    // Seznam služeb
    let servicesDetail = '';
    const requestedServices = [];
    if (servicesInquiry.decorator) requestedServices.push('Dekoratérka (550 Kč/hod)');
    if (servicesInquiry.venue) requestedServices.push('Doporučení a pronájem lokace');
    if (servicesInquiry.catering) requestedServices.push('Catering');
    if (servicesInquiry.program) requestedServices.push('Program a animace');
    if (servicesInquiry.other) requestedServices.push('Jiné služby');
    
    if (requestedServices.length > 0) {
      servicesDetail = requestedServices.map(s => `  • ${s}`).join('\n');
    } else {
      servicesDetail = '  Žádné služby nepoptávány';
    }

    // Sestavení emailu
    const subject = `Party Builder - Poptávka oslavy: ${occasionName}`;
    const body = `
NOVÁ POPTÁVKA Z PARTY BUILDERU
================================

KONTAKTNÍ ÚDAJE:
----------------
Jméno: ${contactInfo.name}
E-mail: ${contactInfo.email}
Telefon: ${contactInfo.phone}


ZÁKLADNÍ INFORMACE O OSLAVĚ:
-----------------------------
Typ příležitosti: ${occasionName}
Téma: ${themeName}
${themeDescription ? `Popis tématu: ${themeDescription}\n` : ''}
Barevná paleta: ${selectedColors}
Počet hostů: ${selections.guestCount || 'Nevybráno'}
Rozpočet zákazníka: ${selections.budget || 'Nevybráno'} Kč


VYBRANÉ PRODUKTY A DEKORACE:
-----------------------------
${productsDetail}

SUBTOTAL PRODUKTY: ${totalPrice} Kč


POPTÁVANÉ SLUŽBY:
-----------------
${servicesDetail}


DOPLŇUJÍCÍ INFORMACE OD ZÁKAZNÍKA:
-----------------------------------
${contactInfo.message || 'Žádné dodatečné informace'}


CELKOVÁ ORIENTAČNÍ CENA: ${totalPrice} Kč
(Cena je pouze orientační, služby nejsou zahrnuty)

================================
Poptávka byla odeslána: ${new Date().toLocaleString('cs-CZ')}
    `.trim();

    // Vytvoření mailto linku
    const mailtoLink = `mailto:info@party-dekorace.cz?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Otevření emailového klienta
    window.location.href = mailtoLink;
    
    // Potvrzení uživateli
    setTimeout(() => {
      alert('Váš emailový klient byl otevřen s předvyplněnou poptávkou. Prosím odešlete email pro dokončení poptávky. Budeme vás kontaktovat do 24 hodin!');
      setShowInquiryModal(false);
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#FCE4EC]/30">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#E91E63] to-[#C2185B] text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="w-8 h-8" />
            <h1 className="text-3xl md:text-4xl">Party Builder</h1>
          </div>
          <p className="text-xl opacity-95">
            Vytvořte si oslavu přesně podle vašich představ v 5 jednoduchých krocích
          </p>
        </div>
      </div>

      {/* Progress */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4, 5].map((s) => (
              <div key={s} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition ${
                  s <= step ? 'bg-[#E91E63] text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  {s < step ? <CheckCircle2 className="w-6 h-6" /> : s}
                </div>
                {s < 5 && (
                  <div className={`w-12 md:w-24 h-1 mx-2 ${
                    s < step ? 'bg-[#E91E63]' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="mt-4 text-center text-sm text-gray-600">
            {step === 1 && 'Příležitost'}
            {step === 2 && 'Téma'}
            {step === 3 && 'Barvy'}
            {step === 4 && 'Detaily'}
            {step === 5 && 'Souhrn'}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Info Banner - zobrazeno na všech krocích */}
        <div className="mb-8 bg-gradient-to-br from-[#FCE4EC] to-white border-2 border-[#E91E63]/30 rounded-2xl p-6 shadow-lg">
          <div className="flex items-start gap-4">
            <Info className="w-8 h-8 text-[#E91E63] flex-shrink-0 mt-1" />
            <div className="flex-1">
              <h3 className="text-xl mb-3 text-[#E91E63]">✨ Party Builder je plánovač akcí, ne e-shop</h3>
              <p className="text-gray-700 mb-4">
                Zde vytvoříte představu své oslavy. Po dokončení pošlete <strong>poptávku našemu koordinátorovi akcí</strong>, který vás bude kontaktovat s nabídkou na míru. Produkty nelze přidat přímo do košíku.
              </p>
              <div className="bg-white/70 rounded-lg p-4 border border-[#E91E63]/20">
                <p className="text-sm text-gray-700 mb-3">
                  <strong>💡 Chcete nakoupit produkty přímo?</strong> Použijte standardní nákupní sekce:
                </p>
                <div className="flex flex-wrap gap-2">
                  <Link 
                    to="/catalog" 
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#E91E63] text-white rounded-full hover:bg-[#C2185B] transition text-sm"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Katalog produktů
                  </Link>
                  <Link 
                    to="/services" 
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white text-[#E91E63] border-2 border-[#E91E63] rounded-full hover:bg-[#FCE4EC] transition text-sm"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Katalog služeb
                  </Link>
                  <Link 
                    to="/celebrations" 
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white text-[#E91E63] border-2 border-[#E91E63] rounded-full hover:bg-[#FCE4EC] transition text-sm"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Typy oslav
                  </Link>
                  <Link 
                    to="/themes" 
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white text-[#E91E63] border-2 border-[#E91E63] rounded-full hover:bg-[#FCE4EC] transition text-sm"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Tematické oslavy
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Step 1: Occasion */}
        {step === 1 && (
          <div>
            <h2 className="text-3xl mb-3">Jakou příležitost slavíte?</h2>
            <p className="text-gray-600 mb-8">Vyberte typ oslavy, kterou plánujete</p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {occasions.map((occasion) => {
                const IconComponent = occasion.icon;
                return (
                  <button
                    key={occasion.id}
                    onClick={() => setSelections({ ...selections, occasion: occasion.id })}
                    className={`p-6 rounded-2xl border-2 transition text-center hover:shadow-lg ${
                      selections.occasion === occasion.id
                        ? 'border-[#E91E63] bg-[#FCE4EC] shadow-lg'
                        : 'border-gray-200 hover:border-[#E91E63]/50 bg-white'
                    }`}
                  >
                    <div className="flex justify-center mb-3">
                      <IconComponent className="w-20 h-20" />
                    </div>
                    <div className="font-medium text-gray-900">{occasion.name}</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 2: Theme */}
        {step === 2 && (
          <div>
            <h2 className="text-3xl mb-3">Vyberte téma</h2>
            <p className="text-gray-600 mb-8">Které téma nejlépe odpovídá vaší vizi?</p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {themes.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => setSelections({ ...selections, theme: theme.id })}
                  className={`group relative overflow-hidden rounded-2xl border-4 transition ${
                    selections.theme === theme.id
                      ? 'border-[#E91E63]'
                      : 'border-transparent hover:border-[#E91E63]/50'
                  }`}
                >
                  <div className="aspect-square">
                    <img
                      src={theme.image}
                      alt={theme.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                    <h3 className="text-white text-lg">{theme.name}</h3>
                  </div>
                  {selections.theme === theme.id && (
                    <div className="absolute top-2 right-2 bg-[#E91E63] text-white rounded-full p-1">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                  )}
                </button>
              ))}
            </div>

            {/* Theme description */}
            {selections.theme && (
              <div className="mt-8 p-6 bg-white rounded-2xl shadow-lg border-2 border-[#E91E63]/20">
                <div className="flex items-start gap-4">
                  <Sparkles className="w-8 h-8 text-[#E91E63] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-2xl mb-3 text-[#E91E63]">
                      {themes.find(t => t.id === selections.theme)?.name}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      {themes.find(t => t.id === selections.theme)?.description}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 3: Colors */}
        {step === 3 && (
          <div>
            <h2 className="text-3xl mb-3">Vyberte barevnou paletu</h2>
            <p className="text-gray-600 mb-8">Můžete vybrat více barevných schémat</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {colorPalettes.map((palette) => (
                <button
                  key={palette.id}
                  onClick={() => toggleColor(palette.id)}
                  className={`p-6 rounded-2xl border-2 transition text-left ${
                    selections.colors.includes(palette.id)
                      ? 'border-[#E91E63] bg-[#FCE4EC]'
                      : 'border-gray-200 hover:border-[#E91E63]/50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg">{palette.name}</h3>
                    {selections.colors.includes(palette.id) && (
                      <CheckCircle2 className="w-6 h-6 text-[#E91E63]" />
                    )}
                  </div>
                  <div className="flex gap-2">
                    {palette.colors.map((color, index) => (
                      <div
                        key={index}
                        className="w-12 h-12 rounded-lg border border-gray-200"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Details */}
        {step === 4 && (
          <div>
            <h2 className="text-3xl mb-3">Detaily oslavy</h2>
            <p className="text-gray-600 mb-8">Pomozte nám lépe naplánovat vaši oslavu</p>
            
            <div className="space-y-6 mb-8">
              <div>
                <label className="block mb-2">Počet hostů</label>
                <select
                  value={selections.guestCount}
                  onChange={(e) => setSelections({ ...selections, guestCount: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                >
                  <option value="">Vyberte počet hostů</option>
                  <option value="1-10">1-10 hostů</option>
                  <option value="11-25">11-25 hostů</option>
                  <option value="26-50">26-50 hostů</option>
                  <option value="51-100">51-100 hostů</option>
                  <option value="100+">100+ hostů</option>
                </select>
              </div>

              <div>
                <label className="block mb-2">Rozpočet</label>
                <select
                  value={selections.budget}
                  onChange={(e) => setSelections({ ...selections, budget: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                >
                  <option value="">Vyberte rozpočet</option>
                  <option value="1000-2500">1 000 - 2 500 Kč</option>
                  <option value="2500-5000">2 500 - 5 000 Kč</option>
                  <option value="5000-10000">5 000 - 10 000 Kč</option>
                  <option value="10000+">10 000+ Kč</option>
                </select>
              </div>
            </div>

            <h3 className="text-2xl mb-4">Vyberte produkty</h3>
            <p className="text-gray-600 mb-4">Co chcete zahrnout do své oslavy?</p>
            {selections.guestCount && (
              <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  💡 <strong>Tip:</strong> Ceny škálovatelných položek (balónky, girlandy, nádobí, květiny, rekvizity) se automaticky upravují podle počtu hostů. Prostorové aranže (fotokoutek, LED světla, banner) zůstávají ve fixní ceně.
                </p>
              </div>
            )}
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              {partyItems.map((item) => {
                const displayPrice = getItemPrice(item.id);
                const selectedItem = selections.items.find(i => i.id === item.id);
                const isSelected = !!selectedItem;
                
                return (
                  <div
                    key={item.id}
                    className={`p-4 rounded-xl border-2 transition ${
                      isSelected
                        ? 'border-[#E91E63] bg-[#FCE4EC]'
                        : 'border-gray-200'
                    }`}
                  >
                    <div 
                      className="cursor-pointer"
                      onClick={() => !isSelected && toggleItem(item.id)}
                    >
                      {isSelected && (
                        <CheckCircle2 className="w-5 h-5 text-[#E91E63] mb-2" />
                      )}
                      <div className="font-medium mb-1 text-sm">{item.name}</div>
                      <div className="text-sm text-[#E91E63] font-medium">{displayPrice} Kč</div>
                      {item.scalable && selections.guestCount && guestMultiplier > 1 && (
                        <div className="text-xs text-gray-500 mt-1">
                          (základ: {item.price} Kč)
                        </div>
                      )}
                    </div>
                    
                    {isSelected && (
                      <div className="mt-3 flex items-center justify-between gap-2 bg-white rounded-lg p-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            updateQuantity(item.id, -1);
                          }}
                          className="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-medium">{selectedItem.quantity}×</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            updateQuantity(item.id, 1);
                          }}
                          className="w-7 h-7 rounded-full bg-[#E91E63] hover:bg-[#C2185B] text-white flex items-center justify-center transition"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Services Section */}
            <div className="mt-12 pt-8 border-t-2 border-gray-200">
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <Sparkles className="w-8 h-8 text-[#E91E63]" />
                  <h3 className="text-2xl">Rozšiřte oslavu o naše služby</h3>
                </div>
                <p className="text-gray-600">
                  Cenu vaší oslavy můžete rozšířit o profesionální služby, které vám pomohou vytvořit nezapomenutelnou akci.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <div className="p-5 bg-white rounded-xl border-2 border-gray-200 hover:border-[#E91E63]/30 transition">
                  <div className="flex items-start gap-3 mb-3">
                    <Scissors className="w-6 h-6 text-[#E91E63] flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h4 className="font-medium mb-1">Dekoratérka</h4>
                      <p className="text-sm text-gray-600">Profesionální instalace a styling dekorací</p>
                    </div>
                  </div>
                  <div className="text-[#E91E63] font-medium">550 Kč / hodina</div>
                </div>

                <div className="p-5 bg-white rounded-xl border-2 border-gray-200 hover:border-[#E91E63]/30 transition">
                  <div className="flex items-start gap-3 mb-3">
                    <MapPin className="w-6 h-6 text-[#E91E63] flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h4 className="font-medium mb-1">Doporučení a pronájem lokace</h4>
                      <p className="text-sm text-gray-600">Pomůžeme najít perfektní místo pro vaši oslavu</p>
                    </div>
                  </div>
                  <div className="text-[#E91E63] font-medium">Cena dle lokace</div>
                </div>

                <div className="p-5 bg-white rounded-xl border-2 border-gray-200 hover:border-[#E91E63]/30 transition">
                  <div className="flex items-start gap-3 mb-3">
                    <UtensilsCrossed className="w-6 h-6 text-[#E91E63] flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h4 className="font-medium mb-1">Catering</h4>
                      <p className="text-sm text-gray-600">Kvalitní občerstvení a nápoje pro vaše hosty</p>
                    </div>
                  </div>
                  <div className="text-[#E91E63] font-medium">Cena dle výběru</div>
                </div>

                <div className="p-5 bg-white rounded-xl border-2 border-gray-200 hover:border-[#E91E63]/30 transition">
                  <div className="flex items-start gap-3 mb-3">
                    <Music className="w-6 h-6 text-[#E91E63] flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h4 className="font-medium mb-1">Program a animace</h4>
                      <p className="text-sm text-gray-600">DJ, živá hudba, animátoři pro děti a další</p>
                    </div>
                  </div>
                  <div className="text-[#E91E63] font-medium">Cena dle programu</div>
                </div>
              </div>

              {/* Inquiry Form */}
              <div className="bg-gradient-to-br from-[#FCE4EC] to-white p-6 rounded-xl border-2 border-[#E91E63]/20">
                <div className="flex items-center gap-2 mb-4">
                  <Mail className="w-6 h-6 text-[#E91E63]" />
                  <h4 className="text-lg">Máte zájem o některou z našich služeb?</h4>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  Zaškrtněte služby, o které máte zájem, a my vás budeme kontaktovat s individuální cenovou nabídkou.
                </p>
                
                <div className="space-y-2 mb-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={servicesInquiry.decorator}
                      onChange={(e) => setServicesInquiry({...servicesInquiry, decorator: e.target.checked})}
                      className="w-5 h-5 text-[#E91E63] rounded focus:ring-[#E91E63]"
                    />
                    <span className="text-sm">Dekoratérka (550 Kč/hod)</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={servicesInquiry.venue}
                      onChange={(e) => setServicesInquiry({...servicesInquiry, venue: e.target.checked})}
                      className="w-5 h-5 text-[#E91E63] rounded focus:ring-[#E91E63]"
                    />
                    <span className="text-sm">Doporučení a pronájem lokace</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={servicesInquiry.catering}
                      onChange={(e) => setServicesInquiry({...servicesInquiry, catering: e.target.checked})}
                      className="w-5 h-5 text-[#E91E63] rounded focus:ring-[#E91E63]"
                    />
                    <span className="text-sm">Catering</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={servicesInquiry.program}
                      onChange={(e) => setServicesInquiry({...servicesInquiry, program: e.target.checked})}
                      className="w-5 h-5 text-[#E91E63] rounded focus:ring-[#E91E63]"
                    />
                    <span className="text-sm">Program a animace</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={servicesInquiry.other}
                      onChange={(e) => setServicesInquiry({...servicesInquiry, other: e.target.checked})}
                      className="w-5 h-5 text-[#E91E63] rounded focus:ring-[#E91E63]"
                    />
                    <span className="text-sm">Jiné služby</span>
                  </label>
                </div>

                {Object.values(servicesInquiry).some(v => v) && (
                  <button className="w-full bg-[#E91E63] text-white py-3 rounded-lg hover:bg-[#C2185B] transition font-medium">
                    Odeslat poptávku služeb
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Step 5: Summary */}
        {step === 5 && (
          <div>
            <h2 className="text-3xl mb-3">Souhrn vaší oslavy</h2>
            <p className="text-gray-600 mb-8">Zkontrolujte si své výběry před dokončením</p>
            
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg text-[#E91E63] mb-2">Příležitost</h3>
                  <p className="text-xl">
                    {occasions.find(o => o.id === selections.occasion)?.name || 'Nevybráno'}
                  </p>
                </div>

                <div>
                  <h3 className="text-lg text-[#E91E63] mb-2">Téma</h3>
                  <p className="text-xl">
                    {themes.find(t => t.id === selections.theme)?.name || 'Nevybráno'}
                  </p>
                </div>

                <div>
                  <h3 className="text-lg text-[#E91E63] mb-2">Barevná paleta</h3>
                  <div className="flex gap-2">
                    {selections.colors.map((colorId) => {
                      const palette = colorPalettes.find(p => p.id === colorId);
                      return palette?.colors.map((color, index) => (
                        <div
                          key={`${colorId}-${index}`}
                          className="w-10 h-10 rounded-lg border border-gray-200"
                          style={{ backgroundColor: color }}
                        />
                      ));
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-lg text-[#E91E63] mb-2">Počet hostů</h3>
                    <p className="text-xl">{selections.guestCount || 'Nevybráno'}</p>
                  </div>
                  <div>
                    <h3 className="text-lg text-[#E91E63] mb-2">Rozpočet</h3>
                    <p className="text-xl">{selections.budget || 'Nevybráno'} Kč</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg text-[#E91E63] mb-2">Vybrané produkty</h3>
                  <div className="space-y-2">
                    {selections.items.map((item) => {
                      const partyItem = partyItems.find(i => i.id === item.id);
                      const displayPrice = getItemPrice(item.id) * item.quantity;
                      return (
                        <div key={item.id} className="flex justify-between items-center py-2 border-b border-gray-100">
                          <span className="flex items-center gap-2">
                            <span className="text-gray-600 text-sm">{item.quantity}×</span>
                            {partyItem?.name}
                            {partyItem?.scalable && guestMultiplier > 1 && (
                              <span className="text-xs text-gray-500">(škálováno)</span>
                            )}
                          </span>
                          <span className="text-[#E91E63]">{displayPrice} Kč</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {Object.values(servicesInquiry).some(v => v) && (
                  <div className="bg-[#FCE4EC]/50 p-4 rounded-lg">
                    <h3 className="text-lg text-[#E91E63] mb-2">Poptávané služby</h3>
                    <ul className="space-y-1 text-sm">
                      {servicesInquiry.decorator && <li>✓ Dekoratérka (550 Kč/hod)</li>}
                      {servicesInquiry.venue && <li>✓ Doporučení a pronájem lokace</li>}
                      {servicesInquiry.catering && <li>✓ Catering</li>}
                      {servicesInquiry.program && <li>✓ Program a animace</li>}
                      {servicesInquiry.other && <li>✓ Jiné služby</li>}
                    </ul>
                    <p className="text-xs text-gray-600 mt-2">
                      Budeme vás kontaktovat s cenovou nabídkou
                    </p>
                  </div>
                )}

                <div className="pt-4 border-t-2 border-[#E91E63]">
                  <div className="flex justify-between items-center text-2xl">
                    <span>Celková cena:</span>
                    <span className="text-[#E91E63]">{totalPrice} Kč</span>
                  </div>
                </div>
              </div>
            </div>

            <button 
              onClick={() => setShowInquiryModal(true)}
              className="w-full bg-gradient-to-r from-[#E91E63] to-[#C2185B] text-white py-4 rounded-full hover:shadow-xl transition text-lg flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              Odeslat poptávku
            </button>
          </div>
        )}
      </div>

      {/* Inquiry Modal */}
      {showInquiryModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end sm:items-center justify-center p-4">
          <div className="bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 sm:p-8">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <Send className="w-8 h-8 text-[#E91E63]" />
                  <h2 className="text-2xl sm:text-3xl">Odeslat poptávku</h2>
                </div>
                <button
                  onClick={() => setShowInquiryModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition"
                >
                  <ArrowLeft className="w-6 h-6" />
                </button>
              </div>

              <div className="mb-6 p-4 bg-[#FCE4EC] rounded-lg">
                <p className="text-sm text-gray-700">
                  <strong>✨ Jsme tu pro vás!</strong> Náš koordinátor akcí vás bude kontaktovat do 24 hodin s individuální nabídkou na míru podle vašich přání.
                </p>
              </div>

              {/* Summary Overview */}
              <div className="mb-6 bg-gray-50 rounded-lg p-4">
                <h3 className="text-lg mb-3 text-[#E91E63]">Souhrn vaší oslavy</h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-600">Příležitost:</span>
                    <p className="font-medium">{occasions.find(o => o.id === selections.occasion)?.name}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Téma:</span>
                    <p className="font-medium">{themes.find(t => t.id === selections.theme)?.name}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Počet hostů:</span>
                    <p className="font-medium">{selections.guestCount}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Rozpočet:</span>
                    <p className="font-medium">{selections.budget} Kč</p>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Orientační cena:</span>
                    <span className="text-xl text-[#E91E63] font-medium">{totalPrice} Kč</span>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <form className="space-y-4">
                <div>
                  <label className="block text-sm mb-2">
                    Jméno a příjmení <span className="text-[#E91E63]">*</span>
                  </label>
                  <input
                    type="text"
                    value={contactInfo.name}
                    onChange={(e) => setContactInfo({ ...contactInfo, name: e.target.value })}
                    placeholder="Jana Nová"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#E91E63] focus:ring-2 focus:ring-[#FCE4EC] transition"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2">
                    E-mail <span className="text-[#E91E63]">*</span>
                  </label>
                  <input
                    type="email"
                    value={contactInfo.email}
                    onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
                    placeholder="jana.nova@email.cz"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#E91E63] focus:ring-2 focus:ring-[#FCE4EC] transition"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2">
                    Telefon <span className="text-[#E91E63]">*</span>
                  </label>
                  <input
                    type="tel"
                    value={contactInfo.phone}
                    onChange={(e) => setContactInfo({ ...contactInfo, phone: e.target.value })}
                    placeholder="+420 xxx xxx xxx"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#E91E63] focus:ring-2 focus:ring-[#FCE4EC] transition"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2">
                    Doplňující informace
                  </label>
                  <textarea
                    value={contactInfo.message}
                    onChange={(e) => setContactInfo({ ...contactInfo, message: e.target.value })}
                    placeholder="Máte nějaké speciální přání nebo požadavky? Napište nám je zde..."
                    rows={4}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#E91E63] focus:ring-2 focus:ring-[#FCE4EC] transition resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowInquiryModal(false)}
                    className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-full hover:bg-gray-50 transition"
                  >
                    Zrušit
                  </button>
                  <button
                    type="submit"
                    onClick={(e) => {
                      e.preventDefault();
                      handleSendInquiry();
                    }}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-[#E91E63] to-[#C2185B] text-white rounded-full hover:shadow-lg transition flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    Odeslat poptávku
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="border-t border-gray-200 bg-white sticky bottom-0">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between">
          <button
            onClick={prevStep}
            disabled={step === 1}
            className={`flex items-center gap-2 px-6 py-3 rounded-full transition ${
              step === 1
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <ArrowLeft className="w-5 h-5" />
            Zpět
          </button>

          <button
            onClick={nextStep}
            disabled={step === 5}
            className={`flex items-center gap-2 px-6 py-3 rounded-full transition ${
              step === 5
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-[#E91E63] text-white hover:bg-[#C2185B]'
            }`}
          >
            Další
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}