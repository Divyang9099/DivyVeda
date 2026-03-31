'use client';

import Link from 'next/link';
import { ShoppingCart, Menu, X, PhoneCall } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Product', href: '/product' },
  { name: 'Story', href: '/about' },
  { name: 'Ingredients', href: '/ingredients' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] w-full ${
        isScrolled
          ? 'top-4 px-4 md:px-8'
          : 'top-0 px-4 md:px-10 py-4 bg-transparent'
      }`}
    >
      <nav
        className={`mx-auto flex items-center justify-between transition-all duration-500 ${
          isScrolled
            ? 'max-w-6xl bg-white/95 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-white/20 rounded-[2rem] px-6 py-3'
            : 'max-w-7xl px-0'
        }`}
      >
        {/* Standard Logo Container */}
        <Link href="/" className="flex flex-col items-start leading-tight relative overflow-visible group nav-logo-container">
          <div className="flex flex-col items-start nav-logo opacity-100 transition-opacity duration-300" id="nav-logo-target" suppressHydrationWarning>
            <span className={`text-2xl md:text-3xl font-heading font-black tracking-tighter transition-colors duration-300 ${isScrolled ? 'text-forest' : 'text-white'}`}>
              DIVY<span className="font-medium italic">VEDA</span>
            </span>
            <span className={`text-[10px] md:text-[11px] uppercase font-bold tracking-[0.2em] -mt-1 transition-colors duration-300 ${isScrolled ? 'text-gold' : 'text-gold/90'}`}>
              Ayurvedic Wisdom
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-10">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`text-sm font-bold transition-colors duration-300 ${
                isScrolled ? 'text-charcoal/80 hover:text-gold' : 'text-white/80 hover:text-white'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Desktop Helper Icons */}
        <div className="hidden lg:flex items-center space-x-6">
          <Link href="/cart" className={`relative transition-colors duration-300 ${isScrolled ? 'text-charcoal hover:text-gold' : 'text-white hover:text-gold'}`}>
            <ShoppingCart size={22} />
            <span className="absolute -top-2 -right-2 bg-gold text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-sm">
              0
            </span>
          </Link>
          <Link
            href="/product"
            className={`px-7 py-2.5 rounded-full font-bold text-sm transition-all duration-300 shadow-lg ${
              isScrolled 
                ? 'bg-forest text-white hover:bg-gold hover:shadow-gold/20' 
                : 'bg-white text-forest hover:bg-gold hover:text-white hover:shadow-gold/20'
            }`}
          >
            Buy Now
          </Link>
        </div>

        {/* Mobile menu button and cart */}
        <div className="flex lg:hidden items-center space-x-5">
          <Link href="/cart" className={`relative transition-colors ${isScrolled ? 'text-charcoal hover:text-gold' : 'text-white hover:text-gold'}`}>
            <ShoppingCart size={22} />
            <span className="absolute -top-2 -right-2 bg-gold text-white text-[10px] w-[18px] h-[18px] rounded-full flex items-center justify-center font-bold">
              0
            </span>
          </Link>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`p-1 focus:outline-none transition-colors ${isScrolled ? 'text-charcoal hover:text-gold' : 'text-white hover:text-gold'}`}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-cream mt-4 overflow-hidden rounded-2xl shadow-xl"
          >
            <div className="flex flex-col p-6 space-y-6">
              {navigation.map((item) => (
                <Link 
                  key={item.name} 
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-lg font-bold text-charcoal hover:text-gold transition-colors"
                >
                  {item.name}
                </Link>
              ))}
              <div className="h-[1px] bg-sand"></div>
              <Link 
                href="/product"
                className="w-full text-center py-4 bg-forest text-white rounded-xl font-bold text-lg hover:bg-gold transition-all shadow-lg"
              >
                Order Now
              </Link>
              <a 
                href="https://wa.me/91XXXXXXXXXX" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center justify-center space-x-2 text-sage font-bold"
              >
                <PhoneCall size={20} />
                <span>WhatsApp Consultation</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
