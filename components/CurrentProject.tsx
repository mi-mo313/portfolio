"use client";

import { motion } from "framer-motion";
import { Play, Shield, Lock, Eye, CheckCircle2, Bookmark } from "lucide-react";

export default function CurrentProject() {
  const platformFeatures = [
    {
      title: "Secure Video Delivery",
      desc: "Videos are served through Cloudflare using signed URLs that expire after a short window, so content cannot be shared or hotlinked directly."
    },
    {
      title: "Course Management",
      desc: "Courses are organized into modules and lessons. Instructors can manage content, and students see only what they have access to."
    },
    {
      title: "Student & Instructor Dashboards",
      desc: "Separate views for students tracking their progress and instructors managing their courses and student enrollment."
    },
    {
      title: "Authentication & Access Control",
      desc: "Authentication is handled through Supabase with row-level security policies to enforce which content each user can access."
    }
  ];

  return (
    <section id="bmi" className="relative py-24 md:py-32 px-4 md:px-8 border-t border-white/5">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col gap-2 mb-16">
          <span className="text-xs font-bold tracking-widest text-violet-400 uppercase">Active Project</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            BMI Academy
          </h2>
          <p className="text-zinc-400 text-sm md:text-base max-w-2xl mt-2 leading-relaxed">
            An online learning platform I built from scratch. It delivers educational video content to students with a focus on access control and content protection, covering authentication, course management, student and instructor dashboards, and secure video delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Main Core Features Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 glass rounded-3xl p-6 md:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 mb-6">
                <span className="h-2 w-2 rounded-full bg-violet-500 animate-ping" />
                <span className="text-[10px] font-bold text-violet-400 uppercase tracking-widest">Sole developer</span>
              </div>
              <h3 className="text-xl font-bold text-white">Protecting Video Content</h3>
              <p className="text-sm text-zinc-300 leading-relaxed mt-4">
                One of the main requirements for the platform was preventing video content from being downloaded or redistributed. To address this, I set up Cloudflare CDN with signed token URLs that expire after a short period, so that video files cannot be accessed directly or shared outside the platform.
              </p>
              <p className="text-sm text-zinc-300 leading-relaxed mt-3">
                I also added a dynamic watermark overlaid on the video player using a canvas element, which shows the current user's information. This discourages screen recording as a workaround.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-white/5 text-xs">
              <div>
                <span className="block text-zinc-500 font-bold uppercase tracking-wider mb-0.5">Architecture</span>
                <span className="text-white font-extrabold text-sm">Built from Zero</span>
              </div>
              <div>
                <span className="block text-zinc-500 font-bold uppercase tracking-wider mb-0.5">Optimized for</span>
                <span className="text-white font-extrabold text-sm">Low-Bandwidth UX</span>
              </div>
            </div>
          </motion.div>

          {/* Platform highlights grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 flex flex-col gap-4 justify-center"
          >
            {platformFeatures.map((feat, idx) => (
              <div
                key={feat.title}
                className="glass rounded-2xl p-5 hover:border-white/12 transition-colors flex gap-4 items-start"
              >
                <div className="p-2 rounded-xl bg-violet-600/10 border border-violet-500/20 text-violet-400 flex-shrink-0">
                  <CheckCircle2 className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white leading-snug">{feat.title}</h4>
                  <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
