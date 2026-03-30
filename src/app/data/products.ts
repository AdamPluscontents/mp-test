// Import product images for Valentýn
import valentineImage1 from 'figma:asset/9c3374b98d46bec4080ffa20155dad9f68fa1785.png';
import valentineImage2 from 'figma:asset/99160f6b5ce43e6e9975a1d3cc60056c57b105e4.png';
import valentineImage3 from 'figma:asset/4a74d2086db1f9b65ea26e6de5e921328ac42d52.png';
import valentineImage4 from 'figma:asset/2dde8473c17d9030693c7c936ee3a3d30672cc63.png';

// Import TOP Valentine products
import valentineVase from 'figma:asset/511e2b36989b76c51c572dee487deb32087f34dd.png';
import valentineLoveBalloon from 'figma:asset/fd119e26c31ad5a15c30aa41cefb66ae42d3ee1f.png';
import valentineBearHearts from 'figma:asset/f43ab332b2c21b151fd741e6652f4f58f426f2c1.png';
import valentineWhiteBear from 'figma:asset/f93f2f97a42630de1db41f019a916a7b090d169c.png';
import valentineLoveCup from 'figma:asset/449d820bbe684b69ff24d12d9c7abe7d1a7d4835.png';
import valentineLovePlate from 'figma:asset/4efb0c5d41cbf322d46f17a10aa1a87ef5f6ffdb.png';
import valentineConfetti from 'figma:asset/55415e429572191b25c4c4c5029feb2e40b92633.png';
import valentineLoveSign from 'figma:asset/d91ec3e32d54f8945825cd609d96f0bb21715b29.png';
import valentineFlowers from 'figma:asset/b1567578571aca62a74dfda856657f26f1325a05.png';
import valentinePlushBear from 'figma:asset/81263111d70fbf14b33cc129f7f414431a455445.png';
import valentineRoses from 'figma:asset/511e2b36989b76c51c572dee487deb32087f34dd.png';
import valentineHeartBalloons from 'figma:asset/fd119e26c31ad5a15c30aa41cefb66ae42d3ee1f.png';
import valentineGiftBox from 'figma:asset/f43ab332b2c21b151fd741e6652f4f58f426f2c1.png';
import valentineTableDecor from 'figma:asset/f93f2f97a42630de1db41f019a916a7b090d169c.png';
import valentineBanner from 'figma:asset/449d820bbe684b69ff24d12d9c7abe7d1a7d4835.png';
import valentineCards from 'figma:asset/4efb0c5d41cbf322d46f17a10aa1a87ef5f6ffdb.png';

// Nové produkty - další obrázky
import valentineGlowingToys from 'figma:asset/d88fa81306e117c3802e5ef8f9e7827d28053387.png';
import valentineRingBell from 'figma:asset/a248d8765e1eda9aaf718f79ec120897eb24af7d.png';
import valentineRedHeartBalloon from 'figma:asset/e3ea2c0cb071974958b245bda98a71648385c64b.png';
import valentineRoseCandle from 'figma:asset/dde6dcccfa3282dc9a49fe0d0c08e810b948747d.png';
import valentineHeartGlasses from 'figma:asset/6b0d60c406aa3551c5f1d15cfb2a55b3a12869f5.png';

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  inStock: boolean;
  sku: string;
  category: string;
  image: string;
  images: string[];
  description: string;
  features: string[];
  specifications: Record<string, string>;
  shipping: {
    freeFrom: number;
    deliveryTime: string;
    price: number;
  };
  inflationInfo?: {
    type: 'air' | 'helium';
    price: number;
    location: string;
  };
}

export const products: Record<number, Product> = {
  // Valentýn
  18: {
    id: 18,
    name: 'Valentýnský party set - Love talíře a dekorace',
    price: 449,
    originalPrice: 599,
    rating: 4.9,
    reviews: 234,
    inStock: true,
    sku: 'VAL-PARTY-SET',
    category: 'Valentýn / Dekorace na Valentýn',
    image: valentineImage1,
    images: [valentineImage1, valentineImage1, valentineImage1, valentineImage1],
    description: `Luxusní valentýnský party set s nádherným nápisem "Love" na talířích a hrníčcích.
    Kompletní sada pro romantickou valentýnskou oslavu v magenta a zlaté barvě.
    
    Perfektní pro romantickou večeři, valentýnskou party nebo oslavu lásky.
    Set obsahuje talíře, kelímky, ubrousky a další dekorace v harmonické barevné kombinaci růžové, magenta a zlaté.`,
    features: [
      'Set pro 8 osob',
      'Talíře s nápisem "Love" ve zlaté barvě',
      'Kelímky s motivem srdcí',
      'Ubrousky ve zlaté barvě',
      'Stolní dekorace',
      'Magenta a růžová kombinace',
      'Elegantní a romantický design',
    ],
    specifications: {
      'Výrobce': 'Moje Party',
      'Materiál': 'Papír/karton',
      'Počet osob': '8',
      'Barvy': 'Magenta, růžová, zlatá',
      'Téma': 'Valentýn',
      'Certifikace': 'EN 71',
    },
    shipping: {
      freeFrom: 500,
      deliveryTime: '1-3 pracovní dny',
      price: 79,
    },
  },
  19: {
    id: 19,
    name: 'Medvídek fóliový balónek - hnědý, 80 cm',
    price: 299,
    rating: 4.8,
    reviews: 412,
    inStock: true,
    sku: 'VAL-BEAR-BROWN',
    category: 'Valentýn / Valentýnské balonky',
    image: valentineImage2,
    images: [valentineImage2, valentineImage2, valentineImage2, valentineImage2],
    description: `Roztomilý fóliový balónek ve tvaru medvídka s červenou mašlí je ideální valentýnský dárek!
    Tento velký medvídek o výšce 80 cm upoutá pozornost a vytváří romantickou atmosféru.
    
    Perfektní jako valentýnské překvapení, dárek k Valentýnu nebo součást romantické výzdoby.
    Balónek drží nafouknutý několik týdnů a je skvělou alternativou k tradičním plyšovým medvídkům.`,
    features: [
      'Výška: 80 cm',
      'Materiál: fólie',
      'Design: medvídek s červenou mašlí',
      'Barva: hnědá',
      'Dlouhá výdrž: až 3 týdny',
      'Možnost nafouknutí vzduchem i héliem',
      'Samolepicí ventil',
    ],
    specifications: {
      'Výrobce': 'Moje Party',
      'Materiál': 'Fólie',
      'Výška': '80 cm',
      'Téma': 'Valentýn / Medvídek',
      'Barva': 'Hnědá',
      'Certifikace': 'EN 71',
    },
    shipping: {
      freeFrom: 500,
      deliveryTime: '1-3 pracovní dny',
      price: 79,
    },
    inflationInfo: {
      type: 'helium',
      price: 50,
      location: 'Odešleme balónkem s heliem',
    },
  },
  20: {
    id: 20,
    name: 'Dvojice medvídků fóliové balónky - set 2 ks',
    price: 549,
    originalPrice: 699,
    rating: 5.0,
    reviews: 345,
    inStock: true,
    sku: 'VAL-BEARS-SET',
    category: 'Valentýn / Dárky k Valentýnu',
    image: valentineImage3,
    images: [valentineImage3, valentineImage3, valentineImage3, valentineImage3],
    description: `Romantická dvojice medvídkových balónků - bílý a hnědý medvídek s mašlemi.
    Symbolizuje lásku a partnerství, dokonalý dárek pro zamilované páry na Valentýna.
    
    Set obsahuje dva velké fóliové balónky ve tvaru medvídků se srdíčkovými balónky.
    Ideální jako valentýnský dárek, svatební dekorace nebo překvapení pro milovanou osobu.`,
    features: [
      'Set 2 medvídkových balónků',
      '1 ks bílý medvídek se zlatou mašlí',
      '1 ks hnědý medvídek s červenou mašlí',
      'Výška každého: 80 cm',
      'Materiál: fólie',
      'Doplněno srdíčkovými balónky',
      'Symbolizuje lásku a partnerství',
    ],
    specifications: {
      'Výrobce': 'Moje Party',
      'Materiál': 'Fólie',
      'Výška': '80 cm každý',
      'Počet kusů': '2 ks medvídků',
      'Téma': 'Valentýn / Láska',
      'Certifikace': 'EN 71',
    },
    shipping: {
      freeFrom: 500,
      deliveryTime: '1-3 pracovní dny',
      price: 0,
    },
  },
  21: {
    id: 21,
    name: 'Obří medvídek fóliový balónek - 120 cm',
    price: 399,
    originalPrice: 499,
    rating: 4.9,
    reviews: 278,
    inStock: true,
    sku: 'VAL-BEAR-GIANT',
    category: 'Valentýn / Valentýnská oslava',
    image: valentineImage4,
    images: [valentineImage4, valentineImage4, valentineImage4, valentineImage4],
    description: `Obrovský fóliový balónek ve tvaru medvídka o výšce 120 cm! Nejlepší valentýnské překvapení!
    Tento mega medvídek s červenou mašlí vytváří nezapomenutelný WOW efekt.
    
    Dokonalý jako hlavní valentýnský dárek, fotokoutek dekorace nebo jako součást romantického překvapení.
    Balónek je tak velký, že ho můžete obejmout - romantičtější než klasický plyšák!`,
    features: [
      'Výška: 120 cm (mega velikost!)',
      'Materiál: fólie',
      'Design: medvídek s červenou mašlí a srdíčky',
      'Barva: hnědá',
      'WOW efekt zaručen',
      'Dlouhá výdrž: až 4 týdny',
      'Možnost nafouknutí vzduchem i héliem',
    ],
    specifications: {
      'Výrobce': 'Moje Party',
      'Materiál': 'Fólie',
      'Výška': '120 cm',
      'Téma': 'Valentýn',
      'Barva': 'Hnědá',
      'Certifikace': 'EN 71',
    },
    shipping: {
      freeFrom: 500,
      deliveryTime: '1-3 pracovní dny',
      price: 0,
    },
  },
  22: {
    id: 22,
    name: 'Valentýnská váza ve tvaru srdce - červená',
    price: 199,
    originalPrice: 249,
    rating: 4.8,
    reviews: 312,
    inStock: true,
    sku: 'VAL-VASE-HEART',
    category: 'Valentýn / Dekorace na Valentýn',
    image: valentineVase,
    images: [valentineVase, valentineVase, valentineVase, valentineVase],
    description: `Romantická valentýnská váza ve tvaru srdce v nádherné červené barvě.
    Váza je vyrobená z kvalitního skla a je perfektní pro růže nebo jiné valentýnské květiny.
    
    Dokonalý jako valentýnský dárek, stolní dekorace nebo jako součást romantického překvapení.
    Váza je elegantní a trvale si připomíná lásku a romantiku Valentýna.`,
    features: [
      'Materiál: kvalitní sklo',
      'Tvar: srdce',
      'Barva: červená',
      'Výška: 15 cm',
      'Perfektní pro květiny',
      'Romantická dekorace',
    ],
    specifications: {
      'Výrobce': 'Moje Party',
      'Materiál': 'Sklo',
      'Výška': '15 cm',
      'Tvar': 'Srdce',
      'Téma': 'Valentýn',
      'Certifikace': 'EN 71',
    },
    shipping: {
      freeFrom: 500,
      deliveryTime: '1-3 pracovní dny',
      price: 79,
    },
  },
  23: {
    id: 23,
    name: 'Fóliový balónek nápis "LOVE" - červený, 100 cm',
    price: 349,
    originalPrice: 449,
    rating: 4.9,
    reviews: 589,
    inStock: true,
    sku: 'VAL-LOVE-BALLOON-RED',
    category: 'Valentýn / Valentýnské balonky',
    image: valentineLoveBalloon,
    images: [valentineLoveBalloon, valentineLoveBalloon, valentineLoveBalloon, valentineLoveBalloon],
    description: `Nádherný fóliový balónek s nápisem "LOVE" v romantické červené barvě.
    Balónek je složený ze 4 písmen a vytváří efektní valentýnskou dekoraci o délce 100 cm.
    
    Perfektní jako hlavní valentýnská dekorace, fotokoutek pozadí nebo romantické překvapení.
    Balónky drží nafouknuté několik týdnů a jsou skvělou alternativou ke klasickým dekoracím.`,
    features: [
      'Délka: 100 cm',
      'Materiál: fólie',
      'Nápis: "LOVE"',
      'Barva: červená',
      'Dlouhá výdrž: až 3 týdny',
      'Možnost nafouknutí vzduchem i héliem',
      '4 jednotlivá písmena',
    ],
    specifications: {
      'Výrobce': 'Moje Party',
      'Materiál': 'Fólie',
      'Délka': '100 cm',
      'Téma': 'Valentýn / Love',
      'Barva': 'Červená',
      'Certifikace': 'EN 71',
    },
    shipping: {
      freeFrom: 500,
      deliveryTime: '1-3 pracovní dny',
      price: 0,
    },
    inflationInfo: {
      type: 'helium',
      price: 50,
      location: 'Odešleme balónkem s heliem',
    },
  },
  24: {
    id: 24,
    name: 'Medvídek se srdíčky fóliový balónek - set',
    price: 449,
    originalPrice: 549,
    rating: 5.0,
    reviews: 445,
    inStock: true,
    sku: 'VAL-BEAR-HEARTS-SET',
    category: 'Valentýn / Dárky k Valentýnu',
    image: valentineBearHearts,
    images: [valentineBearHearts, valentineBearHearts, valentineBearHearts, valentineBearHearts],
    description: `Romantický set medvídkového balónku se srdíčkovými balónky v červené barvě.
    Set obsahuje velkého medvídka s červenou mašlí a 5 srdíčkových balónků.
    
    Dokonalý jako hlavní valentýnský dárek, romantické překvapení nebo dekorace pro oslavu lásky.
    Balónky drží nafouknuté několik týdnů a vytváří krásnou romantickou kompozici.`,
    features: [
      '1 ks medvídkový balónek',
      '5 ks srdíčkových balónků',
      'Materiál: fólie',
      'Barva: červená',
      'Výška medvídka: 80 cm',
      'Romantická kompozice',
      'WOW efekt',
    ],
    specifications: {
      'Výrobce': 'Moje Party',
      'Materiál': 'Fólie',
      'Obsah': '1 medvídek + 5 srdíček',
      'Téma': 'Valentýn',
      'Barva': 'Červená',
      'Certifikace': 'EN 71',
    },
    shipping: {
      freeFrom: 500,
      deliveryTime: '1-3 pracovní dny',
      price: 0,
    },
  },
  25: {
    id: 25,
    name: 'Bílý medvídek fóliový balónek se zlatou mašlí - set',
    price: 399,
    originalPrice: 499,
    rating: 4.9,
    reviews: 378,
    inStock: true,
    sku: 'VAL-BEAR-WHITE-GOLD',
    category: 'Valentýn / Valentýnská oslava',
    image: valentineWhiteBear,
    images: [valentineWhiteBear, valentineWhiteBear, valentineWhiteBear, valentineWhiteBear],
    description: `Elegantní bílý medvídek fóliový balónek se zlatou mašlí a pastelové balónky.
    Set obsahuje velkého bílého medvídka a 6 pastelových balónků v růžové, bílé a béžové barvě.
    
    Dokonalý jako elegantní valentýnská dekorace, romantická oslava nebo svatební doplněk.
    Balónky drží nafouknuté několik týdnů a vytváří jemnou romantickou atmosféru.`,
    features: [
      '1 ks bílý medvídek se zlatou mašlí',
      '6 ks pastelových balónků',
      'Materiál: fólie',
      'Barvy: bílá, růžová, béžová, zlatá',
      'Výška medvídka: 80 cm',
      'Elegantní design',
      'Jemná romantická atmosféra',
    ],
    specifications: {
      'Výrobce': 'Moje Party',
      'Materiál': 'Fólie',
      'Obsah': '1 medvídek + 6 balónků',
      'Téma': 'Valentýn',
      'Barva': 'Bílá / pastel',
      'Certifikace': 'EN 71',
    },
    shipping: {
      freeFrom: 500,
      deliveryTime: '1-3 pracovní dny',
      price: 0,
    },
  },
  26: {
    id: 26,
    name: 'Papírové kelímky "Love" - magenta, 8 ks',
    price: 79,
    originalPrice: 99,
    rating: 4.8,
    reviews: 512,
    inStock: true,
    sku: 'VAL-LOVE-CUPS',
    category: 'Valentýn / Dekorace na Valentýn',
    image: valentineLoveCup,
    images: [valentineLoveCup, valentineLoveCup, valentineLoveCup, valentineLoveCup],
    description: `Nádherné papírové kelímky s nápisem "Love" v magenta-fialové barvě se zlatým písmem.
    Sada obsahuje 8 kelímků s elegantním gradientovým designem a zlatými detaily.
    
    Perfektní pro romantickou valentýnskou oslavu, party nebo jako součást kompletního party setu.
    Kelímky jsou vyrobené z kvalitního papíru a doplní každou valentýnskou výzdobu.`,
    features: [
      'Počet: 8 kusů',
      'Materiál: kvalitní papír',
      'Design: "Love" zlatým písmem',
      'Barva: magenta-fialová gradient',
      'Objem: 250 ml',
      'Zlaté detaily',
    ],
    specifications: {
      'Výrobce': 'Moje Party',
      'Materiál': 'Papír',
      'Počet kusů': '8',
      'Objem': '250 ml',
      'Téma': 'Valentýn / Love',
      'Certifikace': 'EN 71',
    },
    shipping: {
      freeFrom: 500,
      deliveryTime: '1-3 pracovní dny',
      price: 79,
    },
  },
  27: {
    id: 27,
    name: 'Papírové talíře "Love" - magenta, 8 ks',
    price: 89,
    originalPrice: 119,
    rating: 4.9,
    reviews: 489,
    inStock: true,
    sku: 'VAL-LOVE-PLATES',
    category: 'Valentýn / Dekorace na Valentýn',
    image: valentineLovePlate,
    images: [valentineLovePlate, valentineLovePlate, valentineLovePlate, valentineLovePlate],
    description: `Elegantní papírové talíře s nápisem "Love" v magenta-fialové barvě se zlatým písmem.
    Sada obsahuje 8 talířů s nádherným gradientovým designem a zlatými detaily.
    
    Perfektní pro romantickou valentýnskou večeři, party nebo jako součást kompletního party setu.
    Talíře jsou vyrobené z kvalitního papíru a vytváří luxusní valentýnskou atmosféru.`,
    features: [
      'Počet: 8 kusů',
      'Materiál: kvalitní papír',
      'Design: "Love" zlatým písmem',
      'Barva: magenta-fialová gradient',
      'Průměr: 23 cm',
      'Zlaté detaily',
    ],
    specifications: {
      'Výrobce': 'Moje Party',
      'Materiál': 'Papír',
      'Počet kusů': '8',
      'Průměr': '23 cm',
      'Téma': 'Valentýn / Love',
      'Certifikace': 'EN 71',
    },
    shipping: {
      freeFrom: 500,
      deliveryTime: '1-3 pracovní dny',
      price: 79,
    },
  },
  28: {
    id: 28,
    name: 'Konfety Popper - červené růžové lístky, 40 cm',
    price: 99,
    originalPrice: 129,
    rating: 5.0,
    reviews: 645,
    inStock: true,
    sku: 'VAL-CONFETTI-POPPER',
    category: 'Valentýn / Dárky k Valentýnu',
    image: valentineConfetti,
    images: [valentineConfetti, valentineConfetti, valentineConfetti, valentineConfetti],
    description: `Konfety popper naplněný červenými růžovými lístky pro romantické překvapení!
    Při vystřelení vytvoří krásný déšť červených růžových lístků a konfet.
    
    Dokonalý pro romantické překvapení, návrh na ruku, valentýnskou oslavu nebo jako WOW efekt.
    Vystřelení je jednoduché - stačí otočit spodní část a konfety vyletí až 5 metrů vysoko!`,
    features: [
      'Výška: 40 cm',
      'Obsah: červené růžové lístky',
      'Dosah: až 5 metrů',
      'Jednoduchá aktivace',
      'WOW efekt',
      'Perfektní pro romantické překvapení',
    ],
    specifications: {
      'Výrobce': 'Party Pro',
      'Výška': '40 cm',
      'Obsah': 'Růžové lístky',
      'Téma': 'Valentýn',
      'Barva': 'Červená',
      'Certifikace': 'EN 71',
    },
    shipping: {
      freeFrom: 500,
      deliveryTime: '1-3 pracovní dny',
      price: 79,
    },
  },
  29: {
    id: 29,
    name: 'Dekorace "LOVE" s růžemi - závěsná',
    price: 249,
    originalPrice: 299,
    rating: 4.9,
    reviews: 378,
    inStock: true,
    sku: 'VAL-LOVE-ROSES',
    category: 'Valentýn / Dekorace na Valentýn',
    image: valentineLoveSign,
    images: [valentineLoveSign, valentineLoveSign, valentineLoveSign, valentineLoveSign],
    description: `Nádherná závěsná dekorace "LOVE" vytvořená z růžových a žlutých květin.
    Každé písmeno je ozdobeno krásnými růžemi a vytváří romantickou atmosféru.
    
    Perfektní jako pozadí pro fotokoutek, závěsná dekorace nebo hlavní valentýnská výzdoba.
    Dekorace je vyrobená z kvalitních materiálů a je znovupoužitelná.`,
    features: [
      'Nápis: "LOVE"',
      'Materiál: textilie + umělé květiny',
      'Barvy: růžová, žlutá, zelená',
      'Rozměry: 100 x 50 cm',
      'Závěsná konstrukce',
      'Znovupoužitelná',
    ],
    specifications: {
      'Výrobce': 'Moje Party',
      'Materiál': 'Textilie + květiny',
      'Rozměry': '100 x 50 cm',
      'Téma': 'Valentýn / Love',
      'Barva': 'Růžová / žlutá',
      'Certifikace': 'EN 71',
    },
    shipping: {
      freeFrom: 500,
      deliveryTime: '1-3 pracovní dny',
      price: 0,
    },
  },
  30: {
    id: 30,
    name: 'Květinová kompozice v misce - umělé květiny',
    price: 299,
    originalPrice: 399,
    rating: 5.0,
    reviews: 412,
    inStock: true,
    sku: 'VAL-FLOWERS-BOWL',
    category: 'Valentýn / Dekorace na Valentýn',
    image: valentineFlowers,
    images: [valentineFlowers, valentineFlowers, valentineFlowers, valentineFlowers],
    description: `Krásná květinová kompozice v misce s barevnými umělými květinami.
    Kompozice obsahuje žluté, fialové a bílé květiny v harmonickém uspořádání.
    
    Dokonalý jako stolní dekorace, valentýnský dárek nebo trvalá romantická dekorace.
    Umělé kvtiny vypadají realisticky a nevadí jim voda ani péče.`,
    features: [
      'Materiál: umělé květiny',
      'Nádoba: skleněná miska',
      'Barvy: žlutá, fialová, bílá, zelená',
      'Výška: 20 cm',
      'Trvalá dekorace',
      'Nevyžaduje péči',
    ],
    specifications: {
      'Výrobce': 'Moje Party',
      'Materiál': 'Umělé květiny + sklo',
      'Výška': '20 cm',
      'Téma': 'Valentýn / Květiny',
      'Barva': 'Mix barev',
      'Certifikace': 'EN 71',
    },
    shipping: {
      freeFrom: 500,
      deliveryTime: '1-3 pracovní dny',
      price: 79,
    },
  },
  31: {
    id: 31,
    name: 'Plyšový medvídek XXL - 100 cm',
    price: 899,
    originalPrice: 1199,
    rating: 4.9,
    reviews: 589,
    inStock: true,
    sku: 'VAL-PLUSH-BEAR-XXL',
    category: 'Valentýn / Dárky k Valentýnu',
    image: valentinePlushBear,
    images: [valentinePlushBear, valentinePlushBear, valentinePlushBear, valentinePlushBear],
    description: `Obrovský plyšový medvídek o výšce 100 cm je dokonalý valentýnský dárek!
    Medvídek je vyrobený z měkkého plyše, má roztomilou hnědou barvu a elegantní hnědou mašli.
    
    Perfektní jako hlavní valentýnský dárek, dekorace do dětského pokoje nebo romantické překvapení.
    Medvídek je tak velký, že ho můžete obejmout - nejlepší plyšák pro vaši milovanou osobu!`,
    features: [
      'Výška: 100 cm (XXL)',
      'Materiál: měkký plyš',
      'Barva: hnědá',
      'Hnědá saténová mašle',
      'Roztomilý design',
      'Dokonalý k objetí',
    ],
    specifications: {
      'Výrobce': 'Moje Party',
      'Materiál': 'Plyš',
      'Výška': '100 cm',
      'Téma': 'Valentýn / Medvídek',
      'Barva': 'Hnědá',
      'Certifikace': 'EN 71',
    },
    shipping: {
      freeFrom: 500,
      deliveryTime: '1-3 pracovní dny',
      price: 0,
    },
  },
  32: {
    id: 32,
    name: 'Růže z mýdla - Dárkový box 24 ks',
    price: 449,
    originalPrice: 599,
    rating: 4.8,
    reviews: 342,
    inStock: true,
    sku: 'VAL-SOAP-ROSES-24',
    category: 'Valentýn / Dárky k Valentýnu',
    image: valentineRoses,
    images: [valentineRoses, valentineRoses, valentineRoses, valentineRoses],
    description: `Luxusní dárkový box s 24 mýdlovými růžemi v červené barvě je nádherný valentýnský dárek!
    Růže vypadají jako živé květiny, ale ve skutečnosti jsou vyrobené z vonného mýdla.
    
    Můžete je použít jako dekoraci nebo postupně rozpouštět do koupele pro romantický zážitek.
    Balené v elegantní krabičce ve tvaru srdce s průhledným víkem.`,
    features: [
      '24 mýdlových růží',
      'Barva: červená',
      'Materiál: vonné mýdlo',
      'Dárkový box ve tvaru srdce',
      'Průhledné víko',
      'Vůně: růže',
    ],
    specifications: {
      'Výrobce': 'Moje Party',
      'Materiál': 'Mýdlo',
      'Počet kusů': '24',
      'Téma': 'Valentýn / Růže',
      'Barva': 'Červená',
      'Použití': 'Dekorace / Koupel',
    },
    shipping: {
      freeFrom: 500,
      deliveryTime: '1-3 pracovní dny',
      price: 0,
    },
  },
  33: {
    id: 33,
    name: 'Svíčky ve tvaru srdce - Set 10 ks',
    price: 199,
    originalPrice: 299,
    rating: 4.7,
    reviews: 267,
    inStock: true,
    sku: 'VAL-CANDLES-HEART-10',
    category: 'Valentýn / Dekorace',
    image: valentineHeartBalloons,
    images: [valentineHeartBalloons, valentineHeartBalloons, valentineHeartBalloons, valentineHeartBalloons],
    description: `Romantické svíčky ve tvaru srdce jsou perfektní pro vytvoření intimní atmosféry!
    Set obsahuje 10 plavajících svíček v červené a růžové barvě.
    
    Použijte je při večeři při svíčkách, v koupelně nebo jako součást valentýnské dekorace.
    Doba hoření: až 4 hodiny na svíčku.`,
    features: [
      '10 kusů svíček',
      'Tvar: srdce',
      'Barvy: červená a růžová',
      'Plavající svíčky',
      'Doba hoření: 4 hod/ks',
      'Bezpečný vosk',
    ],
    specifications: {
      'Výrobce': 'Moje Party',
      'Materiál': 'Parafínový vosk',
      'Počet kusů': '10',
      'Téma': 'Valentýn / Svíčky',
      'Doba hoření': '4 hodiny',
      'Typ': 'Plavající',
    },
    shipping: {
      freeFrom: 500,
      deliveryTime: '1-3 pracovní dny',
      price: 0,
    },
  },
  34: {
    id: 34,
    name: 'Čokoládová srdíčka Premium - 500g',
    price: 349,
    originalPrice: 449,
    rating: 4.9,
    reviews: 521,
    inStock: true,
    sku: 'VAL-CHOCO-HEARTS-500',
    category: 'Valentýn / Dárky k Valentýnu',
    image: valentineGiftBox,
    images: [valentineGiftBox, valentineGiftBox, valentineGiftBox, valentineGiftBox],
    description: `Luxusní belgická čokoládová srdíčka v elegantním dárkovém balení!
    Mix mléčné, bílé a hořké čokolády ve tvaru malých srdíček.
    
    Každé srdíčko je zabalené v červeném nebo růžovém celofánu.
    Baleno v dárkové krabičce s mašlí - stačí jen darovat!`,
    features: [
      'Hmotnost: 500g',
      'Belgická čokoláda',
      'Mix mléčná/bílá/hořká',
      'Jednotlivě balená srdíčka',
      'Dárková krabička',
      'Červená mašle',
    ],
    specifications: {
      'Výrobce': 'Belgian Chocolates',
      'Hmotnost': '500g',
      'Typ čokolády': 'Mix',
      'Téma': 'Valentýn / Čokoláda',
      'Trvanlivost': '6 měsíců',
      'Skladování': 'Suchý prostor 18-22°C',
    },
    shipping: {
      freeFrom: 500,
      deliveryTime: '1-3 pracovní dny',
      price: 0,
    },
  },
  35: {
    id: 35,
    name: 'LED světelný nápis LOVE - 40 cm',
    price: 799,
    originalPrice: 999,
    rating: 4.8,
    reviews: 198,
    inStock: true,
    sku: 'VAL-LED-LOVE-40',
    category: 'Valentýn / Dekorace',
    image: valentineLoveSign,
    images: [valentineLoveSign, valentineLoveSign, valentineLoveSign, valentineLoveSign],
    description: `Stylový LED světelný nápis "LOVE" je dokonalá dekorace pro valentýnskou atmosféru!
    Nápis svítí teplou bílou barvou a má vintage design s žárovkovým efektem.
    
    Můžete ho postavit nebo pověsit na zeď. Ideální jako fotopozadí nebo trvalá dekorace.
    Napájení na baterie nebo USB kabel (obojí součástí balení).`,
    features: [
      'Velikost: 40 cm',
      'LED technologie',
      'Teplá bílá barva světla',
      'Vintage design',
      'Napájení: baterie nebo USB',
      'Na postavení i zavěšení',
    ],
    specifications: {
      'Výrobce': 'Moje Party',
      'Rozměry': '40 cm',
      'Téma': 'Valentýn / LED nápis',
      'Barva světla': 'Teplá bílá',
      'Napájení': 'Baterie AA / USB',
      'Materiál': 'Plast',
    },
    shipping: {
      freeFrom: 500,
      deliveryTime: '1-3 pracovní dny',
      price: 0,
    },
  },
  36: {
    id: 36,
    name: 'Valentýnský párový hrnek - Set 2 ks',
    price: 299,
    originalPrice: 399,
    rating: 4.7,
    reviews: 412,
    inStock: true,
    sku: 'VAL-MUGS-SET-2',
    category: 'Valentýn / Dárky k Valentýnu',
    image: valentineCards,
    images: [valentineCards, valentineCards, valentineCards, valentineCards],
    description: `Roztomilý set dvou hrnků s romantickými nápisy "His Queen" a "Her King"!
    Keramické hrnky s černým potiskem a červenými srdíčky.
    
    Ideální dárek pro páry - užijte si společné ranní kávy nebo večerní čaje.
    Baleno v dárkové krabičce, vhodné i do myčky a mikrovlnné trouby.`,
    features: [
      '2 keramické hrnky',
      'Objem: 330 ml/ks',
      'Potisk: His Queen / Her King',
      'Vhodné do myčky',
      'Vhodné do mikrovlnky',
      'Dárková krabička',
    ],
    specifications: {
      'Výrobce': 'Moje Party',
      'Materiál': 'Keramika',
      'Objem': '330 ml',
      'Téma': 'Valentýn / Párové hrnky',
      'Počet kusů': '2',
      'Údržba': 'Myčka / Mikrovlnka',
    },
    shipping: {
      freeFrom: 500,
      deliveryTime: '1-3 pracovní dny',
      price: 0,
    },
  },
  37: {
    id: 37,
    name: 'Fotorámeček na 3 fotky - Srdce design',
    price: 249,
    originalPrice: 349,
    rating: 4.6,
    reviews: 178,
    inStock: true,
    sku: 'VAL-FRAME-HEART-3',
    category: 'Valentýn / Dárky k Valentýnu',
    image: valentineConfetti,
    images: [valentineConfetti, valentineConfetti, valentineConfetti, valentineConfetti],
    description: `Elegantní fotorámeček ve tvaru srdce pro 3 fotografie 10x15 cm!
    Rámeček je vyrobený z kvalitního dřeva s bílým lakováním a červenými detaily.
    
    Perfektní dárek pro zachycení společných vzpomínek - svatební fotky, výročí, dovolená.
    Na stojánek nebo zavěšení na zeď.`,
    features: [
      '3 fotografie 10x15 cm',
      'Tvar: srdce',
      'Materiál: dřevo',
      'Barva: bílá s červenou',
      'Na stojánek nebo na zeď',
      'Sklo pro ochranu fotek',
    ],
    specifications: {
      'Výrobce': 'Moje Party',
      'Materiál': 'Dřevo',
      'Formát fotek': '10x15 cm',
      'Téma': 'Valentýn / Fotorámečky',
      'Počet fotek': '3',
      'Rozměry': '35 x 30 cm',
    },
    shipping: {
      freeFrom: 500,
      deliveryTime: '1-3 pracovní dny',
      price: 0,
    },
  },
  38: {
    id: 38,
    name: 'Romantická lampička - Cloud & Star',
    price: 499,
    originalPrice: 699,
    rating: 4.9,
    reviews: 289,
    inStock: true,
    sku: 'VAL-LAMP-CLOUD-STAR',
    category: 'Valentýn / Dekorace',
    image: valentineTableDecor,
    images: [valentineTableDecor, valentineTableDecor, valentineTableDecor, valentineTableDecor],
    description: `Nádherná LED lampička v designu mraku a hvězdiček vytváří romantickou atmosféru!
    Měkké růžové a bílé světlo s možností volby intenzity.
    
    Ideální jako noční lampička do ložnice nebo dekorace k večeři.
    Bezdrátová - napájená na USB nebo baterie.`,
    features: [
      'Design: mrak + hvězdičky',
      'LED technologie',
      'Růžové a bílé světlo',
      'Nastavitelná intenzita',
      'Napájení: USB / baterie',
      'Bezdrátový provoz',
    ],
    specifications: {
      'Výrobce': 'Moje Party',
      'Rozměry': '25 x 18 cm',
      'Téma': 'Valentýn / Lampička',
      'Barva světla': 'Růžová / Bílá',
      'Napájení': 'USB / Baterie AAA',
      'Materiál': 'ABS plast',
    },
    shipping: {
      freeFrom: 500,
      deliveryTime: '1-3 pracovní dny',
      price: 0,
    },
  },
  39: {
    id: 39,
    name: 'Valentýnský dekorační set - Mix 50 ks',
    price: 399,
    originalPrice: 549,
    rating: 4.7,
    reviews: 234,
    inStock: true,
    sku: 'VAL-DECO-MIX-50',
    category: 'Valentýn / Dekorace',
    image: valentineBanner,
    images: [valentineBanner, valentineBanner, valentineBanner, valentineBanner],
    description: `Kompletní valentýnský dekorační set pro dokonalou oslavu lásky!
    Mix 50 kusů různých dekorací - konfety, papírová srdíčka, girlandy, samolepky.
    
    Vše v červeno-růžové barevné kombinaci s motivy srdíček a nápisy LOVE.
    Stačí rozmístit po pokoji a vytvoříte romantickou atmosféru!`,
    features: [
      '50 kusů dekorací',
      'Mix: konfety, srdíčka, girlandy',
      'Barvy: červená, růžová, bílá',
      'Motivy: srdce, LOVE',
      'Snadná aplikace',
      'Kompletní set',
    ],
    specifications: {
      'Výrobce': 'Moje Party',
      'Počet kusů': '50',
      'Téma': 'Valentýn / Dekorační set',
      'Barvy': 'Červená/Růžová/Bílá',
      'Materiál': 'Papír/Fólie',
      'Použití': 'Jednorázové',
    },
    shipping: {
      freeFrom: 500,
      deliveryTime: '1-3 pracovní dny',
      price: 0,
    },
  },
  40: {
    id: 40,
    name: 'Parfémované okvětní lístky růží - 1000 ks',
    price: 279,
    originalPrice: 379,
    rating: 4.8,
    reviews: 445,
    inStock: true,
    sku: 'VAL-PETALS-1000',
    category: 'Valentýn / Dekorace',
    image: valentineRoses,
    images: [valentineRoses, valentineRoses, valentineRoses, valentineRoses],
    description: `1000 kusů parfémovaných okvětních lístků růží v červené a růžové barvě!
    Vytvořte romantickou cestu z okvětních lístků nebo ozdobte stůl, postel, koupel.
    
    Lístky jsou lehce parfémované vůní růží a vypadají překrásně.
    Hedvábný vzhled, jemný povrch - romantika jako z filmu!`,
    features: [
      '1000 okvětních lístků',
      'Barvy: červená a růžová',
      'Parfémováno vůní růží',
      'Hedvábný vzhled',
      'Použití: dekorace/koupel',
      'Biologicky odbouratelné',
    ],
    specifications: {
      'Výrobce': 'Moje Party',
      'Počet kusů': '1000',
      'Téma': 'Valentýn / Okvětní lístky',
      'Barvy': 'Červená/Růžová',
      'Vůně': 'Růže',
      'Materiál': 'Textilní',
    },
    shipping: {
      freeFrom: 500,
      deliveryTime: '1-3 pracovní dny',
      price: 0,
    },
  },
  41: {
    id: 41,
    name: 'Glowing toys - LED světelné hračky',
    price: 149,
    originalPrice: 199,
    rating: 4.8,
    reviews: 321,
    inStock: true,
    sku: 'VAL-LED-TOYS',
    category: 'Valentýn / Dárky k Valentýnu',
    image: valentineGlowingToys,
    images: [valentineGlowingToys, valentineGlowingToys, valentineGlowingToys, valentineGlowingToys],
    description: `Skvělé LED světelné hračky pro děti a dospělé!
    Set obsahuje 5 LED světelných hraček v různých tvarůch a barvách.
    
    Dokonalý jako valentýnský dárek, dekorace pro dětský pokoj nebo romantické překvapení.
    Hračky jsou bezpečné a vyrobené z kvalitních materiálů.`,
    features: [
      'Set 5 LED světelných hraček',
      'Různé tvary a barvy',
      'Bezpečné pro děti',
      'Výdrž baterie: až 10 hodin',
      'Napájení: baterie AA',
      'Romantický design',
    ],
    specifications: {
      'Výrobce': 'Moje Party',
      'Materiál': 'Plast',
      'Počet kusů': '5',
      'Téma': 'Valentýn / LED hračky',
      'Napájení': 'Baterie AA',
      'Certifikace': 'EN 71',
    },
    shipping: {
      freeFrom: 500,
      deliveryTime: '1-3 pracovní dny',
      price: 0,
    },
  },
  42: {
    id: 42,
    name: 'Ring Bell - Zvončík s kruhovým zvončíkem',
    price: 99,
    originalPrice: 149,
    rating: 4.7,
    reviews: 289,
    inStock: true,
    sku: 'VAL-RING-BELL',
    category: 'Valentýn / Dárky k Valentýnu',
    image: valentineRingBell,
    images: [valentineRingBell, valentineRingBell, valentineRingBell, valentineRingBell],
    description: `Zábavný zvončík s kruhovým zvončíkem je perfektní pro valentýnskou oslavu!
    Zvončík je vyrobený z kvalitního plastu a má elegantní design.
    
    Dokonalý jako valentýnský dárek, dekorace pro dětský pokoj nebo romantické překvapení.
    Zvončík je bezpečný a vyrobený z kvalitních materiálů.`,
    features: [
      'Kruhový zvončík',
      'Elegantní design',
      'Bezpečný pro děti',
      'Výdrž baterie: až 10 hodin',
      'Napájení: baterie AA',
      'Romantický design',
    ],
    specifications: {
      'Výrobce': 'Moje Party',
      'Materiál': 'Plast',
      'Téma': 'Valentýn / Zvončík',
      'Napájení': 'Baterie AA',
      'Certifikace': 'EN 71',
    },
    shipping: {
      freeFrom: 500,
      deliveryTime: '1-3 pracovní dny',
      price: 0,
    },
  },
  43: {
    id: 43,
    name: 'Red Heart Balloon - Červený srdíčkový balónek',
    price: 49,
    originalPrice: 69,
    rating: 4.9,
    reviews: 412,
    inStock: true,
    sku: 'VAL-RED-HEART-BALLOON',
    category: 'Valentýn / Valentýnské balonky',
    image: valentineRedHeartBalloon,
    images: [valentineRedHeartBalloon, valentineRedHeartBalloon, valentineRedHeartBalloon, valentineRedHeartBalloon],
    description: `Roztomilý červený srdíčkový balónek je perfektní pro valentýnskou oslavu!
    Balónek je vyrobený z kvalitní fólie a má elegantní design.
    
    Dokonalý jako valentýnský dárek, dekorace pro dětský pokoj nebo romantické překvapení.
    Balónek drží nafouknutý několik týdnů a je skvělou alternativou k tradičním balónkům.`,
    features: [
      'Červený srdíčkový balónek',
      'Elegantní design',
      'Dlouhá výdrž: až 3 týdny',
      'Možnost nafouknutí vzduchem i héliem',
      'Samolepicí ventil',
      'Romantický design',
    ],
    specifications: {
      'Výrobce': 'Moje Party',
      'Materiál': 'Fólie',
      'Téma': 'Valentýn / Srdíčkový balónek',
      'Barva': 'Červená',
      'Certifikace': 'EN 71',
    },
    shipping: {
      freeFrom: 500,
      deliveryTime: '1-3 pracovní dny',
      price: 0,
    },
    inflationInfo: {
      type: 'helium',
      price: 50,
      location: 'Odešleme balónkem s heliem',
    },
  },
  44: {
    id: 44,
    name: 'Rose Candle - Růžová svíčka',
    price: 29,
    originalPrice: 39,
    rating: 4.8,
    reviews: 345,
    inStock: true,
    sku: 'VAL-ROSE-CANDLE',
    category: 'Valentýn / Dekorace',
    image: valentineRoseCandle,
    images: [valentineRoseCandle, valentineRoseCandle, valentineRoseCandle, valentineRoseCandle],
    description: `Krásná růžová svíčka je perfektní pro vytvoření romantické atmosféry!
    Svíčka je vyrobená z parafínového vosku a má elegantní design.
    
    Dokonalý jako valentýnský dárek, dekorace pro dětský pokoj nebo romantické překvapení.
    Svíčka je bezpečná a vyrobená z kvalitních materiálů.`,
    features: [
      'Růžová svíčka',
      'Elegantní design',
      'Bezpečná pro děti',
      'Doba hoření: až 4 hodiny',
      'Napájení: vosk',
      'Romantický design',
    ],
    specifications: {
      'Výrobce': 'Moje Party',
      'Materiál': 'Parafínový vosk',
      'Téma': 'Valentýn / Svíčka',
      'Doba hoření': '4 hodiny',
      'Certifikace': 'EN 71',
    },
    shipping: {
      freeFrom: 500,
      deliveryTime: '1-3 pracovní dny',
      price: 0,
    },
  },
  45: {
    id: 45,
    name: 'Heart Glasses - Srdíčkové brýle',
    price: 59,
    originalPrice: 79,
    rating: 4.7,
    reviews: 267,
    inStock: true,
    sku: 'VAL-HEART-GLASSES',
    category: 'Valentýn / Dárky k Valentýnu',
    image: valentineHeartGlasses,
    images: [valentineHeartGlasses, valentineHeartGlasses, valentineHeartGlasses, valentineHeartGlasses],
    description: `Roztomilé srdíčkové brýle jsou perfektní pro valentýnskou oslavu!
    Brýle jsou vyrobené z kvalitního plastu a mají elegantní design.
    
    Dokonalý jako valentýnský dárek, dekorace pro dětský pokoj nebo romantické překvapení.
    Brýle jsou bezpečné a vyrobené z kvalitních materiálů.`,
    features: [
      'Srdíčkové brýle',
      'Elegantní design',
      'Bezpečné pro děti',
      'Výdrž baterie: až 10 hodin',
      'Napájení: baterie AA',
      'Romantický design',
    ],
    specifications: {
      'Výrobce': 'Moje Party',
      'Materiál': 'Plast',
      'Téma': 'Valentýn / Brýle',
      'Napájení': 'Baterie AA',
      'Certifikace': 'EN 71',
    },
    shipping: {
      freeFrom: 500,
      deliveryTime: '1-3 pracovní dny',
      price: 0,
    },
  },
};

// Helper funkce pro získání produktu podle ID
export function getProductById(id: number): Product | undefined {
  return products[id];
}

// Helper funkce pro získání produktů podle kategorie
export function getProductsByCategory(categorySlug: string): Product[] {
  return Object.values(products).filter(
    (product) => product.category.toLowerCase().includes(categorySlug.toLowerCase())
  );
}

// Helper funkce pro získání podobných produktů
export function getRelatedProducts(productId: number, limit: number = 4): Product[] {
  const product = products[productId];
  if (!product) return [];
  
  // Získej produkty ze stejné kategorie
  const categoryProducts = Object.values(products).filter(
    (p) => p.id !== productId && p.category === product.category
  );
  
  // Pokud není dost produktů ze stejné kategorie, přidej další
  if (categoryProducts.length < limit) {
    const otherProducts = Object.values(products).filter(
      (p) => p.id !== productId && !categoryProducts.includes(p)
    );
    return [...categoryProducts, ...otherProducts].slice(0, limit);
  }
  
  return categoryProducts.slice(0, limit);
}