import { motion } from 'motion/react';
import { Calendar, Shield, Truck, Sparkles, Clock, Heart } from 'lucide-react';

export default function Services() {
  const plans = [
    { name: "Day Glow", duration: "1 Day", price: "Starting at $35", desc: "Perfect for quick photoshoots or evening events.", features: ["Express delivery", "Minor stain cover", "Next-day return"] },
    { name: "Weekend Reverie", duration: "3 Days", price: "Starting at $85", desc: "Our most popular choice for weddings and graduations.", features: ["Standard delivery", "Minor stain cover", "Reusable return bag"] },
    { name: "Weekly Muse", duration: "7 Days", price: "Starting at $180", desc: "Ideal for vacations, fashion weeks, or multiple events.", features: ["Standard delivery", "Minor stain cover", "Flexible return date"] }
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 space-y-4">
          <span className="text-xs tracking-[0.3em] uppercase text-brand-400 font-bold">Rental Services</span>
          <h1 className="text-5xl font-display">How We Style Your Moments</h1>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {plans.map((plan, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-[3rem] border border-gray-100 soft-shadow space-y-8 flex flex-col"
            >
              <div className="space-y-2">
                <h3 className="text-2xl font-display italic">{plan.name}</h3>
                <p className="text-xs tracking-widest uppercase text-gray-400">{plan.duration}</p>
              </div>
              <p className="text-3xl font-serif">{plan.price}</p>
              <p className="text-gray-500 text-sm leading-relaxed flex-grow">{plan.desc}</p>
              <ul className="space-y-3 pt-6 border-t border-gray-50">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-center text-xs text-gray-400 uppercase tracking-widest">
                    <Sparkles size={12} className="mr-2 text-brand-300" />
                    {f}
                  </li>
                ))}
              </ul>
              <button className="w-full py-4 rounded-full border border-gray-900 text-xs tracking-widest uppercase font-bold hover:bg-gray-900 hover:text-white transition-all">
                Select Plan
              </button>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <div className="space-y-16 mb-32">
          <h2 className="text-4xl font-display text-center">Your Rental Timeline</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-gray-100 -z-10" />
            {[
              { icon: <Calendar />, title: "Book", desc: "Reserve your outfit online 2-4 weeks in advance." },
              { icon: <Truck />, title: "Receive", desc: "Arrives 1-2 days before your event date." },
              { icon: <Sparkles />, title: "Enjoy", desc: "Wear it and glow. Tag us @allohmoon!" },
              { icon: <Clock />, title: "Return", desc: "Drop at any post office on your return date." }
            ].map((step, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl text-center space-y-4 border border-gray-50 soft-shadow">
                <div className="w-12 h-12 bg-brand-50 rounded-full flex items-center justify-center mx-auto text-brand-400">
                  {step.icon}
                </div>
                <h4 className="font-serif text-lg">{step.title}</h4>
                <p className="text-gray-500 text-xs leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto space-y-12">
          <h2 className="text-4xl font-display text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              { q: "What if I stain or damage the dress?", a: "Our rental price includes minor stain and wear insurance. For significant damage, we will assess the repair cost. Please do not attempt to clean the items yourself." },
              { q: "How do I return my rental?", a: "Every order comes with a prepaid return label and a reusable shipping bag. Simply pack the item and drop it off at any authorized shipping center." },
              { q: "Can I cancel my reservation?", a: "Yes, you can cancel up to 14 days before your rental start date for a full refund. Cancellations within 14 days will receive store credit." }
            ].map((faq, i) => (
              <div key={i} className="p-8 rounded-3xl bg-gray-50/50 border border-gray-50 space-y-4">
                <h4 className="font-serif text-lg italic">{faq.q}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
