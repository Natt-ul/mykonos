"use client";

import { useTexture, useScroll } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

// Optimization: Load every Nth frame to reduce memory usage
// 240 frames * 1MB = 240MB (Too heavy). Stride 5 = ~50MB.
const FRAME_COUNT = 240;
const STRIDE = 5; 

export default function BottleSequence() {
  const meshRef = useRef<THREE.Mesh>(null);
  const scrollData = useScroll(); // Use this if wrapped in ScrollControls, otherwise custom logic needed.
  
  // Generate paths
  const framePaths = useMemo(() => {
    const paths = [];
    for (let i = 1; i <= FRAME_COUNT; i += STRIDE) {
      const pad = String(i).padStart(3, "0");
      paths.push(`/perfume-sequence/ezgif-frame-${pad}.png`);
    }
    return paths;
  }, []);

  // Preload textures
  // Note: useTexture can take an array.
  const textures = useTexture(framePaths);
  
  // Fix texture encoding/color space if needed
  useEffect(() => {
    textures.forEach(t => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.minFilter = THREE.LinearFilter;
      t.magFilter = THREE.LinearFilter;
    });
  }, [textures]);

  const { viewport } = useThree();

  // Scroll Sync Logic
  // We need to map global scroll to frame index.
  // Ideally passed via props or context.
  
  useFrame(() => {
    if (!meshRef.current) return;
    
    // Calculate scroll progress based on 400vh (4 screens)
    // The bottle sequence should finish when we scroll past the hero sections.
    const scrollY = window.scrollY;
    const heroHeight = window.innerHeight * 4; 
    const progress = Math.max(0, Math.min(1, scrollY / heroHeight));
    
    // Map progress to texture index
    const totalLoadedFrames = textures.length;
    // Map 0-1 progress to 0-(total-1) frames
    const frameIndex = Math.floor(progress * (totalLoadedFrames - 1));
    
    // Update texture
    if (textures[frameIndex]) {
        // @ts-ignore
      meshRef.current.material.map = textures[frameIndex];
      // @ts-ignore
      meshRef.current.material.needsUpdate = true;
    }
    
    // Fade out bottle when scrolling past hero
    if (scrollY > heroHeight) {
       // @ts-ignore
       meshRef.current.material.opacity = Math.max(0, 1 - (scrollY - heroHeight) / 500);
    } else {
       // @ts-ignore
       meshRef.current.material.opacity = 1;
    }
    
    // Rotation removed as per request to prevent cut
  });

  // Aspect ratio of the media (1920x1080 as requested)
  const imageAspect = 1920 / 1080;
  const viewportAspect = viewport.width / viewport.height;

  // "Cover" logic with safety buffer
  const buffer = 1.02;
  let scaleWidth, scaleHeight;

  if (viewportAspect > imageAspect) {
    scaleWidth = viewport.width * buffer;
    scaleHeight = (viewport.width / imageAspect) * buffer;
  } else {
    scaleHeight = viewport.height * buffer;
    scaleWidth = (viewport.height * imageAspect) * buffer;
  }

  return (
    <mesh ref={meshRef} position={[0, 0, 0]} scale={[scaleWidth, scaleHeight, 1]}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial transparent opacity={1} side={THREE.DoubleSide} />
    </mesh>
  );
}
