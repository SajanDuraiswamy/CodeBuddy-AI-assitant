import React from "react";
import { ChevronDown, Sparkles } from "lucide-react";

function ChatHeader({ currentMode, formMode, onModeChange, modeConfig }) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-100 bg-white/80 px-4 py-3 backdrop-blur-md dark:border-white/5 dark:bg-slate-950/80">
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="group relative">
            <button className="flex items-center gap-2 rounded-xl px-3 py-1.5 transition hover:bg-slate-50 dark:hover:bg-white/5">
              <Sparkles size={16} className="text-emerald-500" />
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                {currentMode.label}
              </span>
              <ChevronDown size={14} className="text-slate-400" />
            </button>
            
            {/* Dropdown Menu */}
            <div className="absolute left-0 top-full z-50 mt-1 hidden w-64 rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl group-hover:block dark:border-white/10 dark:bg-slate-900">
              {Object.entries(modeConfig).map(([key, config]) => (
                <button
                  key={key}
                  onClick={() => onModeChange(key)}
                  className={`flex w-full flex-col rounded-xl px-4 py-3 text-left transition ${
                    formMode === key
                      ? "bg-slate-100 dark:bg-white/10"
                      : "hover:bg-slate-50 dark:hover:bg-white/5"
                  }`}
                >
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    {config.label}
                  </span>
                  <span className="text-[10px] text-slate-500">
                    {config.helper}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            System Online
          </span>
        </div>
      </div>
    </header>
  );
}

export default ChatHeader;