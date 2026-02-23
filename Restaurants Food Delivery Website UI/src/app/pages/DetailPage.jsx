import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { Star, Clock, Info, Search, Heart, Share2, MapPin, ShoppingBag, ArrowRight, Minus, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { restaurants, menuItems } from '../data/mockData';
import { FoodItem } from '../components/FoodItem';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useCart } from '../context/CartContext';

export const DetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cart, addToCart, removeFromCart, cartCount, cartTotal } = useCart();

  const restaurantId = parseInt(id || '1');
  const restaurant = restaurants.find(r => r.id === restaurantId) || restaurants[0];
  const restaurantItems = menuItems.filter(m => m.restaurantId === restaurantId);
  const items = restaurantItems.length > 0 ? restaurantItems : menuItems.filter(m => m.restaurantId === 1);

  const [activeCategory, setActiveCategory] = useState('All');
  const [searchMenu, setSearchMenu] = useState('');
  const categoriesList = ['All', 'Starters', 'Main Course', 'Desserts', 'Beverages'];

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(searchMenu.toLowerCase()) ||
    item.description.toLowerCase().includes(searchMenu.toLowerCase())
  );

  return (
    <div className="bg-white min-h-screen">
      {/* Restaurant Header */}
      <div className="relative h-[350px] overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0"
        >
          <ImageWithFallback
            src={restaurant.image}
            className="w-full h-full object-cover brightness-[0.6]"
            alt={restaurant.name}
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

        <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex justify-between items-end"
          >
            <div>
              {restaurant.discount && (
                <motion.span
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="inline-block bg-[#E53935] text-white text-sm font-bold px-3 py-1 rounded-lg mb-3"
                >
                  {restaurant.discount}
                </motion.span>
              )}
              <h1 className="text-4xl md:text-5xl font-bold mb-3">{restaurant.name}</h1>
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <p className="opacity-90">{restaurant.cuisine}</p>
                <span className="opacity-30">|</span>
                <div className="flex items-center">
                  <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                  <span className="font-bold">{restaurant.rating}</span>
                  <span className="ml-1 opacity-70">({restaurant.reviews}+ ratings)</span>
                </div>
                <span className="opacity-30">|</span>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1.5" />
                  <span>{restaurant.deliveryTime}</span>
                </div>
                <span className="opacity-30">|</span>
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-1.5" />
                  <span>1.2 km away</span>
                </div>
              </div>
            </div>
            <div className="flex space-x-3">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="bg-white/20 backdrop-blur-md p-3 rounded-xl hover:bg-white/30 transition-all border border-white/10"
              >
                <Heart className="w-6 h-6" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="bg-white/20 backdrop-blur-md p-3 rounded-xl hover:bg-white/30 transition-all border border-white/10"
              >
                <Share2 className="w-6 h-6" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col lg:flex-row gap-12">
        {/* Menu Section */}
        <div className="flex-1">
          {/* Menu Search and Filter */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6 border-b border-gray-100 pb-6"
          >
            <div className="flex space-x-2 overflow-x-auto w-full md:w-auto no-scrollbar">
              {categoriesList.map((cat) => (
                <motion.button
                  key={cat}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                    activeCategory === cat
                      ? 'bg-[#E53935] text-white shadow-lg shadow-red-200'
                      : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </motion.button>
              ))}
            </div>
            <div className="relative w-full md:w-72">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search in menu..."
                value={searchMenu}
                onChange={(e) => setSearchMenu(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 pl-12 pr-4 focus:outline-none focus:border-[#E53935] focus:ring-2 focus:ring-red-50 transition-all"
              />
            </div>
          </motion.div>

          <div className="space-y-6">
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-2xl font-bold text-[#121212] mb-6"
            >
              Menu Items
              <span className="text-sm font-normal text-gray-400 ml-2">({filteredItems.length} items)</span>
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredItems.map((item, idx) => (
                <FoodItem
                  key={item.id}
                  item={item}
                  quantity={cart[item.id] || 0}
                  onAdd={() => addToCart(item.id)}
                  onRemove={() => removeFromCart(item.id)}
                  index={idx}
                />
              ))}
            </div>

            {filteredItems.length === 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
                <p className="text-gray-400">No items match your search.</p>
              </motion.div>
            )}
          </div>
        </div>

        {/* Sidebar Cart */}
        <aside className="w-full lg:w-[400px]">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="sticky top-28 bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden"
          >
            <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
              <h3 className="text-xl font-bold flex justify-between items-center">
                <span className="flex items-center">
                  <ShoppingBag className="w-5 h-5 mr-2 text-[#E53935]" />
                  Your Order
                </span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    className="text-sm bg-[#E53935] text-white px-3 py-1 rounded-full"
                  >
                    {cartCount} items
                  </motion.span>
                </AnimatePresence>
              </h3>
            </div>

            <div className="p-6 max-h-[400px] overflow-y-auto">
              <AnimatePresence mode="popLayout">
                {cartCount === 0 ? (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-10"
                  >
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4"
                    >
                      <ShoppingBag className="text-gray-300 w-8 h-8" />
                    </motion.div>
                    <p className="text-gray-500 font-medium">Your cart is empty.</p>
                    <p className="text-sm text-gray-400 mt-2">Add items to start your order.</p>
                  </motion.div>
                ) : (
                  <div className="space-y-4">
                    {Object.entries(cart).map(([itemId, qty]) => {
                      const item = items.find(m => m.id === parseInt(itemId));
                      if (!item) return null;
                      return (
                        <motion.div
                          key={itemId}
                          layout
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20, height: 0 }}
                          className="flex justify-between items-center p-3 bg-gray-50 rounded-xl"
                        >
                          <div className="flex-1 mr-3">
                            <h4 className="font-bold text-[#121212] text-sm">{item.name}</h4>
                            <p className="text-gray-400 text-xs">${item.price.toFixed(2)} each</p>
                          </div>
                          <div className="flex items-center space-x-2 bg-white px-2 py-1 rounded-lg border border-gray-200">
                            <button onClick={() => removeFromCart(item.id)} className="text-gray-500 hover:text-[#E53935] p-0.5">
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <motion.span key={qty} initial={{ scale: 1.3 }} animate={{ scale: 1 }} className="font-bold text-sm w-4 text-center">
                              {qty}
                            </motion.span>
                            <button onClick={() => addToCart(item.id)} className="text-[#E53935] p-0.5">
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <div className="w-16 text-right font-bold text-sm">
                            ${(item.price * qty).toFixed(2)}
                          </div>
                        </motion.div>
                      );
                    })}

                    <div className="pt-4 border-t border-gray-100 space-y-2 mt-4">
                      <div className="flex justify-between text-gray-500 text-sm">
                        <span>Subtotal</span>
                        <span>${cartTotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-gray-500 text-sm">
                        <span>Delivery Fee</span>
                        <span className="text-green-600 font-bold">FREE</span>
                      </div>
                      <div className="flex justify-between text-gray-500 text-sm">
                        <span>Service Fee</span>
                        <span>$2.00</span>
                      </div>
                      <div className="flex justify-between text-[#121212] text-lg font-bold pt-3 border-t border-dashed border-gray-200">
                        <span>Total</span>
                        <motion.span
                          key={cartTotal}
                          initial={{ scale: 1.2 }}
                          animate={{ scale: 1 }}
                          className="text-[#E53935]"
                        >
                          ${(cartTotal + 2).toFixed(2)}
                        </motion.span>
                      </div>
                    </div>
                  </div>
                )}
              </AnimatePresence>
            </div>

            <div className="p-6 bg-gray-50/50">
              <motion.button
                whileHover={cartCount > 0 ? { scale: 1.02 } : {}}
                whileTap={cartCount > 0 ? { scale: 0.98 } : {}}
                disabled={cartCount === 0}
                onClick={() => navigate('/cart')}
                className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center space-x-3 transition-all ${
                  cartCount === 0
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-[#E53935] text-white hover:bg-[#D32F2F] shadow-lg shadow-red-200'
                }`}
              >
                <span>Checkout</span>
                <span className="w-px h-6 bg-white/20"></span>
                <span>${(cartTotal + 2).toFixed(2)}</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>
        </aside>
      </div>
    </div>
  );
};
