"use client";

import { motion } from "framer-motion";
import { Layers, CheckCircle2, ArrowUpRight, ShieldCheck, ShoppingBag } from "lucide-react";

export default function UniWay() {
  const customerCapabilities = [
    "Browse imported products from global retailers",
    "Place orders directly through UniWay",
    "Pay using supported local payment methods",
    "Purchase gift cards",
    "Track orders in real time",
    "Have products delivered directly to their doorstep in Syria"
  ];

  const technicalResponsibilities = [
    "System Architecture",
    "UI/UX Design",
    "Frontend Development",
    "Backend Development",
    "Authentication & Authorization",
    "Database Design",
    "API Development",
    "DevOps & Vercel Deployments",
    "Cloudflare Configurations",
    "Performance Optimization",
    "Security & Protection",
    "Production Monitoring"
  ];

  return (
    <section id="uniway" className="relative py-24 md:py-32 px-4 md:px-8 border-t border-white/5 bg-zinc-950/20">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="text-xs font-bold tracking-widest text-violet-400 uppercase">Startup Case Study</span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
              UniWay
            </h2>
            <p className="text-zinc-400 text-sm md:text-base font-semibold mt-1">
              Founder & Full Stack Engineer
            </p>
          </div>
          <a
            href="https://uniway-sy.shop"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-xl glass hover:bg-white/5 text-white w-fit flex-shrink-0"
          >
            <span>Visit uniway-sy.shop</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column: Product Context and Impact */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div className="flex flex-col gap-6 text-zinc-300 text-sm md:text-base leading-relaxed">
              <p className="text-white font-medium text-base md:text-lg">
                UniWay was a Syrian e-commerce platform built completely from scratch to simplify international shopping for local customers.
              </p>
              <p>
                The platform enabled users to purchase products from international marketplaces such as Shein, Amazon, and other global retailers without needing to deal with international shipping or payment limitations.
              </p>

              {/* What customers could do */}
              <div className="mt-4">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <ShoppingBag className="h-4 w-4 text-violet-400" /> Customer Features Built
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-zinc-400">
                  {customerCapabilities.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-violet-400 mt-1.5 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Lifecycle quote */}
            <div className="mt-8 pt-6 border-t border-white/5">
              <div className="flex items-start gap-3 text-xs text-zinc-400 bg-white/[0.02] border border-white/5 rounded-2xl p-4">
                <ShieldCheck className="h-5 w-5 text-violet-400 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-white mb-1">Complete SDLC Ownership</h4>
                  <p className="leading-relaxed">
                    Building the entire platform alone provided hands-on experience across the complete software development lifecycle—from product design, layout framing, database queries, to production deployments and scaling.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Engineering Responsibilities Checklist */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 glass rounded-3xl p-6 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
                <Layers className="h-4 w-4 text-violet-400" /> Engineering Scope
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                {technicalResponsibilities.map((resp) => (
                  <div key={resp} className="flex items-center gap-2 text-xs text-zinc-300">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                    <span>{resp}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-bold text-zinc-500">
              <span>Next.js • Supabase • Cloudflare</span>
              <span>100% Solo Build</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
