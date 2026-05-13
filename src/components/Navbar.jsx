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

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Desktop Navigation */}
        <div className="hidden md:flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <img 
              src={mazbootaLogo} 
              alt="Mazboota Logo" 
              className="h-8 w-auto"
            />
          </Link>

          {/* Desktop Menu Items */}
          <div className="flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-primary transition-colors">
              {t('nav.home')}
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-primary transition-colors">
              {t('nav.about')}
            </Link>
            <Link to="/products" className="text-gray-700 hover:text-primary transition-colors">
              {t('nav.products')}
            </Link>
            <LanguageToggleSimple />
            <Link to="/cart" className="relative">
              <Button variant="outline" size="sm" className="flex items-center space-x-2">
                <ShoppingCart className="h-4 w-4" />
                <span>{t('nav.cart')}</span>
                {getTotalItems() > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {getTotalItems()}
                  </span>
                )}
              </Button>
            </Link>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          {/* Logo Row */}
          <div className="flex justify-center h-16 items-center">
            <Link to="/" className="flex items-center space-x-2">
              <img 
                src={mazbootaLogo} 
                alt="Mazboota Logo" 
                className="h-8 w-auto"
              />
            </Link>
          </div>

          {/* Navigation Row */}
          <div className="border-t border-gray-200">
            <div className="flex flex-wrap justify-center items-center gap-4 py-3">
              <Link to="/" className="text-gray-700 hover:text-primary transition-colors text-sm">
                {t('nav.home')}
              </Link>
              <Link to="/about" className="text-gray-700 hover:text-primary transition-colors text-sm">
                {t('nav.about')}
              </Link>
              <Link to="/products" className="text-gray-700 hover:text-primary transition-colors text-sm">
                {t('nav.products')}
              </Link>
              
              <div className="h-5 border-l border-gray-300"></div>
              
              <LanguageToggleSimple />
              
              <div className="h-5 border-l border-gray-300"></div>
              
              <Link to="/cart" className="relative">
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <ShoppingCart className="h-4 w-4" />
                  <span className="text-xs">{t('nav.cart')}</span>
                  {getTotalItems() > 0 && (
                    <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                      {getTotalItems()}
                    </span>
                  )}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

