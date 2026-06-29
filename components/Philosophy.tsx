"use client";

import { motion } from "framer-motion";
import { Sparkles, Terminal } from "lucide-react";

export default function Philosophy() {
  return (
    <section id="philosophy" className="relative py-28 md:py-36 px-4 md:px-8 border-t border-white/5 bg-zinc-950/10">
      {/* Background radial highlight */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.03),transparent_60%)] pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">
        {/* Animated icon decoration */}
        <motion.div
          initial={{ rotate: 0 }}
          whileInView={{ rotate: 360 }}
          viewport={{ once: true }}
          transition={{ duration: 2.5, ease: "linear" }}
          className="mb-8 p-3 rounded-full bg-violet-600/10 border border-violet-500/20 text-violet-400 w-fit"
        >
          <Sparkles className="h-6 w-6" />
        </motion.div>

        {/* Large quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-6"
        >
          <span className="text-[10px] font-bold tracking-widest text-violet-400 uppercase">Core Belief</span>
          
          <blockquote className="text-2xl md:text-4xl font-extrabold text-white leading-relaxed tracking-tight max-w-3xl">
            "Good software is not just code that works. It is code that someone else can understand, maintain, and build on. I try to hold myself to that standard in everything I ship."
          </blockquote>

          {/* Underline ornament */}
          <div className="w-16 h-[2px] bg-gradient-to-r from-violet-500 to-cyan-400 mx-auto mt-6 rounded-full" />
          
          <cite className="not-italic text-xs font-bold text-zinc-500 tracking-wider uppercase mt-3 block">
            Mohammad Almasri • Software Engineer
          </cite>
        </motion.div>

        {/* Technical Principles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 w-full text-left">
          {[
            {
              num: "01",
              title: "Write for Maintainability",
              desc: "Code will be read far more than it is written. I try to write code that is easy to follow, well-structured, and straightforward to change when requirements shift."
            },
            {
              num: "02",
              title: "Understand the Product",
              desc: "Engineering decisions affect what users experience. I find it useful to understand the product context before choosing an approach, not just the technical requirements."
            },
            {
              num: "03",
              title: "Own the Full Cycle",
              desc: "I am comfortable working across the stack and taking responsibility for features from development through deployment. That means caring about how code behaves in production, not just locally."
            }
          ].map((principle, idx) => (
            <motion.div
              key={principle.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass rounded-2xl p-6 hover:border-white/12 transition-all group"
            >
              <span className="block text-xs font-bold text-violet-400/60 mb-3">{principle.num}</span>
              <h4 className="text-sm font-bold text-white group-hover:text-violet-400 transition-colors">
                {principle.title}
              </h4>
              <p className="text-xs text-zinc-400 leading-relaxed mt-2">
                {principle.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
