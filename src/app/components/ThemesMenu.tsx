import { Link } from 'react-router';
import { ChevronRight, Baby, Users } from 'lucide-react';

interface ThemesMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const kidsThemes = [
  { name: 'Fotbalová party', slug: 'fotbal' },
  { name: 'Jednorožci', slug: 'unicorn' },
  { name: 'Dinosauří dobrodružství', slug: 'dinosaurs' },
  { name: 'Pirátské dobrodružství', slug: 'pirates' },
  { name: 'Vesmírná mise', slug: 'space' },
  { name: 'Princezny a víly', slug: 'princess' },
  { name: 'Superhrdinové', slug: 'superheroes' },
  { name: 'Safari a džungle', slug: 'safari' },
  { name: 'Mořský svět', slug: 'ocean' },
  { name: 'Malí hasiči', slug: 'firefighters' },
];

const adultsThemes = [
  { name: 'Casino Night', slug: 'casino' },
  { name: 'Bílá nostalgie', slug: 'white-dreams' },
  { name: 'Disco 80. léta', slug: 'disco-80s' },
  { name: 'Neonová party', slug: 'neon-party' },
  { name: 'Zlatá svatba', slug: 'golden-wedding' },
  { name: '30. léta - Great Gatsby', slug: 'great-gatsby' },
  { name: 'Boho Wedding', slug: 'boho-wedding' },
  { name: 'Tropický ráj', slug: 'tropical' },
  { name: 'Garden Party', slug: 'garden' },
  { name: 'Elegantní oslava', slug: 'elegant' },
];

export function ThemesMenu({ isOpen, onClose }: ThemesMenuProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed top-20 left-0 right-0 w-full bg-white shadow-2xl border-t border-gray-100 z-[100] pt-2"
      onMouseLeave={onClose}
      style={{ marginTop: '-8px' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 gap-x-12">
          {/* Témata pro děti */}
          <div>
            <Link
              to="/themes/kids"
              className="flex items-center gap-2 mb-4 group"
              onClick={onClose}
            >
              <Baby className="w-5 h-5 text-gray-800 group-hover:text-[#E91E63] transition-colors" />
              <span className="font-bold text-base text-gray-900 group-hover:text-[#E91E63] transition-colors">
                Témata pro děti
              </span>
            </Link>

            <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
              {kidsThemes.map((theme) => (
                <li key={theme.slug}>
                  <Link
                    to={`/themes/${theme.slug}`}
                    className="text-sm text-gray-600 hover:text-[#E91E63] hover:underline transition-colors block"
                    onClick={onClose}
                  >
                    {theme.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Témata pro dospělé */}
          <div>
            <Link
              to="/themes/adults"
              className="flex items-center gap-2 mb-4 group"
              onClick={onClose}
            >
              <Users className="w-5 h-5 text-gray-800 group-hover:text-[#E91E63] transition-colors" />
              <span className="font-bold text-base text-gray-900 group-hover:text-[#E91E63] transition-colors">
                Témata pro dospělé
              </span>
            </Link>

            <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
              {adultsThemes.map((theme) => (
                <li key={theme.slug}>
                  <Link
                    to={`/themes/${theme.slug}`}
                    className="text-sm text-gray-600 hover:text-[#E91E63] hover:underline transition-colors block"
                    onClick={onClose}
                  >
                    {theme.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Link */}
        <div className="mt-6 pt-4 border-t border-gray-100 text-center">
          <Link
            to="/themes"
            className="inline-flex items-center gap-1.5 text-[#E91E63] hover:text-[#C2185B] transition text-sm font-semibold"
            onClick={onClose}
          >
            <span>Zobrazit všechna témata</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}