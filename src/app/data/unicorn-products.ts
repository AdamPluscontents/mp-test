// Unicorn produkty - inspirováno www.mojeparty.cz
import unicornPlateGoldImage from 'figma:asset/fa252a313b4b63b000537a24e5bd4e3c44590f18.png';
import unicornPlatesScallopedImage from 'figma:asset/12f64489e1af153f611047b14db56eab8cef7552.png';
import unicornPlateCastleImage from 'figma:asset/b09228b542b5039b29e9e490569e343ae85777b4.png';
import unicornTableclothImage from 'figma:asset/dbe3988f255b924259f9420c50a8d6ea22a295d8.png';
import unicornPlateStarsImage from 'figma:asset/d6dcfed054df076b23d1bff64f198aef3dcead39.png';
import unicornHangingDecorImage from 'figma:asset/06b786ffbcee2b69a827908a0290a62e66e09a7e.png';
import unicornPinataImage from 'figma:asset/e6d54540ab3316f8d20c29dc0ea5d039883d135f.png';
import unicornCostumeImage from 'figma:asset/3f23684072b7b0d027e7d596e3c94dcd44ee4bfb.png';
import unicornBubblesImage from 'figma:asset/3acb36f944e40ee0ab7de0d28ec24d78fd60244e.png';
import unicornCupImage from 'figma:asset/7563962aa8798dd4c84ed6948417e31564ecc753.png';

export interface UnicornProduct {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  stock: number;
  category: 'dekorace' | 'stolovani' | 'balonky' | 'doplnky' | 'dort';
}

export interface UnicornPackage {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  savings: number;
  forPeople: string;
  image: string;
  includes: string[];
  isPopular?: boolean;
}

export const unicornPackages: UnicornPackage[] = [
  {
    id: 'unicorn-zakladni',
    name: 'Základní jednorožcový balíček',
    description: 'Perfektní start pro malou jednorožcovou oslavu',
    price: 899,
    originalPrice: 1099,
    savings: 200,
    forPeople: '8-10',
    image: unicornPlatesScallopedImage,
    includes: [
      'Talíře jednorožec (8 ks)',
      'Kelímky papírové (8 ks)',
      'Ubrousky (20 ks)',
      'Ubrus s jednorožcem (1 ks)',
      'Balónky pastelové (10 ks)',
      'Girlanda Happy Birthday (1 ks)',
      'Konfety jednorožec (15 g)',
      'Brčka pastelová (10 ks)',
    ]
  },
  {
    id: 'unicorn-premium',
    name: 'Premium jednorožcový balíček',
    description: 'Kompletní magická výbava pro nezapomenutelnou party',
    price: 1499,
    originalPrice: 1899,
    savings: 400,
    forPeople: '12-15',
    image: unicornHangingDecorImage,
    includes: [
      'Vše ze základního balíčku',
      'Fóliový balónek jednorožec (1 ks)',
      'Závěsná dekorace (1 ks)',
      'Fotorekvizity (10 ks)',
      'Dort topper jednorožec (1 ks)',
      'Svíčky jednorožec (5 ks)',
      'Bublifuky pastelové (10 ks)',
      'Párty kloboučky (6 ks)',
      'Balónková kytice (1 ks)',
      'Cupcake ozdoby (12 ks)',
    ],
    isPopular: true
  },
  {
    id: 'unicorn-luxusni',
    name: 'Luxusní jednorožcový balíček',
    description: 'Absolutní špička pro velkou kouzelnou oslavu',
    price: 2499,
    originalPrice: 3199,
    savings: 700,
    forPeople: '20+',
    image: unicornPinataImage,
    includes: [
      'Vše z premium balíčku',
      'Piñata jednorožec (1 ks)',
      'Kostým jednorožec (1 ks)',
      'Foto pozadí (1 ks)',
      'Čelenky jednorožec (6 ks)',
      'Sáčky na dárky (6 ks)',
      'Pozvánky (8 ks)',
      'Balónky s konfety (5 ks)',
      'Svíčky číslice (1 ks)',
      'Košíčky cupcakes (50 ks)',
      'Talíře luxusní scalloped (6 ks)',
      'Balónky číslo (1 ks)',
    ]
  },
  {
    id: 'unicorn-dorty',
    name: 'Dortový balíček jednorožec',
    description: 'Vše pro krásný jednorožcový dort a sladký stůl',
    price: 349,
    originalPrice: 445,
    savings: 96,
    forPeople: '10-12',
    image: unicornPlateGoldImage,
    includes: [
      'Dort topper jednorožec (1 ks)',
      'Svíčky jednorožec (5 ks)',
      'Cupcake ozdoby (12 ks)',
      'Košíčky cupcakes (50 ks)',
      'Svíčky číslice (1 ks)',
      'Talíře dezertní (8 ks)',
    ]
  },
];

export const unicornProducts: UnicornProduct[] = [
  // DEKORACE
  {
    id: 'unicorn-zavesna-dekorace',
    name: 'Závěsná dekorace jednorožec',
    price: 149,
    image: unicornHangingDecorImage,
    description: 'Závěsná dekorace s jednorožcem, duhou a motýlky, 6 barevných stuh',
    stock: 45,
    category: 'dekorace'
  },
  {
    id: 'unicorn-girlanda-happy-birthday',
    name: 'Girlanda Happy Birthday jednorožec',
    price: 89,
    image: 'https://images.unsplash.com/photo-1770804007254-7a449ac1ac38?w=600',
    description: 'Papírová girlanda "Happy Birthday" s jednorožcovými motivy, 2 m',
    stock: 60,
    category: 'dekorace'
  },
  {
    id: 'unicorn-photo-backdrop',
    name: 'Foto pozadí jednorožec',
    price: 299,
    image: 'https://images.unsplash.com/photo-1732831629066-4fd643d9c129?w=600',
    description: 'Velké foto pozadí s pastelovou duhou a jednorožci, 150 x 100 cm',
    stock: 20,
    category: 'dekorace'
  },
  {
    id: 'unicorn-konfety',
    name: 'Konfety jednorožec a duha',
    price: 69,
    image: 'https://images.unsplash.com/photo-1759397576098-c1f33b34088f?w=600',
    description: 'Papírové konfety s jednorožci, hvězdami a duhovými barvami, 15 g',
    stock: 80,
    category: 'dekorace'
  },

  // STOLOVÁNÍ
  {
    id: 'unicorn-talire-zlate',
    name: 'Talíře jednorožec zlaté',
    price: 119,
    image: unicornPlateGoldImage,
    description: 'Papírové talíře s jednorožcem a zlatým rohem, průměr 23 cm, 8 ks',
    stock: 75,
    category: 'stolovani'
  },
  {
    id: 'unicorn-talire-scalloped',
    name: 'Talíře jednorožec pastelové',
    price: 129,
    image: unicornPlatesScallopedImage,
    description: 'Luxusní talíře se zlatým lemem, 3 pastelové barvy, 23 cm, 6 ks',
    stock: 65,
    category: 'stolovani'
  },
  {
    id: 'unicorn-talire-zamek',
    name: 'Talíře jednorožec a zámek',
    price: 99,
    image: unicornPlateCastleImage,
    description: 'Talíře s pohádkovým zámkem a jednorožcem, průměr 20 cm, 8 ks',
    stock: 70,
    category: 'stolovani'
  },
  {
    id: 'unicorn-talire-hvezdy',
    name: 'Talíře s pastelkovými hvězdami',
    price: 89,
    image: unicornPlateStarsImage,
    description: 'Bílé talíře se stříbrným lemem a pastelkovými hvězdami, 23 cm, 6 ks',
    stock: 80,
    category: 'stolovani'
  },
  {
    id: 'unicorn-kelimky',
    name: 'Kelímky jednorožec papírové',
    price: 75,
    image: unicornCupImage,
    description: 'Papírové kelímky s jednorožcem a zlatým rohem, 250 ml, 8 ks',
    stock: 90,
    category: 'stolovani'
  },
  {
    id: 'unicorn-ubrus',
    name: 'Ubrus jednorožec a zámek',
    price: 159,
    image: unicornTableclothImage,
    description: 'Plastový ubrus s pohádkovým motivem, 120 x 180 cm',
    stock: 50,
    category: 'stolovani'
  },
  {
    id: 'unicorn-ubrousky',
    name: 'Ubrousky jednorožec',
    price: 59,
    image: 'https://images.unsplash.com/photo-1765684145185-387b6c69bef1?w=600',
    description: 'Papírové ubrousky s jednorožcovými motivy, 33 x 33 cm, 20 ks',
    stock: 100,
    category: 'stolovani'
  },
  {
    id: 'unicorn-slicky',
    name: 'Brčka jednorožec',
    price: 49,
    image: 'https://images.unsplash.com/photo-1770804007254-7a449ac1ac38?w=600',
    description: 'Papírová brčka s pastelkovými barvami a zlatými hvězdami, 10 ks',
    stock: 85,
    category: 'stolovani'
  },

  // BALÓNKY
  {
    id: 'unicorn-balonek-foliovy-jednorozzec',
    name: 'Fóliový balónek jednorožec',
    price: 149,
    image: 'https://images.unsplash.com/photo-1732831629066-4fd643d9c129?w=600',
    description: 'Velký fóliový balónek ve tvaru jednorožce s duhovými barvami, 80 cm',
    stock: 35,
    category: 'balonky'
  },
  {
    id: 'unicorn-balonky-pastelove',
    name: 'Balónky pastelové jednorožec',
    price: 89,
    image: 'https://images.unsplash.com/photo-1732831629066-4fd643d9c129?w=600',
    description: 'Latexové balónky v pastelových barvách, 30 cm, 10 ks',
    stock: 100,
    category: 'balonky'
  },
  {
    id: 'unicorn-balonek-cislo',
    name: 'Balónek číslo jednorožec',
    price: 129,
    image: 'https://images.unsplash.com/photo-1770804007254-7a449ac1ac38?w=600',
    description: 'Fóliový balónek s číslem v jednorožcovém designu, 86 cm',
    stock: 50,
    category: 'balonky'
  },
  {
    id: 'unicorn-balonkova-kytice',
    name: 'Balónková kytice jednorožec',
    price: 199,
    image: 'https://images.unsplash.com/photo-1765684145185-387b6c69bef1?w=600',
    description: 'Připravená balónková kytice s jednorožcem a pastelkovými balónky',
    stock: 30,
    category: 'balonky'
  },
  {
    id: 'unicorn-balonky-konfety',
    name: 'Balónky s konfety jednorožec',
    price: 119,
    image: 'https://images.unsplash.com/photo-1759397576098-c1f33b34088f?w=600',
    description: 'Průhledné balónky s duhovou konfety výplní, 30 cm, 5 ks',
    stock: 60,
    category: 'balonky'
  },
  {
    id: 'unicorn-balonek-srdce',
    name: 'Balónky srdce pastelové',
    price: 79,
    image: 'https://images.unsplash.com/photo-1765684145185-387b6c69bef1?w=600',
    description: 'Latexové balónky ve tvaru srdce, pastelové barvy, 6 ks',
    stock: 70,
    category: 'balonky'
  },

  // DOPLŇKY
  {
    id: 'unicorn-pinata',
    name: 'Piñata jednorožec',
    price: 399,
    image: unicornPinataImage,
    description: 'Velká piñata ve tvaru jednorožce s pastelovou hřívou, cca 50 cm',
    stock: 15,
    category: 'doplnky'
  },
  {
    id: 'unicorn-kostym',
    name: 'Kostým jednorožec dětský',
    price: 699,
    image: unicornCostumeImage,
    description: 'Dětský kostým jednorožce s čelenkou a tylovou sukní, vel. 110-140',
    stock: 25,
    category: 'doplnky'
  },
  {
    id: 'unicorn-bublifuky',
    name: 'Bublifuky jednorožec pastelové',
    price: 89,
    image: unicornBubblesImage,
    description: 'Pastelové bublifuky s jednorožcem, 10 barevných variant, 60 ml každý',
    stock: 80,
    category: 'doplnky'
  },
  {
    id: 'unicorn-kloboucky',
    name: 'Párty kloboučky jednorožec',
    price: 99,
    image: 'https://images.unsplash.com/photo-1770804007254-7a449ac1ac38?w=600',
    description: 'Papírové párty kloboučky s jednorožcovým motivem, 6 ks',
    stock: 60,
    category: 'doplnky'
  },
  {
    id: 'unicorn-pozvanky',
    name: 'Pozvánky jednorožec',
    price: 69,
    image: 'https://images.unsplash.com/photo-1732831629066-4fd643d9c129?w=600',
    description: 'Pozvánky na jednorožcovou party s obálkami, 8 ks',
    stock: 75,
    category: 'doplnky'
  },
  {
    id: 'unicorn-sacky-darky',
    name: 'Sáčky na dárky jednorožec',
    price: 79,
    image: 'https://images.unsplash.com/photo-1765684145185-387b6c69bef1?w=600',
    description: 'Pastelové papírové sáčky s jednorožcem, 6 ks',
    stock: 65,
    category: 'doplnky'
  },
  {
    id: 'unicorn-fotorekvizity',
    name: 'Fotorekvizity jednorožec',
    price: 129,
    image: 'https://images.unsplash.com/photo-1770804007254-7a449ac1ac38?w=600',
    description: 'Rekvizity do fotokoutku s jednorožci a duhou, 10 ks',
    stock: 40,
    category: 'doplnky'
  },
  {
    id: 'unicorn-cepicky',
    name: 'Čepičky jednorožec zlaté',
    price: 119,
    image: 'https://images.unsplash.com/photo-1732831629066-4fd643d9c129?w=600',
    description: 'Čelenky s jednorožcovým rohem a ušima, zlaté, 6 ks',
    stock: 50,
    category: 'doplnky'
  },

  // DORT
  {
    id: 'unicorn-dort-topper',
    name: 'Dort topper jednorožec',
    price: 89,
    image: 'https://images.unsplash.com/photo-1770804007254-7a449ac1ac38?w=600',
    description: 'Ozdoba na dort s jednorožcem a "Happy Birthday" nápisem',
    stock: 55,
    category: 'dort'
  },
  {
    id: 'unicorn-svicky',
    name: 'Svíčky jednorožec',
    price: 69,
    image: 'https://images.unsplash.com/photo-1732831629066-4fd643d9c129?w=600',
    description: 'Dortové svíčky ve tvaru jednorožců, 5 ks',
    stock: 70,
    category: 'dort'
  },
  {
    id: 'unicorn-cupcake-ozdoby',
    name: 'Ozdoby na cupcakes jednorožec',
    price: 79,
    image: 'https://images.unsplash.com/photo-1765684145185-387b6c69bef1?w=600',
    description: 'Papírové ozdoby na muffiny s jednorožci a duhou, 12 ks',
    stock: 80,
    category: 'dort'
  },
  {
    id: 'unicorn-svicky-cisla',
    name: 'Svíčky číslice jednorožec',
    price: 99,
    image: 'https://images.unsplash.com/photo-1770804007254-7a449ac1ac38?w=600',
    description: 'Svíčky ve tvaru číslic s jednorožcovým designem',
    stock: 60,
    category: 'dort'
  },
  {
    id: 'unicorn-cupcake-formy',
    name: 'Košíčky na cupcakes jednorožec',
    price: 59,
    image: 'https://images.unsplash.com/photo-1765684145185-387b6c69bef1?w=600',
    description: 'Papírové košíčky s jednorožcovými motivy, 50 ks',
    stock: 90,
    category: 'dort'
  },
];