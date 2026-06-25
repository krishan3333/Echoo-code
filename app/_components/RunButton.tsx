"use client";

import { useCodeEditorStore } from "@/store/useCodeEditorStore";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

function RunButton() {
  const { runCode, isRunning } = useCodeEditorStore();

  return (
    <motion.button
      onClick={() => runCode()}
      disabled={isRunning}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="group relative flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl text-white font-medium shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isRunning ? (
        <>
          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          <span>Executing...</span>
        </>
      ) : (
        <>
          <Play className="w-4 h-4 group-hover:scale-110 transition-transform" />
          <span>Run Code</span>
        </>
      )}
    </motion.button>
  );
}

export default RunButton;
