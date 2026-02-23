import React from 'react';
import { useNavigate } from 'react-router';
import { Star, Clock, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export const RestaurantCard = ({ restaurant, index = 0 }) => {
  const navigate = useNavigate();
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay: index * 0.1, type: 'spring', stiffness: 80 }}
      whileHover={{ y: -12, scale: 1.02, transition: { duration: 0.3 } }}
      className="relative bg-white rounded-[24px] overflow-hidden shadow-md hover:shadow-2xl transition-all duration-400 border border-gray-100 group cursor-pointer shine-sweep"
      onClick={() => navigate(`/restaurant/${restaurant.id}`)}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Glow effect on hover */}
      <motion.div
        className="absolute inset-0 rounded-[24px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          boxShadow: 'inset 0 0 40px rgba(229, 57, 53, 0.08), 0 0 0 1px rgba(229, 57, 53, 0.1)',
        }}
      />
      <div className="relative h-56 w-full overflow-hidden">
        <ImageWithFallback
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-4 right-4">
          <motion.button
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.9 }}
            className="bg-white/95 backdrop-blur-sm p-2.5 rounded-full text-gray-400 hover:text-[#E53935] shadow-lg transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <Heart className="w-5 h-5" />
          </motion.button>
        </div>
        {restaurant.discount && (
          <motion.div
            initial={{ x: -100 }}
            animate={{ x: 0 }}
            transition={{ type: 'spring', stiffness: 120 }}
            className="absolute bottom-4 left-4 bg-[#E53935] text-white px-4 py-2 rounded-xl text-sm font-bold shadow-xl animate-scale-pulse"
          >
            {restaurant.discount}
          </motion.div>
        )}
        {!restaurant.isOpen && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-sm">
            <span className="text-white font-bold bg-black/40 px-4 py-2 rounded-full border border-white/20">Currently Closed</span>
          </div>
        )}
      </div>
      <div className="relative p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-[#121212] truncate flex-1 group-hover:text-[#E53935] transition-colors">{restaurant.name}</h3>
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="flex items-center bg-green-50 text-green-700 px-2 py-0.5 rounded-lg text-sm font-bold ml-2"
          >
            <Star className="w-3.5 h-3.5 fill-current mr-1 text-yellow-500" />
            {restaurant.rating}
          </motion.div>
        </div>
        <p className="text-gray-500 text-sm mb-4 truncate">{restaurant.cuisine}</p>
        <div className="flex items-center justify-between pt-4 border-t border-gray-100 text-gray-600 text-sm">
          <div className="flex items-center font-medium"><Clock className="w-4 h-4 mr-1.5 text-gray-400" />{restaurant.deliveryTime}</div>
          <div className="flex items-center font-medium">
            <span className="text-[#121212]">{restaurant.priceRange}</span>
            <span className="mx-2 text-gray-300">&bull;</span>
            <span className="text-gray-400">{restaurant.reviews}+ reviews</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const CategoryCard = ({ name, image, index = 0 }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.5 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.08, type: 'spring', stiffness: 120 }}
    whileHover={{ scale: 1.15, y: -8, transition: { duration: 0.2 } }}
    className="flex flex-col items-center group cursor-pointer"
  >
    <motion.div
      className="relative w-28 h-28 rounded-full overflow-hidden mb-3 border-2 border-transparent group-hover:border-[#E53935] transition-all duration-300 p-1 shadow-lg group-hover:shadow-xl group-hover:shadow-red-100"
      whileHover={{ rotate: [0, -5, 5, 0] }}
      transition={{ duration: 0.5 }}
    >
      <ImageWithFallback src={image} alt={name} className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform duration-500" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 rounded-full transition-opacity" />
    </motion.div>
    <motion.span
      className="text-sm font-bold text-[#121212] group-hover:text-[#E53935] transition-colors"
      whileHover={{ scale: 1.1 }}
    >
      {name}
    </motion.span>
  </motion.div>
);
