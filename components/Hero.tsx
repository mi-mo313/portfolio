"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageSquare, ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX - window.innerWidth / 2) / 45,
        y: (e.clientY - window.innerHeight / 2) / 45,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 20 },
    },
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 md:px-8 overflow-hidden"
    >
      {/* 3D-Like Abstract Animated SVG Background */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none select-none">
        <motion.div
          style={{ x: mousePos.x, y: mousePos.y }}
          className="relative w-[320px] h-[320px] md:w-[600px] md:h-[600px] flex items-center justify-center"
        >
          {/* Animated Glowing Ring 1 */}
          <motion.div
            className="absolute inset-0 rounded-full border border-violet-500/10"
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          />

          {/* Animated Glowing Ring 2 */}
          <motion.div
            className="absolute w-[80%] h-[80%] rounded-full border border-dashed border-cyan-500/10"
            animate={{ rotate: -360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          />

          {/* Animated Glowing Ring 3 */}
          <motion.div
            className="absolute w-[60%] h-[60%] rounded-full border border-violet-500/20"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />

          {/* Floating Neon Mesh Dots */}
          <svg className="absolute w-[90%] h-[90%] opacity-35" viewBox="0 0 200 200">
            <defs>
              <linearGradient id="meshGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.8" />
              </linearGradient>
            </defs>
            <motion.path
              d="M 50 100 Q 75 50 100 100 T 150 100 T 200 100"
              fill="none"
              stroke="url(#meshGradient)"
              strokeWidth="0.75"
              animate={{
                d: [
                  "M 10 100 Q 50 20 100 100 T 190 100",
                  "M 10 100 Q 50 180 100 100 T 190 100",
                  "M 10 100 Q 50 20 100 100 T 190 100",
                ],
              }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.path
              d="M 100 10 Q 150 50 100 100 T 100 190"
              fill="none"
              stroke="url(#meshGradient)"
              strokeWidth="0.5"
              animate={{
                d: [
                  "M 100 10 Q 20 100 100 190",
                  "M 100 10 Q 180 100 100 190",
                  "M 100 10 Q 20 100 100 190",
                ],
              }}
              transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            />
            {/* Pulsing Dots */}
            <circle cx="100" cy="100" r="3" fill="#8b5cf6" className="animate-ping" />
            <circle cx="100" cy="100" r="2" fill="#8b5cf6" />
            <circle cx="50" cy="60" r="1.5" fill="#06b6d4" />
            <circle cx="150" cy="140" r="1.5" fill="#10b981" />
          </svg>
        </motion.div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-4xl text-center flex flex-col items-center">
        {/* Available for Hire Tag */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8 px-4 py-1.5 rounded-full glass-light border border-violet-500/20 text-xs font-semibold text-violet-400 flex items-center gap-2"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          Building modern web and mobile applications.
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-8xl font-extrabold tracking-tight mb-2 text-white"
          >
            Mohammad Almasri
          </motion.h1>

          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-5xl font-bold tracking-tight mb-6 bg-gradient-to-r from-violet-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent"
          >
            Software Engineer
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="max-w-2xl text-lg md:text-xl text-zinc-400 leading-relaxed mb-10 font-medium"
          >
            Software Engineer focused on building modern web applications, mobile apps, full-stack systems, and scalable digital products.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-4 justify-center"
          >
            <a
              href="#projects"
              onClick={(e) => handleScrollTo(e, "projects")}
              className="group flex h-12 items-center justify-center gap-2 rounded-full bg-white px-8 text-sm font-semibold text-black transition-all hover:bg-zinc-200"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, "contact")}
              className="flex h-12 items-center justify-center gap-2 rounded-full glass border border-white/10 px-8 text-sm font-semibold text-white transition-all hover:bg-white/5 hover:border-white/20"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Contact Me</span>
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Scroll Indicator */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center pointer-events-none">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-1.5 opacity-40 hover:opacity-85 transition-opacity pointer-events-auto"
        >
          <a
            href="#about"
            onClick={(e) => handleScrollTo(e, "about")}
            className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase cursor-pointer"
          >
            Scroll
          </a>
          <ArrowDown className="h-3.5 w-3.5 text-zinc-400" />
        </motion.div>
      </div>
    </section>
  );
}
