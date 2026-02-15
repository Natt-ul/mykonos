"use client";
import { useProgress } from "@react-three/drei";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const { progress } = useProgress();
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (progress === 100) {
      // Small delay to ensure smooth transition
      const timer = setTimeout(() => setFinished(true), 1000);
      return () => clearTimeout(timer);
    }
  }, [progress]);

  useEffect(() => {
      // Disable scroll
      const originalOverflow = document.body.style.overflow;
      if (!finished) {
          document.body.style.overflow = "hidden";
      } else {
          document.body.style.overflow = "visible"; // Allow scroll
      }
      return () => { document.body.style.overflow = originalOverflow; };
  }, [finished]);

  return (
    <AnimatePresence>
      {!finished && (
        <motion.div
           initial={{ opacity: 1 }}
           exit={{ opacity: 0, transition: { duration: 1, ease: "easeInOut" } }}
           className="fixed inset-0 z-[100] bg-mykonos-deep flex flex-col items-center justify-center text-white"
        >
           {/* Logo Animation */}
           <motion.div 
             initial={{ opacity: 0, y: 20 }} 
             animate={{ opacity: 1, y: 0 }} 
             transition={{ duration: 0.8 }}
             className="text-5xl md:text-7xl font-playfair tracking-widest mb-8 text-mykonos-gold"
           >
             MYKONOS
           </motion.div>
           
           {/* Progress Line */}
           <div className="w-64 h-[1px] bg-white/10 rounded overflow-hidden relative">
             <motion.div 
               className="h-full bg-mykonos-gold absolute top-0 left-0" 
               initial={{ width: "0%" }}
               animate={{ width: `${progress}%` }} 
             />
           </div>
           
           <div className="mt-4 text-xs font-outfit tracking-widest opacity-40">
               {progress < 100 ? "LOADING ESSENCE..." : "ENTER EXPERIENCE"}
           </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
