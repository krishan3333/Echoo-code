"use client";

import { useUser } from "@clerk/nextjs";
import { Blocks } from "lucide-react";
import Link from "next/link";
import HeaderProfileBtn from "@/app/_components/HeaderProfileBtn";

function NavigationHeader() {
  const { isSignedIn } = useUser();

  return (
    <div className="sticky top-0 left-0 right-0 z-50 bg-gray-950/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-linear-to-br from-blue-500/30 to-purple-600/30 group-hover:from-blue-500/40 group-hover:to-purple-600/40 ring-1 ring-white/10 transition-all">
                <Blocks className="w-5 h-5 text-blue-400 group-hover:rotate-12 transition-transform" />
              </div>
              <span className="text-lg font-semibold bg-linear-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text hidden sm:block">
                Echoo Code
              </span>
            </Link>
            <Link
              href="/snippets"
              className="relative group flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all bg-gray-800/50 hover:bg-gray-700/50 text-gray-300 hover:text-white"
            >
              <div className="absolute inset-0 rounded-lg bg-linear-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span>Snippets</span>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            {!isSignedIn && (
              <Link
                href="/pricing"
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-white bg-gray-800/50 hover:bg-gray-700/50 transition-all"
              >
                Pro
              </Link>
            )}
            <HeaderProfileBtn />
          </div>
        </div>
      </div>
    </div>
  );
}

export default NavigationHeader;
