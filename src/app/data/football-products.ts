export interface FootballProduct {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  stock: number;
  category: 'dekorace' | 'stolovani' | 'balonky' | 'doplnky' | 'dort';
}

import footballGirlandaImage from 'figma:asset/d73f41b4d6c66f1e2f876556c6f9522ea065413f.png';
import footballTrophyBalloonImage from 'figma:asset/48f1936989833236d71b04ccf563084e41377266.png';
import footballBalloonBouquet1Image from 'figma:asset/b8be26183e877212fb9b20da5a372343f56a4c90.png';
import footballBalloonBouquet2Image from 'figma:asset/d0187a57431b09fe111d256497d4d33f28810430.png';
import footballBalloonBouquet3Image from 'figma:asset/6bd0eb734513913f6c42038858d7da36e19b7bfe.png';
import footballBalloonBouquet4Image from 'figma:asset/13adcfa45eff9d5db48f3340aea2bc86b9764ee0.png';
import footballHappyBirthdayBannerImage from 'figma:asset/5e9f75b56d052a2c07446b0c6442842aea74d6a7.png';
import footballStrawsImage from 'figma:asset/5cb5427d3fe152880409b0b7711d54e5b00fbf7d.png';
import footballCandlesImage from 'figma:asset/03f2bc7cc73bc8b93dfaafcd85e6226250d5aa11.png';
import footballBluePlatesImage from 'figma:asset/4950ce6fefde17a167b0ed0db00f9ea30a49f6bb.png';
import footballNapkinsImage from 'figma:asset/02e8baf7bf0cf51f164a3d47e4a9003dd48969a3.png';
import footballBlueNapkinImage from 'figma:asset/5970b9069bbf9bd2eede42ac68e23fa53a5e8cdf.png';
import footballTableclothImage from 'figma:asset/cb961aaa4fb97acde6b636ba6001ec1fd0f513d8.png';
import footballConfettiImage from 'figma:asset/a1c367d2c13f403ded4d2d3bc3d5a0e98d35b1e6.png';
import footballCakePicksImage from 'figma:asset/3ba9d6c644ff1970512bbaad67d3a94c3d3800f7.png';
import footballGreenPlateImage from 'figma:asset/4790c6fefddf315342c7243f5c996245732fa767.png';
import footballPinataImage from 'figma:asset/aacb221f06fac892a41c5da4844588bff39fc01f.png';
import footballPartyHatImage from 'figma:asset/3b8843374f1852250e5f1ecb0561eaf7a2649c81.png';
import footballPinataBallImage from 'figma:asset/0b8ca172f5fd71c3585177178138dc57b8c303bf.png';
import footballPopcornBoxImage from 'figma:asset/26d0cb20a532f95cad52f75a8362c964b4967d19.png';
import footballCandyBagsImage from 'figma:asset/cf7ddb8ea065c4d2fc98db505c49af9829c3a880.png';
import footballPhotoPropsImage from 'figma:asset/7954ad939e023fa3c1f91a22ad38f3bd93c528ae.png';
import footballCandleCakeDecorImage from 'figma:asset/ca259c8fcba444072d38983d5fffd79b7a964fb8.png';
import footballDiplomaImage from 'figma:asset/d0a909bfa0434c12c24db726c0dd89caac6be861.png';
import footballBubblesImage from 'figma:asset/2cc0f4914911f538ec7e8fc7d84c943805aa694e.png';
import footballPopcornBox2Image from 'figma:asset/2f3a8c67a5900c62998b6ebd77e97aa42ceff44a.png';
import footballTrophyImage from 'figma:asset/18a1132d13f5dee154736d8ce529e918990469d0.png';
import footballInvitationsImage from 'figma:asset/5e43f805bfd866bc39efe2c2099b2f8809fcae7f.png';
import footballCupcakeStandImage from 'figma:asset/6b7bcc316a584f7500170e611f1d435cfb070784.png';
import footballBallPicksImage from 'figma:asset/3ba9d6c644ff1970512bbaad67d3a94c3d3800f7.png';
import footballIceCreamCupsImage from 'figma:asset/1a38134082cbf283ae3a60f9fbbd72252d7c149f.png';
import footballPlasticCup400mlImage from 'figma:asset/ecadad5c503adfffb80408c54ce871eec160608f.png';
import footballPaperCup220mlImage from 'figma:asset/4d21b512c9a45fb2bf579a171a919e381196eb67.png';
import footballFootballBowlImage from 'figma:asset/753dad42521e6bcf227ca05eed42fd65d60fbc00.png';
import footballFootballCupImage from 'figma:asset/3a2de197606c756ad4c3ad6ad388cab76e247807.png';
import footballBallsCupImage from 'figma:asset/290a02aa6c7c4eec208bf19e5c4c06ddceb6c862.png';
import footballPaperBagsBlueImage from 'figma:asset/89748196fcf4703975903647a20132a7f901813c.png';
import footballSpiralDecorationImage from 'figma:asset/427738be88158205675a2cbd53d842e10c2f0411.png';
import footballHappyBirthdayTopperImage from 'figma:asset/7418a478816b131f9cb5246aaa4ed51f10061d74.png';
import footballFoilBalloonImage from 'figma:asset/fc4dd21e906f91fafd2f00c2e6962150d5455916.png';
import footballLatexBalloonsImage from 'figma:asset/67ce6d2423616195546a62e3bbf89e121b621f7f.png';
import footballGreenBalloonsImage from 'figma:asset/fc120cf174469479afb27105fe599de872511bcc.png';

export const footballProducts: FootballProduct[] = [
  // Dekorace
  {
    id: 'fotbal-girlanda-vlajecky',
    name: 'Fotbalová girlanda vlaječky',
    price: 69,
    image: footballGirlandaImage,
    description: 'Papírová girlanda s fotbalovými vlaječkami, délka 3 m',
    stock: 45,
    category: 'dekorace'
  },
  {
    id: 'fotbal-konfety',
    name: 'Fotbalové konfety',
    price: 49,
    image: footballConfettiImage,
    description: 'Konfety ve tvaru fotbalových míčů, 15 g',
    stock: 60,
    category: 'dekorace'
  },
  {
    id: 'fotbal-pozadi-banner',
    name: 'Fotbalové pozadí - banner',
    price: 189,
    image: footballHappyBirthdayBannerImage,
    description: 'Fotografické pozadí s fotbalovým motivem, 150 x 90 cm',
    stock: 25,
    category: 'dekorace'
  },
  {
    id: 'fotbal-spiralove-zavesne',
    name: 'Spirálové závěsné dekorace',
    price: 79,
    image: footballSpiralDecorationImage,
    description: 'Spirálové dekorace s fotbalovými míči, 6 ks',
    stock: 35,
    category: 'dekorace'
  },

  // Stolování
  {
    id: 'fotbal-talire-papirove',
    name: 'Fotbalové papírové talíře',
    price: 59,
    image: footballGreenPlateImage,
    description: 'Jednorázové papírové talíře s fotbalovým motivem, 23 cm, 8 ks',
    stock: 80,
    category: 'stolovani'
  },
  {
    id: 'fotbal-talire-modre',
    name: 'Talířky papírové fotbal modré',
    price: 65,
    image: footballBluePlatesImage,
    description: 'Modré papírové talíře s fotbalovým míčem a stadionem, 20 cm, 8 ks',
    stock: 70,
    category: 'stolovani'
  },
  {
    id: 'fotbal-kelimky',
    name: 'Fotbalové kelímky papírové',
    price: 49,
    image: footballPaperCup220mlImage,
    description: 'Papírové kelímky s fotbalovým motivem, 220 ml, 6 ks',
    stock: 90,
    category: 'stolovani'
  },
  {
    id: 'fotbal-kelimky-plastove',
    name: 'Kelímek fotbal plastový 400ml',
    price: 69,
    image: footballPlasticCup400mlImage,
    description: 'Plastový kelímek s fotbalovými míči "1-1", 400 ml',
    stock: 75,
    category: 'stolovani'
  },
  {
    id: 'fotbal-kelimky-football-10ks',
    name: 'Kelímky papírové Football 10 ks',
    price: 75,
    image: footballFootballCupImage,
    description: 'Zelené papírové kelímky s textem "FOOTBALL", 200 ml, 10 ks',
    stock: 80,
    category: 'stolovani'
  },
  {
    id: 'fotbal-kelimky-mice',
    name: 'Kelímky papírové s fotbalovými míči',
    price: 55,
    image: footballBallsCupImage,
    description: 'Bílé papírové kelímky s potiskem fotbalových míčů, 200 ml, 6 ks',
    stock: 70,
    category: 'stolovani'
  },
  {
    id: 'fotbal-kelimky-zmrzlina',
    name: 'Kelímky na zmrzlinu fotbal',
    price: 59,
    image: footballIceCreamCupsImage,
    description: 'Kelímky na zmrzlinu s černobílými pruhy a žlutým okrajem, 150 ml, 6 ks',
    stock: 65,
    category: 'stolovani'
  },
  {
    id: 'fotbal-misky-football',
    name: 'Misky papírové Football',
    price: 79,
    image: footballFootballBowlImage,
    description: 'Zelené papírové misky s textem "FOOTBALL", ideální na zmrzlinu nebo svačinu, 150 ml, 6 ks',
    stock: 60,
    category: 'stolovani'
  },
  {
    id: 'fotbal-ubrousky',
    name: 'Fotbalové ubrousky',
    price: 39,
    image: footballNapkinsImage,
    description: 'Papírové ubrousky s fotbalovým designem, 33 x 33 cm, 20 ks',
    stock: 100,
    category: 'stolovani'
  },
  {
    id: 'fotbal-ubrousky-modre',
    name: 'Fotbalové ubrousky modré',
    price: 45,
    image: footballBlueNapkinImage,
    description: 'Modré papírové ubrousky s míčem letícím do sítě, 33 x 33 cm, 20 ks',
    stock: 85,
    category: 'stolovani'
  },
  {
    id: 'fotbal-ubrus',
    name: 'Fotbalový ubrus',
    price: 89,
    image: footballTableclothImage,
    description: 'Plastový ubrus s fotbalovým hřištěm, 120 x 180 cm',
    stock: 40,
    category: 'stolovani'
  },
  {
    id: 'fotbal-prostirka',
    name: 'Fotbalové prostírky',
    price: 29,
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600',
    description: 'Papírové prostírky na stůl, 8 ks',
    stock: 50,
    category: 'stolovani'
  },
  {
    id: 'fotbal-slicky',
    name: 'Fotbalové slamky',
    price: 35,
    image: footballStrawsImage,
    description: 'Papírové brčka s fotbalovým designem, 8 ks',
    stock: 70,
    category: 'stolovani'
  },

  // Balónky
  {
    id: 'fotbal-balonek-foliovy-mic',
    name: 'Fotbalový míč - fóliový balónek',
    price: 69,
    image: footballFoilBalloonImage,
    description: 'Fóliový balónek ve tvaru fotbalového míče, 45 cm',
    stock: 55,
    category: 'balonky'
  },
  {
    id: 'fotbal-balonky-latexove',
    name: 'Fotbalové latexové balónky',
    price: 59,
    image: footballLatexBalloonsImage,
    description: 'Latexové balónky s potiskem fotbalových míčů, 30 cm, 6 ks',
    stock: 65,
    category: 'balonky'
  },
  {
    id: 'fotbal-balonky-zelene',
    name: 'Zelené balónky "trávník"',
    price: 49,
    image: footballGreenBalloonsImage,
    description: 'Zelené latexové balónky imitující trávník, 30 cm, 10 ks',
    stock: 75,
    category: 'balonky'
  },
  {
    id: 'fotbal-balonkova-kytice',
    name: 'Fotbalová balónková kytice',
    price: 249,
    image: footballBalloonBouquet1Image,
    description: 'Připravená balónková kytice s fotbalovými motivy, 7 balónků',
    stock: 15,
    category: 'balonky'
  },
  {
    id: 'fotbal-cislo-balonek',
    name: 'Číslicový fotbalový balónek',
    price: 129,
    image: footballBalloonBouquet2Image,
    description: 'Fóliový balónek ve tvaru čísla s fotbalovým designem, 86 cm',
    stock: 30,
    category: 'balonky'
  },
  {
    id: 'fotbal-pohar-balonek',
    name: 'Zlatý pohár - fóliový balónek',
    price: 149,
    image: footballTrophyBalloonImage,
    description: 'Velký fóliový balónek ve tvaru zlatého poháru, ideální pro vítěze',
    stock: 25,
    category: 'balonky'
  },
  {
    id: 'fotbal-balonkova-kytice-3',
    name: 'Fotbalová balónková kytice číslo 3',
    price: 249,
    image: footballBalloonBouquet3Image,
    description: 'Balónková kytice s číslem 3, fotbalové míče a zelené balónky',
    stock: 15,
    category: 'balonky'
  },
  {
    id: 'fotbal-balonkova-kytice-4',
    name: 'Fotbalová balónková kytice číslo 4',
    price: 249,
    image: footballBalloonBouquet4Image,
    description: 'Balónková kytice s číslem 4, fotbalové míče a zelené balónky',
    stock: 15,
    category: 'balonky'
  },

  // Doplňky
  {
    id: 'fotbal-kloboucky',
    name: 'Fotbalové párty klobouky',
    price: 69,
    image: footballPartyHatImage,
    description: 'Papírové párty klobouky s fotbalovým motivem, 6 ks',
    stock: 40,
    category: 'doplnky'
  },
  {
    id: 'fotbal-frkacky',
    name: 'Fotbalové frkačky',
    price: 39,
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600',
    description: 'Párty frkačky s fotbalovým designem, 6 ks',
    stock: 60,
    category: 'doplnky'
  },
  {
    id: 'fotbal-pozvanky',
    name: 'Fotbalové pozvánky',
    price: 49,
    image: footballInvitationsImage,
    description: 'Pozvánky na fotbalovou party ve tvaru kopačky, 6 ks včetně obálek',
    stock: 50,
    category: 'doplnky'
  },
  {
    id: 'fotbal-thank-you-karticky',
    name: 'Fotbalové "Děkuji" kartičky',
    price: 35,
    image: 'https://images.unsplash.com/photo-1589487391730-58f20eb2c308?w=600',
    description: 'Poděkovací kartičky s fotbalovým motivem, 8 ks',
    stock: 45,
    category: 'doplnky'
  },
  {
    id: 'fotbal-sacky-darky',
    name: 'Fotbalové sáčky na dárky',
    price: 59,
    image: footballCandyBagsImage,
    description: 'Papírové sáčky na sladkosti s fotbalovým designem, 10 x 17,5 cm, 6 ks',
    stock: 55,
    category: 'doplnky'
  },
  {
    id: 'fotbal-sacky-papirove-modre',
    name: 'Sáčky papírové fotbal modré',
    price: 55,
    image: footballPaperBagsBlueImage,
    description: 'Modré papírové sáčky s velkým fotbalovým míčem, 4 ks',
    stock: 60,
    category: 'doplnky'
  },
  {
    id: 'fotbal-krabicky-popcorn',
    name: 'Fotbalové krabičky na popcorn',
    price: 79,
    image: footballPopcornBoxImage,
    description: 'Papírové krabičky na popcorn s fotbalovým motivem, 8,5 x 12,5 cm, 4 ks',
    stock: 45,
    category: 'doplnky'
  },
  {
    id: 'fotbal-krabicky-popcorn-mic',
    name: 'Krabička na popcorn fotbalový míč',
    price: 89,
    image: footballPopcornBox2Image,
    description: 'Papírová krabička na popcorn ve tvaru fotbalového míče, 7 x 7 x 12 cm, 6 ks',
    stock: 40,
    category: 'doplnky'
  },
  {
    id: 'fotbal-fotorekvizity',
    name: 'Fotbalové fotorekvizity',
    price: 99,
    image: footballPhotoPropsImage,
    description: 'Rekvizity do fotokoutku s fotbalovými motivy, 9 ks',
    stock: 25,
    category: 'doplnky'
  },
  {
    id: 'fotbal-bublifuky',
    name: 'Fotbalové bublifuky',
    price: 59,
    image: footballBubblesImage,
    description: 'Bublifuky s fotbalovým motivem, 17 ml, 4 ks',
    stock: 50,
    category: 'doplnky'
  },
  {
    id: 'fotbal-diplom',
    name: 'Dětský diplom sport',
    price: 25,
    image: footballDiplomaImage,
    description: 'Sportovní diplom A5 formát, vhodný pro fotbalové turnaje',
    stock: 100,
    category: 'doplnky'
  },
  {
    id: 'fotbal-pohar',
    name: 'Vítězný pohár',
    price: 129,
    image: footballTrophyImage,
    description: 'Zlatý plastový pohár, výška 22 cm, s možností přidání jména',
    stock: 30,
    category: 'doplnky'
  },
  {
    id: 'fotbal-pinata',
    name: 'Fotbalová piñata',
    price: 299,
    image: footballPinataImage,
    description: 'Piñata fotbal s tažnými stuhami, 35 x 35 x 35 cm',
    stock: 10,
    category: 'doplnky'
  },
  {
    id: 'fotbal-pinata-mic',
    name: 'Piñata fotbalový míč',
    price: 279,
    image: footballPinataBallImage,
    description: 'Klasická piñata ve tvaru fotbalového míče, ideální pro rozbíjení',
    stock: 12,
    category: 'doplnky'
  },

  // Dort
  {
    id: 'fotbal-zapichovaci-dekorace',
    name: 'Fotbalové zapichovací dekorace',
    price: 79,
    image: footballCakePicksImage,
    description: 'Zapichovací ozdoby na dort s fotbalovými motivy, 5 ks',
    stock: 40,
    category: 'dort'
  },
  {
    id: 'fotbal-svicky-cisla',
    name: 'Fotbalové číslicové svíčky',
    price: 59,
    image: footballCandlesImage,
    description: 'Svíčky na dort ve tvaru čísel s fotbalovým designem',
    stock: 50,
    category: 'dort'
  },
  {
    id: 'fotbal-svicky-dort',
    name: 'Svíčky dortové fotbal',
    price: 49,
    image: footballCandleCakeDecorImage,
    description: 'Dortové svíčky s fotbalovým designem "Football Goal", 5 ks',
    stock: 60,
    category: 'dort'
  },
  {
    id: 'fotbal-cupcake-ozdoby',
    name: 'Fotbalové cupcake ozdoby',
    price: 69,
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600',
    description: 'Ozdoby na muffiny s fotbalovými motivy, 12 ks',
    stock: 35,
    category: 'dort'
  },
  {
    id: 'fotbal-cupcake-stand',
    name: 'Stojan na cupcakes fotbal',
    price: 159,
    image: footballCupcakeStandImage,
    description: 'Papírový stojan na cupcakes a dezerty s fotbalovým designem, 34 x 41 cm',
    stock: 25,
    category: 'dort'
  },
  {
    id: 'fotbal-dort-topper',
    name: 'Fotbalový dort topper "Happy Birthday"',
    price: 89,
    image: footballHappyBirthdayTopperImage,
    description: 'Velký topper na dort s nápisem a fotbalovým motivem',
    stock: 30,
    category: 'dort'
  }
];

// Party balíčky
export interface FootballPackage {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  description: string;
  includes: string[];
  forPeople: number;
  savings: number;
}

export const footballPackages: FootballPackage[] = [
  {
    id: 'fotbal-zakladni-balik',
    name: 'Základní fotbalový balíček',
    price: 399,
    originalPrice: 529,
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800',
    description: 'Perfektní startovací balíček pro fotbalovou party',
    forPeople: 8,
    savings: 130,
    includes: [
      'Fotbalové papírové talíře (8 ks)',
      'Fotbalové kelímky (8 ks)',
      'Fotbalové ubrousky (20 ks)',
      'Fotbalový ubrus',
      'Fotbalová girlanda vlaječky',
      'Fotbalové párty klobouky (6 ks)'
    ]
  },
  {
    id: 'fotbal-kompletni-balik',
    name: 'Kompletní fotbalový balíček',
    price: 899,
    originalPrice: 1199,
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800',
    description: 'All-inclusive balíček pro nezapomenutelnou fotbalovou oslavu',
    forPeople: 12,
    savings: 300,
    includes: [
      'Vše ze základního balíčku',
      'Fotbalový míč - fóliový balónek',
      'Fotbalové latexové balónky (6 ks)',
      'Zelené balónky "trávník" (10 ks)',
      'Fotbalové zapichovací dekorace na dort',
      'Fotbalové fotorekvizity (10 ks)',
      'Spirálové závěsné dekorace (6 ks)',
      'Fotbalové konfety',
      'Fotbalové pozvánky (8 ks)',
      'Fotbalové sáčky na dárky (8 ks)'
    ]
  },
  {
    id: 'fotbal-premium-balik',
    name: 'Premium fotbalový balíček',
    price: 1499,
    originalPrice: 1999,
    image: 'https://images.unsplash.com/photo-1589487391730-58f20eb2c308?w=800',
    description: 'Luxusní balíček s kompletní výbavou pro velkolepoú oslavu',
    forPeople: 16,
    savings: 500,
    includes: [
      'Vše z kompletního balíčku',
      'Fotbalová balónková kytice (7 balónků)',
      'Číslicový fotbalový balónek (86 cm)',
      'Fotbalové pozadí - banner (150 x 90 cm)',
      'Fotbalová piñata',
      'Fotbalový dort topper "Happy Birthday"',
      'Fotbalové cupcake ozdoby (12 ks)',
      'Extra fotbalové talíře a kelímky (12+12 ks)'
    ]
  },
  {
    id: 'fotbal-dekoracni-balik',
    name: 'Dekorační fotbalový balíček',
    price: 599,
    originalPrice: 749,
    image: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800',
    description: 'Zaměřeno na dekorace a atmosféru',
    forPeople: 8,
    savings: 150,
    includes: [
      'Fotbalová girlanda vlaječky',
      'Spirálové závěsné dekorace (6 ks)',
      'Fotbalové konfety',
      'Fotbalový míč - fóliový balónek',
      'Zelené balónky "trávník" (10 ks)',
      'Fotbalové fotorekvizity (10 ks)'
    ]
  }
];