import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ChevronRight, Star, ShieldCheck, Clock, Truck, Heart } from 'lucide-react';
import { Product } from '../types';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setFeaturedProducts(data.filter((p: Product) => p.is_featured)));
  }, []);

  const steps = [
    { icon: <Search className="text-brand-400" />, title: "Browse & Select", desc: "Choose your dream outfit from our curated pastel collection." },
    { icon: <Clock className="text-brand-400" />, title: "Pick Your Dates", desc: "Select a 1, 3, or 7-day rental period that fits your event." },
    { icon: <Truck className="text-brand-400" />, title: "Receive & Glow", desc: "We deliver to your door. Wear it, love it, and shine." },
    { icon: <ShieldCheck className="text-brand-400" />, title: "Easy Return", desc: "Simply pack it back in our reusable bag. We handle the cleaning." }
  ];

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pastel-gradient">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://picsum.photos/seed/fashion-hero/1920/1080?blur=10" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="relative z-10 text-center space-y-8 px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs tracking-[0.3em] uppercase text-gray-500 font-medium">Soft Luxury Rental Boutique</span>
            <h1 className="text-6xl md:text-8xl font-display mt-4 leading-tight">
              Rent the Look.<br />
              <span className="italic">Glow Like the Moon.</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="flex flex-col md:flex-row items-center justify-center gap-6"
          >
            <Link 
              to="/catalog" 
              className="bg-gray-900 text-white px-10 py-4 rounded-full text-sm tracking-widest uppercase hover:bg-gray-800 transition-all soft-shadow"
            >
              Browse Collection
            </Link>
            <Link 
              to="/about" 
              className="bg-white/50 backdrop-blur-sm border border-white/30 px-10 py-4 rounded-full text-sm tracking-widest uppercase hover:bg-white transition-all"
            >
              Our Story
            </Link>
          </motion.div>
        </div>

        {/* Floating Elements */}
        <motion.div 
          animate={{ y: [0, -20, 0] }} 
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 left-1/4 hidden md:block"
        >
          <div className="w-32 h-48 rounded-full overflow-hidden border-4 border-white/50 soft-shadow">
            <img src="https://picsum.photos/seed/float1/300/500" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        </motion.div>
        <motion.div 
          animate={{ y: [0, 20, 0] }} 
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-1/4 right-1/4 hidden md:block"
        >
          <div className="w-40 h-56 rounded-full overflow-hidden border-4 border-white/50 soft-shadow">
            <img src="https://picsum.photos/seed/float2/400/600" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        </motion.div>
      </section>

      {/* Featured Collection */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-4">
            <span className="text-xs tracking-widest uppercase text-brand-400 font-bold">Curated for You</span>
            <h2 className="text-4xl md:text-5xl font-display">Moonlit Favorites</h2>
          </div>
          <Link to="/catalog" className="group flex items-center text-sm tracking-widest uppercase text-gray-500 hover:text-brand-500 transition-colors">
            View All Collection <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {featuredProducts.map((product: Product) => (
            <div key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
            <h2 className="text-4xl font-display">The All.Oh.Moon Experience</h2>
            <p className="text-gray-500 leading-relaxed">Four simple steps to elevate your style sustainably.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {steps.map((step, i) => (
              <div key={i} className="text-center space-y-6">
                <div className="w-16 h-16 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-8">
                  {step.icon}
                </div>
                <h3 className="font-serif text-xl">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lookbook Preview */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[600px]">
          <div className="relative rounded-3xl overflow-hidden group">
            <img 
              src="https://picsum.photos/seed/lookbook1/800/1000" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/20 flex flex-col justify-end p-12 text-white">
              <span className="text-xs tracking-widest uppercase mb-2">Spring 2026</span>
              <h3 className="text-4xl font-display mb-6">Pastel Reverie</h3>
              <Link to="/catalog" className="w-fit border border-white/50 px-8 py-3 rounded-full text-xs tracking-widest uppercase hover:bg-white hover:text-gray-900 transition-all">
                Explore Lookbook
              </Link>
            </div>
          </div>
          <div className="grid grid-rows-2 gap-6">
            <div className="relative rounded-3xl overflow-hidden group">
              <img 
                src="https://picsum.photos/seed/lookbook2/800/500" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/10 flex flex-col justify-end p-8 text-white">
                <h3 className="text-2xl font-display">Graduation Glow</h3>
              </div>
            </div>
            <div className="relative rounded-3xl overflow-hidden group">
              <img 
                src="https://picsum.photos/seed/lookbook3/800/500" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/10 flex flex-col justify-end p-8 text-white">
                <h3 className="text-2xl font-display">Wedding Guest Elegance</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-brand-50/50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-display text-center mb-16">What Our Moonflowers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white p-10 rounded-3xl soft-shadow space-y-6">
                <div className="flex text-brand-300">
                  {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-600 italic leading-relaxed">
                  "The dress was absolutely stunning and arrived in perfect condition. I felt so confident at my graduation. All.Oh.Moon is now my go-to for every special occasion!"
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-brand-100" />
                  <div>
                    <p className="font-serif font-medium">Sophia Chen</p>
                    <p className="text-xs text-gray-400 uppercase tracking-widest">Graduation Rental</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="group space-y-4"
    >
      <Link to={`/product/${product.id}`} className="block relative aspect-[3/4] rounded-3xl overflow-hidden bg-gray-100">
        <img 
          src={product.images[0]} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <button className="absolute top-4 right-4 p-2 rounded-full bg-white/80 backdrop-blur-sm text-gray-400 hover:text-brand-400 transition-colors">
          <Heart size={18} />
        </button>
        <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
          <button className="w-full bg-white/90 backdrop-blur-md py-3 rounded-full text-xs tracking-widest uppercase font-medium text-gray-900 shadow-lg">
            Quick View
          </button>
        </div>
      </Link>
      <div className="space-y-1">
        <p className="text-[10px] tracking-[0.2em] uppercase text-gray-400 font-bold">{product.category_name}</p>
        <Link to={`/product/${product.id}`} className="block text-lg font-serif hover:text-brand-400 transition-colors">{product.name}</Link>
        <p className="text-sm text-gray-500">From ${product.price_1d} / day</p>
      </div>
    </motion.div>
  );
}

// Helper icons for steps
function Search(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
  );
}
