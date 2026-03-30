import { Link } from 'react-router';
import { categories } from '../components/MegaMenu';
import { Package } from 'lucide-react';

// Import obrázků pro kategorie
import balloonsHeliumImage from 'figma:asset/ea2ce5ff82299313dc71e7c368f42f248aeb263e.png';
import decorationImage from 'figma:asset/ae19d6c29de5a24349c34d0e12cd4b627ea316b3.png';
import tablewareImage from 'figma:asset/53bf459b8889077c47857cff8ebb4e05318e53d3.png';
import partyAccessoriesImage from 'figma:asset/a6f93ae5b3c6f6f27f941ce8fd6e10a40dfcee3b.png';
import giftsImage from 'figma:asset/c2aa76e387b1f1975ece13f055c8f55156c5039c.png';
import materialsImage from 'figma:asset/b500cd6c6296f3f5dffb1bbc8d7c2a088df799f5.png';
import costumesImage from 'figma:asset/3844dd4145e5022123d13eaaa58727652c27ca59.png';
import entertainmentImage from 'figma:asset/bafc16c2ae8659e220b5b7319d211020ead05fa8.png';
import toysImage from 'figma:asset/6891ab805b1653aa3355bd9baac979753f4823d1.png';
import bakingImage from 'figma:asset/1a2f3ffd4f3a7a407c609ed45e9a3b84277c6edf.png';

export function Catalog() {
  const categoryImages: { [key: string]: string } = {
    'balonky-helium': balloonsHeliumImage,
    'balonky-prislusenstvi': 'https://images.unsplash.com/photo-1602328790041-ee36d98e677c?w=600',
    'dekorace': decorationImage,
    'stolovani': tablewareImage,
    'party-doplnky': partyAccessoriesImage,
    'darky': giftsImage,
    'materialy-stuhy': materialsImage,
    'cukreske-potreby': bakingImage,
    'kostymy': costumesImage,
    'hry-hracky': toysImage,
    'zabava': entertainmentImage,
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#FCE4EC]/20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#E91E63] to-[#C2185B] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Package className="w-16 h-16 mx-auto mb-6" />
          <h1 className="text-5xl md:text-6xl mb-6">Katalog produktů</h1>
          <p className="text-xl opacity-95 max-w-2xl mx-auto">
            Objevte naši kompletní nabídku produktů pro každou oslavu
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((category) => (
              <Link
                key={category.slug}
                to={`/catalog/${category.slug}`}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={categoryImages[category.slug] || 'https://images.unsplash.com/photo-1765684145185-387b6c69bef1?w=600'}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h2 className="text-2xl mb-3 group-hover:text-[#E91E63] transition">
                    {category.name}
                  </h2>
                  <ul className="space-y-2 text-sm text-gray-600">
                    {category.subcategories.slice(0, 4).map((sub) => (
                      <li key={sub.slug} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-[#E91E63] rounded-full" />
                        {sub.name}
                      </li>
                    ))}
                    {category.subcategories.length > 4 && (
                      <li className="text-[#E91E63]">
                        + {category.subcategories.length - 4} dalších
                      </li>
                    )}
                  </ul>
                  <div className="mt-4 text-[#E91E63] group-hover:gap-2 flex items-center gap-1 transition-all">
                    Prozkoumat kategorii
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}