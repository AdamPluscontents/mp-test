import { Link } from 'react-router';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <h1 className="text-2xl tracking-tight">PartyDeco</h1>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-gray-900 transition">
              Domů
            </Link>
            <Link to="/shop" className="text-gray-700 hover:text-gray-900 transition">
              Obchod
            </Link>
            <Link to="/shop?category=weddings" className="text-gray-700 hover:text-gray-900 transition">
              Svatby
            </Link>
            <Link to="/shop?category=birthday" className="text-gray-700 hover:text-gray-900 transition">
              Narozeniny
            </Link>
            <Link to="/shop?category=baby" className="text-gray-700 hover:text-gray-900 transition">
              Baby Shower
            </Link>
          </div>

          {/* Cart Icon */}
          <div className="hidden md:flex items-center">
            <button className="p-2 hover:bg-gray-50 rounded-full transition">
              <ShoppingCart className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-100 py-4 space-y-3">
            <Link
              to="/"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-50"
              onClick={() => setMobileMenuOpen(false)}
            >
              Domů
            </Link>
            <Link
              to="/shop"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-50"
              onClick={() => setMobileMenuOpen(false)}
            >
              Obchod
            </Link>
            <Link
              to="/shop?category=weddings"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-50"
              onClick={() => setMobileMenuOpen(false)}
            >
              Svatby
            </Link>
            <Link
              to="/shop?category=birthday"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-50"
              onClick={() => setMobileMenuOpen(false)}
            >
              Narozeniny
            </Link>
            <Link
              to="/shop?category=baby"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-50"
              onClick={() => setMobileMenuOpen(false)}
            >
              Baby Shower
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
