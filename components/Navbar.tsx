"use client";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "Home", href: "/" },
    { name: "Story", href: "/story" },
    { name: "Fragrance", href: "/fragrance" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      {/* ... nav structure ... */}
      <nav className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center mix-blend-difference text-white pointer-events-none">
        <Link href="/" className="text-2xl font-playfair font-bold tracking-widest pointer-events-auto cursor-pointer">
          MYKONOS
        </Link>
        <button
          onClick={() => setIsOpen(true)}
          className="pointer-events-auto hover:text-mykonos-gold transition-colors"
        >
          <Menu size={32} />
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-mykonos-black flex flex-col justify-center items-center"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-8 right-8 text-white hover:text-mykonos-gold"
            >
              <X size={32} />
            </button>
            <div className="flex flex-col space-y-8 text-center">
              {menuItems.map((item, index) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                >
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                    className="text-5xl md:text-7xl font-playfair text-white hover:text-mykonos-gold transition-colors"
                  >
                    {item.name}
                  </motion.div>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
