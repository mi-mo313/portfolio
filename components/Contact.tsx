"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, Copy, Check } from "lucide-react";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

interface ContactItem {
  label: string;
  value: string;
  href?: string;
  icon: any;
  glowColor: string;
}

export default function Contact() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const contactItems: ContactItem[] = [
    {
      label: "Phone",
      value: "+963 930 730 361",
      href: "tel:+963930730361",
      icon: Phone,
      glowColor: "rgba(139, 92, 246, 0.15)",
    },
    {
      label: "GitHub",
      value: "mi-mo313",
      href: "https://github.com/mi-mo313",
      icon: GithubIcon,
      glowColor: "rgba(6, 182, 212, 0.15)",
    },
    {
      label: "Alternative GitHub",
      value: "mohammad-Almasri-code",
      href: "https://github.com/mohammad-Almasri-code",
      icon: GithubIcon,
      glowColor: "rgba(16, 185, 129, 0.15)",
    }
  ];

  const handleCopy = (value: string, idx: number) => {
    navigator.clipboard.writeText(value);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2500);
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 px-4 md:px-8 border-t border-white/5 bg-zinc-950/20">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-2 mb-16 text-center"
        >
          <span className="text-xs font-bold tracking-widest text-violet-400 uppercase">Get In Touch</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Contact Channels
          </h2>
          <p className="text-zinc-400 text-sm md:text-base max-w-xl mx-auto mt-2 leading-relaxed">
            Click on any card to copy the handle to your clipboard, or follow the links to connect directly.
          </p>
        </motion.div>

        {/* Contact cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contactItems.map((item, idx) => {
            const Icon = item.icon;
            const isCopied = copiedIndex === idx;

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="group relative glass rounded-3xl p-6 flex flex-col justify-between min-h-[180px] transition-all duration-300"
              >
                {/* Custom Hover Glow */}
                <div
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 pointer-events-none"
                  style={{
                    boxShadow: `0 10px 40px -10px ${item.glowColor}`,
                    border: `1px solid ${item.glowColor}`,
                  }}
                />

                {/* Card Top */}
                <div className="flex justify-between items-start">
                  <div className="p-2.5 rounded-2xl bg-white/5 text-zinc-400 border border-white/5 flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  
                  {/* Copy Button */}
                  <button
                    onClick={() => handleCopy(item.value, idx)}
                    className="p-2 rounded-xl bg-white/5 border border-white/5 hover:border-white/15 text-zinc-400 hover:text-white transition-all cursor-pointer"
                    title={`Copy ${item.label}`}
                  >
                    <AnimatePresence mode="wait">
                      {isCopied ? (
                        <motion.div
                          key="copied"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.8, opacity: 0 }}
                          transition={{ duration: 0.15 }}
                          className="text-emerald-400"
                        >
                          <Check className="h-4 w-4" />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="copy"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.8, opacity: 0 }}
                          transition={{ duration: 0.15 }}
                        >
                          <Copy className="h-4 w-4" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </div>

                {/* Card Content */}
                <div className="mt-8">
                  <span className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
                    {item.label}
                  </span>
                  
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-base md:text-lg font-bold text-white mt-1.5 hover:text-violet-400 transition-colors break-words max-w-full"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="block text-base md:text-lg font-bold text-white mt-1.5 select-all">
                      {item.value}
                    </span>
                  )}
                </div>

                {/* Card Bottom status label */}
                <div className="mt-6 flex items-center justify-between text-[9px] text-zinc-500 font-bold uppercase tracking-wider">
                  <span>{isCopied ? "Copied!" : "Click to Copy"}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-24 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Mohammad Almasri. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="hover:text-zinc-400 transition-colors">SaaS-style portfolio</span>
            <span>•</span>
            <span className="hover:text-zinc-400 transition-colors">Next.js + Tailwind v4</span>
          </div>
        </div>
      </div>
    </section>
  );
}
