"use client";

import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <div className="bg-mykonos-deep text-white min-h-screen">
      <Navbar />
      
      <div className="min-h-screen flex flex-col md:flex-row">
          {/* Info Side */}
          <div className="w-full md:w-1/2 p-12 md:p-32 flex flex-col justify-center border-r border-white/5">
              <motion.div
                 initial={{ opacity: 0, x: -50 }}
                 animate={{ opacity: 1, x: 0 }}
                 transition={{ duration: 0.8 }}
              >
                  <h2 className="text-sm tracking-[0.3em] text-mykonos-gold mb-6 uppercase">Get in Touch</h2>
                  <h1 className="text-5xl md:text-7xl font-playfair mb-12">Let's start a conversation.</h1>
                  
                  <div className="space-y-8 font-light opacity-80">
                      <div>
                          <h3 className="uppercase text-xs tracking-widest mb-2 opacity-50">Email</h3>
                          <p className="text-xl">concierge@mykonos.com</p>
                      </div>
                      <div>
                          <h3 className="uppercase text-xs tracking-widest mb-2 opacity-50">Address</h3>
                          <p className="text-xl">123 Luxury Lane<br/>Paris, France 75001</p>
                      </div>
                      <div>
                          <h3 className="uppercase text-xs tracking-widest mb-2 opacity-50">Socials</h3>
                          <div className="flex gap-4">
                              <a href="#" className="hover:text-mykonos-gold transition-colors">Instagram</a>
                              <a href="#" className="hover:text-mykonos-gold transition-colors">Twitter</a>
                          </div>
                      </div>
                  </div>
              </motion.div>
          </div>
          
          {/* Form Side */}
          <div className="w-full md:w-1/2 p-12 md:p-32 flex flex-col justify-center bg-white/5">
               <motion.form 
                 initial={{ opacity: 0, y: 50 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ duration: 0.8, delay: 0.2 }}
                 className="space-y-12"
               >
                   <div className="relative group">
                       <input 
                         type="text" 
                         placeholder="Your Name" 
                         className="w-full bg-transparent border-b border-white/20 py-4 focus:outline-none focus:border-mykonos-gold transition-colors placeholder:text-white/20 text-xl font-playfair"
                       />
                   </div>
                   <div className="relative group">
                       <input 
                         type="email" 
                         placeholder="Email Address" 
                         className="w-full bg-transparent border-b border-white/20 py-4 focus:outline-none focus:border-mykonos-gold transition-colors placeholder:text-white/20 text-xl font-playfair"
                       />
                   </div>
                   <div className="relative group">
                       <input 
                         type="text" 
                         placeholder="Subject" 
                         className="w-full bg-transparent border-b border-white/20 py-4 focus:outline-none focus:border-mykonos-gold transition-colors placeholder:text-white/20 text-xl font-playfair"
                       />
                   </div>
                   <div className="relative group">
                       <textarea 
                         placeholder="Your Message" 
                         rows={4}
                         className="w-full bg-transparent border-b border-white/20 py-4 focus:outline-none focus:border-mykonos-gold transition-colors placeholder:text-white/20 text-xl font-playfair resize-none"
                       />
                   </div>
                   
                   <button className="px-10 py-4 border border-white/20 hover:bg-mykonos-gold hover:text-black hover:border-mykonos-gold transition-all duration-300 tracking-widest uppercase text-xs">
                       Send Message
                   </button>
               </motion.form>
          </div>
      </div>
    </div>
  );
}
