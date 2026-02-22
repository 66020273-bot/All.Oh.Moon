import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 space-y-4">
          <span className="text-xs tracking-[0.3em] uppercase text-brand-400 font-bold">Get in Touch</span>
          <h1 className="text-5xl font-display">We'd Love to Hear from You</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Info */}
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-3xl font-display italic">Moonlit Concierge</h2>
              <p className="text-gray-500 leading-relaxed">
                Whether you have a question about a specific outfit, need help with sizing, or want to discuss a custom rental plan, our team is here to help you glow.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-brand-50 rounded-full flex items-center justify-center text-brand-400 shrink-0">
                  <Mail size={20} />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-widest">Email Us</p>
                  <p className="text-gray-500">hello@allohmoon.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-brand-50 rounded-full flex items-center justify-center text-brand-400 shrink-0">
                  <Phone size={20} />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-widest">Call Us</p>
                  <p className="text-gray-500">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-brand-50 rounded-full flex items-center justify-center text-brand-400 shrink-0">
                  <MapPin size={20} />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-widest">Visit Our Studio</p>
                  <p className="text-gray-500">123 Pastel Lane, Soft District<br />New York, NY 10001</p>
                </div>
              </div>
            </div>

            <div className="pt-10 border-t border-gray-100 space-y-6">
              <p className="text-xs font-bold uppercase tracking-widest">Follow Our Journey</p>
              <div className="flex space-x-6">
                <Instagram size={24} className="text-gray-400 hover:text-brand-400 cursor-pointer transition-colors" />
                <Facebook size={24} className="text-gray-400 hover:text-brand-400 cursor-pointer transition-colors" />
                <Twitter size={24} className="text-gray-400 hover:text-brand-400 cursor-pointer transition-colors" />
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-10 md:p-16 rounded-[3rem] border border-gray-100 soft-shadow">
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-4">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="Jane Doe" 
                    className="w-full bg-gray-50 border-none rounded-full px-6 py-4 text-sm focus:ring-2 focus:ring-brand-100 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-4">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="jane@example.com" 
                    className="w-full bg-gray-50 border-none rounded-full px-6 py-4 text-sm focus:ring-2 focus:ring-brand-100 outline-none"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-4">Subject</label>
                <select className="w-full bg-gray-50 border-none rounded-full px-6 py-4 text-sm focus:ring-2 focus:ring-brand-100 outline-none appearance-none">
                  <option>General Inquiry</option>
                  <option>Rental Question</option>
                  <option>Sizing Help</option>
                  <option>Collaborations</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-4">Message</label>
                <textarea 
                  rows={5}
                  placeholder="How can we help you glow?" 
                  className="w-full bg-gray-50 border-none rounded-[2rem] px-8 py-6 text-sm focus:ring-2 focus:ring-brand-100 outline-none resize-none"
                ></textarea>
              </div>
              <button className="w-full bg-gray-900 text-white py-5 rounded-full text-xs tracking-widest uppercase font-bold hover:bg-gray-800 transition-all flex items-center justify-center space-x-3 soft-shadow">
                <span>Send Message</span>
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-32 h-[400px] rounded-[3rem] overflow-hidden bg-gray-100 relative">
          <img 
            src="https://picsum.photos/seed/map/1600/400?grayscale" 
            className="w-full h-full object-cover opacity-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl soft-shadow text-center space-y-2">
              <MapPin size={32} className="text-brand-400 mx-auto mb-4" />
              <h4 className="font-serif text-xl">Visit Our Studio</h4>
              <p className="text-gray-500 text-sm">123 Pastel Lane, Soft District, NY</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
