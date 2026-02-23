import React from 'react';
import { Link } from 'react-router';
import { Facebook, Twitter, Instagram, Youtube, Phone, Mail, Apple, Play, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

const fadeInUp = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.2 } };

export const Footer = () => (
  <footer className="bg-[#121212] text-white pt-20 pb-8 relative overflow-hidden">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#E53935]/5 rounded-full blur-[120px]" />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <motion.div {...fadeInUp} transition={{ duration: 0.6 }} className="bg-gradient-to-r from-[#E53935] to-[#FF5252] rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 mb-16 -mt-32 shadow-2xl shadow-red-900/30">
        <div>
          <h3 className="text-2xl md:text-3xl font-bold mb-2">Get special discounts!</h3>
          <p className="text-white/80">Subscribe to our newsletter for exclusive offers.</p>
        </div>
        <div className="flex w-full md:w-auto">
          <input type="email" placeholder="Enter your email" className="bg-white/20 backdrop-blur-md border border-white/30 rounded-l-xl px-5 py-3.5 text-white placeholder-white/60 focus:outline-none focus:bg-white/30 transition-colors w-full md:w-72" />
          <button className="bg-white text-[#E53935] px-6 py-3.5 rounded-r-xl font-bold hover:bg-gray-100 transition-colors flex items-center whitespace-nowrap">Subscribe <ArrowRight className="w-4 h-4 ml-2" /></button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <motion.div {...fadeInUp} transition={{ duration: 0.6, delay: 0.1 }} className="space-y-6">
          <Link to="/" className="flex items-center">
            <div className="bg-[#E53935] p-2 rounded-xl mr-2"><span className="text-white font-bold text-xl">F</span></div>
            <span className="text-2xl font-bold tracking-tight text-white">Food<span className="text-[#E53935]">Swift</span></span>
          </Link>
          <p className="text-gray-400 leading-relaxed text-sm">Experience the finest dining from the comfort of your home.</p>
          <div className="flex space-x-3">
            {[Facebook, Twitter, Instagram, Youtube].map((Icon, idx) => (
              <motion.a key={idx} href="#" whileHover={{ scale: 1.15, y: -3 }} className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-[#E53935] transition-colors"><Icon className="w-4 h-4" /></motion.a>
            ))}
          </div>
        </motion.div>
        <motion.div {...fadeInUp} transition={{ duration: 0.6, delay: 0.2 }}>
          <h4 className="text-lg font-bold mb-6">Explore</h4>
          <ul className="space-y-3">
            {[{ label: 'All Restaurants', to: '/restaurants' }, { label: 'My Orders', to: '/dashboard' }, { label: 'Special Offers', to: '/restaurants' }, { label: 'Categories', to: '/restaurants' }].map((item) => (
              <li key={item.label}>
                <Link to={item.to} className="text-gray-400 hover:text-[#E53935] transition-colors text-sm flex items-center group">
                  <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>
        <motion.div {...fadeInUp} transition={{ duration: 0.6, delay: 0.3 }}>
          <h4 className="text-lg font-bold mb-6">Help & Support</h4>
          <ul className="space-y-3">
            {['Contact Us', 'FAQs', 'Terms of Service', 'Privacy Policy', 'Shipping Policy'].map((item) => (
              <li key={item}><a href="#" className="text-gray-400 hover:text-[#E53935] transition-colors text-sm flex items-center group"><ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />{item}</a></li>
            ))}
          </ul>
        </motion.div>
        <motion.div {...fadeInUp} transition={{ duration: 0.6, delay: 0.4 }} className="space-y-8">
          <div>
            <h4 className="text-lg font-bold mb-6">Get Our App</h4>
            <div className="flex flex-col space-y-3">
              <motion.button whileHover={{ scale: 1.03 }} className="flex items-center space-x-3 bg-white/10 px-5 py-3 rounded-xl hover:bg-white/20 transition-colors border border-white/5">
                <Apple className="w-6 h-6" />
                <div className="text-left leading-none"><p className="text-[10px] text-gray-400">Download on the</p><p className="text-sm font-bold">App Store</p></div>
              </motion.button>
              <motion.button whileHover={{ scale: 1.03 }} className="flex items-center space-x-3 bg-white/10 px-5 py-3 rounded-xl hover:bg-white/20 transition-colors border border-white/5">
                <Play className="w-6 h-6" />
                <div className="text-left leading-none"><p className="text-[10px] text-gray-400">Get it on</p><p className="text-sm font-bold">Google Play</p></div>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div {...fadeInUp} transition={{ duration: 0.6, delay: 0.5 }} className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
        <p>&copy; 2026 FoodSwift Inc. All rights reserved.</p>
        <div className="flex items-center space-x-8 mt-4 md:mt-0">
          <span className="flex items-center"><Phone className="w-4 h-4 mr-2" /> +1 (555) 000-0000</span>
          <span className="flex items-center"><Mail className="w-4 h-4 mr-2" /> support@foodswift.com</span>
        </div>
      </motion.div>
    </div>
  </footer>
);
