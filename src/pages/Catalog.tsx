import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { Filter, ChevronDown, Heart, Search, X } from 'lucide-react';
import { Product, Category } from '../types';

export default function Catalog() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch('/api/products').then(res => res.json()),
      fetch('/api/categories').then(res => res.json())
    ]).then(([productsData, categoriesData]) => {
      setProducts(productsData);
      setCategories(categoriesData);
    });
  }, []);

  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory ? p.category_id === selectedCategory : true;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price_1d - b.price_1d;
    if (sortBy === 'price-high') return b.price_1d - a.price_1d;
    return 0; // newest/default
  });

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-5xl font-display">The Collection</h1>
          <p className="text-gray-500 max-w-xl mx-auto">Discover our curated selection of dreamy pastel outfits for every special moment.</p>
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
          <div className="flex items-center space-x-4 overflow-x-auto pb-2 w-full md:w-auto no-scrollbar">
            <button 
              onClick={() => setSelectedCategory(null)}
              className={`px-6 py-2 rounded-full text-xs tracking-widest uppercase transition-all whitespace-nowrap ${selectedCategory === null ? 'bg-gray-900 text-white' : 'bg-white border border-gray-100 text-gray-500 hover:border-brand-200'}`}
            >
              All
            </button>
            {categories.map(cat => (
              <button 
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-6 py-2 rounded-full text-xs tracking-widest uppercase transition-all whitespace-nowrap ${selectedCategory === cat.id ? 'bg-gray-900 text-white' : 'bg-white border border-gray-100 text-gray-500 hover:border-brand-200'}`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-4 w-full md:w-auto">
            <div className="relative flex-grow md:w-64">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                type="text" 
                placeholder="Search outfits..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-gray-100 rounded-full pl-10 pr-4 py-2 text-sm focus:ring-1 focus:ring-brand-200 outline-none"
              />
            </div>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-gray-100 rounded-full px-4 py-2 text-sm focus:ring-1 focus:ring-brand-200 outline-none appearance-none cursor-pointer"
            >
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        {sortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
            {sortedProducts.map((product: Product) => (
              <div key={product.id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-32 space-y-4">
            <p className="text-gray-400 font-serif text-xl italic">No outfits found matching your search.</p>
            <button 
              onClick={() => {setSearchQuery(''); setSelectedCategory(null);}}
              className="text-brand-500 text-sm tracking-widest uppercase font-medium underline underline-offset-4"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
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
