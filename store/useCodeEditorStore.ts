"use client";

import { LANGUAGE_CONFIG } from "@/app/_constants";
import { CodeEditorState, ExecuteCodeResponse, ExecutionResult } from "@/types";
import { create } from "zustand";

const getInitialState = () => {
  if (typeof window === "undefined") {
    return { language: "javascript", fontSize: 16, theme: "vs-dark" };
  }
  const savedLanguage = localStorage.getItem("editor-language") || "javascript";
  const savedFontSize = localStorage.getItem("editor-fontSize");
  const savedTheme = localStorage.getItem("editor-theme") || "vs-dark";
  return {
    language: savedLanguage,
    fontSize: savedFontSize ? parseInt(savedFontSize) : 16,
    theme: savedTheme,
  };
};

export const useCodeEditorStore = create<CodeEditorState>((set, get) => {
  const initialState = getInitialState();

  return {
    ...initialState,
    output: "",
    isRunning: false,
    error: null,
    editor: null,
    executionResult: null,

    getCode: () => {
      const editor = get().editor;
      if (editor) return editor.getValue();
      // Fallback when editor instance hasn't been stored yet
      return localStorage.getItem(`editor-code-${get().language}`) ?? "";
    },

    setEditor: (editor) => {
      const language = get().language;
      const savedCode = localStorage.getItem(`editor-code-${language}`);
      if (savedCode) {
        editor.setValue(savedCode);
      } else {
        // Persist default code so the localStorage fallback works immediately
        localStorage.setItem(`editor-code-${language}`, editor.getValue());
      }
      set({ editor });
    },

    setTheme: (theme) => {
      localStorage.setItem("editor-theme", theme);
      set({ theme });
    },

    setFontSize: (fontSize) => {
      localStorage.setItem("editor-fontSize", fontSize.toString());
      set({ fontSize });
    },

    setLanguage: (language) => {
      const currentCode = get().editor?.getValue();
      if (currentCode) {
        localStorage.setItem(`editor-code-${get().language}`, currentCode);
      }
      localStorage.setItem("editor-language", language);
      set({ language, output: "", error: null });
    },

    runCode: async () => {
      const { language, getCode } = get();
      const code = getCode();
      if (!code) {
        set({ error: "Please enter some code" });
        return;
      }

      set({ isRunning: true, output: "", error: null });

      try {
        const runtime = LANGUAGE_CONFIG[language].pistonRuntime;
        const response = await fetch("/api/execute", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            language: runtime.language,
            version: runtime.version,
            files: [{ content: code }],
          }),
        });

        if (!response.ok) {
          const errorMsg = `API error: ${response.status} ${response.statusText}`;
          set({ error: errorMsg, executionResult: { code, output: "", error: errorMsg } });
          return;
        }

        const data = (await response.json()) as ExecuteCodeResponse;

        if (data.compile?.output) {
          const error = data.compile.output;
          set({ error, executionResult: { code, output: "", error } });
          return;
        }

        if (data.run?.stderr) {
          const error = data.run.stderr;
          set({ error, executionResult: { code, output: "", error } });
          return;
        }

        const output = data.run?.output?.trim() ?? "";
        set({ output, error: null, executionResult: { code, output, error: null } });
      } catch {
        const errorMsg = "Failed to run code. Please try again.";
        set({ error: errorMsg, executionResult: { code, output: "", error: errorMsg } });
      } finally {
        set({ isRunning: false });
      }
    },
  };
});

export const getExecutionResult = (): ExecutionResult | null =>
  useCodeEditorStore.getState().executionResult;
