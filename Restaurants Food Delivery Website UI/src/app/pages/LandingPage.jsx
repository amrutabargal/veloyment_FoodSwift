import React from 'react';
import { useNavigate } from 'react-router';
import { Search, MapPin, ArrowRight, Clock, Award, Star, Sparkles, Truck, Shield, Flame } from 'lucide-react';
import { motion } from 'motion/react';
import { categories, restaurants } from '../data/mockData';
import { CategoryCard, RestaurantCard } from '../components/RestaurantCard';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
};

export const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[650px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.div
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="w-full h-full"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1659354218902-b9e12df1c828?q=80&w=1920"
              alt="Hero Background"
              className="w-full h-full object-cover brightness-[0.35]"
            />
          </motion.div>
          {/* Animated gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-[#E53935]/5 via-transparent to-transparent opacity-60"
            animate={{ opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white via-white/95 to-transparent" />
          {/* Floating decorative orbs */}
          <motion.div className="absolute top-1/4 right-1/4 w-40 h-40 bg-[#E53935]/15 rounded-full blur-3xl" animate={{ scale: [1, 1.4, 1], opacity: [0.2, 0.5, 0.2] }} transition={{ duration: 4, repeat: Infinity }} />
          <motion.div className="absolute bottom-1/3 left-1/4 w-28 h-28 bg-amber-400/10 rounded-full blur-2xl" animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 5, repeat: Infinity, delay: 1 }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="max-w-3xl"
          >
            <motion.span
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="inline-flex items-center bg-[#E53935]/20 backdrop-blur-md text-[#FF8A80] px-4 py-2 rounded-full text-sm font-bold mb-6 tracking-wide border border-[#FF8A80]/30 uppercase shadow-lg"
            >
              <motion.span animate={{ rotate: [0, 15, -15, 0] }} transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}>
                <Sparkles className="w-4 h-4 mr-2" />
              </motion.span>
              Premium Food Delivery
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="text-5xl md:text-7xl font-bold text-white mb-6 leading-[1.1]"
            >
              Savor the Best <br />
              <span className="text-[#E53935] relative">
                Flavors
                <motion.svg
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ delay: 1.2, duration: 0.8 }}
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 200 10"
                  fill="none"
                >
                  <motion.path
                    d="M0 8 Q50 0 100 5 T200 3"
                    stroke="#E53935"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 1.2, duration: 0.8 }}
                  />
                </motion.svg>
              </span>{' '}
              in Town
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.7 }}
              className="text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl"
            >
              From gourmet kitchens to local favorites, we bring your cravings to life with lightning-fast delivery and real-time tracking.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-3 p-2 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20"
            >
              <div className="flex-1 flex items-center bg-white rounded-2xl px-4 py-4">
                <MapPin className="text-[#E53935] w-6 h-6 mr-3 flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Enter your delivery location"
                  className="w-full bg-transparent focus:outline-none text-gray-800 font-medium"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(229, 57, 53, 0.4)' }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/restaurants')}
                className="relative overflow-hidden bg-[#E53935] text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-[#D32F2F] transition-all flex items-center justify-center group shadow-xl shadow-red-500/40 animate-glow-pulse"
              >
                <span className="absolute inset-0 animate-shimmer rounded-2xl" />
                <span className="relative z-10 flex items-center">
                  Find Food
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </span>
              </motion.button>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="flex items-center space-x-8 mt-8"
            >
              {[
                { label: 'Restaurants', value: '500+', icon: '🍽️' },
                { label: 'Happy Customers', value: '50K+', icon: '❤️' },
                { label: 'Fast Delivery', value: '30 min', icon: '⚡' },
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 + idx * 0.15, duration: 0.5 }}
                  whileHover={{ scale: 1.1, y: -3 }}
                  className="text-white/80 cursor-default"
                >
                  <p className="text-2xl font-bold text-white flex items-center gap-2">
                    <span className="text-xl">{stat.icon}</span>
                    {stat.value}
                  </p>
                  <p className="text-xs text-gray-400">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Floating food images */}
        <motion.div
          initial={{ opacity: 0, x: 100, rotate: 10 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ delay: 1, duration: 1, type: 'spring', stiffness: 60 }}
          className="absolute right-10 bottom-40 hidden xl:block"
        >
          <motion.div
            animate={{ y: [0, -20, 0], rotate: [0, 3, -2, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
            className="w-64 h-64 rounded-full overflow-hidden shadow-2xl border-4 border-white/30 animate-float"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1743615357582-375c0400064d?q=80&w=400"
              className="w-full h-full object-cover"
              alt="Floating food"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Trusted By / Features Strip */}
      <section className="py-10 bg-gradient-to-r from-gray-50 via-white to-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Truck, label: 'Free Delivery', desc: 'On orders above $20' },
              { icon: Clock, label: 'Lightning Fast', desc: '30 min avg delivery' },
              { icon: Shield, label: '100% Safe', desc: 'Contactless delivery' },
              { icon: Star, label: 'Best Quality', desc: 'Top-rated restaurants' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.12, duration: 0.5, type: 'spring', stiffness: 100 }}
                whileHover={{ y: -6, scale: 1.03 }}
                className="flex items-center space-x-4 p-5 bg-white rounded-2xl shadow-sm hover:shadow-lg border border-gray-100 hover:border-red-100 transition-all duration-300 cursor-default shine-sweep"
              >
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="w-14 h-14 bg-gradient-to-br from-red-50 to-red-100 rounded-2xl flex items-center justify-center flex-shrink-0"
                >
                  <item.icon className="w-7 h-7 text-[#E53935]" />
                </motion.div>
                <div>
                  <p className="font-bold text-[#121212] text-sm">{item.label}</p>
                  <p className="text-gray-400 text-xs">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeInUp} transition={{ duration: 0.6 }} className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-[#121212] mb-2">Popular Categories</h2>
            <p className="text-gray-500">Explore your favorite cuisines</p>
          </div>
          <motion.button
            whileHover={{ x: 5 }}
            onClick={() => navigate('/restaurants')}
            className="text-[#E53935] font-bold flex items-center hover:underline"
          >
            View All <ArrowRight className="ml-1 w-4 h-4" />
          </motion.button>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8">
          {categories.map((cat, idx) => (
            <CategoryCard key={cat.id} name={cat.name} image={cat.image} index={idx} />
          ))}
        </div>
      </section>

      {/* Special Offers */}
      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          {...fadeInUp}
          transition={{ duration: 0.7 }}
          className="bg-gradient-to-r from-[#121212] to-[#2a2a2a] rounded-[40px] p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#E53935]/10 rounded-full -mr-48 -mt-48 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#E53935]/5 rounded-full -ml-32 -mb-32 blur-3xl"></div>

          <div className="flex-1 relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 bg-[#E53935] text-white px-4 py-2 rounded-full text-sm font-bold mb-6 animate-scale-pulse"
              >
                <Flame className="w-4 h-4" />
                HOT DEAL
              </motion.div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Unlock Exclusive <br />
                <motion.span
                  className="text-[#E53935] inline-block"
                  whileHover={{ scale: 1.05 }}
                >
                  50% OFF
                </motion.span>
                {' '}on your first order
              </h2>
              <p className="text-gray-400 text-lg mb-8 max-w-md">
                Use code{' '}
                <span className="text-white font-mono bg-white/10 px-3 py-1 rounded border border-white/10">
                  WELCOME50
                </span>
              </p>
              <motion.button
                whileHover={{ scale: 1.08, boxShadow: '0 25px 50px rgba(0,0,0,0.3)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/restaurants')}
                className="relative overflow-hidden bg-white text-[#121212] px-10 py-4 rounded-2xl font-bold text-lg hover:bg-gray-50 transition-all shadow-2xl shine-sweep"
              >
                <span className="relative z-10">Claim Offer Now</span>
              </motion.button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 3 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex-1 relative w-full h-64 md:h-80"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1740727665746-cfe80ababc23?q=80&w=800"
              className="rounded-3xl shadow-2xl hover:rotate-0 transition-transform duration-500 w-full h-full object-cover"
              alt="Offer"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Restaurants */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} transition={{ duration: 0.6 }} className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-[#121212] mb-2">Featured Restaurants</h2>
              <p className="text-gray-500">Top picks for you this week</p>
            </div>
            <motion.button
              whileHover={{ x: 5 }}
              onClick={() => navigate('/restaurants')}
              className="text-[#E53935] font-bold flex items-center hover:underline"
            >
              See All <ArrowRight className="ml-1 w-4 h-4" />
            </motion.button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {restaurants.map((res, idx) => (
              <RestaurantCard key={res.id} restaurant={res} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeInUp} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-3xl font-bold text-[#121212] mb-4">Simple 3-Step Process</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Getting your favorite food delivered has never been easier.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connection line */}
          <div className="hidden md:block absolute top-24 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-transparent via-red-200 to-transparent" />

          {[
            { icon: MapPin, title: 'Set Location', desc: 'Enter your delivery address to see available restaurants.', color: 'bg-red-50' },
            { icon: Award, title: 'Choose Food', desc: 'Browse through thousands of menus and pick your favorite dish.', color: 'bg-orange-50' },
            { icon: Clock, title: 'Fast Delivery', desc: 'Track your order in real-time and enjoy fresh food in minutes.', color: 'bg-green-50' },
          ].map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className="text-center space-y-4 relative"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
                className={`w-20 h-20 ${step.color} text-[#E53935] rounded-[30px] flex items-center justify-center mx-auto mb-6 shadow-lg`}
              >
                <step.icon className="w-10 h-10" />
              </motion.div>
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-8 bg-[#E53935] text-white rounded-full flex items-center justify-center text-sm font-bold shadow-lg">
                {idx + 1}
              </div>
              <h3 className="text-xl font-bold text-[#121212]">{step.title}</h3>
              <p className="text-gray-500 leading-relaxed max-w-xs mx-auto">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20 bg-[#121212] text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#E53935]/5 rounded-full -ml-48 -mt-48 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#E53935]/5 rounded-full -mr-48 -mb-48 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div {...fadeInUp} transition={{ duration: 0.6 }} className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">What Our Customers Say</h2>
            <div className="flex justify-center items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                </motion.div>
              ))}
              <span className="ml-2 text-gray-400 font-medium">4.9/5 based on 10k+ reviews</span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Alex Johnson', role: 'Food Enthusiast', review: 'The delivery speed is incredible! I ordered a pizza and it arrived hot and fresh within 20 minutes. The UI is so clean and easy to use.' },
              { name: 'Sarah Williams', role: 'Regular Customer', review: 'Love the variety of restaurants available. The real-time tracking feature gives me peace of mind every time I order.' },
              { name: 'Mike Chen', role: 'Tech Blogger', review: 'Best food delivery app I\'ve used! The interface is beautiful and the food quality from partner restaurants is consistently excellent.' },
            ].map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                whileHover={{ y: -8, scale: 1.02, boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}
                className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 hover:border-[#E53935]/30 transition-all duration-300 cursor-default"
              >
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 rounded-full overflow-hidden mr-4 ring-2 ring-[#E53935]/30">
                    <ImageWithFallback src={`https://images.unsplash.com/photo-1607977293824-0e4e4fb62d28?q=80&w=100&h=100`} />
                  </div>
                  <div>
                    <h4 className="font-bold">{review.name}</h4>
                    <p className="text-gray-500 text-sm">{review.role}</p>
                  </div>
                  <div className="ml-auto flex space-x-0.5">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-3 h-3 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-400 italic leading-relaxed">"{review.review}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA spacer for Footer newsletter */}
      <div className="h-32 bg-[#121212]" />
    </div>
  );
};
