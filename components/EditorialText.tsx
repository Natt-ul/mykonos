"use client";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef } from "react";

interface EditorialTextProps {
  children: React.ReactNode;
  align?: "left" | "center" | "right";
  className?: string;
}

export default function EditorialText({ children, align = "center", className = "" }: EditorialTextProps) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5, 0.5, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const scale = useTransform(scrollYProgress, [0.4, 0.6], [0.9, 1.1]);

  const alignClass = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  }[align];

  return (
    <motion.div
      ref={ref}
      style={{ opacity, y, scale }}
      className={`flex flex-col justify-center ${alignClass} ${className} min-h-[50vh]`}
    >
      <div className="font-playfair text-4xl md:text-8xl tracking-tight leading-none text-white mix-blend-screen">
        {children}
      </div>
    </motion.div>
  );
}
