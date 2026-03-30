import { Instagram, Facebook, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl mb-4">PartyDeco</h2>
            <p className="text-gray-600 mb-4 max-w-md">
              Váš specialista na party dekorace, svatební výzdobu a oslavy. 
              Krásné produkty pro nezapomenutelné chvíle.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-gray-600 transition">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-gray-600 transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-gray-600 transition">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4">Rychlé odkazy</h3>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:text-gray-900 transition">O nás</a></li>
              <li><a href="#" className="hover:text-gray-900 transition">Kontakt</a></li>
              <li><a href="#" className="hover:text-gray-900 transition">Dodání</a></li>
              <li><a href="#" className="hover:text-gray-900 transition">Reklamace</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-4">Kategorie</h3>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:text-gray-900 transition">Svatby</a></li>
              <li><a href="#" className="hover:text-gray-900 transition">Narozeniny</a></li>
              <li><a href="#" className="hover:text-gray-900 transition">Baby Shower</a></li>
              <li><a href="#" className="hover:text-gray-900 transition">Balonky</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; 2026 PartyDeco. Všechna práva vyhrazena.</p>
        </div>
      </div>
    </footer>
  );
}
