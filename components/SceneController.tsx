"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

const SceneContext = createContext<{ scene: number; progress: number }>({ scene: 0, progress: 0 });

export const SceneController = ({ children }: { children: React.ReactNode }) => {
  const [state, setState] = useState({ scene: 0, progress: 0 });

  useEffect(() => {
    const handleScroll = () => {
        const scroll = window.scrollY;
        const h = window.innerHeight;
        const max = document.body.scrollHeight - h;
        
        const totalProgress = Math.max(0, Math.min(1, scroll / max));
        const scene = Math.floor(scroll / h); // Rough scene index
        
        setState({ scene, progress: totalProgress });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return <SceneContext.Provider value={state}>{children}</SceneContext.Provider>;
};

export const useScene = () => useContext(SceneContext);
