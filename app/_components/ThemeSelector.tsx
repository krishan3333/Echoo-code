"use client";

import { THEMES } from "@/app/_constants";
import { useCodeEditorStore } from "@/store/useCodeEditorStore";
import { AnimatePresence, motion } from "framer-motion";
import { Cloud, Laptop, Monitor, Moon, Sun } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import useMounted from "@/hooks/useMounted";

const THEME_ICONS: Record<string, React.ReactNode> = {
  "vs-dark": <Moon className="w-4 h-4" />,
  "vs-light": <Sun className="w-4 h-4" />,
  "github-dark": <Monitor className="w-4 h-4" />,
  "monokai": <Laptop className="w-4 h-4" />,
  "solarized-dark": <Cloud className="w-4 h-4" />,
};

function ThemeSelector() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useCodeEditorStore();
  const mounted = useMounted();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentTheme = THEMES.find((t) => t.id === theme);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!mounted) return null;

  return (
    <div className="relative" ref={dropdownRef}>
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 bg-[#1e1e2e] hover:bg-[#2a2a3a] rounded-lg ring-1 ring-white/5 text-sm text-gray-300 transition-colors"
      >
        <span className="text-gray-400">{THEME_ICONS[theme] ?? <Moon className="w-4 h-4" />}</span>
        <span className="hidden sm:block">{currentTheme?.label ?? "Theme"}</span>
        <div
          className="hidden sm:block w-3 h-3 rounded-full ring-1 ring-white/10"
          style={{ backgroundColor: currentTheme?.color }}
        />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 mt-2 w-48 bg-[#1e1e2e] border border-[#313244] rounded-xl shadow-xl z-50 overflow-hidden"
          >
            {THEMES.map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  setTheme(t.id);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm transition-colors hover:bg-[#2a2a3a] ${
                  theme === t.id ? "text-blue-400 bg-blue-500/10" : "text-gray-300"
                }`}
              >
                <span className="text-gray-400">{THEME_ICONS[t.id]}</span>
                <span>{t.label}</span>
                <div
                  className="ml-auto w-3 h-3 rounded-full ring-1 ring-white/10"
                  style={{ backgroundColor: t.color }}
                />
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default ThemeSelector;
