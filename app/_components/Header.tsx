"use client";

import { useUser } from "@clerk/nextjs";
import Link from "next/link";
import HeaderProfileBtn from "./HeaderProfileBtn";
import LanguageSelector from "./LanguageSelector";
import RunButton from "./RunButton";
import ThemeSelector from "./ThemeSelector";

function Header() {
  const { isSignedIn } = useUser();

  return (
    <div className="relative z-10 mb-4">
      <div className="flex items-center lg:justify-between justify-center bg-[#0e0e16]/80 backdrop-blur-xl px-6 py-4 rounded-xl border border-white/5">
        {/* Logo + Nav */}
        <div className="hidden lg:flex items-center gap-8">
          <Link href="/" className="flex items-center gap-3 group relative">
            <div className="absolute -inset-2 rounded-xl bg-linear-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-all duration-500 blur-xl" />
            <div className="relative bg-linear-to-br from-[#1a1a2e] to-[#0a0a0f] p-2 rounded-xl ring-1 ring-white/10 group-hover:ring-white/20 transition-all">
              <svg
                className="w-6 h-6 text-blue-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  d="M16 18l6-6-6-6M8 6l-6 6 6 6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="block text-lg font-semibold bg-linear-to-r from-blue-400 via-blue-300 to-purple-400 text-transparent bg-clip-text">
                Echoo Code
              </span>
              <span className="block text-xs text-blue-400/60 font-medium">
                Interactive Editor
              </span>
            </div>
          </Link>

          <Link
            href="/snippets"
            className="relative group flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:text-white text-gray-400"
          >
            <div className="absolute inset-0 rounded-lg bg-linear-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-all duration-200" />
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Snippets
          </Link>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          <ThemeSelector />
          <LanguageSelector hasAccess={true} />
          {isSignedIn && <RunButton />}
          <HeaderProfileBtn />
        </div>
      </div>
    </div>
  );
}

export default Header;
