import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Share2, Calendar, Shield, Clock, Info, ChevronRight, Star, Minus, Plus } from 'lucide-react';
import { Product } from '../types';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [rentalDays, setRentalDays] = useState(3);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    fetch(`/api/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        if (data.sizes?.length > 0) setSelectedSize(data.sizes[0]);
        setIsLoading(false);
      });
  }, [id]);

  if (isLoading) return <div className="pt-32 text-center font-serif italic text-gray-400">Loading your dream outfit...</div>;
  if (!product) return <div className="pt-32 text-center font-serif italic text-gray-400">Outfit not found.</div>;

  const currentPrice = rentalDays === 1 ? product.price_1d : rentalDays === 3 ? product.price_3d : product.price_7d;

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumbs */}
        <div className="flex items-center space-x-2 text-xs tracking-widest uppercase text-gray-400 mb-12">
          <Link to="/" className="hover:text-brand-400">Home</Link>
          <ChevronRight size={12} />
          <Link to="/catalog" className="hover:text-brand-400">Catalog</Link>
          <ChevronRight size={12} />
          <span className="text-gray-900">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Images */}
          <div className="space-y-6">
            <div className="aspect-[3/4] rounded-[2rem] overflow-hidden bg-gray-100 soft-shadow">
              <motion.img 
                key={selectedImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                src={product.images[selectedImage]} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex space-x-4 overflow-x-auto pb-2">
              {product.images.map((img, i) => (
                <button 
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-24 aspect-[3/4] rounded-xl overflow-hidden border-2 transition-all ${selectedImage === i ? 'border-brand-300' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <img src={img} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="space-y-10">
            <div className="space-y-4">
              <span className="text-xs tracking-[0.3em] uppercase text-brand-400 font-bold">{product.category_name}</span>
              <h1 className="text-5xl font-display leading-tight">{product.name}</h1>
              <div className="flex items-center space-x-4">
                <div className="flex text-brand-300">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <span className="text-xs text-gray-400 uppercase tracking-widest">(12 Reviews)</span>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-baseline space-x-3">
                <span className="text-3xl font-serif">${currentPrice}</span>
                <span className="text-gray-400 text-sm">for {rentalDays} days</span>
              </div>
              <p className="text-gray-500 leading-relaxed">{product.description}</p>
            </div>

            {/* Selectors */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-xs tracking-widest uppercase font-bold text-gray-900">Select Size</label>
                  <button className="text-[10px] tracking-widest uppercase text-gray-400 underline underline-offset-4">Size Guide</button>
                </div>
                <div className="flex space-x-3">
                  {product.sizes.map(size => (
                    <button 
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-12 rounded-full border text-xs font-medium transition-all ${selectedSize === size ? 'bg-gray-900 text-white border-gray-900' : 'border-gray-200 text-gray-500 hover:border-brand-200'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-xs tracking-widest uppercase font-bold text-gray-900">Rental Duration</label>
                <div className="grid grid-cols-3 gap-4">
                  {[1, 3, 7].map(days => (
                    <button 
                      key={days}
                      onClick={() => setRentalDays(days)}
                      className={`py-3 rounded-xl border text-xs tracking-widest uppercase transition-all ${rentalDays === days ? 'bg-brand-50 border-brand-200 text-brand-500' : 'border-gray-100 text-gray-500 hover:border-brand-100'}`}
                    >
                      {days} Day{days > 1 ? 's' : ''}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-xs tracking-widest uppercase font-bold text-gray-900">Select Date</label>
                <button className="w-full flex items-center justify-between px-6 py-4 rounded-2xl border border-gray-100 text-sm text-gray-500 hover:border-brand-200 transition-all">
                  <div className="flex items-center space-x-3">
                    <Calendar size={18} className="text-brand-300" />
                    <span>Choose your event date</span>
                  </div>
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex space-x-4">
              <button className="flex-grow bg-gray-900 text-white py-5 rounded-full text-xs tracking-[0.2em] uppercase font-bold hover:bg-gray-800 transition-all soft-shadow">
                Add to Rental Bag
              </button>
              <button className="p-5 rounded-full border border-gray-100 text-gray-400 hover:text-brand-400 hover:border-brand-100 transition-all">
                <Heart size={20} />
              </button>
              <button className="p-5 rounded-full border border-gray-100 text-gray-400 hover:text-brand-400 hover:border-brand-100 transition-all">
                <Share2 size={20} />
              </button>
            </div>

            {/* Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
              <div className="flex items-start space-x-4 p-4 rounded-2xl bg-gray-50/50 border border-gray-50">
                <Shield size={18} className="text-brand-300 mt-1" />
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-widest">Care Policy</p>
                  <p className="text-[10px] text-gray-400 leading-relaxed">Minor stains & wear are covered. We handle professional cleaning.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 p-4 rounded-2xl bg-gray-50/50 border border-gray-50">
                <Clock size={18} className="text-brand-300 mt-1" />
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-widest">Delivery</p>
                  <p className="text-[10px] text-gray-400 leading-relaxed">Arrives 1-2 days before your event. Prepaid return label included.</p>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="pt-10 border-t border-gray-100">
              <div className="flex space-x-10 mb-8">
                <button className="text-xs tracking-widest uppercase font-bold border-b-2 border-gray-900 pb-2">Details</button>
                <button className="text-xs tracking-widest uppercase font-bold text-gray-400 pb-2">Fabric & Care</button>
                <button className="text-xs tracking-widest uppercase font-bold text-gray-400 pb-2">Reviews (12)</button>
              </div>
              <div className="text-sm text-gray-500 leading-relaxed space-y-4">
                <p>Fabric: {product.fabric}</p>
                <p>Fit: True to size. Model is 172cm wearing size S.</p>
                <p>Styling Tip: Pair with minimalist gold jewelry and nude heels for a complete soft-luxury look.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
