"use client";

import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";

const fragrances = [
  { name: "Mykonos Nuit", desc: "A dark, mysterious blend of Oud and Amber.", price: "$120", image: "https://images.unsplash.com/photo-1594833917812-78d102c9ae2f?q=80&w=800&auto=format&fit=crop" },
  { name: "Mykonos Day", desc: "Crisp Fig and Sea Salt for the golden hour.", price: "$110", image: "https://images.unsplash.com/photo-1585675545229-23c310c3fb71?q=80&w=800&auto=format&fit=crop" },
  { name: "Mykonos Gold", desc: "Opulent Saffron and Madagascar Vanilla.", price: "$140", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop" },
  { name: "Mykonos Rose", desc: "Velvet Rose petals crushed with pink pepper.", price: "$125", image: "https://images.unsplash.com/photo-1563170351-be82bc888aa4?q=80&w=800&auto=format&fit=crop" },
];

export default function FragrancePage() {
  return (
    <div className="bg-mykonos-deep text-white min-h-screen">
      <Navbar />
      
      <div className="pt-40 px-6 md:px-20 pb-20">
         <motion.div 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           className="text-center mb-20"
         >
             <h1 className="text-5xl md:text-8xl font-playfair mb-6">The Collection</h1>
             <p className="text-mykonos-gold max-w-xl mx-auto opacity-80">Discover our signature essences, each crafted to evoke a specific memory and emotion.</p>
         </motion.div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
             {fragrances.map((f, i) => (
                 <motion.div 
                   key={i}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                   className="group cursor-pointer"
                 >
                     <div className="aspect-[4/5] bg-neutral-900 overflow-hidden relative mb-8">
                         <div 
                           className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
                           style={{ backgroundImage: `url(${f.image})` }} 
                         />
                         <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                     </div>
                     <div className="flex justify-between items-baseline border-b border-white/20 pb-4">
                         <h2 className="text-3xl font-playfair">{f.name}</h2>
                         <span className="font-outfit text-xl">{f.price}</span>
                     </div>
                     <p className="mt-4 opacity-60 font-light">{f.desc}</p>
                     <button className="mt-6 text-xs uppercase tracking-widest text-mykonos-gold hover:text-white transition-colors">
                         Add to Cart
                     </button>
                 </motion.div>
             ))}
         </div>
      </div>
    </div>
  );
}
