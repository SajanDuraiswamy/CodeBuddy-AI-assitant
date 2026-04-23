import React from "react";

function ModeSelector({ formMode, modeConfig, onModeChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {Object.keys(modeConfig).map((modeKey) => {
        const isActive = formMode === modeKey;

        return (
          <button
            key={modeKey}
            type="button"
            onClick={() => onModeChange(modeKey)}
            className={`rounded-full border px-3 py-2 text-sm transition ${
              isActive
                ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
                : "border-transparent bg-white/5 text-slate-200 hover:bg-white/10"
            }`}
          >
            {modeConfig[modeKey].label}
          </button>
        );
      })}
    </div>
  );
}

export default ModeSelector;