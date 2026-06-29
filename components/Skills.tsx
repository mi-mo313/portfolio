"use client";

import { motion } from "framer-motion";
import { Monitor, Server, Zap, HardDrive, Cpu, Terminal } from "lucide-react";

interface SkillCategory {
  title: string;
  icon: any;
  skills: string[];
  color: string; // Tailwind class color for glow e.g., "group-hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]"
  glowColor: string; // hex for inline style or dynamic bg
}

export default function Skills() {
  const categories: SkillCategory[] = [
    {
      title: "Frontend Engineering",
      icon: Monitor,
      techs: ["React 19", "Next.js 16 (App Router)", "TypeScript", "Tailwind CSS v4", "React Native", "Zustand", "Framer Motion"],
      color: "border-violet-500/20 group-hover:border-violet-500/40 text-violet-400 bg-violet-500/10",
      glowColor: "rgba(139, 92, 246, 0.15)",
    },
    {
      title: "Backend Development",
      icon: Server,
      techs: ["Node.js", "Express.js", "REST APIs", "Supabase", "PostgreSQL", "SQL optimization", "API routing"],
      color: "border-cyan-500/20 group-hover:border-cyan-500/40 text-cyan-400 bg-cyan-500/10",
      glowColor: "rgba(6, 182, 212, 0.15)",
    },
    {
      title: "Real-Time Systems",
      icon: Zap,
      techs: ["WebSockets (ws/Socket.io)", "Live Notifications", "Real-Time Sync", "Admin Dashboards", "State hydration", "Debouncing triggers"],
      color: "border-emerald-500/20 group-hover:border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
      glowColor: "rgba(16, 185, 129, 0.15)",
    },
    {
      title: "DevOps & Cloud",
      icon: HardDrive,
      techs: ["Vercel Deployments", "Cloudflare Workers", "Cloudflare DNS & Cache", "Git / GitHub Actions", "CI/CD automation", "Production monitoring"],
      color: "border-rose-500/20 group-hover:border-rose-500/40 text-rose-400 bg-rose-500/10",
      glowColor: "rgba(244, 63, 94, 0.15)",
    },
    {
      title: "Software Engineering",
      icon: Cpu,
      techs: ["Software Architecture", "Performance Tuning", "Authentication (JWT/OAuth)", "Content Protection", "Clean Code Practices", "Responsive Design"],
      color: "border-amber-500/20 group-hover:border-amber-500/40 text-amber-400 bg-amber-500/10",
      glowColor: "rgba(245, 158, 11, 0.15)",
    }
  ].map(cat => ({
    title: cat.title,
    icon: cat.icon,
    skills: cat.techs,
    color: cat.color,
    glowColor: cat.glowColor
  }));

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 20 },
    },
  };

  return (
    <section id="skills" className="relative py-24 md:py-32 px-4 md:px-8 border-t border-white/5">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-2 mb-16"
        >
          <span className="text-xs font-bold tracking-widest text-violet-400 uppercase">Expertise</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Technical Skillset & Focus Areas
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                variants={cardVariants}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group relative glass rounded-3xl p-6 transition-all duration-300 flex flex-col justify-between"
                style={{
                  boxShadow: `0 0 0px transparent`,
                }}
              >
                {/* Custom hover glow */}
                <div
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 pointer-events-none"
                  style={{
                    boxShadow: `0 10px 40px -10px ${category.glowColor}`,
                    border: `1px solid ${category.glowColor}`,
                  }}
                />

                <div>
                  <div className={`p-2.5 rounded-2xl border w-fit flex items-center justify-center ${category.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white mt-6 group-hover:text-white transition-colors">
                    {category.title}
                  </h3>
                  <div className="flex flex-wrap gap-1.5 mt-5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-[11px] font-semibold text-zinc-400 bg-white/5 border border-white/5 px-2.5 py-1 rounded-full group-hover:text-zinc-200 group-hover:border-white/10 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex items-center gap-1.5 text-[10px] text-zinc-500 font-bold uppercase tracking-wider">
                  <Terminal className="h-3 w-3" />
                  <span>Production Ready</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
