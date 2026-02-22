import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ChevronRight, Clock, User } from 'lucide-react';

export default function Blog() {
  const posts = [
    { id: 1, title: "How to Choose the Perfect Pastel for Your Skin Tone", category: "Styling Tips", date: "Feb 15, 2026", image: "https://picsum.photos/seed/blog1/800/600" },
    { id: 2, title: "Sustainable Fashion: Why Renting is the Future", category: "Eco-Fashion", date: "Feb 10, 2026", image: "https://picsum.photos/seed/blog2/800/600" },
    { id: 3, title: "Top 5 Graduation Outfits for Spring 2026", category: "Trends", date: "Feb 05, 2026", image: "https://picsum.photos/seed/blog3/800/600" },
    { id: 4, title: "The Art of Minimalist Accessories", category: "Styling Tips", date: "Jan 28, 2026", image: "https://picsum.photos/seed/blog4/800/600" }
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 space-y-4">
          <span className="text-xs tracking-[0.3em] uppercase text-brand-400 font-bold">The Moonlit Journal</span>
          <h1 className="text-5xl font-display">Style, Sustainability & Stories</h1>
        </div>

        {/* Featured Post */}
        <div className="relative h-[500px] rounded-[3rem] overflow-hidden mb-20 group">
          <img 
            src="https://picsum.photos/seed/blog-hero/1600/900" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-12 text-white">
            <div className="space-y-4 max-w-2xl">
              <span className="bg-brand-400 text-white px-4 py-1 rounded-full text-[10px] tracking-widest uppercase font-bold">Featured Article</span>
              <h2 className="text-4xl md:text-5xl font-display">The Soft-Luxury Aesthetic: A Guide to Dreamy Minimalist Fashion</h2>
              <p className="text-white/80 text-sm leading-relaxed">Discover the origins and key elements of the soft-luxury trend that's taking the fashion world by storm.</p>
              <button className="flex items-center text-xs tracking-widest uppercase font-bold group/btn">
                Read More <ChevronRight size={16} className="ml-1 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {posts.map((post) => (
            <motion.article 
              key={post.id}
              whileHover={{ y: -10 }}
              className="space-y-6 group"
            >
              <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-gray-100">
                <img 
                  src={post.image} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-3">
                <div className="flex items-center space-x-4 text-[10px] tracking-widest uppercase text-gray-400 font-bold">
                  <span className="text-brand-400">{post.category}</span>
                  <span className="flex items-center"><Clock size={12} className="mr-1" /> {post.date}</span>
                </div>
                <h3 className="text-2xl font-display group-hover:text-brand-400 transition-colors leading-tight">{post.title}</h3>
                <Link to={`/blog/${post.id}`} className="inline-flex items-center text-xs tracking-widest uppercase font-bold text-gray-900 group-hover:text-brand-500 transition-colors">
                  Read Article <ChevronRight size={14} className="ml-1" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-32 bg-brand-50 rounded-[4rem] p-12 md:p-24 text-center space-y-8">
          <h2 className="text-4xl font-display italic">Never miss a moonlit update.</h2>
          <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
            Subscribe to our journal for weekly styling tips, sustainability guides, and exclusive rental previews.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="w-full bg-white border-none rounded-full px-8 py-4 text-sm focus:ring-2 focus:ring-brand-200 outline-none soft-shadow"
            />
            <button className="w-full md:w-auto bg-gray-900 text-white px-10 py-4 rounded-full text-xs tracking-widest uppercase font-bold hover:bg-gray-800 transition-all">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
