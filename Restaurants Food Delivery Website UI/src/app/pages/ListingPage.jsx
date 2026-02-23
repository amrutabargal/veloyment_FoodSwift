import React, { useState } from 'react';
import { Filter, ChevronDown, Star, Clock, X, Search, SlidersHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { restaurants, categories } from '../data/mockData';
import { RestaurantCard } from '../components/RestaurantCard';

export const ListingPage = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeTab, setActiveTab] = useState('Delivery');
  const [showFilters, setShowFilters] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const allRestaurants = [
    ...restaurants,
    ...restaurants.map(r => ({
      ...r,
      id: r.id + 10,
      name: r.name + ' Express',
    })),
  ];

  const filteredRestaurants = allRestaurants.filter(r =>
    r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Page Header with parallax */}
      <div className="bg-[#121212] text-white py-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#E53935]/10 to-transparent" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
        >
          <h1 className="text-4xl font-bold mb-3">Explore Restaurants</h1>
          <p className="text-gray-400">
            {filteredRestaurants.length} restaurants near you
          </p>

          {/* Search bar */}
          <div className="mt-6 max-w-2xl">
            <div className="flex items-center bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-5 py-3.5">
              <Search className="w-5 h-5 text-gray-400 mr-3" />
              <input
                type="text"
                placeholder="Search restaurants, cuisines, or dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent focus:outline-none text-white placeholder-gray-400"
              />
              {searchQuery && (
                <motion.button
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  onClick={() => setSearchQuery('')}
                  className="text-gray-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter bar */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4"
        >
          {/* Category filters */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 w-full md:w-auto no-scrollbar">
            {['All', ...categories.map(c => c.name)].map((cat) => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                  activeFilter === cat
                    ? 'bg-[#E53935] text-white shadow-lg shadow-red-200'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-[#E53935] hover:text-[#E53935]'
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>

          <div className="flex items-center space-x-3">
            {/* Delivery/Pickup toggle */}
            <div className="flex bg-white p-1 rounded-xl border border-gray-200 shadow-sm">
              {['Delivery', 'Pickup'].map((tab) => (
                <button
                  key={tab}
                  className={`px-5 py-2 rounded-lg text-sm font-bold transition-all ${
                    activeTab === tab
                      ? 'bg-[#121212] text-white shadow-md'
                      : 'text-gray-500 hover:bg-gray-50'
                  }`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl border text-sm font-bold transition-all ${
                showFilters
                  ? 'bg-[#E53935] text-white border-[#E53935]'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-[#E53935]'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
            </motion.button>

            <button className="flex items-center space-x-2 bg-white px-4 py-2.5 rounded-xl border border-gray-200 text-gray-700 font-bold hover:border-[#E53935] transition-colors shadow-sm text-sm">
              <span>Sort by</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.aside
                initial={{ opacity: 0, width: 0, marginRight: 0 }}
                animate={{ opacity: 1, width: 256, marginRight: 0 }}
                exit={{ opacity: 0, width: 0, marginRight: 0 }}
                transition={{ duration: 0.3 }}
                className="hidden lg:block flex-shrink-0 overflow-hidden"
              >
                <div className="w-64 space-y-8 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm sticky top-28">
                  <div>
                    <h4 className="font-bold mb-4 flex justify-between text-sm">
                      Cuisine
                      <button className="text-xs text-[#E53935] font-bold hover:underline">Clear</button>
                    </h4>
                    <div className="space-y-3">
                      {['Italian', 'American', 'Chinese', 'Japanese', 'Mexican', 'Indian'].map((c, idx) => (
                        <motion.label
                          key={c}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className="flex items-center space-x-3 cursor-pointer group"
                        >
                          <input
                            type="checkbox"
                            className="w-4 h-4 rounded border-gray-300 text-[#E53935] focus:ring-[#E53935]"
                          />
                          <span className="text-gray-600 group-hover:text-[#121212] transition-colors text-sm">{c}</span>
                        </motion.label>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-gray-100 pt-6">
                    <h4 className="font-bold mb-4 text-sm">Rating</h4>
                    <div className="space-y-3">
                      {[4.5, 4.0, 3.5].map((r) => (
                        <label key={r} className="flex items-center space-x-3 cursor-pointer group">
                          <input
                            type="radio"
                            name="rating"
                            className="w-4 h-4 border-gray-300 text-[#E53935] focus:ring-[#E53935]"
                          />
                          <span className="text-gray-600 group-hover:text-[#121212] flex items-center text-sm">
                            {r}+ <Star className="w-3 h-3 ml-1 fill-current text-yellow-400" />
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-gray-100 pt-6">
                    <h4 className="font-bold mb-4 text-sm">Price Range</h4>
                    <div className="flex space-x-2">
                      {['$', '$$', '$$$', '$$$$'].map((p) => (
                        <motion.button
                          key={p}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex-1 py-2 rounded-lg border border-gray-200 text-sm font-bold text-gray-500 hover:border-[#E53935] hover:text-[#E53935] hover:bg-red-50 transition-all"
                        >
                          {p}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-gray-100 pt-6">
                    <h4 className="font-bold mb-4 text-sm">Delivery Time</h4>
                    <div className="space-y-3">
                      {['Under 30 min', '30-45 min', '45-60 min'].map((t) => (
                        <label key={t} className="flex items-center space-x-3 cursor-pointer group">
                          <input
                            type="radio"
                            name="deliveryTime"
                            className="w-4 h-4 border-gray-300 text-[#E53935] focus:ring-[#E53935]"
                          />
                          <span className="text-gray-600 group-hover:text-[#121212] flex items-center text-sm">
                            <Clock className="w-3 h-3 mr-1.5 text-gray-400" />
                            {t}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Restaurant Grid */}
          <div className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFilter + searchQuery}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredRestaurants.map((res, idx) => (
                  <RestaurantCard key={res.id} restaurant={res} index={idx} />
                ))}
              </motion.div>
            </AnimatePresence>

            {filteredRestaurants.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <p className="text-gray-400 text-lg">No restaurants found for "{searchQuery}"</p>
                <button onClick={() => setSearchQuery('')} className="text-[#E53935] font-bold mt-4 hover:underline">
                  Clear search
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
