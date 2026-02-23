import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { CreditCard, MapPin, Tag, ArrowRight, ChevronLeft, Truck, Clock, ShoppingBag, Minus, Plus, Check, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useCart } from '../context/CartContext';
import { menuItems } from '../data/mockData';
import { toast } from 'sonner';

export const CartPage = () => {
  const navigate = useNavigate();
  const { cart, addToCart, removeFromCart, clearCart, cartCount, cartTotal } = useCart();
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [isPlacing, setIsPlacing] = useState(false);

  const cartItems = Object.entries(cart).map(([id, qty]) => {
    const item = menuItems.find(m => m.id === parseInt(id));
    return item ? { ...item, quantity: qty } : null;
  }).filter(Boolean);

  const discount = promoApplied ? cartTotal * 0.1 : 0;
  const serviceFee = 2.00;
  const finalTotal = cartTotal - discount + serviceFee;

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'WELCOME50' || promoCode.length > 3) {
      setPromoApplied(true);
      toast.success('Promo code applied! 10% discount added.');
    } else {
      toast.error('Invalid promo code.');
    }
  };

  const handlePlaceOrder = () => {
    setIsPlacing(true);
    setTimeout(() => {
      toast.success('Order placed successfully!');
      clearCart();
      navigate('/dashboard');
    }, 1500);
  };

  if (cartCount === 0) {
    return (
      <div className="bg-gray-50 min-h-screen py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md mx-auto text-center px-4"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <ShoppingBag className="w-12 h-12 text-gray-300" />
          </motion.div>
          <h2 className="text-2xl font-bold text-[#121212] mb-3">Your cart is empty</h2>
          <p className="text-gray-500 mb-8">Add delicious food items to get started!</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/restaurants')}
            className="bg-[#E53935] text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-[#D32F2F] transition-all inline-flex items-center shadow-lg shadow-red-200"
          >
            Browse Restaurants
            <ArrowRight className="ml-2 w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-500 hover:text-[#121212] font-bold mb-8 transition-colors group"
        >
          <ChevronLeft className="w-5 h-5 mr-1 group-hover:-translate-x-1 transition-transform" />
          Back
        </motion.button>

        {/* Progress steps */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center justify-center mb-10"
        >
          {['Cart', 'Address', 'Payment', 'Confirm'].map((step, idx) => (
            <React.Fragment key={step}>
              <div className="flex items-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: idx * 0.15 }}
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                    idx <= 3 ? 'bg-[#E53935] text-white' : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {idx < 3 ? <Check className="w-4 h-4" /> : idx + 1}
                </motion.div>
                <span className={`ml-2 text-sm font-bold hidden sm:block ${idx <= 3 ? 'text-[#121212]' : 'text-gray-400'}`}>
                  {step}
                </span>
              </div>
              {idx < 3 && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: idx * 0.15 + 0.1 }}
                  className={`w-12 md:w-20 h-0.5 mx-2 ${idx < 3 ? 'bg-[#E53935]' : 'bg-gray-200'}`}
                />
              )}
            </React.Fragment>
          ))}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-3xl font-bold text-[#121212] mb-10"
        >
          Checkout
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Main Forms */}
          <div className="lg:col-span-2 space-y-6">
            {/* Cart Items */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm"
            >
              <h3 className="text-xl font-bold flex items-center mb-6">
                <ShoppingBag className="w-6 h-6 mr-3 text-[#E53935]" />
                Your Items
                <span className="text-sm font-normal text-gray-400 ml-2">({cartCount} items)</span>
              </h3>
              <div className="space-y-4">
                <AnimatePresence>
                  {cartItems.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl"
                    >
                      <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                        <ImageWithFallback src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-[#121212] text-sm truncate">{item.name}</h4>
                        <p className="text-gray-400 text-xs truncate">{item.description}</p>
                      </div>
                      <div className="flex items-center space-x-2 bg-white px-2 py-1 rounded-lg border border-gray-200">
                        <button onClick={() => removeFromCart(item.id)} className="text-gray-500 hover:text-[#E53935] p-0.5">
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-bold text-sm w-4 text-center">{item.quantity}</span>
                        <button onClick={() => addToCart(item.id)} className="text-[#E53935] p-0.5">
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-bold w-16 text-right">${(item.price * item.quantity).toFixed(2)}</span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Delivery Address */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold flex items-center">
                  <MapPin className="w-6 h-6 mr-3 text-[#E53935]" />
                  Delivery Address
                </h3>
                <button className="text-[#E53935] font-bold text-sm hover:underline">Change</button>
              </div>
              <div className="p-5 border-2 border-red-50 bg-red-50/30 rounded-2xl">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="bg-[#E53935] text-white text-xs font-bold px-2 py-0.5 rounded">Home</span>
                  <span className="text-green-600 text-xs font-bold">Default</span>
                </div>
                <p className="text-gray-700 font-medium">123 Luxury Avenue, Penthouse 4B</p>
                <p className="text-gray-500 text-sm">Manhattan, New York, NY 10001</p>
              </div>
              <div className="mt-6">
                <label className="block text-sm font-bold text-gray-700 mb-2">Delivery Instructions</label>
                <textarea
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 focus:outline-none focus:border-[#E53935] focus:ring-2 focus:ring-red-50 text-sm transition-all"
                  placeholder="Drop it at the door, buzz code 1234..."
                  rows={3}
                ></textarea>
              </div>
            </motion.div>

            {/* Payment Method */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm"
            >
              <h3 className="text-xl font-bold flex items-center mb-8">
                <CreditCard className="w-6 h-6 mr-3 text-[#E53935]" />
                Payment Method
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { id: 'upi', name: 'UPI / Wallet', icon: '⚡', desc: 'Instant Payment' },
                  { id: 'card', name: 'Credit / Debit', icon: '💳', desc: 'Visa, Mastercard' },
                  { id: 'cod', name: 'Cash on Delivery', icon: '💵', desc: 'Pay on arrival' },
                ].map((pm) => (
                  <motion.button
                    key={pm.id}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSelectedPayment(pm.id)}
                    className={`p-5 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${
                      selectedPayment === pm.id
                        ? 'border-[#E53935] bg-red-50/50 shadow-md shadow-red-100'
                        : 'border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    <span className="text-3xl">{pm.icon}</span>
                    <span className="font-bold text-sm">{pm.name}</span>
                    <span className="text-xs text-gray-400">{pm.desc}</span>
                    {selectedPayment === pm.id && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-5 h-5 bg-[#E53935] rounded-full flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </motion.div>
                    )}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Delivery Time */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm"
            >
              <h3 className="text-xl font-bold flex items-center mb-8">
                <Clock className="w-6 h-6 mr-3 text-[#E53935]" />
                Estimated Arrival
              </h3>
              <div className="flex items-center space-x-4">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="flex-1 p-5 rounded-2xl bg-green-50 border-2 border-green-100 flex items-center"
                >
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mr-4">
                    <Truck className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-bold text-green-800">Priority Delivery</p>
                    <p className="text-green-600 text-sm">25-35 minutes</p>
                  </div>
                  <span className="ml-auto font-bold text-green-700 bg-green-100 px-3 py-1 rounded-lg text-sm">FREE</span>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-xl sticky top-28"
            >
              <h3 className="text-xl font-bold mb-6 text-[#121212]">Order Summary</h3>

              <div className="space-y-3 mb-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between items-center py-2 border-b border-gray-50">
                    <div className="flex items-center">
                      <span className="w-6 h-6 bg-gray-100 rounded text-xs flex items-center justify-center font-bold mr-3 text-gray-500">
                        {item.quantity}x
                      </span>
                      <span className="text-sm font-medium truncate max-w-[160px]">{item.name}</span>
                    </div>
                    <span className="text-sm font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              {/* Promo Code */}
              <div className="mb-6">
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Promo Code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      disabled={promoApplied}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-[#E53935] text-sm font-medium uppercase placeholder:normal-case disabled:opacity-50"
                    />
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleApplyPromo}
                    disabled={promoApplied}
                    className={`px-4 rounded-xl font-bold text-sm transition-colors ${
                      promoApplied
                        ? 'bg-green-100 text-green-700'
                        : 'bg-[#121212] text-white hover:bg-black'
                    }`}
                  >
                    {promoApplied ? <Check className="w-5 h-5" /> : 'Apply'}
                  </motion.button>
                </div>
                <AnimatePresence>
                  {promoApplied && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="text-green-600 text-xs mt-2 flex items-center"
                    >
                      <Sparkles className="w-3 h-3 mr-1" /> 10% discount applied!
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <div className="space-y-3 pt-4 border-t border-gray-100">
                <div className="flex justify-between text-gray-500 font-medium text-sm">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                {promoApplied && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex justify-between text-green-600 font-medium text-sm"
                  >
                    <span>Discount (10%)</span>
                    <span>-${discount.toFixed(2)}</span>
                  </motion.div>
                )}
                <div className="flex justify-between text-gray-500 font-medium text-sm">
                  <span>Delivery Fee</span>
                  <span className="text-green-600 font-bold">FREE</span>
                </div>
                <div className="flex justify-between text-gray-500 font-medium text-sm">
                  <span>Service Fee</span>
                  <span>${serviceFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#121212] text-xl font-extrabold pt-4 border-t-2 border-dashed border-gray-100 mt-2">
                  <span>Total</span>
                  <motion.span
                    key={finalTotal}
                    initial={{ scale: 1.2 }}
                    animate={{ scale: 1 }}
                    className="text-[#E53935]"
                  >
                    ${finalTotal.toFixed(2)}
                  </motion.span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handlePlaceOrder}
                disabled={isPlacing}
                className="w-full bg-[#E53935] text-white py-5 rounded-2xl font-bold text-lg mt-8 hover:bg-[#D32F2F] shadow-xl shadow-red-200 transition-all flex items-center justify-center group disabled:opacity-70"
              >
                {isPlacing ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                    className="w-6 h-6 border-3 border-white border-t-transparent rounded-full"
                  />
                ) : (
                  <>
                    Place Order
                    <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </motion.button>

              <p className="text-center text-gray-400 text-xs mt-6">
                By placing the order, you agree to our <br />
                <a href="#" className="underline hover:text-[#E53935]">Terms of Service</a> and{' '}
                <a href="#" className="underline hover:text-[#E53935]">Privacy Policy</a>
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
