"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";

const products = [
  { name: "Mykonos Nuit", price: "$120", note: "Oud & Amber", color: "bg-purple-900" },
  { name: "Mykonos Day", price: "$110", note: "Fig & Sea Salt", color: "bg-blue-900" },
  { name: "Mykonos Gold", price: "$140", note: "Saffron & Vanilla", color: "bg-yellow-900" },
];

export default function PostHeroContent() {
  return (
    <div className="relative z-10 bg-mykonos-deep text-white">
       
       {/* Spacer to transition from Hero */}
       <div className="h-32 bg-gradient-to-b from-transparent to-mykonos-deep pointer-events-none" />

       {/* 1. Brand Statement */}
       <section className="py-32 px-6 flex justify-center">
           <motion.div 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8 }}
             className="max-w-4xl text-center"
           >
               <h2 className="text-sm tracking-[0.3em] text-mykonos-gold mb-6 uppercase">The Philosophy</h2>
               <p className="text-3xl md:text-5xl font-playfair leading-tight mb-8">
                   "Perfume is the key to our memories. <br/>
                   <span className="opacity-50 italic">It captures the essence of a moment."</span>
               </p>
               <div className="h-[1px] w-24 bg-mykonos-gold mx-auto" />
           </motion.div>
       </section>

       {/* 2. The Collection */}
       <section className="py-20 px-6 md:px-20">
           <div className="flex justify-between items-end mb-16">
               <h2 className="text-4xl font-playfair">The Collection</h2>
               <button className="hidden md:flex items-center gap-2 text-mykonos-gold hover:opacity-80 transition-opacity uppercase text-xs tracking-widest">
                   View All <ArrowRight size={14} />
               </button>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {products.map((p, i) => (
                   <motion.div 
                     key={i}
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     transition={{ delay: i * 0.1 }}
                     className="group cursor-pointer"
                   >
                       {/* Product Image Placeholder */}
                       <div className={`aspect-[3/4] ${p.color} bg-opacity-20 mb-6 relative overflow-hidden`}>
                           <div className="absolute inset-0 bg-white/5 group-hover:bg-white/10 transition-colors" />
                           {/* Add an actual image here if available */}
                           <div className="absolute inset-0 flex items-center justify-center text-white/10 font-playfair text-6xl">
                               M
                           </div>
                       </div>
                       
                       <div className="flex justify-between items-start">
                           <div>
                               <h3 className="text-2xl font-playfair mb-1">{p.name}</h3>
                               <p className="text-sm opacity-60 uppercase tracking-wider">{p.note}</p>
                           </div>
                           <span className="text-lg font-outfit">{p.price}</span>
                       </div>
                   </motion.div>
               ))}
           </div>
           <div className="mt-12 flex justify-center md:hidden">
               <button className="flex items-center gap-2 text-mykonos-gold text-xs tracking-widest uppercase">
                   View All <ArrowRight size={14} />
               </button>
           </div>
       </section>

       {/* 3. Split Feature Section */}
       <section className="py-22 grid grid-cols-1 md:grid-cols-2">
           <div className="h-[80vh] md:h-screen bg-neutral-900 relative">
               {/* Image Placeholder */}
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center grayscale hover:grayscale-0 transition-all duration-1000" />
           </div>
           <div className="flex flex-col justify-center px-10 md:px-32 py-20 bg-mykonos-violet/20">
               <h2 className="text-sm tracking-[0.3em] text-mykonos-gold mb-6 uppercase">The Craft</h2>
               <h3 className="text-4xl md:text-5xl font-playfair mb-8 leading-tight">
                   Sourced from <br/>
                   <span className="italic opacity-70">the rarest gardens.</span>
               </h3>
               <p className="opacity-70 leading-relaxed mb-10 font-light">
                   Our perfumers travel the globe to source ingredients that tell a story. 
                   From the sun-dried bergamot of Calabria to the deep, resinous oud of Cambodia, 
                   every note is selected for its purity and emotional resonance.
               </p>
               <button className="self-start border-b border-white pb-2 hover:border-mykonos-gold hover:text-mykonos-gold transition-colors text-sm uppercase tracking-widest">
                   Read our Story
               </button>
           </div>
       </section>

       {/* 4. Ingredients / Notes */}
       <section className="py-32 px-6 md:px-20 bg-mykonos-black">
           <h2 className="text-center text-4xl font-playfair mb-20 text-mykonos-gold">Olfactory Palette</h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
                <div className="text-center group">
                    <div className="w-full aspect-square rounded-full border border-white/10 flex items-center justify-center mb-8 mx-auto relative overflow-hidden max-w-[200px]">
                        <div className="absolute inset-0 bg-white/5 group-hover:scale-110 transition-transform duration-700" />
                        <span className="relative z-10 text-2xl font-serif italic">Top</span>
                    </div>
                    <h4 className="text-xl mb-2">The Opening</h4>
                    <p className="text-sm opacity-50 px-8">Fresh Sicilian Lemon, Wild Fig, and notes of crushed Green Leaves.</p>
                </div>
                <div className="text-center group">
                    <div className="w-full aspect-square rounded-full border border-white/10 flex items-center justify-center mb-8 mx-auto relative overflow-hidden max-w-[200px]">
                        <div className="absolute inset-0 bg-white/5 group-hover:scale-110 transition-transform duration-700" />
                        <span className="relative z-10 text-2xl font-serif italic">Heart</span>
                    </div>
                    <h4 className="text-xl mb-2">The Soul</h4>
                    <p className="text-sm opacity-50 px-8">Midnight Jasmine, Moroccan Rose, and a whisper of Spiced Saffron.</p>
                </div>
                <div className="text-center group">
                    <div className="w-full aspect-square rounded-full border border-white/10 flex items-center justify-center mb-8 mx-auto relative overflow-hidden max-w-[200px]">
                        <div className="absolute inset-0 bg-white/5 group-hover:scale-110 transition-transform duration-700" />
                        <span className="relative z-10 text-2xl font-serif italic">Base</span>
                    </div>
                    <h4 className="text-xl mb-2">The Memory</h4>
                    <p className="text-sm opacity-50 px-8">Warm Amber, Madagascar Vanilla, and mysterious Agarwood (Oud).</p>
                </div>
           </div>
       </section>

       {/* 5. Press / Social Proof */}
       <section className="py-20 border-t border-white/5">
            <div className="flex flex-wrap justify-center gap-12 md:gap-32 opacity-30 grayscale mix-blend-screen">
                <h3 className="text-3xl font-serif">VOGUE</h3>
                <h3 className="text-3xl font-serif">ELLE</h3>
                <h3 className="text-3xl font-serif">BAZAAR</h3>
                <h3 className="text-3xl font-serif">GQ</h3>
            </div>
            <div className="mt-20 text-center">
                <div className="flex justify-center gap-1 text-mykonos-gold mb-4">
                    {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-xl font-playfair italic max-w-2xl mx-auto opacity-80">
                    "Mykonos isn't just a perfume; it's an identity. The longevity is incredible, and the scent evolves beautifully throughout the day."
                </p>
                <div className="mt-4 text-xs tracking-widest opacity-50 uppercase">— Sarah J., Verified Buyer</div>
            </div>
       </section>

       {/* 6. Footer */}
       <footer className="bg-black py-20 px-6 md:px-20 border-t border-white/10">
           <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
               <div className="col-span-1 md:col-span-2">
                   <h2 className="text-4xl font-playfair mb-6 tracking-wider">MYKONOS</h2>
                   <p className="max-w-md opacity-60 leading-relaxed font-light">
                       Handcrafted in limited batches. A tribute to the eternal mystery of scent.
                   </p>
               </div>
               <div>
                   <h4 className="text-sm tracking-widest uppercase mb-6 opacity-40">Explore</h4>
                   <ul className="space-y-4 text-sm opacity-70">
                       <li><a href="#" className="hover:text-mykonos-gold transition-colors">Shop All</a></li>
                       <li><a href="#" className="hover:text-mykonos-gold transition-colors">Best Sellers</a></li>
                       <li><a href="#" className="hover:text-mykonos-gold transition-colors">Discovery Sets</a></li>
                       <li><a href="#" className="hover:text-mykonos-gold transition-colors">Gift Cards</a></li>
                   </ul>
               </div>
               <div>
                   <h4 className="text-sm tracking-widest uppercase mb-6 opacity-40">Support</h4>
                   <ul className="space-y-4 text-sm opacity-70">
                       <li><a href="#" className="hover:text-mykonos-gold transition-colors">Contact Us</a></li>
                       <li><a href="#" className="hover:text-mykonos-gold transition-colors">Shipping & Returns</a></li>
                       <li><a href="#" className="hover:text-mykonos-gold transition-colors">FAQ</a></li>
                       <li><a href="#" className="hover:text-mykonos-gold transition-colors">Privacy Policy</a></li>
                   </ul>
               </div>
           </div>
           
            <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-white/30 tracking-widest uppercase">
                <p>&copy; 2026 Mykonos Fragrance.</p>
                <div className="flex gap-6">
                    <a href="#" className="hover:text-white transition-colors">Instagram</a>
                    <a href="#" className="hover:text-white transition-colors">TikTok</a>
                    <a href="#" className="hover:text-white transition-colors">Twitter</a>
                </div>
            </div>
       </footer>
    </div>
  );
}
