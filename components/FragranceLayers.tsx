"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Cloud, Sparkles } from "@react-three/drei";
import * as THREE from "three";

export default function FragranceLayers() {
  return (
    <group>
        {/* gold dust */}
        <Sparkles 
            count={200} 
            scale={10} 
            size={4} 
            speed={0.4} 
            opacity={0.5} 
            color="#d4af37" 
        />
        
        {/* Smoke / Mist - using Cloud for convenience or billboarding planes */}
        {/* Cloud is heavy, using low segments */}
        <Cloud 
            opacity={0.3} 
            speed={0.2} 
            bounds={[10, 2, 2]}
            segments={10} 
            position={[0, -2, -2]}
            color="#2d1b4e"
        />

        {/* Interactive drift could go here if we used custom shader, 
            Sparkles handles simple movement */}
    </group>
  );
}
