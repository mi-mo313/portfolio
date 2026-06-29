"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function BackgroundGrid() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  if (!isMounted) {
    return <div className="fixed inset-0 -z-50 h-screen w-screen bg-black" />;
  }

  return (
    <div className="fixed inset-0 -z-50 h-screen w-screen overflow-hidden bg-black">
      {/* Dynamic Grid Mesh */}
      <div className="grid-mesh grid-mesh-glow absolute inset-0 opacity-40 pointer-events-none" />

      {/* Radial Gradient Glowing Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Violet Blob */}
        <motion.div
          className="absolute -top-[10%] -left-[10%] h-[50vw] w-[50vw] rounded-full bg-violet-600/10 blur-[120px]"
          animate={{
            x: [0, 50, -50, 0],
            y: [0, -30, 40, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Cyan Blob */}
        <motion.div
          className="absolute top-[30%] -right-[10%] h-[45vw] w-[45vw] rounded-full bg-cyan-600/10 blur-[130px]"
          animate={{
            x: [0, -40, 30, 0],
            y: [0, 50, -40, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Emerald Blob */}
        <motion.div
          className="absolute -bottom-[10%] left-[20%] h-[50vw] w-[50vw] rounded-full bg-emerald-600/5 blur-[140px]"
          animate={{
            x: [0, 30, -30, 0],
            y: [0, -40, 50, 0],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Dynamic Cursor Light (Follows mouse smoothly) */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 opacity-50"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(139, 92, 246, 0.08), transparent 80%)`,
        }}
      />

      {/* Subtle Noise Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.015] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
    </div>
  );
}
