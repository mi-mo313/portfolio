"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Rocket, MessageSquare, Video, Activity, Smartphone, Server, Trophy } from "lucide-react";

interface TimelineEvent {
  title: string;
  subtitle: string;
  icon: any;
  desc: string;
  period: string;
  color: string;
}

export default function Timeline() {
  const events: TimelineEvent[] = [
    {
      title: "Software Engineering Student",
      subtitle: "Academic Foundations",
      icon: GraduationCap,
      desc: "Mastered data structures, algorithms, system designs, and frontend development fundamentals.",
      period: "Early Steps",
      color: "from-zinc-500 to-zinc-700"
    },
    {
      title: "Founder of UniWay",
      subtitle: "Syrian E-Commerce Startup",
      icon: Rocket,
      desc: "Engineered a Syrian e-commerce platform built completely from scratch to simplify international shopping for local customers.",
      period: "Launch Period",
      color: "from-violet-500 to-indigo-600"
    },
    {
      title: "Frontend Engineer at Matterix",
      subtitle: "Matterix Private School",
      icon: Briefcase,
      desc: "Frontend Engineer working on production software used by schools. Responsible for building and shipping complex frontend systems.",
      period: "Joined Matterix",
      color: "from-cyan-500 to-blue-600"
    },
    {
      title: "Developed the Chat Feature",
      subtitle: "Real-Time Messaging",
      icon: MessageSquare,
      desc: "Built the platform's real-time chat feature, covering private chats, group conversations, typing indicators, message status, notifications, and attachments.",
      period: "Core Feature",
      color: "from-emerald-500 to-teal-600"
    },
    {
      title: "Integrated Video Meetings",
      subtitle: "BigBlueButton Integration",
      icon: Video,
      desc: "Integrated BigBlueButton into the platform to power virtual classrooms. Built the scheduling flow, join configurations, webhook handling, and secure token generation for student access.",
      period: "Key Feature",
      color: "from-purple-500 to-fuchsia-600"
    },
    {
      title: "Built Real-Time Dashboard",
      subtitle: "WebSocket Infrastructure & Metrics",
      icon: Activity,
      desc: "Created live monitoring views showing server performance metrics and synchronized platform data layers.",
      period: "Sync Infrastructure",
      color: "from-pink-500 to-rose-600"
    },
    {
      title: "React Native Mobile App",
      subtitle: "Web Platform Porting",
      icon: Smartphone,
      desc: "Leading the effort to build the native mobile client, implementing a shared Zustand state architecture to link business logic with the web client.",
      period: "Mobile Lead",
      color: "from-orange-500 to-amber-600"
    },
    {
      title: "Building BMI Academy",
      subtitle: "Online Learning Platform",
      icon: Server,
      desc: "Developing a complete online learning platform from the ground up, delivering secure video content and premium course protections.",
      period: "Ongoing Project",
      color: "from-red-500 to-orange-600"
    },
    {
      title: "Today",
      subtitle: "Building & Learning",
      icon: Trophy,
      desc: "Building production software across web and mobile while continuously improving my engineering skills and taking ownership of increasingly complex features.",
      period: "Ongoing",
      color: "from-yellow-500 via-amber-500 to-orange-500"
    }
  ];

  return (
    <section id="timeline" className="relative py-24 md:py-32 px-4 md:px-8 border-t border-white/5">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-2 mb-20 text-center"
        >
          <span className="text-xs font-bold tracking-widest text-violet-400 uppercase">Career Roadmap</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Professional Evolution
          </h2>
        </motion.div>

        {/* Timeline body */}
        <div className="relative border-l border-white/10 ml-4 md:ml-32 pl-6 md:pl-10 space-y-12">
          {events.map((event, idx) => {
            const Icon = event.icon;
            return (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="relative"
              >
                {/* Visual marker dot */}
                <span className="absolute -left-[35px] md:-left-[51px] top-1.5 flex h-6 w-6 md:h-8 md:w-8 items-center justify-center rounded-full bg-zinc-950 border border-white/10 z-10">
                  <span className={`h-2 w-2 md:h-3 md:w-3 rounded-full bg-gradient-to-r ${event.color}`} />
                </span>

                {/* Period tag for desktop layout (floated left of line) */}
                <div className="hidden md:block absolute -left-[180px] top-1.5 w-[120px] text-right">
                  <span className="text-xs font-semibold text-zinc-500">{event.period}</span>
                </div>

                {/* Content Card */}
                <div className="glass rounded-2xl p-5 hover:border-white/12 transition-colors flex gap-4 items-start">
                  <div className="p-2.5 rounded-xl bg-white/5 text-zinc-300 flex-shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    {/* Period tag for mobile layout */}
                    <span className="md:hidden text-[10px] font-bold text-zinc-500 block mb-1">
                      {event.period}
                    </span>
                    <h3 className="text-base md:text-lg font-bold text-white leading-snug">
                      {event.title}
                    </h3>
                    <h4 className="text-xs font-semibold text-violet-400 mt-0.5">
                      {event.subtitle}
                    </h4>
                    <p className="text-xs md:text-sm text-zinc-400 mt-2.5 leading-relaxed">
                      {event.desc}
                    </p>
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
