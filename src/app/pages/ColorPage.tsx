import { useParams, Link } from 'react-router';
import { Palette } from 'lucide-react';

const colorData = {
  bila: { name: 'Bílá', color: '#FFFFFF', hex: '#FFFFFF' },
  stribrna: { name: 'Stříbrná', color: '#C0C0C0', hex: '#C0C0C0' },
  'ruzova-pastelova': { name: 'Růžová pastelová', color: '#FFD6E8', hex: '#FFD6E8' },
  'ruzova-svetla': { name: 'Růžová světlá', color: '#FFB3D9', hex: '#FFB3D9' },
  ruzova: { name: 'Růžová', color: '#FF69B4', hex: '#FF69B4' },
  'fialova-svetla': { name: 'Fialová světlá', color: '#DDA0DD', hex: '#DDA0DD' },
  fialova: { name: 'Fialová', color: '#9370DB', hex: '#9370DB' },
  'tmave-fialova': { name: 'Tmavě fialová', color: '#663399', hex: '#663399' },
  bezova: { name: 'Béžová', color: '#F5DEB3', hex: '#F5DEB3' },
  merunkova: { name: 'Meruňková', color: '#FFD4A3', hex: '#FFD4A3' },
  'oranzova-svetla': { name: 'Oranžová světlá', color: '#FFB366', hex: '#FFB366' },
  oranzova: { name: 'Oranžová', color: '#FF8C00', hex: '#FF8C00' },
  cervena: { name: 'Červená', color: '#E91E63', hex: '#E91E63' },
  bordo: { name: 'Bordó', color: '#8B0000', hex: '#8B0000' },
  cerna: { name: 'Černá', color: '#000000', hex: '#000000' },
  zlata: { name: 'Zlatá', color: '#FFD700', hex: '#FFD700' },
  'zluta-pastelova': { name: 'Žlutá pastelová', color: '#FFFACD', hex: '#FFFACD' },
  zluta: { name: 'Žlutá', color: '#FFFF00', hex: '#FFFF00' },
  limetkova: { name: 'Limetková', color: '#ADFF2F', hex: '#ADFF2F' },
  'zelena-svetla': { name: 'Zelená světlá', color: '#90EE90', hex: '#90EE90' },
  zelena: { name: 'Zelená', color: '#228B22', hex: '#228B22' },
  'tmave-zelena': { name: 'Tmavě zelená', color: '#006400', hex: '#006400' },
  mint: { name: 'Mint', color: '#98FF98', hex: '#98FF98' },
  'tyrkysova-svetla': { name: 'Tyrkysová světlá', color: '#AFEEEE', hex: '#AFEEEE' },
  tyrkysova: { name: 'Tyrkysová', color: '#40E0D0', hex: '#40E0D0' },
  'modra-svetla': { name: 'Modrá světlá', color: '#87CEEB', hex: '#87CEEB' },
  modra: { name: 'Modrá', color: '#4169E1', hex: '#4169E1' },
  'tmave-modra': { name: 'Tmavě modrá', color: '#00008B', hex: '#00008B' },
};

export function ColorPage() {
  const { colorSlug } = useParams();

  const color = colorSlug ? colorData[colorSlug as keyof typeof colorData] : null;

  if (!color) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold mb-8">Party podle barev</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {Object.entries(colorData).map(([slug, data]) => (
            <Link
              key={slug}
              to={`/colors/${slug}`}
              className="group"
            >
              <div
                className="w-full h-24 rounded-lg shadow-md border-2 border-gray-200 group-hover:border-[#E91E63] transition-all group-hover:scale-105"
                style={{ backgroundColor: data.color }}
              />
              <p className="text-sm font-semibold text-gray-900 text-center mt-2 group-hover:text-[#E91E63] transition">
                {data.name}
              </p>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <div className="mb-6 text-sm text-gray-600">
        <Link to="/colors" className="hover:text-[#E91E63]">Party podle barev</Link>
        {' / '}
        <span className="text-gray-900">{color.name}</span>
      </div>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div
            className="w-16 h-16 rounded-lg shadow-lg border-2 border-gray-200"
            style={{ backgroundColor: color.color }}
          />
          <div>
            <h1 className="text-3xl font-bold">{color.name}</h1>
            <p className="text-gray-600">HEX: {color.hex}</p>
          </div>
        </div>
        <p className="text-gray-600">
          Objevte všechny produkty v barvě {color.name.toLowerCase()} pro vaši dokonalou party.
        </p>
      </div>

      {/* Color Preview */}
      <div
        className="rounded-xl shadow-lg p-12 mb-8 border-2 border-gray-200"
        style={{ backgroundColor: color.color }}
      >
        <div className="text-center">
          <Palette className="w-12 h-12 mx-auto mb-3 opacity-30" />
        </div>
      </div>

      {/* Products Section */}
      <div className="border-t border-gray-200 pt-8">
        <h2 className="text-2xl font-bold mb-6">Produkty v barvě {color.name}</h2>
        <div className="bg-[#FCE4EC] rounded-lg p-12 text-center">
          <p className="text-gray-600">
            Produkty v této barvě budou zobrazeny zde.
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Tato sekce bude filtrovat produkty podle zvolené barvy.
          </p>
        </div>
      </div>
    </div>
  );
}