import React, { useState, useEffect } from "react";
import { User, Settings, Activity, ShieldAlert, X, Edit3 } from "lucide-react";
import { updateMyProfile } from "../api";

function ProfileDashboardModal({ user, onUserUpdate, onLogout, onClearHistory, onClose }) {
  const [activeTab, setActiveTab] = useState("account");
  
  // Account Tab State
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setForm({ name: user?.name || "", email: user?.email || "" });
  }, [user]);

  const handleSave = async () => {
    setLoading(true);
    try {
      const response = await updateMyProfile(form);
      onUserUpdate(response.user);
      setMessage("Profile updated successfully!");
      setEditing(false);
    } catch (error) {
      setMessage("Failed to update profile.");
    }
    setLoading(false);
  };

  const tabs = [
    { id: "account", label: "Account", icon: <User size={18} /> },
    { id: "preferences", label: "Preferences", icon: <Settings size={18} /> },
    { id: "activity", label: "Activity", icon: <Activity size={18} /> },
    { id: "danger", label: "Danger Zone", icon: <ShieldAlert size={18} /> },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-md transition-all">
      <div className="w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl dark:bg-slate-950 border border-slate-200 dark:border-white/10 flex flex-col md:flex-row min-h-[550px]">
        
        {/* Sidebar Tabs */}
        <div className="w-full md:w-72 border-b md:border-b-0 md:border-r border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-slate-900/80 p-6 flex flex-col">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-8">Dashboard</h2>
          <div className="flex flex-col gap-2 flex-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold transition-all ${
                  activeTab === tab.id
                    ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30"
                    : "text-slate-600 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-8 md:p-12 relative flex flex-col">
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-500 transition-colors"
          >
            <X size={20} />
          </button>

          {activeTab === "account" && (
            <div className="animate-fade-in flex flex-col flex-1">
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">Account Settings</h3>
              
              <div className="flex items-center gap-6 mb-10">
                <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-400 to-blue-500 text-4xl font-bold text-white shadow-xl shadow-emerald-500/20">
                  {user?.name?.[0]?.toUpperCase() || "U"}
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-slate-900 dark:text-white">{user?.name}</h4>
                  <p className="text-slate-500 dark:text-slate-400 mt-1">{user?.email}</p>
                </div>
              </div>

              <div className="space-y-5 max-w-md">
                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-300">Full Name</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    disabled={!editing}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-slate-900 dark:text-white disabled:opacity-50 disabled:bg-slate-50 dark:disabled:bg-slate-900/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-300">Email Address</label>
                  <input
                    name="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    disabled={!editing}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-slate-900 dark:text-white disabled:opacity-50 disabled:bg-slate-50 dark:disabled:bg-slate-900/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-300">Professional Role</label>
                  <select 
                    disabled={!editing}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-slate-900 dark:text-white disabled:opacity-50 disabled:bg-slate-50 dark:disabled:bg-slate-900/50 transition-colors"
                  >
                    <option>Software Engineer</option>
                    <option>Student / Learner</option>
                    <option>Data Scientist</option>
                    <option>Frontend Developer</option>
                    <option>Backend Developer</option>
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-300">GitHub Profile</label>
                  <input
                    placeholder="https://github.com/username"
                    disabled={!editing}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-slate-900 dark:text-white disabled:opacity-50 disabled:bg-slate-50 dark:disabled:bg-slate-900/50 transition-colors"
                  />
                </div>
                
                <div className="pt-6 flex items-center gap-4">
                  {!editing ? (
                    <button
                      onClick={() => setEditing(true)}
                      className="flex items-center gap-2 rounded-xl bg-slate-100 px-6 py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-200 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
                    >
                      <Edit3 size={16} /> Edit Profile
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={handleSave}
                        disabled={loading}
                        className="rounded-xl bg-emerald-500 px-8 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-400 hover:-translate-y-0.5 disabled:opacity-70"
                      >
                        {loading ? "Saving..." : "Save Changes"}
                      </button>
                      <button
                        onClick={() => { setEditing(false); setForm({ name: user?.name, email: user?.email }); }}
                        className="rounded-xl border border-slate-300 px-6 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5"
                      >
                        Cancel
                      </button>
                    </>
                  )}
                </div>
                {message && <p className="text-sm font-medium text-emerald-500 mt-4">{message}</p>}
              </div>
            </div>
          )}

          {activeTab === "preferences" && (
            <div className="animate-fade-in space-y-6">
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">System Preferences</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-5 rounded-2xl border border-slate-100 bg-slate-50 dark:border-white/5 dark:bg-white/5">
                  <div>
                    <h5 className="font-bold text-slate-900 dark:text-white">AI Response Model</h5>
                    <p className="text-xs text-slate-500">Balance between speed and intelligence</p>
                  </div>
                  <select className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm outline-none dark:border-white/10 dark:bg-slate-800 dark:text-white">
                    <option>GPT-4o Mini (Fast)</option>
                    <option>GPT-4o (Smart)</option>
                    <option>Claude 3.5 Sonnet</option>
                  </select>
                </div>

                <div className="flex items-center justify-between p-5 rounded-2xl border border-slate-100 bg-slate-50 dark:border-white/5 dark:bg-white/5">
                  <div>
                    <h5 className="font-bold text-slate-900 dark:text-white">Default Coding Language</h5>
                    <p className="text-xs text-slate-500">Used for generating solutions and roadmaps</p>
                  </div>
                  <select className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm outline-none dark:border-white/10 dark:bg-slate-800 dark:text-white">
                    <option>JavaScript</option>
                    <option>Python</option>
                    <option>C++</option>
                    <option>Java</option>
                  </select>
                </div>

                <div className="flex items-center justify-between p-5 rounded-2xl border border-slate-100 bg-slate-50 dark:border-white/5 dark:bg-white/5">
                  <div>
                    <h5 className="font-bold text-slate-900 dark:text-white">Auto-detect Mode</h5>
                    <p className="text-xs text-slate-500">Automatically switch between DSA and Debugging</p>
                  </div>
                  <div className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-emerald-500 transition-colors">
                    <span className="translate-x-5 inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "activity" && (
            <div className="animate-fade-in">
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">Performance & Insights</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
                <div className="p-6 rounded-3xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5">
                  <h6 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Total Sessions</h6>
                  <p className="text-3xl font-extrabold text-slate-900 dark:text-white">42</p>
                  <p className="text-[10px] text-emerald-500 font-bold mt-2">+12% from last week</p>
                </div>
                <div className="p-6 rounded-3xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5">
                  <h6 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Bugs Fixed</h6>
                  <p className="text-3xl font-extrabold text-slate-900 dark:text-white">128</p>
                  <p className="text-[10px] text-blue-500 font-bold mt-2">Level 4 Debugger</p>
                </div>
                <div className="p-6 rounded-3xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5">
                  <h6 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">DSA Mastered</h6>
                  <p className="text-3xl font-extrabold text-slate-900 dark:text-white">15</p>
                  <p className="text-[10px] text-purple-500 font-bold mt-2">Patterns unlocked</p>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-4">Recent Achievements</h4>
                <div className="flex items-center gap-4 p-4 rounded-2xl border border-dashed border-slate-200 dark:border-white/10">
                  <div className="h-10 w-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500">🏆</div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">7 Day Streak</p>
                    <p className="text-xs text-slate-500">You've practiced every day this week!</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-2xl border border-dashed border-slate-200 dark:border-white/10">
                  <div className="h-10 w-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500">🚀</div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">Roadmap Architect</p>
                    <p className="text-xs text-slate-500">Generated 5+ successful learning paths.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "danger" && (
            <div className="animate-fade-in flex flex-col flex-1">
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">Danger Zone</h3>
              
              <div className="rounded-3xl border border-red-200 bg-red-50 p-8 dark:border-red-500/20 dark:bg-red-500/5 mb-6 transition-colors hover:bg-red-100 dark:hover:bg-red-500/10">
                <h4 className="text-lg font-bold text-red-600 dark:text-red-400 mb-2">Clear Conversation History</h4>
                <p className="text-sm text-red-600/80 dark:text-red-400/80 mb-6">
                  Permanently delete all your past sessions, generated roadmaps, and code snippets. This action is irreversible.
                </p>
                <button
                  onClick={() => {
                    onClearHistory();
                    onClose();
                  }}
                  className="rounded-xl bg-red-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-500/20 transition hover:bg-red-600 hover:-translate-y-0.5"
                >
                  Clear All History
                </button>
              </div>

              <div className="rounded-3xl border border-red-200 bg-red-50 p-8 dark:border-red-500/20 dark:bg-red-500/5 transition-colors hover:bg-red-100 dark:hover:bg-red-500/10">
                <h4 className="text-lg font-bold text-red-600 dark:text-red-400 mb-2">Logout</h4>
                <p className="text-sm text-red-600/80 dark:text-red-400/80 mb-6">
                  End your current session securely and return to the landing page.
                </p>
                <button
                  onClick={onLogout}
                  className="rounded-xl border-2 border-red-500 px-6 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-500 hover:text-white dark:border-red-400 dark:text-red-400"
                >
                  Logout
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default ProfileDashboardModal;
