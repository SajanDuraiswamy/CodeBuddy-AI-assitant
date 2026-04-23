import React, { useEffect, useState, useMemo } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { Bug, BrainCircuit, Map, Code2, Zap, ShieldCheck, ArrowRight } from "lucide-react";
import ThemeToggle from "../components/ThemeToggle";

function LandingPage({ onEnter, onLogin }) {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const particlesOptions = useMemo(
    () => ({
      background: { color: { value: "transparent" } },
      fpsLimit: 120,
      interactivity: {
        events: {
          onHover: { enable: true, mode: "grab" },
        },
        modes: {
          grab: { distance: 140, links: { opacity: 0.5 } },
        },
      },
      particles: {
        color: { value: "#10b981" }, // Emerald 500
        links: { color: "#3b82f6", distance: 150, enable: true, opacity: 0.2, width: 1 },
        move: { direction: "none", enable: true, outModes: { default: "bounce" }, random: false, speed: 1, straight: false },
        number: { density: { enable: true, area: 800 }, value: 60 },
        opacity: { value: 0.3 },
        shape: { type: "circle" },
        size: { value: { min: 1, max: 3 } },
      },
      detectRetina: true,
    }),
    []
  );

  return (
    <div className="relative min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 overflow-x-hidden font-sans">
      
      {/* Particles Background */}
      {init && (
        <Particles id="tsparticles" options={particlesOptions} className="fixed inset-0 z-0 pointer-events-auto" />
      )}

      {/* Global Ambient Glows */}
      <div className="fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent blur-3xl pointer-events-none"></div>
      <div className="fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent blur-3xl pointer-events-none"></div>

      {/* Navbar */}
      <nav className="relative z-50 flex items-center justify-between px-6 py-4 backdrop-blur-xl border-b border-white/20 dark:border-white/5 bg-white/30 dark:bg-slate-950/50 sticky top-0">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-blue-500 shadow-lg shadow-emerald-500/20">
            <Code2 className="text-white" size={20} strokeWidth={2.5} />
          </div>
          <h1 className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-slate-800 to-slate-900 dark:from-white dark:to-slate-300 bg-clip-text text-transparent hidden sm:block">
            CodeBuddy
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          <button
            onClick={onLogin}
            className="text-sm font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors"
          >
            Sign In
          </button>
          <button
            onClick={onEnter}
            className="group flex items-center gap-2 rounded-full bg-slate-900 dark:bg-white px-5 py-2.5 text-sm font-bold text-white dark:text-slate-900 shadow-xl shadow-slate-900/10 dark:shadow-white/10 transition-all hover:scale-105 hover:shadow-slate-900/20 dark:hover:shadow-white/20"
          >
            Get Started <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </nav>

      <main className="relative z-10 flex-1 flex flex-col">
        {/* Hero Section */}
        <section className="flex flex-col items-center justify-center px-6 pt-24 pb-20 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400 mb-8 backdrop-blur-md animate-fade-in-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Now with Smart Input Detection & Code Chunking
          </div>
          
          <h2 className="text-5xl sm:text-7xl font-extrabold leading-[1.1] tracking-tight text-slate-900 dark:text-white max-w-4xl mx-auto drop-shadow-sm">
            Crack Interviews Smarter <br className="hidden sm:block" />
            with <span className="bg-gradient-to-r from-emerald-400 via-teal-500 to-blue-500 bg-clip-text text-transparent">AI Guidance</span>
          </h2>

          <p className="mt-8 max-w-2xl text-lg sm:text-xl text-slate-600 dark:text-slate-400 leading-relaxed mx-auto">
            Debug faster, master Data Structures & Algorithms, and follow structured learning roadmaps — all powered by an intelligent assistant built exclusively for developers.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row items-center gap-4">
            <button
              onClick={onEnter}
              className="w-full sm:w-auto rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-8 py-4 text-lg font-bold text-white shadow-xl shadow-emerald-500/25 transition-all hover:-translate-y-1 hover:shadow-emerald-500/40 hover:scale-105"
            >
              Start Preparing for Free
            </button>
            <button
              onClick={onLogin}
              className="w-full sm:w-auto rounded-full border border-slate-300 dark:border-white/10 bg-white/50 dark:bg-white/5 px-8 py-4 text-lg font-bold backdrop-blur-md transition-all hover:bg-white dark:hover:bg-white/10"
            >
              View Documentation
            </button>
          </div>
        </section>

        {/* Features Section */}
        <section className="px-6 py-24 max-w-7xl mx-auto w-full">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">Everything you need to succeed</h2>
            <p className="mt-4 text-slate-600 dark:text-slate-400">Purpose-built tools to accelerate your engineering career.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="group relative rounded-3xl border border-white/40 dark:border-white/10 bg-white/60 dark:bg-slate-900/60 p-8 shadow-xl shadow-slate-200/50 dark:shadow-none backdrop-blur-xl transition-all hover:-translate-y-2 hover:bg-white dark:hover:bg-slate-800/80 overflow-hidden">
              <div className="absolute top-0 right-0 p-32 bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-3xl -mr-16 -mt-16 transition-transform group-hover:scale-150"></div>
              <div className="relative z-10">
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 shadow-inner">
                  <Bug size={28} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Debugging Assistant</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  Paste error logs or entire codebases. The AI uses semantic chunking to instantly understand the context and provides step-by-step root cause analysis.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="group relative rounded-3xl border border-white/40 dark:border-white/10 bg-white/60 dark:bg-slate-900/60 p-8 shadow-xl shadow-slate-200/50 dark:shadow-none backdrop-blur-xl transition-all hover:-translate-y-2 hover:bg-white dark:hover:bg-slate-800/80 overflow-hidden">
              <div className="absolute top-0 right-0 p-32 bg-emerald-500/5 dark:bg-emerald-500/10 rounded-full blur-3xl -mr-16 -mt-16 transition-transform group-hover:scale-150"></div>
              <div className="relative z-10">
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 shadow-inner">
                  <BrainCircuit size={28} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">DSA Preparation</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  Practice smarter, not harder. Get curated problem sets, pattern recognition hints, and time/space complexity analysis directly in the interactive code sandbox.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="group relative rounded-3xl border border-white/40 dark:border-white/10 bg-white/60 dark:bg-slate-900/60 p-8 shadow-xl shadow-slate-200/50 dark:shadow-none backdrop-blur-xl transition-all hover:-translate-y-2 hover:bg-white dark:hover:bg-slate-800/80 overflow-hidden">
              <div className="absolute top-0 right-0 p-32 bg-purple-500/5 dark:bg-purple-500/10 rounded-full blur-3xl -mr-16 -mt-16 transition-transform group-hover:scale-150"></div>
              <div className="relative z-10">
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400 shadow-inner">
                  <Map size={28} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Roadmap Builder</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  Lost on what to learn next? Generate personalized, step-by-step learning paths with actionable milestones tailored strictly to your career goals.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="px-6 py-24 bg-white/30 dark:bg-slate-900/30 border-y border-white/20 dark:border-white/5 backdrop-blur-lg">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">Powered by advanced tooling</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center relative">
              {/* Connecting line for desktop */}
              <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-[2px] bg-gradient-to-r from-emerald-500/0 via-emerald-500/30 to-blue-500/0"></div>
              
              <div className="relative">
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 border-4 border-white dark:border-slate-950 shadow-xl mb-6 relative z-10 transition-transform hover:scale-110">
                  <Zap size={32} className="text-amber-500" />
                </div>
                <h4 className="text-xl font-bold mb-2">Real-time Execution</h4>
                <p className="text-slate-600 dark:text-slate-400">Run code directly in the browser via Piston API.</p>
              </div>
              
              <div className="relative">
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 border-4 border-white dark:border-slate-950 shadow-xl mb-6 relative z-10 transition-transform hover:scale-110">
                  <BrainCircuit size={32} className="text-emerald-500" />
                </div>
                <h4 className="text-xl font-bold mb-2">Multi-turn Memory</h4>
                <p className="text-slate-600 dark:text-slate-400">Context is perfectly preserved across complex debugging sessions.</p>
              </div>
              
              <div className="relative">
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 border-4 border-white dark:border-slate-950 shadow-xl mb-6 relative z-10 transition-transform hover:scale-110">
                  <ShieldCheck size={32} className="text-blue-500" />
                </div>
                <h4 className="text-xl font-bold mb-2">Smart Classification</h4>
                <p className="text-slate-600 dark:text-slate-400">Automatically detects your intent and adapts the UI layout.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-12 px-6 border-t border-white/20 dark:border-white/5 bg-white/40 dark:bg-slate-950/40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Code2 className="text-emerald-500" size={24} />
            <span className="text-lg font-bold text-slate-900 dark:text-white">CodeBuddy</span>
          </div>
          <p className="text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} Built by Sajan. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-slate-400 hover:text-emerald-500 transition-colors">GitHub</a>
            <a href="#" className="text-slate-400 hover:text-blue-500 transition-colors">Twitter</a>
            <a href="#" className="text-slate-400 hover:text-purple-500 transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;