import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Heart, Menu, X, Instagram, Facebook, Twitter, Search, User, ChevronRight } from 'lucide-react';
import { Product, Category, SiteSettings } from './types';

// Pages
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import About from './pages/About';
import Services from './pages/Services';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import AdminDashboard from './pages/AdminDashboard';

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Catalog', path: '/catalog' },
    { name: 'Services', path: '/services' },
    { name: 'Events', path: '/events' },
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'glass py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="text-2xl font-display tracking-widest text-gray-900">
          ALL.OH.MOON
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm tracking-widest uppercase transition-colors hover:text-brand-400 ${location.pathname === link.path ? 'text-brand-500 font-medium' : 'text-gray-600'}`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Icons */}
        <div className="flex items-center space-x-5">
          <button className="text-gray-600 hover:text-brand-400 transition-colors">
            <Search size={20} />
          </button>
          <Link to="/admin" className="text-gray-600 hover:text-brand-400 transition-colors">
            <User size={20} />
          </Link>
          <button className="text-gray-600 hover:text-brand-400 transition-colors relative">
            <ShoppingBag size={20} />
            <span className="absolute -top-2 -right-2 bg-brand-200 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">0</span>
          </button>
          <button 
            className="md:hidden text-gray-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-serif text-gray-800 hover:text-brand-400"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-white pt-20 pb-10 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <h3 className="text-2xl font-display tracking-widest">ALL.OH.MOON</h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            Curating dreamy, soft-luxury fashion for your most memorable moments. Rent the look, glow like the moon.
          </p>
          <div className="flex space-x-4">
            <Instagram size={20} className="text-gray-400 hover:text-brand-400 cursor-pointer" />
            <Facebook size={20} className="text-gray-400 hover:text-brand-400 cursor-pointer" />
            <Twitter size={20} className="text-gray-400 hover:text-brand-400 cursor-pointer" />
          </div>
        </div>

        <div>
          <h4 className="font-serif text-lg mb-6">Quick Links</h4>
          <ul className="space-y-3 text-sm text-gray-500">
            <li><Link to="/catalog" className="hover:text-brand-400">Catalog</Link></li>
            <li><Link to="/services" className="hover:text-brand-400">Rental Services</Link></li>
            <li><Link to="/about" className="hover:text-brand-400">Our Story</Link></li>
            <li><Link to="/blog" className="hover:text-brand-400">Style Blog</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg mb-6">Customer Care</h4>
          <ul className="space-y-3 text-sm text-gray-500">
            <li><Link to="/faq" className="hover:text-brand-400">FAQ</Link></li>
            <li><Link to="/contact" className="hover:text-brand-400">Contact Us</Link></li>
            <li><Link to="/policy" className="hover:text-brand-400">Rental Policy</Link></li>
            <li><Link to="/terms" className="hover:text-brand-400">Terms & Conditions</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg mb-6">Newsletter</h4>
          <p className="text-sm text-gray-500 mb-4">Join our moonlit circle for exclusive style tips and early access.</p>
          <div className="flex">
            <input 
              type="email" 
              placeholder="Your email" 
              className="bg-gray-50 border-none rounded-l-full px-4 py-2 text-sm w-full focus:ring-1 focus:ring-brand-200 outline-none"
            />
            <button className="bg-brand-100 text-brand-500 px-4 py-2 rounded-r-full text-sm font-medium hover:bg-brand-200 transition-colors">
              Join
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-gray-50 text-center text-xs text-gray-400 tracking-widest uppercase">
        © 2026 ALL.OH.MOON. All rights reserved.
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/events" element={<Catalog />} /> 
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
