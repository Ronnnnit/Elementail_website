"use client";

import React, { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { FacetedCrystalE } from "./FacetedCrystalE";

export function HeroCanvas() {
  const [mounted, setMounted] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePos({ x, y });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-full min-h-[350px] flex items-center justify-center relative">
        <div className="w-48 h-48 rounded-full bg-gradient-to-tr from-[#3d2e7c] via-[#8b7fe8] to-[#b8aef5] animate-pulse blur-2xl opacity-60" />
      </div>
    );
  }

  return (
    <div className="w-full h-full min-h-[350px] sm:min-h-[450px] relative flex items-center justify-center">
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 2]}
        className="w-full h-full"
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} color="#ffffff" />
        <directionalLight position={[-5, -5, -5]} intensity={0.5} color="#8b7fe8" />
        <pointLight position={[0, 0, 3]} intensity={2} color="#b8aef5" />

        <FacetedCrystalE mousePos={mousePos} />
      </Canvas>
    </div>
  );
}
