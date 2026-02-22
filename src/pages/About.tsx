import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              <span className="text-xs tracking-[0.3em] uppercase text-brand-400 font-bold">Our Story</span>
              <h1 className="text-6xl font-display leading-tight">Born from a Dream of <span className="italic">Sustainable Elegance</span></h1>
            </motion.div>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-gray-500 leading-relaxed text-lg"
            >
              All.Oh.Moon was founded on the belief that every woman deserves to glow in premium, high-end fashion without the burden of ownership or the environmental cost of fast fashion.
            </motion.p>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-gray-500 leading-relaxed"
            >
              Inspired by the minimalist aesthetics of Seoul and Tokyo, we curate a collection of soft-luxury pieces that celebrate femininity, grace, and conscious living. Our name reflects our philosophy: like the moon, your style should be a gentle, radiant presence that changes with the seasons but remains timelessly beautiful.
            </motion.p>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden soft-shadow">
              <img src="https://picsum.photos/seed/about1/800/1000" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute -bottom-10 -left-10 w-64 aspect-square rounded-full overflow-hidden border-8 border-white soft-shadow hidden md:block">
              <img src="https://picsum.photos/seed/about2/400/400" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
          <div className="space-y-6 text-center">
            <h3 className="text-2xl font-display italic">Sustainable Fashion</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Reducing textile waste by promoting a circular fashion economy. Wear beautifully, waste less.</p>
          </div>
          <div className="space-y-6 text-center">
            <h3 className="text-2xl font-display italic">Curated Quality</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Every piece is hand-selected for its fabric quality, craftsmanship, and aesthetic appeal.</p>
          </div>
          <div className="space-y-6 text-center">
            <h3 className="text-2xl font-display italic">Empowering Style</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Fashion is a tool for confidence. We provide the wardrobe so you can focus on the moment.</p>
          </div>
        </div>

        {/* Philosophy */}
        <div className="bg-brand-50 rounded-[4rem] p-12 md:p-24 text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-display italic">"Wear beautifully. Waste less."</h2>
          <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Our mission is to make luxury fashion accessible and sustainable. We believe in the power of a shared wardrobe to create a more beautiful world, one rental at a time.
          </p>
        </div>
      </div>
    </div>
  );
}
