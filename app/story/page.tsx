"use client";

import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";

export default function StoryPage() {
  return (
    <div className="bg-mykonos-deep text-white min-h-screen">
      <Navbar />
      
      {/* Header */}
      <section className="h-[70vh] flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1605265058749-78afeb7b5bdc?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-mykonos-deep" />
        
        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1 }}
           className="relative z-10 text-center px-4"
        >
          <h1 className="text-6xl md:text-9xl font-playfair mb-6">Our Heritage</h1>
          <p className="text-mykonos-gold tracking-widest uppercase">Since 2026</p>
        </motion.div>
      </section>

      {/* Content */}
      <section className="max-w-4xl mx-auto px-6 py-20 leading-relaxed text-lg md:text-xl font-light opacity-90">
        <p className="mb-10 first-letter:text-5xl first-letter:font-playfair first-letter:mr-2 first-letter:float-left">
          From the rocky cliffs of the Aegean to the gilded palaces of the East, Mykonos is more than a fragrance—it is a journey. 
          Founded by a collective of avant-garde perfumers, we sought to break the boundaries of traditional scent-making.
        </p>
        <p className="mb-10">
          Our ingredients are harvested at the peak of their potency. We work directly with farmers in Grasse, Madagascar, and Cambodia to ensure ethical sourcing and supreme quality.
          Each bottle is hand-filled, sealed with gold thread, and inspected for perfection.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-20">
            <div className="h-96 bg-neutral-800 rounded-lg overflow-hidden relative group">
                 <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1595867275463-c7ad92994998?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center hover:scale-110 transition-transform duration-1000" />
            </div>
            <div className="h-96 bg-neutral-800 rounded-lg overflow-hidden relative group">
                 <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1616486029423-aaa478965c96?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center hover:scale-110 transition-transform duration-1000" />
            </div>
        </div>

        <h2 className="text-4xl font-playfair mb-8 text-mykonos-gold text-center">The Process</h2>
        <p className="mb-10">
           Maceration takes place over six months in cool, dark cellars. This slow aging allows the alcohol to soften and the oils to marry, creating a seamless olfactory profile that lasts for hours on the skin.
        </p>
      </section>

      {/* Footer */}
      <footer className="py-20 text-center border-t border-white/10 opacity-60">
        <p className="font-playfair">MYKONOS</p>
      </footer>
    </div>
  );
}
