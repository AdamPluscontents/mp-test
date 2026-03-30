import { Link } from 'react-router';
import { ChevronRight, Cake, Baby, Palette, PartyPopper, Sparkles, Heart, Smile } from 'lucide-react';

interface CelebrationTypesMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const celebrationTypes = [
  {
    title: 'Narozeniny',
    slug: 'narozeniny',
    icon: Cake,
    items: [
      { name: '1. rok', slug: '1-rok' },
      { name: '2-10 let', slug: '2-10-let' },
      { name: 'Teens party', slug: 'teens-party' },
      { name: '18. narozeniny', slug: '18-narozeniny' },
      { name: 'Kulatiny', slug: 'kulatiny' },
      { name: 'Pro ni', slug: 'pro-ni' },
      { name: 'Pro něho', slug: 'pro-neho' },
    ],
  },
  {
    title: 'Baby',
    slug: 'baby',
    icon: Baby,
    items: [
      { name: 'Baby shower', slug: 'baby-shower' },
      { name: 'Křtiny', slug: 'krtiny' },
      { name: 'Gender party', slug: 'gender-party' },
    ],
  },
  {
    title: 'Party & oslavy',
    slug: 'party-oslavy',
    icon: PartyPopper,
    items: [
      { name: 'Eventy & firemní akce', slug: 'eventy-firemni' },
      { name: 'Promoce', slug: 'promoce' },
      { name: 'Plesy', slug: 'plesy' },
      { name: 'Teambuilding', slug: 'teambuilding' },
      { name: 'Festival', slug: 'festival' },
    ],
  },
  {
    title: 'Sezónní oslavy',
    slug: 'sezonni-oslavy',
    icon: Sparkles,
    items: [
      { name: 'Valentýn', slug: 'valentyn' },
      { name: 'Sv.Patrik', slug: 'sv-patrik' },
      { name: 'Velikonoce', slug: 'velikonoce' },
      { name: 'Den žen', slug: 'den-zen' },
      { name: 'Den dětí', slug: 'den-deti' },
      { name: 'Den otců', slug: 'den-otcu' },
      { name: 'Grilování', slug: 'grilovani' },
      { name: 'Piknik', slug: 'piknik' },
      { name: 'Halloween', slug: 'halloween' },
      { name: 'Vánoce', slug: 'vanoce' },
      { name: 'Silvestr', slug: 'silvestr' },
      { name: 'Karneval', slug: 'karneval' },
    ],
  },
  {
    title: 'Svatby',
    slug: 'svatby',
    icon: Heart,
    items: [
      { name: 'Svatba v bílé', slug: 'svatba-bila' },
      { name: 'Zahradní svatba', slug: 'zahradni-svatba' },
      { name: 'Zámecká', slug: 'zamecka' },
      { name: 'Boho svatba', slug: 'boho-svatba' },
      { name: 'Rustikální', slug: 'rustikalni' },
    ],
  },
  {
    title: 'Rozlučka se svobodou',
    slug: 'rozlucka',
    icon: Smile,
    items: [
      { name: 'Pro ni', slug: 'pro-ni' },
      { name: 'Pro něho', slug: 'pro-neho' },
    ],
  },
];

const colorPalette = [
  { name: 'Bílá', color: '#FFFFFF', slug: 'bila' },
  { name: 'Stříbrná', color: '#C0C0C0', slug: 'stribrna' },
  { name: 'Růžová pastelová', color: '#FFD6E8', slug: 'ruzova-pastelova' },
  { name: 'Růžová světlá', color: '#FFB3D9', slug: 'ruzova-svetla' },
  { name: 'Růžová', color: '#FF69B4', slug: 'ruzova' },
  { name: 'Fialová světlá', color: '#DDA0DD', slug: 'fialova-svetla' },
  { name: 'Fialová', color: '#9370DB', slug: 'fialova' },
  { name: 'Tmavě fialová', color: '#663399', slug: 'tmave-fialova' },
  
  { name: 'Béžová', color: '#F5DEB3', slug: 'bezova' },
  { name: 'Meruňková', color: '#FFD4A3', slug: 'merunkova' },
  { name: 'Oranžová světlá', color: '#FFB366', slug: 'oranzova-svetla' },
  { name: 'Oranžová', color: '#FF8C00', slug: 'oranzova' },
  { name: 'Červená', color: '#E91E63', slug: 'cervena' },
  { name: 'Bordó', color: '#8B0000', slug: 'bordo' },
  { name: 'Černá', color: '#000000', slug: 'cerna' },
  
  { name: 'Zlatá', color: '#FFD700', slug: 'zlata' },
  { name: 'Žlutá pastelová', color: '#FFFACD', slug: 'zluta-pastelova' },
  { name: 'Žlutá', color: '#FFFF00', slug: 'zluta' },
  { name: 'Limetková', color: '#ADFF2F', slug: 'limetkova' },
  { name: 'Zelená světlá', color: '#90EE90', slug: 'zelena-svetla' },
  { name: 'Zelená', color: '#228B22', slug: 'zelena' },
  { name: 'Tmavě zelená', color: '#006400', slug: 'tmave-zelena' },
  
  { name: 'Mint', color: '#98FF98', slug: 'mint' },
  { name: 'Tyrkysová světlá', color: '#AFEEEE', slug: 'tyrkysova-svetla' },
  { name: 'Tyrkysová', color: '#40E0D0', slug: 'tyrkysova' },
  { name: 'Modrá světlá', color: '#87CEEB', slug: 'modra-svetla' },
  { name: 'Modrá', color: '#4169E1', slug: 'modra' },
  { name: 'Tmavě modrá', color: '#00008B', slug: 'tmave-modra' },
];

export function CelebrationTypesMenu({ isOpen, onClose }: CelebrationTypesMenuProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed top-20 left-0 right-0 w-full bg-white shadow-2xl border-t border-gray-100 z-[100] pt-2"
      onMouseLeave={onClose}
      style={{ marginTop: '-8px' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hlavní kategorie */}
        <div className="grid grid-cols-6 gap-x-6 mb-8">
          {celebrationTypes.map((category) => {
            const IconComponent = category.icon;
            return (
              <div key={category.slug}>
                {/* Hlavička kategorie */}
                <Link
                  to={`/celebrations/${category.slug}`}
                  className="flex items-center gap-2 mb-3 group"
                  onClick={onClose}
                >
                  <div className="flex-shrink-0">
                    <IconComponent className="w-4 h-4 text-gray-800 group-hover:text-[#E91E63] transition-colors" />
                  </div>
                  <span className="font-bold text-xs text-gray-900 group-hover:text-[#E91E63] transition-colors">
                    {category.title}
                  </span>
                </Link>

                {/* Podkategorie */}
                <ul className="space-y-1.5">
                  {category.items.map((item) => (
                    <li key={item.slug}>
                      <Link
                        to={`/celebrations/${category.slug}/${item.slug}`}
                        className="text-xs text-gray-600 hover:text-[#E91E63] hover:underline transition-colors block"
                        onClick={onClose}
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Barevná paleta */}
        <div className="border-t border-gray-200 pt-6">
          <div className="flex items-center gap-2 mb-4">
            <Palette className="w-4 h-4 text-[#E91E63]" />
            <h3 className="font-bold text-sm text-gray-900">Party podle barev</h3>
          </div>
          
          <div className="grid grid-cols-7 gap-3">
            {colorPalette.map((color) => (
              <Link
                key={color.slug}
                to={`/colors/${color.slug}`}
                className="group"
                onClick={onClose}
                title={color.name}
              >
                <div
                  className="w-full h-10 rounded-lg transition-transform group-hover:scale-110 shadow-sm border border-gray-200"
                  style={{ backgroundColor: color.color }}
                />
                <p className="text-[9px] text-gray-600 text-center mt-1 truncate">
                  {color.name}
                </p>
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Link */}
        <div className="mt-6 pt-4 border-t border-gray-100 text-center">
          <Link
            to="/celebrations"
            className="inline-flex items-center gap-1.5 text-[#E91E63] hover:text-[#C2185B] transition text-xs font-semibold"
            onClick={onClose}
          >
            <span>Zobrazit všechny typy oslav</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}