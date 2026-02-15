"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useState } from "react";
import Experience from "./Experience";
import { Preload } from "@react-three/drei";

export default function HeroScene() {
  return (
    <div className="fixed inset-0 z-0 h-screen w-full pointer-events-none bg-mykonos-deep">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <Experience />
        </Suspense>
        <Preload all />
      </Canvas>
    </div>
  );
}
