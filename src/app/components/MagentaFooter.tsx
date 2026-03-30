import { Instagram, Facebook, Mail, Heart, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router';

export function MagentaFooter() {
  return (
    <footer className="bg-gradient-to-b from-white to-[#FCE4EC] border-t border-[#E91E63]/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#E91E63] to-[#C2185B] rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5 text-white fill-white" />
              </div>
              <h2 className="text-2xl">MojeParty</h2>
            </div>
            <p className="text-gray-600 mb-4 max-w-md">
              Vytváříme nezapomenutelné zážitky plné lásky, radosti a krásných okamžiků. 
              Každá oslava si zaslouží být výjimečná. 💖
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-[#E91E63] text-white rounded-full flex items-center justify-center hover:bg-[#C2185B] transition">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-[#E91E63] text-white rounded-full flex items-center justify-center hover:bg-[#C2185B] transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-[#E91E63] text-white rounded-full flex items-center justify-center hover:bg-[#C2185B] transition">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-[#E91E63]">Rychlé odkazy</h3>
            <ul className="space-y-2 text-gray-600">
              <li><Link to="/catalog" className="hover:text-[#E91E63] transition">Katalog produktů</Link></li>
              <li><Link to="/themes" className="hover:text-[#E91E63] transition">Témata</Link></li>
              <li><Link to="/party-builder" className="hover:text-[#E91E63] transition">Party Builder</Link></li>
              <li><Link to="/services" className="hover:text-[#E91E63] transition">Služby</Link></li>
              <li><Link to="/blog" className="hover:text-[#E91E63] transition">Blog & Inspirace</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-[#E91E63]">Kontakt</h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-[#E91E63] flex-shrink-0 mt-0.5" />
                <span>Praha 1, Náměstí 123</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-[#E91E63]" />
                <span>+420 123 456 789</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-[#E91E63]" />
                <span>ahoj@mojeparty.cz</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#E91E63]/20 mt-8 pt-8 text-center text-gray-500 text-sm">
          <p>© 2026 MojeParty. Vytvořeno s <Heart className="w-4 h-4 inline text-[#E91E63] fill-[#E91E63]" /> pro vaše oslavy.</p>
        </div>
      </div>
    </footer>
  );
}