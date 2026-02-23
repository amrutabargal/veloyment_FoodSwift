import React, { useState } from 'react';
import { Link } from 'react-router';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import {
  DollarSign, ShoppingBag, Users, TrendingUp, Search, Bell,
  Plus, MoreVertical, LayoutDashboard, UtensilsCrossed,
  ClipboardList, Settings, LogOut, Star, Home, ChevronUp, ChevronDown,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const data = [
  { name: 'Mon', revenue: 4000, orders: 240 },
  { name: 'Tue', revenue: 3000, orders: 198 },
  { name: 'Wed', revenue: 2000, orders: 150 },
  { name: 'Thu', revenue: 2780, orders: 210 },
  { name: 'Fri', revenue: 1890, orders: 180 },
  { name: 'Sat', revenue: 2390, orders: 250 },
  { name: 'Sun', revenue: 3490, orders: 310 },
];

export const AdminDashboard = () => {
  const [activeNav, setActiveNav] = useState('Overview');

  const navItems = [
    { icon: LayoutDashboard, label: 'Overview' },
    { icon: ShoppingBag, label: 'Orders' },
    { icon: UtensilsCrossed, label: 'Restaurants' },
    { icon: ClipboardList, label: 'Menu Items' },
    { icon: Users, label: 'Customers' },
    { icon: TrendingUp, label: 'Analytics' },
    { icon: Settings, label: 'Settings' },
  ];

  const stats = [
    { label: 'Total Revenue', value: '$124,592', icon: DollarSign, color: 'bg-green-50 text-green-600', trend: '+12.5%', up: true },
    { label: 'Active Orders', value: '1,482', icon: ShoppingBag, color: 'bg-blue-50 text-blue-600', trend: '+5.2%', up: true },
    { label: 'New Customers', value: '842', icon: Users, color: 'bg-purple-50 text-purple-600', trend: '+18.1%', up: true },
    { label: 'Avg Order Value', value: '$42.50', icon: TrendingUp, color: 'bg-orange-50 text-orange-600', trend: '-2.4%', up: false },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-64 bg-[#121212] text-white hidden lg:flex flex-col"
      >
        <div className="p-8">
          <Link to="/" className="flex items-center group">
            <motion.div
              whileHover={{ rotate: [0, -10, 10, 0] }}
              className="bg-[#E53935] p-2 rounded-xl mr-2"
            >
              <span className="text-white font-bold text-xl">F</span>
            </motion.div>
            <span className="text-xl font-bold">FoodSwift</span>
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-1 mt-4">
          {navItems.map((item, idx) => (
            <motion.button
              key={item.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ x: 3 }}
              onClick={() => setActiveNav(item.label)}
              className={`w-full flex items-center space-x-3 px-5 py-3.5 rounded-xl font-semibold transition-all text-sm ${
                activeNav === item.label
                  ? 'bg-[#E53935] text-white shadow-lg shadow-red-900/30'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </motion.button>
          ))}
        </nav>

        <div className="p-8 border-t border-white/10">
          <Link
            to="/"
            className="flex items-center space-x-3 text-gray-500 hover:text-white transition-colors font-semibold text-sm mb-4"
          >
            <Home className="w-5 h-5" />
            <span>Back to Site</span>
          </Link>
          <button className="flex items-center space-x-3 text-gray-500 hover:text-red-500 transition-colors font-semibold text-sm">
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Top bar */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border-b border-gray-100 px-6 lg:px-12 py-4 sticky top-0 z-20"
        >
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-[#121212]">Admin Overview</h1>
              <p className="text-gray-500 text-sm">Welcome back! Here's what's happening today.</p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="relative hidden md:block">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="bg-gray-50 border border-gray-200 rounded-xl py-2.5 pl-12 pr-4 w-64 focus:outline-none focus:border-[#E53935] text-sm"
                />
              </div>
              <button className="relative bg-gray-50 p-2.5 rounded-xl border border-gray-200 hover:border-gray-300 transition-colors">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-[#E53935] rounded-full border-2 border-white"></span>
              </button>
              <div className="w-10 h-10 rounded-full bg-gray-100 overflow-hidden border-2 border-gray-200">
                <ImageWithFallback src="https://images.unsplash.com/photo-1607977293824-0e4e4fb62d28?q=80&w=100" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </motion.div>

        <div className="p-6 lg:p-10">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-5">
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    className={`${stat.color} p-3 rounded-xl`}
                  >
                    <stat.icon className="w-5 h-5" />
                  </motion.div>
                  <span
                    className={`text-xs font-bold px-2 py-1 rounded-lg flex items-center ${
                      stat.up ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {stat.up ? <ChevronUp className="w-3 h-3 mr-0.5" /> : <ChevronDown className="w-3 h-3 mr-0.5" />}
                    {stat.trend}
                  </span>
                </div>
                <h3 className="text-gray-500 font-semibold text-xs mb-1 uppercase tracking-wider">{stat.label}</h3>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 + idx * 0.1 }}
                  className="text-2xl font-bold text-[#121212]"
                >
                  {stat.value}
                </motion.p>
              </motion.div>
            ))}
          </div>

          {/* Graphs */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold">Revenue Growth</h3>
                <select className="bg-gray-50 border border-gray-200 rounded-lg text-sm font-semibold p-2 focus:ring-0 cursor-pointer focus:outline-none focus:border-[#E53935]">
                  <option>Last 7 Days</option>
                  <option>Last 30 Days</option>
                </select>
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#E53935" stopOpacity={0.15} />
                        <stop offset="95%" stopColor="#E53935" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#9CA3AF', fontSize: 12 }}
                      dy={10}
                    />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: '12px',
                        border: '1px solid #f0f0f0',
                        boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="#E53935"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#colorRev)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm"
            >
              <h3 className="text-lg font-bold mb-6">Recent Orders</h3>
              <div className="space-y-5">
                {[1, 2, 3, 4, 5].map((i, idx) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + idx * 0.08 }}
                    whileHover={{ x: 3 }}
                    className="flex justify-between items-center group cursor-pointer"
                  >
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-gray-100 mr-3 overflow-hidden">
                        <ImageWithFallback
                          src={`https://images.unsplash.com/photo-1607977293824-0e4e4fb62d28?q=80&w=100&h=100`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-bold text-sm">Order #2938{i}</p>
                        <p className="text-xs text-gray-500">{i * 2} mins ago</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-sm text-[#121212]">${(24 + i * 3).toFixed(2)}</p>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          i % 2 === 0
                            ? 'text-green-600 bg-green-50'
                            : 'text-orange-600 bg-orange-50'
                        }`}
                      >
                        {i % 2 === 0 ? 'Completed' : 'Pending'}
                      </span>
                    </div>
                  </motion.div>
                ))}
                <button className="w-full py-3 border-2 border-dashed border-gray-100 rounded-xl text-gray-400 font-bold text-sm hover:border-[#E53935] hover:text-[#E53935] transition-all">
                  View All Orders
                </button>
              </div>
            </motion.div>
          </div>

          {/* Restaurants Management Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold">Manage Restaurants</h3>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#E53935] text-white px-5 py-2.5 rounded-xl font-bold text-sm flex items-center hover:bg-[#D32F2F] transition-all shadow-lg shadow-red-200"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Restaurant
              </motion.button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left border-b border-gray-100 text-gray-400 text-xs font-bold uppercase tracking-widest">
                    <th className="pb-4">Restaurant</th>
                    <th className="pb-4">Rating</th>
                    <th className="pb-4">Orders</th>
                    <th className="pb-4">Revenue</th>
                    <th className="pb-4">Status</th>
                    <th className="pb-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {[
                    { name: 'The Gourmet Kitchen', cuisine: 'Italian, Mediterranean', rating: 4.8, orders: 1240, revenue: '$24,400', status: 'Active' },
                    { name: 'Burger Craft', cuisine: 'American, Fast Food', rating: 4.5, orders: 850, revenue: '$15,200', status: 'Active' },
                    { name: 'Asian Fusion', cuisine: 'Chinese, Thai', rating: 4.3, orders: 500, revenue: '$8,900', status: 'Inactive' },
                    { name: 'La Dolce Vita', cuisine: 'Bakery, Desserts', rating: 4.9, orders: 2100, revenue: '$32,100', status: 'Active' },
                  ].map((res, idx) => (
                    <motion.tr
                      key={idx}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.7 + idx * 0.08 }}
                      className="hover:bg-gray-50/50 transition-colors"
                    >
                      <td className="py-5">
                        <p className="font-bold text-[#121212] text-sm">{res.name}</p>
                        <p className="text-xs text-gray-500">{res.cuisine}</p>
                      </td>
                      <td className="py-5">
                        <div className="flex items-center text-sm font-bold">
                          <Star className="w-3 h-3 text-yellow-400 fill-current mr-1" />
                          {res.rating}
                        </div>
                      </td>
                      <td className="py-5 text-sm font-medium text-gray-600">{res.orders.toLocaleString()}</td>
                      <td className="py-5 text-sm font-bold text-[#121212]">{res.revenue}</td>
                      <td className="py-5">
                        <span
                          className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase ${
                            res.status === 'Active'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gray-100 text-gray-500'
                          }`}
                        >
                          {res.status}
                        </span>
                      </td>
                      <td className="py-5">
                        <button className="text-gray-400 hover:text-[#121212] transition-colors">
                          <MoreVertical className="w-5 h-5" />
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};
