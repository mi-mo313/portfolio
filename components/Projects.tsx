"use client";

import { motion } from "framer-motion";
import { ExternalLink, CheckCircle, Flame, Target, Globe, Lock, MessageSquare, ShoppingCart, Server, Cpu, ArrowUpRight, CheckCircle2 } from "lucide-react";

interface ProjectDetail {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  challenge: string;
  contribution: string;
  outcome: string;
  website?: string;
  github?: string;
  visualCard: () => React.ReactNode;
}

export default function Projects() {
  const projects: ProjectDetail[] = [
    {
      id: "matterix",
      title: "Matterix School Platform",
      subtitle: "Frontend Engineer",
      description: "Matterix is a digital school platform used by schools in production. I work there as a Frontend Engineer, building and maintaining core features including a real-time chat system, a BigBlueButton video meeting integration, live admin dashboards, notification systems, and a React Native mobile app. I collaborate closely with the engineering team and take ownership of features end-to-end.",
      technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Zustand", "WebSockets", "BigBlueButton", "React Native"],
      challenge: "Building several real-time features (chat, notifications, live dashboards) within a shared frontend codebase while keeping state updates isolated and avoiding unnecessary re-renders across unrelated parts of the UI.",
      contribution: "Built the real-time chat feature, integrated BigBlueButton for virtual classrooms, developed live notification systems and admin dashboards, and helped set up the shared state architecture for the React Native app.",
      outcome: "Shipped multiple production features that are actively used by schools, while keeping the codebase maintainable as the product continues to grow.",
      website: "https://www.matterix.no",
      visualCard: () => (
        <div className="w-full h-full min-h-[260px] bg-zinc-950/40 p-6 flex flex-col justify-between border border-white/5 rounded-2xl relative overflow-hidden select-none font-mono">
          <div className="absolute top-0 right-0 w-24 h-24 bg-violet-600/10 rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-bold text-white">matterix-client-core</span>
            </div>
            <span className="text-[9px] text-zinc-500">v1.2.4-stable</span>
          </div>

          <div className="flex-1 flex flex-col justify-center gap-3 my-4">
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <div className="flex items-center gap-1.5">
                <MessageSquare className="h-3.5 w-3.5 text-violet-400" />
                <span>realtime_chat</span>
              </div>
              <span className="text-emerald-400 text-[10px] font-bold">active</span>
            </div>
            
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <div className="flex items-center gap-1.5">
                <Cpu className="h-3.5 w-3.5 text-cyan-400" />
                <span>shared_zustand_store</span>
              </div>
              <span className="text-zinc-500 text-[10px]">hydrated</span>
            </div>

            <div className="flex items-center justify-between text-xs text-zinc-400">
              <div className="flex items-center gap-1.5">
                <Server className="h-3.5 w-3.5 text-emerald-400" />
                <span>bigbluebutton_integration</span>
              </div>
              <span className="text-emerald-400 text-[10px] font-bold">active</span>
            </div>
          </div>

          <div className="border-t border-white/5 pt-3 flex justify-between text-[9px] text-zinc-600">
            <span>WebSocket: connected</span>
            <span>React Native: in progress</span>
          </div>
        </div>
      )
    },
    {
      id: "uniway",
      title: "UniWay E-Commerce Platform",
      subtitle: "Founder & Full Stack Engineer",
      description: "UniWay is a Syrian e-commerce platform that I built entirely from scratch. It lets customers in Syria purchase products from international marketplaces such as Shein and Amazon, which are otherwise difficult to access due to payment and shipping limitations. Customers can browse products, place orders, pay using supported local payment methods, purchase gift cards, and receive deliveries inside Syria.",
      technologies: ["Next.js", "Supabase", "PostgreSQL", "Cloudflare", "Vercel"],
      challenge: "Building the entire platform solo—covering product design, frontend, backend, database schema, authentication, APIs, and deployment—while keeping the architecture maintainable as the feature set grew.",
      contribution: "Designed the product, built the frontend and backend, set up the database with row-level security, configured authentication, built the API layer, handled DevOps on Vercel, and set up Cloudflare for DNS, caching, and security.",
      outcome: "Shipped a complete e-commerce platform from scratch, gaining hands-on experience across the entire software development lifecycle—from product design to production.",
      website: "https://uniway-sy.shop",
      visualCard: () => (
        <div className="w-full h-full min-h-[260px] bg-zinc-950/40 p-6 flex flex-col justify-between border border-white/5 rounded-2xl relative overflow-hidden select-none font-mono">
          <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-600/10 rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-[10px] font-bold text-white">uniway-checkout</span>
            </div>
            <span className="text-[9px] text-zinc-500">production</span>
          </div>

          <div className="flex-1 flex flex-col justify-center gap-2 my-4">
            <div className="glass-light p-2.5 rounded-lg border border-white/5 text-left">
              <div className="flex justify-between items-center text-[10px] text-zinc-500 font-bold mb-1">
                <span>order_flow</span>
                <span className="text-cyan-400">active</span>
              </div>
              <p className="text-[11px] text-zinc-300">Browse products &gt; Place order &gt; Local payment &gt; Delivered to Syria</p>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-zinc-500">
              <ShoppingCart className="h-3.5 w-3.5 text-cyan-400" />
              <span>Payment methods: local transfer + gift cards</span>
            </div>
          </div>

          <div className="border-t border-white/5 pt-3 flex justify-between text-[9px] text-zinc-600">
            <span>SSL + Cloudflare secured</span>
            <span>Deployed on Vercel</span>
          </div>
        </div>
      )
    },
    {
      id: "bmi",
      title: "BMI Academy",
      subtitle: "Full Stack Engineer (Solo Project)",
      description: "An online learning platform I built from scratch. The platform delivers educational video content to students with a focus on access control and content protection. It includes authentication, course management, student and instructor dashboards, progress tracking, and secure video delivery using signed URLs and dynamic watermarks.",
      technologies: ["Next.js", "Supabase", "PostgreSQL", "Cloudflare CDN", "Video.js"],
      challenge: "Protecting premium video content from being downloaded or redistributed, while still providing a smooth playback experience for students on slower connections.",
      contribution: "Built the entire platform solo: designed the database schema, implemented authentication and role-based access, set up secure video delivery using CDN-level signed tokens, and built both student and instructor dashboards.",
      outcome: "Delivered a working online learning platform with secure video streaming, course management, and role-based access for students and instructors.",
      visualCard: () => (
        <div className="w-full h-full min-h-[260px] bg-zinc-950/40 p-6 flex flex-col justify-between border border-white/5 rounded-2xl relative overflow-hidden select-none font-mono">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-600/10 rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[10px] font-bold text-white">bmi-academy-stream</span>
            </div>
            <span className="text-[9px] text-zinc-500">watermark-active</span>
          </div>

          <div className="flex-1 flex flex-col justify-center gap-3.5 my-4">
            <div className="flex justify-between items-center text-xs text-zinc-400">
              <div className="flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-emerald-400" />
                <span>Signed CDN Token URLs</span>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold">active</span>
            </div>
            <div className="flex justify-between items-center text-xs text-zinc-400">
              <div className="flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5 text-emerald-400" />
                <span>Cloudflare CDN Delivery</span>
              </div>
              <span className="text-[10px] text-zinc-500">configured</span>
            </div>
            <div className="flex justify-between items-center text-xs text-zinc-400">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                <span>Dynamic Canvas Watermark</span>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold">active</span>
            </div>
          </div>

          <div className="border-t border-white/5 pt-3 flex justify-between text-[9px] text-zinc-600">
            <span>Player: Video.js</span>
            <span>Auth: Supabase RLS</span>
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="projects" className="relative py-24 md:py-32 px-4 md:px-8 border-t border-white/5 bg-zinc-950/20">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-2 mb-20"
        >
          <span className="text-xs font-bold tracking-widest text-violet-400 uppercase">Selected Works</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Featured Projects
          </h2>
        </motion.div>

        {/* Project panels list */}
        <div className="flex flex-col gap-24">
          {projects.map((project, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, type: "spring", stiffness: 80 }}
                className={`flex flex-col lg:flex-row gap-10 items-stretch ${
                  isEven ? "" : "lg:flex-row-reverse"
                }`}
              >
                
                {/* Visual Panel Column */}
                <div className="w-full lg:w-[46%] flex-shrink-0 relative rounded-3xl overflow-hidden glass border-white/10 p-2.5 flex items-center justify-center bg-zinc-950/30">
                  <div className="w-full h-full min-h-[260px] flex items-center justify-center">
                    {project.visualCard()}
                  </div>
                </div>

                {/* Information Info Column */}
                <div className="flex-1 flex flex-col justify-between py-2">
                  <div>
                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block mb-1.5">
                      {project.subtitle}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-zinc-400 text-sm leading-relaxed mt-4 font-medium">
                      {project.description}
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] font-bold tracking-wider text-violet-400 bg-violet-500/10 border border-violet-500/20 px-2.5 py-0.5 rounded-full uppercase"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Technical details grid */}
                    <div className="grid grid-cols-1 gap-3.5 mt-8 pt-6 border-t border-white/5 text-xs text-zinc-300">
                      <div className="flex gap-2.5 items-start">
                        <Flame className="h-4 w-4 text-rose-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <strong className="text-white font-bold block mb-0.5">Core Challenge</strong>
                          <span className="text-zinc-400">{project.challenge}</span>
                        </div>
                      </div>

                      <div className="flex gap-2.5 items-start">
                        <Target className="h-4 w-4 text-violet-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <strong className="text-white font-bold block mb-0.5">My Contribution</strong>
                          <span className="text-zinc-400">{project.contribution}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions & Links row */}
                  <div className="mt-8 pt-4 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
                      <CheckCircle className="h-4 w-4 flex-shrink-0" />
                      <span>{project.outcome}</span>
                    </div>

                    {/* Live Website Button */}
                    {project.website && (
                      <a
                        href={project.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1 px-4 py-2 rounded-xl bg-white text-black hover:bg-zinc-200 text-xs font-bold transition-colors w-fit cursor-pointer"
                      >
                        <span>Live Website</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
