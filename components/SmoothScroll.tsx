"use client";
import { ReactNode, useEffect } from "react";
import Lenis from "lenis";
import { lenisOptions } from "@/lib/lenis";

export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis(lenisOptions);

    // Sync with global window for debugging or other libs if needed
    // @ts-ignore
    window.lenis = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      // @ts-ignore
      delete window.lenis;
    };
  }, []);

  return <>{children}</>;
}
