import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollProgress } from './components/ScrollProgress';
import { LandingPage } from './pages/LandingPage';
import { ListingPage } from './pages/ListingPage';
import { DetailPage } from './pages/DetailPage';
import { CartPage } from './pages/CartPage';
import { Dashboard } from './pages/Dashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { CartProvider } from './context/CartContext';
import { Toaster } from 'sonner';
import { AnimatePresence, motion } from 'motion/react';

const AnimatedRoutes = () => {
  const location = useLocation();
  const isAdmin = location.pathname === '/admin';

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-red-100 selection:text-[#E53935]">
      {!isAdmin && <ScrollProgress />}
      {!isAdmin && <Navbar />}

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            <Routes location={location}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/restaurants" element={<ListingPage />} />
              <Route path="/restaurant/:id" element={<DetailPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      {!isAdmin && <Footer />}
    </div>
  );
};

function App() {
  return (
    <CartProvider>
      <Router>
        <Toaster position="top-center" richColors />
        <AnimatedRoutes />
      </Router>
    </CartProvider>
  );
}

export default App;
