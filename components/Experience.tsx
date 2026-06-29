"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Video, Activity, Smartphone, Server, ShieldCheck, Compass, ArrowUpRight } from "lucide-react";

interface SystemDetail {
  id: string;
  title: string;
  icon: any;
  tagline: string;
  description: string;
  technicalChallenges: string[];
  outcomes: string[];
  visualMock?: () => React.ReactNode;
}

export default function Experience() {
  const [activeTab, setActiveTab] = useState("chat");

  const systems: SystemDetail[] = [
    {
      id: "chat",
      title: "Real-Time Chat",
      icon: MessageSquare,
      tagline: "Developed the platform's real-time chat feature from scratch.",
      description: "Built the integrated chat feature inside the Matterix platform. This covers private chats between users, group conversations within classes, typing indicators, message delivery status, unread message counts, notifications, and file attachments. I structured the state management so that incoming messages update the UI without causing unnecessary re-renders across unrelated parts of the page.",
      technicalChallenges: [
        "Keeping unread message counters accurate across multiple open tabs without double-counting.",
        "Debouncing typing indicator events so that WebSocket broadcasts do not fire on every keystroke.",
        "Managing message history loading and scroll position when navigating between conversations."
      ],
      outcomes: [
        "Delivered working private and group chats with typing indicators, message status, and attachment support.",
        "Improved user experience by keeping state updates scoped to affected components.",
        "Improved student-teacher communication across the platform."
      ],
      visualMock: () => (
        <div className="w-full h-full rounded-2xl bg-zinc-950 p-4 border border-white/5 flex flex-col font-sans">
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-3">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold text-white"># General-Classroom</span>
            </div>
            <span className="text-[10px] text-zinc-500">24 Online</span>
          </div>
          {/* Chat Feed */}
          <div className="flex-1 flex flex-col gap-3 justify-end text-xs mb-3 overflow-hidden">
            <div className="flex items-start gap-2 max-w-[80%]">
              <div className="h-6 w-6 rounded-full bg-zinc-800 flex items-center justify-center text-[10px] text-white">T</div>
              <div className="bg-zinc-900 border border-white/5 rounded-xl p-2.5 text-zinc-300">
                <span className="block font-bold text-white text-[10px] mb-0.5">Teacher Sarah</span>
                Let's review the homework questions on Page 42.
              </div>
            </div>
            <div className="flex items-start gap-2 max-w-[80%] self-end">
              <div className="bg-violet-600/20 border border-violet-500/20 rounded-xl p-2.5 text-zinc-300 text-right">
                <span className="block font-bold text-violet-400 text-[10px] mb-0.5">You</span>
                Got it! Downloading the PDF exercises now.
              </div>
              <div className="h-6 w-6 rounded-full bg-violet-600 flex items-center justify-center text-[10px] text-white">ME</div>
            </div>
            {/* Typing Indicator */}
            <div className="flex items-center gap-2 text-[10px] text-zinc-500">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce" />
                <span className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
              <span>Omar is typing...</span>
            </div>
          </div>
          {/* Input field mockup */}
          <div className="h-9 glass-light rounded-lg border border-white/5 flex items-center px-3 justify-between">
            <span className="text-[11px] text-zinc-500">Type a message...</span>
            <div className="h-5 w-5 rounded bg-violet-600 flex items-center justify-center text-white text-[10px]">→</div>
          </div>
        </div>
      )
    },
    {
      id: "video",
      title: "Video Meeting Integration",
      icon: Video,
      tagline: "Integrated and customized the meeting experience using BigBlueButton.",
      description: "Integrated BigBlueButton (BBB) into the Matterix platform to power virtual classrooms. I built the scheduling flow, join configurations, meeting status notifications, and role-based view differences between teachers and students. On the backend side, I handled webhook processing for meeting events and set up secure token generation so that students receive authenticated, scoped access to their assigned classes.",
      technicalChallenges: [
        "Processing BigBlueButton webhook events (meeting start, end, user join/leave) reliably without missing state transitions.",
        "Generating secure, time-limited tokens so that students can only access the classes they are enrolled in.",
        "Managing recording availability and linking playback access to authenticated users."
      ],
      outcomes: [
        "Successfully integrated a functional virtual classroom experience into the Matterix platform.",
        "Replaced a basic embedding approach with a clean, customized frontend layout that matches the platform's design.",
        "Students and teachers can join, participate, and access recordings through a consistent UI."
      ],
      visualMock: () => (
        <div className="w-full h-full rounded-2xl bg-zinc-950 border border-white/5 flex flex-col font-sans overflow-hidden">
          {/* Mock Video Feed */}
          <div className="relative flex-1 bg-zinc-900/60 flex items-center justify-center">
            <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded text-[10px] text-emerald-400 font-semibold flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-pulse" />
              Live Classroom
            </div>
            <div className="text-center flex flex-col items-center">
              <Video className="h-10 w-10 text-zinc-600 mb-2" />
              <span className="text-xs text-zinc-400 font-semibold">Teacher Video Feed</span>
              <span className="text-[10px] text-zinc-600 mt-1">1080p Stream Active</span>
            </div>
          </div>
          {/* Footer Controls */}
          <div className="h-12 border-t border-white/5 px-4 flex items-center justify-between bg-zinc-950">
            <div className="flex gap-2">
              <div className="h-7 w-7 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center text-white text-xs">🎙️</div>
              <div className="h-7 w-7 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center text-white text-xs">📷</div>
            </div>
            <span className="text-[11px] text-zinc-400 font-medium">Maths 101 - Mr. Ahmad</span>
            <button className="px-3 py-1 rounded bg-red-600 hover:bg-red-700 text-white text-[10px] font-bold">
              Leave
            </button>
          </div>
        </div>
      )
    },
    {
      id: "realtime",
      title: "Dashboards & Notifications",
      icon: Activity,
      tagline: "Real-time data across admin views and live notification systems.",
      description: "Built live notification mechanisms, admin dashboards, and real-time data synchronization using WebSockets. Developed data views that track user activity, platform events, and system status so that administrators can see what is happening without manually refreshing pages.",
      technicalChallenges: [
        "Handling WebSocket disconnections gracefully with reconnect logic and exponential backoff.",
        "Structuring shared state so that multiple dashboard views stay synchronized without duplicating data.",
        "Cleaning up WebSocket listeners and subscriptions properly to prevent memory leaks in long-running sessions."
      ],
      outcomes: [
        "Admins can monitor platform activity in real time without polling or manual refreshes.",
        "Reduced unnecessary API calls by pushing incremental state updates over WebSocket instead of periodic fetching.",
        "Built responsive live status views showing class and user activity distributions."
      ],
      visualMock: () => (
        <div className="w-full h-full rounded-2xl bg-zinc-950 p-4 border border-white/5 flex flex-col justify-between font-sans">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-zinc-400">Live Traffic & Socket Load</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-bold">Synchronized</span>
          </div>
          {/* Mini Chart Mock */}
          <div className="flex items-end gap-1.5 h-20 px-2 mt-4">
            {[40, 55, 30, 45, 80, 65, 75, 90, 70, 85, 100, 95].map((height, idx) => (
              <motion.div
                key={idx}
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ duration: 0.8, delay: idx * 0.05 }}
                className="flex-1 bg-gradient-to-t from-violet-600 to-cyan-400 rounded-t"
              />
            ))}
          </div>
          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-white/5 text-[10px]">
            <div>
              <span className="block text-zinc-500">WebSocket</span>
              <span className="text-white font-bold text-xs">connected</span>
            </div>
            <div>
              <span className="block text-zinc-500">State</span>
              <span className="text-white font-bold text-xs">live sync</span>
            </div>
            <div>
              <span className="block text-zinc-500">Updates</span>
              <span className="text-white font-bold text-xs">push-based</span>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "mobile",
      title: "React Native Mobile App",
      icon: Smartphone,
      tagline: "Helping build the native mobile app based on the existing web platform.",
      description: "Currently helping build a fully native React Native application based on the existing Matterix web platform. This is not a WebView wrapper—it is a native implementation built screen by screen. I worked on setting up the shared state layer using Zustand so that core business logic (auth, API calls, user state) is shared between the web and mobile apps rather than duplicated.",
      technicalChallenges: [
        "Separating core business logic from web-specific dependencies so it can run in a React Native context.",
        "Rebuilding web UI components as native mobile layouts with proper touch handling and scroll behavior.",
        "Managing data persistence and offline state for users on unstable mobile connections."
      ],
      outcomes: [
        "Established a shared state package that both the web and mobile apps can pull business logic from.",
        "Built native list components with improved scroll performance for large chat histories.",
        "The app is in active development and extends the platform's reach to mobile users natively."
      ],
      visualMock: () => (
        <div className="w-[160px] h-full mx-auto rounded-3xl bg-zinc-950 p-2.5 border-4 border-zinc-800 flex flex-col font-sans relative overflow-hidden shadow-2xl">
          {/* Phone Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-4 bg-zinc-800 rounded-b-xl z-20" />
          
          <div className="flex-1 flex flex-col pt-3">
            <div className="flex items-center justify-between pb-2 border-b border-white/5 mb-2">
              <span className="text-[9px] font-bold text-white">Matterix Mobile</span>
              <span className="text-[8px] text-zinc-500">9:41 AM</span>
            </div>

            <div className="flex-1 flex flex-col gap-2 justify-center">
              <div className="glass-light p-2 rounded-xl text-center">
                <Smartphone className="h-6 w-6 text-violet-400 mx-auto mb-1" />
                <span className="block text-[10px] font-bold text-white">Shared Store</span>
                <span className="block text-[8px] text-zinc-400 mt-0.5">Zustand logic sharing</span>
              </div>
              <div className="glass-light p-2 rounded-xl text-center">
                <Compass className="h-6 w-6 text-cyan-400 mx-auto mb-1" />
                <span className="block text-[10px] font-bold text-white">Native UI</span>
                <span className="block text-[8px] text-zinc-400 mt-0.5">Zero WebView wrappers</span>
              </div>
            </div>
          </div>
        </div>
      )
    }
  ];

  const currentSystem = systems.find((s) => s.id === activeTab) || systems[0];

  return (
    <section id="experience" className="relative py-24 md:py-32 px-4 md:px-8 border-t border-white/5">
      <div className="max-w-5xl mx-auto">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="text-xs font-bold tracking-widest text-violet-400 uppercase">Work Experience</span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
              Matterix Private School
            </h2>
            <p className="text-zinc-400 text-sm md:text-base mt-2 leading-relaxed">
              I work as a Frontend Engineer at Matterix, building production software used by schools. Over the past year, I have taken ownership of several major features and worked closely with the engineering team on both frontend systems and backend integrations.
            </p>
          </div>
          <a
            href="https://www.matterix.no"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-xl glass hover:bg-white/5 text-white w-fit flex-shrink-0"
          >
            <span>Visit Matterix</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Side Menu Links */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-2 pb-4 lg:pb-0 border-b lg:border-b-0 border-white/5">
            {systems.map((sys) => {
              const Icon = sys.icon;
              const isActive = activeTab === sys.id;
              return (
                <button
                  key={sys.id}
                  onClick={() => setActiveTab(sys.id)}
                  className={`flex items-center gap-3 px-5 py-4 rounded-xl text-sm font-medium transition-all text-left whitespace-nowrap lg:whitespace-normal w-full border ${
                    isActive
                      ? "bg-white/5 border-white/10 text-white shadow-lg shadow-black/30"
                      : "bg-transparent border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.02]"
                  }`}
                >
                  <Icon className={`h-5 w-5 ${isActive ? "text-violet-400" : "text-zinc-500"}`} />
                  <span className="block">{sys.title}</span>
                </button>
              );
            })}
          </div>

          {/* Details Pane */}
          <div className="lg:col-span-8 flex flex-col md:flex-row gap-6 glass rounded-3xl p-6 md:p-8 items-stretch">
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <span className="px-3 py-1 rounded-full bg-violet-600/10 border border-violet-500/20 text-violet-400 text-[10px] font-bold uppercase tracking-wider">
                  System Architecture
                </span>
                <h3 className="text-2xl font-bold text-white mt-4">{currentSystem.title}</h3>
                <p className="text-xs text-zinc-400 mt-1.5 italic font-semibold">
                  "{currentSystem.tagline}"
                </p>
                <p className="text-sm text-zinc-300 leading-relaxed mt-4">
                  {currentSystem.description}
                </p>

                {/* Challenges */}
                <div className="mt-6">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Server className="h-3.5 w-3.5 text-zinc-400" /> Technical Challenges
                  </h4>
                  <ul className="text-xs text-zinc-400 space-y-1.5 list-disc pl-4 leading-relaxed">
                    {currentSystem.technicalChallenges.map((challenge, idx) => (
                      <li key={idx}>{challenge}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Outcomes */}
              <div className="mt-8 pt-6 border-t border-white/5">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-zinc-400" /> Engineering Outcomes
                </h4>
                <ul className="text-xs text-zinc-300 space-y-1 list-none pl-0">
                  {currentSystem.outcomes.map((outcome, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="h-1 w-1 bg-violet-400 rounded-full" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Visual Panel */}
            {currentSystem.visualMock && (
              <div className="w-full md:w-[240px] h-[240px] md:h-auto flex-shrink-0 flex items-center justify-center bg-zinc-950/40 border border-white/5 rounded-2xl p-2 relative">
                {currentSystem.visualMock()}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
