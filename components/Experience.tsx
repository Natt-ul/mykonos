"use client";

import BottleSequence from "./BottleSequence";
import FragranceLayers from "./FragranceLayers";

export default function Experience() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} color="#d4af37" />
      <BottleSequence />
      <FragranceLayers />
      
      {/* Fog for atmosphere */}
      <fog attach="fog" args={["#1a0b2e", 5, 15]} />
    </>
  );
}
