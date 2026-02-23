import React from 'react';
import { Plus, Minus, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export const FoodItem = ({ item, quantity, onAdd, onRemove, index = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 25 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.08, type: 'spring', stiffness: 100 }}
    whileHover={{ scale: 1.02, y: -4, boxShadow: '0 20px 40px rgba(0,0,0,0.08)' }}
    className="relative bg-white p-4 rounded-2xl flex gap-5 hover:shadow-xl transition-all duration-300 border border-gray-100 group overflow-hidden shine-sweep"
  >
    <div className="relative w-32 h-32 flex-shrink-0">
      <ImageWithFallback src={item.image} alt={item.name} className="w-full h-full object-cover rounded-xl" />
      <div className="absolute top-2 left-2">
        <div className={`w-4 h-4 border-2 p-0.5 rounded-sm ${item.isVeg ? 'border-green-600' : 'border-red-600'}`}>
          <div className={`w-full h-full rounded-full ${item.isVeg ? 'bg-green-600' : 'bg-red-600'}`}></div>
        </div>
      </div>
      <div className="absolute inset-0 bg-black/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
    <div className="flex-1 py-1">
      <div className="flex justify-between items-start">
        <h4 className="text-lg font-bold text-[#121212] mb-1">{item.name}</h4>
        <motion.button whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }} className="text-gray-300 hover:text-[#E53935] transition-colors">
          <Heart className="w-5 h-5" />
        </motion.button>
      </div>
      <p className="text-gray-500 text-sm line-clamp-2 mb-3 leading-relaxed">{item.description}</p>
      <div className="flex justify-between items-end">
        <span className="text-xl font-bold text-[#121212]">${item.price.toFixed(2)}</span>
        <AnimatePresence mode="wait">
          {quantity === 0 ? (
            <motion.button
              key="add"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={onAdd}
              whileHover={{ scale: 1.08, boxShadow: '0 8px 20px rgba(229, 57, 53, 0.3)' }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              className="flex items-center space-x-2 bg-white border-2 border-[#E53935] text-[#E53935] px-5 py-2 rounded-xl font-bold hover:bg-red-50 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </motion.button>
          ) : (
            <motion.div
              key="counter"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="flex items-center space-x-4 bg-[#E53935] text-white px-3 py-2 rounded-xl shadow-xl shadow-red-200"
            >
              <motion.button whileTap={{ scale: 0.8 }} onClick={onRemove} className="hover:scale-110 transition-transform"><Minus className="w-4 h-4" /></motion.button>
              <motion.span key={quantity} initial={{ scale: 1.5 }} animate={{ scale: 1 }} className="font-bold w-4 text-center">{quantity}</motion.span>
              <motion.button whileTap={{ scale: 0.8 }} onClick={onAdd} className="hover:scale-110 transition-transform"><Plus className="w-4 h-4" /></motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  </motion.div>
);
