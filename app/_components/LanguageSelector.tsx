"use client";

import { LANG_COLORS, LANGUAGE_CONFIG } from "@/app/_constants";
import { useCodeEditorStore } from "@/store/useCodeEditorStore";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Lock, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import useMounted from "@/hooks/useMounted";

interface LanguageSelectorProps {
  hasAccess: boolean;
}

function LanguageSelector({ hasAccess }: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage } = useCodeEditorStore();
  const mounted = useMounted();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLang = LANGUAGE_CONFIG[language];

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

  const handleSelect = (langId: string) => {
    if (!hasAccess && langId !== "javascript") return;
    setLanguage(langId);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 bg-[#1e1e2e] hover:bg-[#2a2a3a] rounded-lg ring-1 ring-white/5 text-sm text-gray-300 transition-colors min-w-[130px]"
      >
        <div
          className="w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold text-white shrink-0"
          style={{ backgroundColor: LANG_COLORS[language] ?? "#555" }}
        >
          {currentLang?.label.slice(0, 2).toUpperCase()}
        </div>
        <span className="flex-1 text-left truncate">{currentLang?.label}</span>
        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 mt-2 w-48 bg-[#1e1e2e] border border-[#313244] rounded-xl shadow-xl z-50 overflow-hidden max-h-80 overflow-y-auto"
          >
            {Object.values(LANGUAGE_CONFIG).map((lang) => {
              const isLocked = !hasAccess && lang.id !== "javascript";
              const isSelected = language === lang.id;

              return (
                <button
                  key={lang.id}
                  onClick={() => handleSelect(lang.id)}
                  disabled={isLocked}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm transition-colors ${
                    isLocked
                      ? "opacity-50 cursor-not-allowed"
                      : "hover:bg-[#2a2a3a]"
                  } ${isSelected ? "text-blue-400 bg-blue-500/10" : "text-gray-300"}`}
                >
                  <div
                    className="w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold text-white shrink-0"
                    style={{ backgroundColor: LANG_COLORS[lang.id] ?? "#555" }}
                  >
                    {lang.label.slice(0, 2).toUpperCase()}
                  </div>
                  <span className="flex-1 text-left">{lang.label}</span>
                  {isSelected && <Sparkles className="w-3.5 h-3.5 text-blue-400" />}
                  {isLocked && <Lock className="w-3.5 h-3.5 text-gray-500" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default LanguageSelector;
