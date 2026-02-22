import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, Package, Calendar, Settings, FileText, Users, 
  Plus, Search, Edit2, Trash2, ChevronRight, Image as ImageIcon,
  BarChart3, Palette, Type, Save, CheckCircle2, AlertCircle
} from 'lucide-react';
import { Product, Category, SiteSettings } from '../types';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const [p, c, s] = await Promise.all([
      fetch('/api/products').then(res => res.json()),
      fetch('/api/categories').then(res => res.json()),
      fetch('/api/settings').then(res => res.json())
    ]);
    setProducts(p);
    setCategories(c);
    setSettings(s);
  };

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  const sidebarItems = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={20} /> },
    { id: 'products', label: 'Products', icon: <Package size={20} /> },
    { id: 'bookings', label: 'Bookings', icon: <Calendar size={20} /> },
    { id: 'blog', label: 'Blog Posts', icon: <FileText size={20} /> },
    { id: 'customization', label: 'Customization', icon: <Palette size={20} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={20} /> },
  ];

  return (
    <div className="pt-24 min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-100 p-6 space-y-8 hidden md:block">
        <div className="px-4">
          <h2 className="text-xl font-display tracking-widest">ADMIN PANEL</h2>
        </div>
        <nav className="space-y-2">
          {sidebarItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm transition-all ${activeTab === item.id ? 'bg-brand-50 text-brand-500 font-medium' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-8 md:p-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8"
          >
            {activeTab === 'overview' && <Overview products={products} />}
            {activeTab === 'products' && (
              <ProductsTable 
                products={products} 
                categories={categories} 
                onAdd={() => setIsAddingProduct(true)}
                onRefresh={fetchData}
              />
            )}
            {activeTab === 'customization' && <Customization settings={settings} onRefresh={fetchData} />}
            {activeTab === 'bookings' && <BookingsTable />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className={`fixed bottom-8 right-8 px-6 py-4 rounded-2xl shadow-xl flex items-center space-x-3 z-[100] ${notification.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}
          >
            {notification.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
            <span className="text-sm font-medium">{notification.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Product Modal */}
      {isAddingProduct && (
        <AddProductModal 
          categories={categories} 
          onClose={() => setIsAddingProduct(false)} 
          onSuccess={() => {
            setIsAddingProduct(false);
            fetchData();
            showNotification('success', 'Product added successfully!');
          }}
        />
      )}
    </div>
  );
}

function Overview({ products }: { products: Product[] }) {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-display">Welcome back, Admin</h1>
          <p className="text-gray-500 text-sm">Here's what's happening with All.Oh.Moon today.</p>
        </div>
        <div className="text-right">
          <p className="text-xs tracking-widest uppercase text-gray-400 font-bold">Today's Date</p>
          <p className="font-serif text-lg">{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Revenue', value: '$12,450', icon: <BarChart3 className="text-brand-400" />, trend: '+12%' },
          { label: 'Active Rentals', value: '24', icon: <Calendar className="text-brand-400" />, trend: '+5%' },
          { label: 'Total Outfits', value: products.length.toString(), icon: <Package className="text-brand-400" />, trend: '0%' },
          { label: 'New Customers', value: '156', icon: <Users className="text-brand-400" />, trend: '+18%' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 soft-shadow space-y-4">
            <div className="flex justify-between items-start">
              <div className="p-3 bg-brand-50 rounded-2xl">{stat.icon}</div>
              <span className="text-[10px] font-bold text-green-500 bg-green-50 px-2 py-1 rounded-full">{stat.trend}</span>
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">{stat.label}</p>
              <p className="text-2xl font-serif">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[2rem] border border-gray-100 soft-shadow space-y-6">
          <h3 className="text-xl font-display">Recent Bookings</h3>
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 border border-gray-50">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-brand-100" />
                  <div>
                    <p className="text-sm font-medium">Emily Watson</p>
                    <p className="text-xs text-gray-400">Blush Petal Gown • 3 Days</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-500 bg-brand-50 px-3 py-1 rounded-full">Pending</span>
              </div>
            ))}
          </div>
          <button className="w-full py-3 text-xs tracking-widest uppercase font-bold text-gray-400 hover:text-brand-400 transition-colors">View All Bookings</button>
        </div>

        <div className="bg-white p-8 rounded-[2rem] border border-gray-100 soft-shadow space-y-6">
          <h3 className="text-xl font-display">Popular Categories</h3>
          <div className="space-y-6">
            {[
              { label: 'Graduation', value: 45, color: 'bg-brand-200' },
              { label: 'Wedding Guest', value: 32, color: 'bg-brand-300' },
              { label: 'Dresses', value: 18, color: 'bg-brand-100' },
              { label: 'Party', value: 5, color: 'bg-brand-50' },
            ].map((cat, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between text-xs tracking-widest uppercase font-bold">
                  <span>{cat.label}</span>
                  <span>{cat.value}%</span>
                </div>
                <div className="h-2 bg-gray-50 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${cat.value}%` }}
                    className={`h-full ${cat.color}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductsTable({ products, categories, onAdd, onRefresh }: { products: Product[], categories: Category[], onAdd: () => void, onRefresh: () => void }) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-display">Inventory Management</h1>
          <p className="text-gray-500 text-sm">Manage your curated collection of outfits.</p>
        </div>
        <button 
          onClick={onAdd}
          className="bg-gray-900 text-white px-8 py-4 rounded-full text-xs tracking-widest uppercase font-bold flex items-center space-x-2 hover:bg-gray-800 transition-all soft-shadow"
        >
          <Plus size={16} />
          <span>Add New Outfit</span>
        </button>
      </div>

      <div className="bg-white rounded-[2rem] border border-gray-100 soft-shadow overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex items-center justify-between">
          <div className="relative w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Search inventory..." 
              className="w-full bg-gray-50 border-none rounded-full pl-10 pr-4 py-2 text-sm focus:ring-1 focus:ring-brand-100 outline-none"
            />
          </div>
          <div className="flex items-center space-x-4">
            <select className="bg-gray-50 border-none rounded-full px-4 py-2 text-xs font-bold uppercase tracking-widest outline-none cursor-pointer">
              <option>All Categories</option>
              {categories.map(c => <option key={c.id}>{c.name}</option>)}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50 text-[10px] tracking-[0.2em] uppercase text-gray-400 font-bold">
                <th className="px-8 py-4">Outfit</th>
                <th className="px-8 py-4">Category</th>
                <th className="px-8 py-4">Price (1/3/7d)</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {products.map(product => (
                <tr key={product.id} className="hover:bg-gray-50/30 transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-4">
                      <img src={product.images[0]} className="w-12 h-16 rounded-lg object-cover" referrerPolicy="no-referrer" />
                      <div>
                        <p className="text-sm font-medium">{product.name}</p>
                        <p className="text-xs text-gray-400">{product.fabric}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-xs text-gray-500">{product.category_name}</span>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-xs font-medium">${product.price_1d} / ${product.price_3d} / ${product.price_7d}</span>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-green-500 bg-green-50 px-3 py-1 rounded-full">Available</span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button className="p-2 text-gray-400 hover:text-brand-400 transition-colors"><Edit2 size={16} /></button>
                      <button className="p-2 text-gray-400 hover:text-red-400 transition-colors"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Customization({ settings, onRefresh }: { settings: SiteSettings | null, onRefresh: () => void }) {
  const [theme, setTheme] = useState(settings?.theme || { primary: '#fdf2f8', accent: '#fbcfe8', text: '#1f2937', fontSans: 'Inter', fontSerif: 'Playfair Display' });

  const handleSave = async () => {
    // In a real app, this would be a POST to /api/settings
    console.log('Saving theme:', theme);
    // showNotification('success', 'Theme updated successfully!');
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display">Store Customization</h1>
        <p className="text-gray-500 text-sm">Personalize the look and feel of All.Oh.Moon.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[2rem] border border-gray-100 soft-shadow space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-display">Visual Identity</h3>
            <button onClick={handleSave} className="flex items-center space-x-2 text-xs tracking-widest uppercase font-bold text-brand-500">
              <Save size={16} />
              <span>Save Changes</span>
            </button>
          </div>

          <div className="space-y-6">
            <div className="space-y-4">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Color Palette</label>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest">Primary (Pastel)</p>
                  <div className="flex items-center space-x-3">
                    <input type="color" value={theme.primary} onChange={e => setTheme({...theme, primary: e.target.value})} className="w-10 h-10 rounded-full border-none cursor-pointer" />
                    <span className="text-xs font-mono uppercase">{theme.primary}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest">Accent</p>
                  <div className="flex items-center space-x-3">
                    <input type="color" value={theme.accent} onChange={e => setTheme({...theme, accent: e.target.value})} className="w-10 h-10 rounded-full border-none cursor-pointer" />
                    <span className="text-xs font-mono uppercase">{theme.accent}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Typography</label>
              <div className="space-y-4">
                <div className="space-y-2">
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest">Display Font (Serif)</p>
                  <select className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm outline-none">
                    <option>Playfair Display</option>
                    <option>Cormorant Garamond</option>
                    <option>Libre Baskerville</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest">Body Font (Sans)</p>
                  <select className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm outline-none">
                    <option>Inter</option>
                    <option>Montserrat</option>
                    <option>Outfit</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Logo & Branding</label>
              <div className="p-8 border-2 border-dashed border-gray-100 rounded-2xl text-center space-y-4">
                <ImageIcon className="mx-auto text-gray-300" size={32} />
                <p className="text-xs text-gray-400">Upload your logo (SVG or PNG)</p>
                <button className="text-xs tracking-widest uppercase font-bold text-brand-400">Browse Files</button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2rem] border border-gray-100 soft-shadow space-y-8">
          <h3 className="text-xl font-display">Live Preview</h3>
          <div className="border border-gray-100 rounded-3xl overflow-hidden">
            <div className="p-8 space-y-6" style={{ backgroundColor: theme.primary }}>
              <h4 className="text-3xl font-display" style={{ color: theme.text }}>Dreamy Fashion</h4>
              <p className="text-sm leading-relaxed" style={{ color: theme.text, opacity: 0.7 }}>
                This is how your selected colors and fonts will look on the website.
              </p>
              <button 
                className="px-8 py-3 rounded-full text-xs tracking-widest uppercase font-bold shadow-lg"
                style={{ backgroundColor: theme.accent, color: theme.text }}
              >
                Sample Button
              </button>
            </div>
          </div>
          <div className="p-6 bg-gray-50 rounded-2xl space-y-4">
            <div className="flex items-center space-x-3 text-brand-400">
              <AlertCircle size={16} />
              <p className="text-xs font-bold uppercase tracking-widest">Theme Tip</p>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              For the best "soft-luxury" feel, use very light pastel backgrounds with dark, high-contrast text and slightly more saturated accents.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function BookingsTable() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display">Rental Bookings</h1>
        <p className="text-gray-500 text-sm">Manage reservations and customer orders.</p>
      </div>
      <div className="bg-white rounded-[2rem] border border-gray-100 soft-shadow p-20 text-center space-y-4">
        <Calendar className="mx-auto text-gray-200" size={48} />
        <p className="text-gray-400 font-serif text-xl italic">No active bookings to display.</p>
      </div>
    </div>
  );
}

function AddProductModal({ categories, onClose, onSuccess }: { categories: Category[], onClose: () => void, onSuccess: () => void }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price_1d: 0,
    price_3d: 0,
    price_7d: 0,
    category_id: categories[0]?.id || 1,
    images: ['https://picsum.photos/seed/new/800/1200'],
    sizes: ['S', 'M', 'L'],
    fabric: '',
    is_featured: false
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    if (res.ok) onSuccess();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/20 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="p-8 border-b border-gray-50 flex justify-between items-center">
          <h3 className="text-2xl font-display">Add New Outfit</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-50 rounded-full transition-colors"><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-8 space-y-8 overflow-y-auto">
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-4">Outfit Name</label>
              <input 
                required
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full bg-gray-50 border-none rounded-full px-6 py-4 text-sm focus:ring-2 focus:ring-brand-100 outline-none"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-4">1 Day Price</label>
                <input 
                  type="number"
                  required
                  value={formData.price_1d}
                  onChange={e => setFormData({...formData, price_1d: Number(e.target.value)})}
                  className="w-full bg-gray-50 border-none rounded-full px-6 py-4 text-sm focus:ring-2 focus:ring-brand-100 outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-4">3 Day Price</label>
                <input 
                  type="number"
                  required
                  value={formData.price_3d}
                  onChange={e => setFormData({...formData, price_3d: Number(e.target.value)})}
                  className="w-full bg-gray-50 border-none rounded-full px-6 py-4 text-sm focus:ring-2 focus:ring-brand-100 outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-4">7 Day Price</label>
                <input 
                  type="number"
                  required
                  value={formData.price_7d}
                  onChange={e => setFormData({...formData, price_7d: Number(e.target.value)})}
                  className="w-full bg-gray-50 border-none rounded-full px-6 py-4 text-sm focus:ring-2 focus:ring-brand-100 outline-none"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-4">Category</label>
              <select 
                value={formData.category_id}
                onChange={e => setFormData({...formData, category_id: Number(e.target.value)})}
                className="w-full bg-gray-50 border-none rounded-full px-6 py-4 text-sm focus:ring-2 focus:ring-brand-100 outline-none appearance-none"
              >
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-4">Fabric Details</label>
              <input 
                value={formData.fabric}
                onChange={e => setFormData({...formData, fabric: e.target.value})}
                className="w-full bg-gray-50 border-none rounded-full px-6 py-4 text-sm focus:ring-2 focus:ring-brand-100 outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-4">Description</label>
              <textarea 
                rows={4}
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
                className="w-full bg-gray-50 border-none rounded-[2rem] px-8 py-6 text-sm focus:ring-2 focus:ring-brand-100 outline-none resize-none"
              />
            </div>
            <div className="flex items-center space-x-3 ml-4">
              <input 
                type="checkbox" 
                checked={formData.is_featured}
                onChange={e => setFormData({...formData, is_featured: e.target.checked})}
                className="w-5 h-5 rounded border-gray-200 text-brand-500 focus:ring-brand-100"
              />
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Feature on Homepage</label>
            </div>
          </div>
          <button type="submit" className="w-full bg-gray-900 text-white py-5 rounded-full text-xs tracking-widest uppercase font-bold hover:bg-gray-800 transition-all soft-shadow">
            Save Outfit to Inventory
          </button>
        </form>
      </motion.div>
    </div>
  );
}

function X(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
  );
}
