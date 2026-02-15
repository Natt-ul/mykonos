"use client";

import HeroScene from "@/components/HeroScene";
import Navbar from "@/components/Navbar";
import Preloader from "@/components/Preloader";
import EditorialText from "@/components/EditorialText";
import PostHeroContent from "@/components/PostHeroContent";
import { SceneController } from "@/components/SceneController";

export default function Home() {
  return (
    <main className="relative w-full min-h-screen">
      <Preloader />
      <Navbar />
      <SceneController>
        {/* Fixed 3D Background */}
        <HeroScene />
        
        {/* Scrollable Container driving the experience */}
        <div className="relative z-10 w-full">
          
          {/* Scene 1: Bottel Emergence / Intro */}
          <section className="h-screen w-full flex items-center justify-center pointer-events-none">
             <EditorialText>
                MYKONOS
                <span className="block text-sm md:text-2xl mt-4 tracking-[0.5em] font-outfit uppercase opacity-60">An Essence of Mystery</span>
             </EditorialText>
          </section>
  
          {/* Scene 2: Essence */}
          <section className="h-screen w-full flex items-center justify-start px-4 md:px-20 pointer-events-none">
             <EditorialText align="left">
                Crafted with<br/>
                <span className="text-mykonos-gold italic">Rare Aromatics</span>
             </EditorialText>
          </section>
  
          {/* Scene 3: Emotion */}
          <section className="h-screen w-full flex items-center justify-end px-4 md:px-20 pointer-events-none">
             <EditorialText align="right">
                Where Desire<br/>
                Meets <span className="font-serif italic">Elegance</span>
             </EditorialText>
          </section>
  
          {/* Scene 4: CTA */}
          <section className="h-[120vh] w-full flex items-center justify-center pointer-events-none">
             <div className="pointer-events-auto text-center">
                <EditorialText>
                   Reveal Your
                   <br />
                   <span className="italic">Signature</span>
                   
                   <div className="mt-12 flex justify-center">
                       <button className="px-10 py-4 border border-mykonos-gold text-mykonos-gold hover:bg-mykonos-gold hover:text-mykonos-black transition-all duration-500 tracking-[0.2em] text-sm uppercase font-bold relative overflow-hidden group">
                           <span className="relative z-10">Discover the Fragrance</span>
                           <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                       </button>
                   </div>
                </EditorialText>
             </div>
          </section>
  
          {/* Post-Hero Content */}
          <div className="relative bg-mykonos-deep"> 
             {/* Gradient fade from hero to content */}
             <div className="h-32 bg-gradient-to-b from-transparent to-mykonos-deep absolute -top-32 left-0 w-full pointer-events-none" />
             <PostHeroContent />
          </div>

        </div>
      </SceneController>
    </main>
  );
}
