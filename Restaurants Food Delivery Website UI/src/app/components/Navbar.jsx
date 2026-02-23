import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Search, MapPin, ShoppingCart, User, Menu, X, Home, UtensilsCrossed, LayoutDashboard } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';

export const Navbar = () => {
  const { cartCount } = useCart();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/restaurants', label: 'Restaurants', icon: UtensilsCrossed },
    { to: '/dashboard', label: 'My Orders', icon: LayoutDashboard },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-xl shadow-lg shadow-black/5 border-b border-gray-100' : 'bg-white border-b border-gray-100'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link to="/" className="flex items-center group">
              <motion.div
                whileHover={{ rotate: [0, -12, 12, 0], scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="relative bg-[#E53935] p-2.5 rounded-xl mr-2.5 shadow-lg shadow-red-200/50 overflow-hidden"
              >
                <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-white/20" />
                <span className="relative z-10 text-white font-bold text-xl">F</span>
              </motion.div>
              <span className="text-2xl font-bold tracking-tight text-[#121212] group-hover:text-[#E53935] transition-colors">Food<span className="text-[#E53935]">Swift</span></span>
            </Link>

            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <Link key={link.to} to={link.to} className={`relative px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${location.pathname === link.to ? 'text-[#E53935] bg-red-50' : 'text-gray-600 hover:text-[#121212] hover:bg-gray-50'}`}>
                  {link.label}
                  {location.pathname === link.to && <motion.div layoutId="activeNav" className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#E53935] rounded-full" />}
                </Link>
              ))}
            </div>

            <div className="hidden md:flex flex-1 max-w-md mx-8 lg:mx-4">
              <div className="flex w-full items-center bg-gray-50 border border-gray-200 rounded-2xl px-4 py-2.5 hover:border-[#E53935]/30 focus-within:border-[#E53935] focus-within:ring-2 focus-within:ring-red-50 transition-all duration-200">
                <MapPin className="w-4 h-4 mr-2 text-[#E53935] flex-shrink-0" />
                <span className="text-xs font-medium text-gray-500 border-r border-gray-200 pr-3 mr-3 whitespace-nowrap">NYC</span>
                <Search className="w-4 h-4 text-gray-400 mr-2 flex-shrink-0" />
                <input type="text" placeholder="Search restaurants or dishes..." className="bg-transparent border-none focus:outline-none w-full text-sm text-gray-700" />
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Link to="/cart" className="relative p-2.5 text-gray-700 hover:bg-red-50 hover:text-[#E53935] rounded-xl transition-all duration-200 group">
                <motion.span className="block" whileHover={{ rotate: [0, -15, 15, 0], scale: 1.15 }} transition={{ duration: 0.4 }}>
                  <ShoppingCart className="w-5 h-5" />
                </motion.span>
                <AnimatePresence>
                  {cartCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-0.5 -right-0.5 bg-[#E53935] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white shadow-lg animate-scale-pulse"
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>

              <Link to="/dashboard" className="hidden sm:flex items-center space-x-2 text-gray-700 hover:text-[#E53935] transition-colors border-l border-gray-200 pl-3 ml-1">
                <div className="w-9 h-9 bg-gradient-to-br from-red-100 to-red-50 rounded-full flex items-center justify-center border border-red-100">
                  <User className="w-4 h-4 text-[#E53935]" />
                </div>
                <span className="hidden lg:block font-semibold text-sm">Account</span>
              </Link>

              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-xl transition-colors">
                <AnimatePresence mode="wait">
                  {mobileMenuOpen ? <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}><X className="w-6 h-6" /></motion.div> : <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}><Menu className="w-6 h-6" /></motion.div>}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }} className="fixed top-20 left-0 right-0 z-40 bg-white border-b border-gray-200 shadow-xl overflow-hidden md:hidden">
            <div className="p-4 space-y-2">
              <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 mb-4">
                <Search className="w-4 h-4 text-gray-400 mr-2" />
                <input type="text" placeholder="Search restaurants..." className="bg-transparent border-none focus:outline-none w-full text-sm" />
              </div>
              {navLinks.map((link, idx) => (
                <motion.div key={link.to} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.1 }}>
                  <Link to={link.to} className={`flex items-center space-x-3 p-4 rounded-xl transition-all ${location.pathname === link.to ? 'bg-red-50 text-[#E53935]' : 'text-gray-700 hover:bg-gray-50'}`}>
                    <link.icon className="w-5 h-5" />
                    <span className="font-semibold">{link.label}</span>
                  </Link>
                </motion.div>
              ))}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
                <Link to="/cart" className="flex items-center justify-between p-4 rounded-xl text-gray-700 hover:bg-gray-50 transition-all">
                  <div className="flex items-center space-x-3">
                    <ShoppingCart className="w-5 h-5" />
                    <span className="font-semibold">Cart</span>
                  </div>
                  {cartCount > 0 && <span className="bg-[#E53935] text-white text-xs font-bold px-2.5 py-1 rounded-full">{cartCount}</span>}
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
