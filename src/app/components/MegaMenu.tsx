import { Link } from 'react-router';
import { ChevronRight, Circle, Sparkles, UtensilsCrossed, PartyPopper, Gift, Package, Ribbon, Cake, Drama, Puzzle, Smile } from 'lucide-react';

interface Category {
  name: string;
  slug: string;
  icon: any;
  subcategories: { name: string; slug: string }[];
}

const categories: Category[] = [
  {
    name: 'Balónky a helium',
    slug: 'balonky-helium',
    icon: Circle,
    subcategories: [
      { name: 'Helium do balónků', slug: 'helium' },
      { name: 'Balónky latexové', slug: 'latexove' },
      { name: 'Balónky fóliové', slug: 'foliove' },
      { name: 'Balónkové bukety', slug: 'bukety' },
      { name: 'Balónkové girlandy a sestavy', slug: 'girlandy-sestavy' },
      { name: 'Balónky narozeninové', slug: 'narozeninove' },
      { name: 'Balónky chodící', slug: 'chodici' },
      { name: 'Balónky čísla', slug: 'cisla' },
      { name: 'Balónky nápisy', slug: 'napisy' },
    ],
  },
  {
    name: 'Dekorace',
    slug: 'dekorace',
    icon: Sparkles,
    subcategories: [
      { name: 'Závěsné dekorace', slug: 'zavesne' },
      { name: 'Fotorekvizity & Fotopozadí', slug: 'fotorekvizity' },
      { name: 'Lampiony', slug: 'lampiony' },
      { name: 'Led osvětlení', slug: 'led-osvetleni' },
      { name: 'Závěsy', slug: 'zavesy' },
      { name: 'Girlandy a bannery', slug: 'girlandy-bannery' },
      { name: 'Květiny & květinové dekorace', slug: 'kvetiny' },
      { name: 'Dekorace na auto', slug: 'auto' },
    ],
  },
  {
    name: 'Stolování',
    slug: 'stolovani',
    icon: UtensilsCrossed,
    subcategories: [
      { name: 'Talíře', slug: 'talire' },
      { name: 'Kelímky/skleničky', slug: 'kelimky' },
      { name: 'Ubrousky', slug: 'ubrousky' },
      { name: 'Ubrusy', slug: 'ubrusy' },
      { name: 'Šerpy', slug: 'serpy' },
      { name: 'Vázy', slug: 'vazy' },
      { name: 'Svícny', slug: 'svicny' },
      { name: 'Dekorace na stůl', slug: 'dekorace-stul' },
    ],
  },
  {
    name: 'Party doplňky',
    slug: 'party-doplnky',
    icon: PartyPopper,
    subcategories: [
      { name: 'Piňaty', slug: 'pinaty' },
      { name: 'Vystřelovací konfety', slug: 'vystrelovaci-konfety' },
      { name: 'Konfety', slug: 'konfety' },
      { name: 'Frkačky, trumpety', slug: 'frkasky-trumpety' },
      { name: 'Party čepičky', slug: 'party-cepicky' },
      { name: 'Samolepky', slug: 'samolepky' },
      { name: 'Pozvánky', slug: 'pozvanky' },
    ],
  },
  {
    name: 'Dárky',
    slug: 'darky',
    icon: Gift,
    subcategories: [
      { name: 'Pro ní', slug: 'pro-ni' },
      { name: 'Pro něho', slug: 'pro-neho' },
      { name: 'Dárkové obaly', slug: 'darkove-obaly' },
    ],
  },
  {
    name: 'Balónky příslušenství',
    slug: 'balonky-prislusenstvi',
    icon: Package,
    subcategories: [
      { name: 'Pumpičky a kompresory', slug: 'pumpicky' },
      { name: 'Těžítka stuhy', slug: 'tezitka-stuhy' },
      { name: 'Formy a konstrukce', slug: 'formy-konstrukce' },
      { name: 'Další příslušenství', slug: 'dalsi-prislusenstvi' },
    ],
  },
  {
    name: 'Materiály & Stuhy',
    slug: 'materialy-stuhy',
    icon: Ribbon,
    subcategories: [
      { name: 'Stuhy', slug: 'stuhy' },
      { name: 'Dekorační textilie', slug: 'dekoracni-textilie' },
      { name: 'Organza', slug: 'organza' },
      { name: 'Tyl', slug: 'tyl' },
      { name: 'Satén', slug: 'saten' },
    ],
  },
  {
    name: 'Cukrářské potřeby',
    slug: 'cukreske-potreby',
    icon: Cake,
    subcategories: [
      { name: 'Narozeninové svíčky', slug: 'narozeninove-svicky' },
      { name: 'Fontánky', slug: 'fontanky' },
      { name: 'Jedlý papír a dekorace', slug: 'jedlyho-papir' },
      { name: 'Ozdoby na dort', slug: 'ozdoby-dort' },
      { name: 'Ozdoby na cup cakes', slug: 'ozdoby-cupcakes' },
      { name: 'Vše na pečení', slug: 'vse-peceni' },
    ],
  },
  {
    name: 'Kostýmy',
    slug: 'kostymy',
    icon: Drama,
    subcategories: [
      { name: 'Kostýmy pro děti', slug: 'kostymy-deti' },
      { name: 'Kostýmy pro dospělé', slug: 'kostymy-dospele' },
      { name: 'Kostýmové doplňky', slug: 'kostymove-doplnky' },
      { name: 'Paruky', slug: 'paruky' },
      { name: 'Make-up', slug: 'makeup' },
      { name: 'Tetování', slug: 'tetovani' },
    ],
  },
  {
    name: 'Hry & hračky',
    slug: 'hry-hracky',
    icon: Puzzle,
    subcategories: [
      { name: 'Merch', slug: 'merch' },
      { name: 'Hračky pro holky', slug: 'hracky-holky' },
      { name: 'Hračky pro kluky', slug: 'hracky-kluky' },
      { name: 'Edukativní hračky', slug: 'edukativni-hracky' },
      { name: 'Stolní hry', slug: 'stolni-hry' },
      { name: 'Outdoorové hry', slug: 'outdoorove-hry' },
    ],
  },
  {
    name: 'Zábava',
    slug: 'zabava',
    icon: Smile,
    subcategories: [
      { name: 'Zábava pro dospělé', slug: 'zabava-dospele' },
      { name: 'Zábava pro děti', slug: 'zabava-deti' },
      { name: 'Tvoření a kreativa', slug: 'tvoreni-kreativa' },
    ],
  },
];

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MegaMenu({ isOpen, onClose }: MegaMenuProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed top-20 left-0 right-0 w-full bg-white shadow-2xl border-t border-gray-100 z-[100] pt-2"
      onMouseLeave={onClose}
      style={{ marginTop: '-8px' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Horizontální grid - všechny kategorie vedle sebe */}
        <div className="grid grid-cols-12 gap-4">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <div key={category.slug} className="text-center">
                <Link
                  to={`/catalog/${category.slug}`}
                  className="block mb-4 group"
                  onClick={onClose}
                >
                  {/* Černobílá ikonka */}
                  <div className="w-16 h-16 mx-auto mb-3 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-[#FCE4EC] transition-colors">
                    <IconComponent className="w-7 h-7 text-gray-700 group-hover:text-[#E91E63] transition-colors" />
                  </div>
                  <span className="font-semibold text-[11px] text-gray-900 group-hover:text-[#E91E63] transition-colors leading-tight block px-1">
                    {category.name}
                  </span>
                </Link>
                
                <ul className="space-y-1.5 mt-3">
                  {category.subcategories.slice(0, 6).map((sub) => (
                    <li key={sub.slug}>
                      <Link
                        to={`/catalog/${category.slug}/${sub.slug}`}
                        className="text-[10px] text-gray-600 hover:text-[#E91E63] transition-colors block leading-relaxed"
                        onClick={onClose}
                      >
                        {sub.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <Link
            to="/catalog"
            className="inline-flex items-center gap-1 text-[#E91E63] hover:text-[#C2185B] transition text-sm font-medium"
            onClick={onClose}
          >
            <span>Zobrazit všechny kategorie</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export { categories };