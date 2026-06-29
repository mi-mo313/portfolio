"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Award, Zap, Code, ShieldCheck } from "lucide-react";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 20 },
    },
  };

  const stats = [
    { value: "1+ Year", label: "at Matterix", desc: "Building and shipping production features" },
    { value: "3+", label: "Major Features", desc: "Chat, video meetings, real-time dashboards" },
    { value: "Native", label: "React Native App", desc: "Currently helping port the platform to mobile" },
    { value: "Solo", label: "Full-Stack Build", desc: "Designed and built UniWay end-to-end" },
  ];

  return (
    <section id="about" className="relative py-24 md:py-32 px-4 md:px-8 border-t border-white/5 bg-zinc-950/20">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-2 mb-16"
        >
          <span className="text-xs font-bold tracking-widest text-violet-400 uppercase">Biography</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Professional Growth & Progression
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-7 flex flex-col gap-6 text-zinc-300 text-base md:text-lg leading-relaxed"
          >
            <motion.p variants={itemVariants} className="text-white font-medium text-lg md:text-xl">
              I am a Software Engineer who builds web applications, mobile apps, and full-stack systems, with a focus on writing maintainable code and shipping features that work reliably in production.
            </motion.p>

            <motion.p variants={itemVariants}>
              I work as a Frontend Engineer at Matterix, where I build production software used by schools. Over the past year I have taken ownership of several major features—including a real-time chat system, a video meeting integration, and live admin dashboards—while collaborating closely with the engineering team. Alongside my work at Matterix, I built UniWay entirely on my own, handling everything from product design to backend APIs and deployment.
            </motion.p>

            <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 pt-6 border-t border-white/5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-violet-400 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-white">Component Architecture</h4>
                  <p className="text-xs text-zinc-400">Structuring code to be reusable, maintainable, and easy to extend.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Award className="h-5 w-5 text-violet-400 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-white">Feature Ownership</h4>
                  <p className="text-xs text-zinc-400">Taking a feature from planning through to deployment and maintenance.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Zap className="h-5 w-5 text-violet-400 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-white">Performance Awareness</h4>
                  <p className="text-xs text-zinc-400">Reducing unnecessary re-renders, optimizing load times, and keeping the UI responsive.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 text-violet-400 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-white">Auth & Access Control</h4>
                  <p className="text-xs text-zinc-400">Implementing authentication, authorization, and content protection across multiple projects.</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Stats & Counters */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="glass rounded-2xl p-6 flex flex-col justify-between min-h-[140px] hover:border-white/15 transition-colors group"
              >
                <div>
                  <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-br from-white to-zinc-400 bg-clip-text text-transparent group-hover:text-gradient-purple transition-all">
                    {stat.value}
                  </h3>
                  <p className="text-xs md:text-sm font-semibold text-white mt-1">{stat.label}</p>
                </div>
                <p className="text-[11px] text-zinc-400 leading-snug mt-4">{stat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
