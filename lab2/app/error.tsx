"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useNavbar } from "./context/NavbarContext";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { setShowNavbar } = useNavbar();

  useEffect(() => {
    setShowNavbar(false);
    
    return () => {
      setShowNavbar(true);
    };
  }, [setShowNavbar]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-950 text-white px-6 py-12">
      <div className="max-w-md w-full text-center flex flex-col items-center">
        {/* Error Icon */}
        <div className="w-20 h-20 bg-rose-500/10 text-rose-500 border border-rose-500/25 rounded-2xl flex items-center justify-center text-4xl mb-6 shadow-lg shadow-rose-500/5 animate-pulse">
          ⚠
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight mb-3 bg-clip-text text-transparent bg-gradient-to-r from-zinc-50 to-zinc-400">
          Something went wrong
        </h1>
        
        <p className="text-zinc-400 text-sm mb-8 leading-relaxed">
          An unexpected error occurred while rendering this page. The navigation bar has been hidden as requested.
        </p>
        <div className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 mb-8 text-left overflow-x-auto max-h-32 shadow-inner">
          <code className="text-xs text-rose-400 font-mono break-all whitespace-pre-wrap">
            {error.message || "Unknown error occurred"}
          </code>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full justify-center">
          <button
            onClick={() => reset()}
            className="flex-1 py-3 px-5 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-lg hover:shadow-indigo-600/20 transition-all cursor-pointer"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="flex-1 py-3 px-5 text-sm font-bold text-zinc-300 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 rounded-xl transition-all flex items-center justify-center"
          >
            Go to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
