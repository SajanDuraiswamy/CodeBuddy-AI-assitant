import React from "react";
import { Plus, MessageSquare } from "lucide-react";
import ModeSelector from "./ModeSelector";
import ProfileMenu from "./ProfileMenu";
import ThemeToggle from "./ThemeToggle";

function Sidebar({
  sessions,
  activeSessionId,
  formMode,
  modeConfig,
  onNewChat,
  onModeChange,
  onOpenSession,
  onClearHistory,
  user,
  onUserUpdate,
  onLogout
}) {
  return (
    <aside className="flex h-full min-h-0 flex-col bg-slate-50 border-r border-slate-200 dark:border-white/5 dark:bg-[#0d0d0d]">
      
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-white font-bold shadow-lg shadow-emerald-500/20">
            C
          </div>
          <span className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
            CodeBuddy
          </span>
        </div>
        <ThemeToggle />
      </div>

      <div className="flex min-h-0 flex-1 flex-col">

        {/* New Chat */}
        <div className="px-4 mb-4">
          <button
            onClick={onNewChat}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-900 shadow-sm transition hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
          >
            <Plus size={18} /> New Chat
          </button>
        </div>

        {/* Sessions */}
        <div className="flex min-h-0 flex-1 flex-col px-2">
          <div className="px-2 mb-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Recent Activity
            </span>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto px-1">
            <div className="space-y-1">
              {sessions.length === 0 ? (
                <div className="px-2 py-4 text-center">
                  <p className="text-xs text-slate-400">No conversations yet</p>
                </div>
              ) : (
                sessions.map((session) => (
                  <button
                    key={session._id}
                    onClick={() => onOpenSession(session)}
                    className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                      activeSessionId === session._id
                        ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200 dark:bg-white/10 dark:text-white dark:ring-white/10"
                        : "text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-slate-300"
                    }`}
                  >
                    <MessageSquare size={16} className={activeSessionId === session._id ? "text-emerald-500" : "text-slate-400"} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">
                        {session.title || "Untitled Chat"}
                      </p>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 dark:border-white/5">
          <ProfileMenu
            user={user}
            onUserUpdate={onUserUpdate}
            onLogout={onLogout}
            onClearHistory={onClearHistory}
          />
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;