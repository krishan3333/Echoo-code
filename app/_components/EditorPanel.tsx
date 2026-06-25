"use client";

import { LANGUAGE_CONFIG, defineMonacoThemes } from "@/app/_constants";
import { useCodeEditorStore } from "@/store/useCodeEditorStore";
import Editor, { OnMount } from "@monaco-editor/react";
import { motion } from "framer-motion";
import { RotateCcw, Share2, Type } from "lucide-react";
import { useEffect, useState } from "react";
import EditorPanelSkeleton from "./EditorPanelSkeleton";
import ShareSnippetDialog from "./ShareSnippetDialog";
import useMounted from "@/hooks/useMounted";

function EditorPanel() {
  const [isShareDialogOpen, setIsShareDialogOpen] = useState(false);
  const { language, theme, fontSize, editor, setEditor, setFontSize } =
    useCodeEditorStore();
  const mounted = useMounted();

  // Restore code when language changes
  useEffect(() => {
    if (!editor) return;
    const savedCode = localStorage.getItem(`editor-code-${language}`);
    const code = savedCode ?? LANGUAGE_CONFIG[language]?.defaultCode ?? "";
    editor.setValue(code);
  }, [language, editor]);

  const handleEditorMount: OnMount = (editorInstance, monaco) => {
    setEditor(editorInstance);
    editorInstance.updateOptions({
      theme,
      fontSize,
    });

    // Restore saved code
    const savedCode = localStorage.getItem(`editor-code-${language}`);
    if (savedCode) {
      editorInstance.setValue(savedCode);
    }
  };

  const handleEditorChange = (value: string | undefined) => {
    if (value !== undefined) {
      localStorage.setItem(`editor-code-${language}`, value);
    }
  };

  const handleRefresh = () => {
    const defaultCode = LANGUAGE_CONFIG[language]?.defaultCode ?? "";
    editor?.setValue(defaultCode);
    localStorage.removeItem(`editor-code-${language}`);
  };

  const handleFontSizeChange = (newSize: number) => {
    const size = Math.min(Math.max(newSize, 12), 24);
    setFontSize(size);
    editor?.updateOptions({ fontSize: size });
  };

  if (!mounted) return <EditorPanelSkeleton />;

  return (
    <div className="relative bg-[#12121a] rounded-xl border border-white/[0.05] p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[11px] font-bold text-white ring-1 ring-white/10"
            style={{
              background: `linear-gradient(135deg, #1a1a2e, #0a0a0f)`,
            }}
          >
            {LANGUAGE_CONFIG[language]?.label.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <p className="text-sm font-medium text-white">Code Editor</p>
            <p className="text-xs text-gray-500">
              {LANGUAGE_CONFIG[language]?.label}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Font size control */}
          <div className="flex items-center gap-2 px-3 py-2 bg-[#1e1e2e] rounded-lg ring-1 ring-white/5">
            <Type className="w-4 h-4 text-gray-400" />
            <input
              type="range"
              min="12"
              max="24"
              value={fontSize}
              onChange={(e) => handleFontSizeChange(parseInt(e.target.value))}
              className="w-20 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
            <span className="text-xs text-gray-400 min-w-[1.75rem] text-center">
              {fontSize}
            </span>
          </div>

          {/* Reset button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleRefresh}
            className="p-2 bg-[#1e1e2e] hover:bg-[#2a2a3a] rounded-lg ring-1 ring-white/5 transition-colors"
            title="Reset to default code"
          >
            <RotateCcw className="w-4 h-4 text-gray-400" />
          </motion.button>

          {/* Share button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsShareDialogOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 opacity-90 hover:opacity-100 transition-opacity text-white text-sm font-medium"
          >
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </motion.button>
        </div>
      </div>

      {/* Monaco Editor */}
      <div className="relative rounded-xl overflow-hidden ring-1 ring-white/[0.05]">
        <Editor
          height="600px"
          language={LANGUAGE_CONFIG[language]?.monacoLanguage ?? "javascript"}
          onChange={handleEditorChange}
          theme={theme}
          beforeMount={defineMonacoThemes}
          onMount={handleEditorMount}
          defaultValue={LANGUAGE_CONFIG[language]?.defaultCode}
          options={{
            minimap: { enabled: false },
            fontSize,
            automaticLayout: true,
            scrollBeyondLastLine: false,
            padding: { top: 16, bottom: 16 },
            renderWhitespace: "selection",
            fontFamily: '"Fira Code", "Cascadia Code", Consolas, monospace',
            fontLigatures: true,
            cursorBlinking: "smooth",
            smoothScrolling: true,
            contextmenu: true,
            renderLineHighlight: "all",
            lineHeight: 1.6,
            letterSpacing: 0.5,
            roundedSelection: true,
            scrollbar: {
              verticalScrollbarSize: 8,
              horizontalScrollbarSize: 8,
            },
          }}
        />
      </div>

      {isShareDialogOpen && (
        <ShareSnippetDialog onClose={() => setIsShareDialogOpen(false)} />
      )}
    </div>
  );
}

export default EditorPanel;
