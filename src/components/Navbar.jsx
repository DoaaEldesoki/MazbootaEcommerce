import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import LanguageToggleSimple from './LanguageToggleSimple';
import mazbootaLogo from '../assets/Mazboota-09.png';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { getTotalItems } = useCart();
  const { t } = useTranslation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const links = [
    ['/', t('nav.home')],
    ['/about', t('nav.about')],
    ['/products', t('nav.products')],
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 gap-3">
          <Link to="/" onClick={() => setIsMenuOpen(false)}>
            <img src={mazbootaLogo} alt="Mazboota Logo" className="h-8 w-auto" />
          </Link>

          <div className="flex items-center gap-3 md:gap-8">
            <div className="hidden md:flex items-center gap-8">
              {links.map(([to, label]) => (
                <Link key={to} to={to} className="text-gray-700 hover:text-primary transition-colors">
                  {label}
                </Link>
              ))}
            </div>

            <LanguageToggleSimple />

            <Button asChild variant="outline" size="sm" className="relative h-10">
              <Link to="/cart" aria-label={t('nav.cart')}>
                <ShoppingCart className="h-5 w-5" />
                <span className="hidden md:inline">{t('nav.cart')}</span>
                {getTotalItems() > 0 && (
                  <span className="absolute -top-2 -end-2 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                    {getTotalItems()}
                  </span>
                )}
              </Link>
            </Button>

            <button
              type="button"
              onClick={toggleMenu}
              className="md:hidden h-10 w-10 flex items-center justify-center rounded-md text-gray-700"
              aria-label={t('nav.menu')}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-2">
            {links.map(([to, label]) => (
              <Link
                key={to}
                to={to}
                onClick={() => setIsMenuOpen(false)}
                className="block py-3 text-gray-700 hover:text-primary"
              >
                {label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

