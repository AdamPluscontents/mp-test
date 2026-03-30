import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { ChevronDown, Search, ShoppingCart, Menu, X, Heart, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Cart } from './Cart';
import { MegaMenu } from './MegaMenu';
import { CelebrationTypesMenu } from './CelebrationTypesMenu';
import { ThemesMenu } from './ThemesMenu';

export function MagentaNavigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [celebrationsOpen, setCelebrationsOpen] = useState(false);
  const [themesOpen, setThemesOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const navigate = useNavigate();
  const { getItemCount } = useCart();

  // Funkce pro otevření konkrétního menu a zavření ostatních
  const openCatalog = () => {
    setCatalogOpen(true);
    setCelebrationsOpen(false);
    setThemesOpen(false);
  };

  const openCelebrations = () => {
    setCatalogOpen(false);
    setCelebrationsOpen(true);
    setThemesOpen(false);
  };

  const openThemes = () => {
    setCatalogOpen(false);
    setCelebrationsOpen(false);
    setThemesOpen(true);
  };

  const closeAllMenus = () => {
    setCatalogOpen(false);
    setCelebrationsOpen(false);
    setThemesOpen(false);
  };

  // Funkce pro vyhledávání
  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-[#E91E63] to-[#C2185B] rounded-full flex items-center justify-center">
              <Heart className="w-5 h-5 text-white fill-white" />
            </div>
            <div>
              <h1 className="text-2xl tracking-tight">MojeParty</h1>
              <p className="text-xs text-[#E91E63]">s láskou k oslavám</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <div
              className="relative"
              onMouseEnter={openCatalog}
            >
              <Link 
                to="/catalog"
                className="text-gray-700 hover:text-[#E91E63] transition flex items-center gap-1"
                onClick={closeAllMenus}
              >
                Katalog
                <ChevronDown className="w-4 h-4" />
              </Link>
              <MegaMenu isOpen={catalogOpen} onClose={closeAllMenus} />
            </div>
            <div
              className="relative"
              onMouseEnter={openCelebrations}
            >
              <Link 
                to="/celebrations"
                className="text-gray-700 hover:text-[#E91E63] transition flex items-center gap-1"
                onClick={closeAllMenus}
              >
                Typy oslav
                <ChevronDown className="w-4 h-4" />
              </Link>
              <CelebrationTypesMenu isOpen={celebrationsOpen} onClose={closeAllMenus} />
            </div>
            <div
              className="relative"
              onMouseEnter={openThemes}
            >
              <Link 
                to="/themes"
                className="text-gray-700 hover:text-[#E91E63] transition flex items-center gap-1"
                onClick={closeAllMenus}
              >
                Témata
                <ChevronDown className="w-4 h-4" />
              </Link>
              <ThemesMenu isOpen={themesOpen} onClose={closeAllMenus} />
            </div>
            <Link to="/party-builder" className="text-gray-700 hover:text-[#E91E63] transition flex items-center gap-1">
              <Heart className="w-4 h-4" />
              Vytvořit oslavu
            </Link>
            <Link to="/services" className="text-gray-700 hover:text-[#E91E63] transition">
              Služby
            </Link>
            <Link to="/blog" className="text-gray-700 hover:text-[#E91E63] transition">
              Blog
            </Link>
          </div>

          {/* Vyhledávací okénko */}
          <div className="hidden lg:flex items-center gap-4">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Najdu ti všechno..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch(e)}
                className="w-64 pl-10 pr-10 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-[#E91E63] focus:ring-2 focus:ring-[#FCE4EC] transition"
              />
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 hover:bg-[#FCE4EC] rounded-full transition"
                aria-label="Vyhledat"
              >
                <Search className="w-4 h-4 text-[#E91E63]" />
              </button>
            </form>
          </div>

          {/* Cart Icon */}
          <div className="flex items-center">
            <button 
              onClick={() => setCartOpen(true)}
              className="p-2 hover:bg-[#FCE4EC] rounded-full transition relative"
            >
              <ShoppingCart className="w-5 h-5 text-[#E91E63]" />
              {getItemCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#E91E63] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {getItemCount()}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-[#E91E63]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-100 py-4 space-y-3">
            {/* Mobilní vyhledávání */}
            <div className="px-4 mb-3">
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  placeholder="Najdu ti všechno..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch(e)}
                  className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-[#E91E63] focus:ring-2 focus:ring-[#FCE4EC] transition"
                />
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 hover:bg-[#FCE4EC] rounded-full transition"
                  aria-label="Vyhledat"
                >
                  <Search className="w-4 h-4 text-[#E91E63]" />
                </button>
              </form>
            </div>
            
            <Link
              to="/catalog"
              className="block px-4 py-2 text-gray-700 hover:bg-[#FCE4EC] hover:text-[#E91E63] rounded-lg"
              onClick={() => setMobileMenuOpen(false)}
            >
              Katalog
            </Link>
            <Link
              to="/celebrations"
              className="block px-4 py-2 text-gray-700 hover:bg-[#FCE4EC] hover:text-[#E91E63] rounded-lg"
              onClick={() => setMobileMenuOpen(false)}
            >
              Typy oslav
            </Link>
            <Link
              to="/themes"
              className="block px-4 py-2 text-gray-700 hover:bg-[#FCE4EC] hover:text-[#E91E63] rounded-lg"
              onClick={() => setMobileMenuOpen(false)}
            >
              Témata
            </Link>
            <Link
              to="/party-builder"
              className="block px-4 py-2 text-gray-700 hover:bg-[#FCE4EC] hover:text-[#E91E63] rounded-lg flex items-center gap-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Heart className="w-4 h-4" />
              Vytvořit oslavu
            </Link>
            <Link
              to="/services"
              className="block px-4 py-2 text-gray-700 hover:bg-[#FCE4EC] hover:text-[#E91E63] rounded-lg"
              onClick={() => setMobileMenuOpen(false)}
            >
              Služby
            </Link>
            <Link
              to="/blog"
              className="block px-4 py-2 text-gray-700 hover:bg-[#FCE4EC] hover:text-[#E91E63] rounded-lg"
              onClick={() => setMobileMenuOpen(false)}
            >
              Blog
            </Link>
          </div>
        )}
      </div>
      
      {/* Cart Modal */}
      {cartOpen && <Cart onClose={() => setCartOpen(false)} />}
    </nav>
  );
}