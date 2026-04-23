import React, { useState, useRef, useEffect } from "react";
import { useTheme } from "../context/ThemeContext";
import { Sun, Moon, Laptop } from "lucide-react";

const ThemeToggle = ({ className = "" }) => {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getIcon = () => {
    if (theme === "light") return <Sun size={18} />;
    if (theme === "dark") return <Moon size={18} />;
    return <Laptop size={18} />;
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 bg-white/50 backdrop-blur-md text-slate-600 shadow-sm transition hover:bg-white dark:border-white/10 dark:bg-slate-900/50 dark:text-slate-300 dark:hover:bg-slate-800"
        title="Change theme"
      >
        {getIcon()}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-36 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl dark:border-white/10 dark:bg-slate-800 z-50">
          <button
            onClick={() => { setTheme("light"); setIsOpen(false); }}
            className={`flex w-full items-center gap-3 px-4 py-2.5 text-sm text-left transition hover:bg-slate-100 dark:hover:bg-slate-700 ${theme === 'light' ? 'text-emerald-500 font-semibold' : 'text-slate-700 dark:text-slate-300'}`}
          >
            <Sun size={14} /> Light
          </button>
          <button
            onClick={() => { setTheme("dark"); setIsOpen(false); }}
            className={`flex w-full items-center gap-3 px-4 py-2.5 text-sm text-left transition hover:bg-slate-100 dark:hover:bg-slate-700 ${theme === 'dark' ? 'text-emerald-500 font-semibold' : 'text-slate-700 dark:text-slate-300'}`}
          >
            <Moon size={14} /> Dark
          </button>
          <button
            onClick={() => { setTheme("system"); setIsOpen(false); }}
            className={`flex w-full items-center gap-3 px-4 py-2.5 text-sm text-left transition hover:bg-slate-100 dark:hover:bg-slate-700 ${theme === 'system' ? 'text-emerald-500 font-semibold' : 'text-slate-700 dark:text-slate-300'}`}
          >
            <Laptop size={14} /> System
          </button>
        </div>
      )}
    </div>
  );
};

export default ThemeToggle;
