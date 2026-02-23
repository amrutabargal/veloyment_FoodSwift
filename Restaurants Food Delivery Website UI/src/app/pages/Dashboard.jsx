import React, { useState } from 'react';
import { Link } from 'react-router';
import { Package, Clock, MapPin, Settings, LogOut, ChevronRight, Star, Heart, CreditCard, Bell, Shield, Gift, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { orders } from '../data/mockData';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

export const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('Order History');

  const sidebarItems = [
    { icon: Package, label: 'Order History' },
    { icon: Heart, label: 'Favorites' },
    { icon: MapPin, label: 'Saved Addresses' },
    { icon: CreditCard, label: 'Payment Methods' },
    { icon: Bell, label: 'Notifications' },
    { icon: Settings, label: 'Profile Settings' },
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold text-[#121212]">My Dashboard</h1>
            <p className="text-gray-500">Welcome back, Alex!</p>
          </div>
          <Link
            to="/restaurants"
            className="flex items-center bg-[#E53935] text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-[#D32F2F] transition-all shadow-lg shadow-red-200 group"
          >
            Order Again
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full lg:w-80">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm"
            >
              <div className="flex flex-col items-center mb-8">
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: 'spring' }}
                  className="relative"
                >
                  <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-red-50 p-1">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1607977293824-0e4e4fb62d28?q=80&w=200"
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-green-500 rounded-full border-3 border-white flex items-center justify-center">
                    <Shield className="w-3 h-3 text-white" />
                  </div>
                </motion.div>
                <h2 className="text-xl font-bold text-[#121212] mt-4">Alex Johnson</h2>
                <p className="text-gray-500 text-sm">Premium Member</p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 w-full mt-6">
                  {[
                    { label: 'Orders', value: '48' },
                    { label: 'Reviews', value: '12' },
                    { label: 'Points', value: '850' },
                  ].map((stat, idx) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + idx * 0.1 }}
                      className="text-center"
                    >
                      <p className="text-lg font-bold text-[#121212]">{stat.value}</p>
                      <p className="text-xs text-gray-400">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              <nav className="space-y-1">
                {sidebarItems.map((item, idx) => (
                  <motion.button
                    key={item.label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + idx * 0.05 }}
                    whileHover={{ x: 3 }}
                    onClick={() => setActiveTab(item.label)}
                    className={`w-full flex items-center justify-between p-3.5 rounded-xl transition-all font-semibold text-sm ${
                      activeTab === item.label
                        ? 'bg-red-50 text-[#E53935]'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <item.icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </div>
                    {activeTab === item.label && (
                      <motion.div layoutId="activeSidebar" className="w-1.5 h-1.5 bg-[#E53935] rounded-full" />
                    )}
                  </motion.button>
                ))}
                <div className="border-t border-gray-100 mt-4 pt-4">
                  <button className="w-full flex items-center space-x-3 p-3.5 rounded-xl text-red-500 font-semibold text-sm hover:bg-red-50 transition-all">
                    <LogOut className="w-5 h-5" />
                    <span>Logout</span>
                  </button>
                </div>
              </nav>
            </motion.div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 space-y-6">
            {/* Reward Banner */}
            <motion.div
              {...fadeInUp}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="bg-gradient-to-r from-[#E53935] to-[#FF5252] rounded-3xl p-6 text-white relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20 blur-xl" />
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                  >
                    <Gift className="w-10 h-10" />
                  </motion.div>
                  <div>
                    <h3 className="text-lg font-bold">You have 850 reward points!</h3>
                    <p className="text-white/80 text-sm">Redeem them for free meals or discounts.</p>
                  </div>
                </div>
                <button className="bg-white text-[#E53935] px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-gray-100 transition-colors whitespace-nowrap">
                  Redeem Now
                </button>
              </div>
            </motion.div>

            {/* Live Track Card */}
            <motion.div
              {...fadeInUp}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="bg-[#121212] rounded-3xl p-6 md:p-8 text-white relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#E53935]/20 rounded-full -mr-20 -mt-20 blur-3xl"></div>
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#E53935] mb-2 block">
                      Live Status
                    </span>
                    <h3 className="text-2xl font-bold">Your Order is on the way!</h3>
                    <p className="text-gray-400 mt-2">
                      Arriving in approx. <span className="text-white font-bold">12 minutes</span>
                    </p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white/10 hover:bg-white/20 border border-white/10 px-6 py-3 rounded-2xl font-bold transition-all text-sm"
                  >
                    Track Live Map
                  </motion.button>
                </div>

                {/* Progress Tracker */}
                <div className="relative">
                  <div className="absolute top-5 left-0 right-0 h-1 bg-white/10 rounded-full"></div>
                  <motion.div
                    initial={{ width: '0%' }}
                    animate={{ width: '75%' }}
                    transition={{ delay: 0.5, duration: 1, ease: 'easeOut' }}
                    className="absolute top-5 left-0 h-1 bg-[#E53935] rounded-full shadow-[0_0_15px_rgba(229,57,53,0.5)]"
                  />
                  <div className="flex justify-between relative">
                    {[
                      { label: 'Confirmed', status: 'done' },
                      { label: 'Cooking', status: 'done' },
                      { label: 'On Way', status: 'active' },
                      { label: 'Delivered', status: 'pending' },
                    ].map((step, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 + idx * 0.15 }}
                        className="flex flex-col items-center"
                      >
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 z-10 border-4 border-[#121212] ${
                            step.status === 'done'
                              ? 'bg-[#E53935]'
                              : step.status === 'active'
                              ? 'bg-[#E53935]'
                              : 'bg-white/10'
                          } ${step.status === 'active' ? 'animate-pulse' : ''}`}
                        >
                          {step.status === 'done' && <Package className="w-4 h-4 text-white" />}
                          {step.status === 'active' && <Clock className="w-4 h-4 text-white" />}
                          {step.status === 'pending' && <MapPin className="w-4 h-4 text-gray-500" />}
                        </div>
                        <span className={`text-xs font-bold ${step.status === 'pending' ? 'text-gray-500' : 'text-white'}`}>
                          {step.label}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Recent Orders Table */}
            <motion.div
              {...fadeInUp}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold">Recent Orders</h3>
                <button className="text-[#E53935] font-bold text-sm hover:underline">View All</button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left border-b border-gray-100 text-gray-400 text-xs font-bold uppercase tracking-wider">
                      <th className="pb-4 font-bold">Restaurant</th>
                      <th className="pb-4 font-bold">Date</th>
                      <th className="pb-4 font-bold">Total</th>
                      <th className="pb-4 font-bold">Status</th>
                      <th className="pb-4 font-bold">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {orders.map((order, idx) => (
                      <motion.tr
                        key={order.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + idx * 0.1 }}
                        className="group hover:bg-gray-50/50 transition-colors"
                      >
                        <td className="py-5">
                          <div className="flex items-center">
                            <div className="w-12 h-12 rounded-xl bg-gray-100 mr-4 overflow-hidden">
                              <ImageWithFallback src="https://images.unsplash.com/photo-1743615357582-375c0400064d?q=80&w=100" />
                            </div>
                            <div>
                              <p className="font-bold text-[#121212] text-sm">{order.restaurant}</p>
                              <p className="text-xs text-gray-500">{order.items.join(', ')}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-5 text-sm text-gray-500 font-medium">{order.date}</td>
                        <td className="py-5 font-bold text-[#121212] text-sm">${order.total.toFixed(2)}</td>
                        <td className="py-5">
                          <span
                            className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest ${
                              order.status === 'Delivered'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-yellow-100 text-yellow-700'
                            }`}
                          >
                            {order.status}
                          </span>
                        </td>
                        <td className="py-5">
                          <button className="flex items-center text-[#E53935] font-bold text-sm hover:underline group">
                            Details
                            <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                          </button>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
