import React, { useState } from "react";
import ProfileDashboardModal from "./ProfileDashboardModal";
import { clearToken } from "../api";

function ProfileMenu({ user, onUserUpdate, onLogout, onClearHistory }) {
  const [showModal, setShowModal] = useState(false);

  const handleLogout = () => {
    clearToken();
    onLogout();
  };

  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        className="group flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-slate-100 p-3 text-left transition hover:bg-slate-200 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
      >
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-emerald-400 to-blue-500 font-bold text-white shadow-md">
          {user?.name?.[0]?.toUpperCase() || "U"}
        </div>

        <div className="min-w-0 flex-1">
          <strong className="block truncate text-sm text-slate-900 dark:text-slate-100 font-bold">
            {user?.name || "User"}
          </strong>
          <span className="truncate text-xs text-slate-500 dark:text-slate-400 block mt-0.5">
            {user?.email || "No email"}
          </span>
        </div>

        <div className="text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors">
          ⚙
        </div>
      </button>

      {showModal && (
        <ProfileDashboardModal
          user={user}
          onUserUpdate={onUserUpdate}
          onLogout={handleLogout}
          onClearHistory={onClearHistory}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}

export default ProfileMenu;