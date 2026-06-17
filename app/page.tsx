"use client";

import Link from "next/link";
import { useApp } from "@/app/providers";

export default function LandingPage() {
  const { isLoggedIn } = useApp();

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-slate-950 text-white">
      {/* Background Loop / Cinematic Gradient */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-violet-900/40 via-slate-950 to-slate-950" />
        <div className="absolute top-1/4 left-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-600/20 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 h-[600px] w-[600px] translate-x-1/4 translate-y-1/4 rounded-full bg-violet-600/10 blur-[150px]" />
      </div>

      {/* Minimal Header */}
      <header className="relative z-20 flex h-20 items-center justify-between px-8 sm:px-12">
        <div className="text-2xl font-black tracking-wider text-white">
          <span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
            K-VIBE
          </span>
        </div>
        <div>
          {isLoggedIn ? (
            <Link
              href="/dashboard"
              className="rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold transition-all hover:bg-white/20"
            >
              My Dashboard
            </Link>
          ) : (
            <Link
              href="/login"
              className="rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold transition-all hover:bg-white/20"
            >
              Sign Up / Login
            </Link>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 text-center">
        
        {/* Core Value Proposition */}
        <div className="animate-fade-in space-y-6">
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl">
            Experience Korea <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-amber-200 via-pink-400 to-violet-400 bg-clip-text text-transparent">
              Like a Star
            </span>
          </h1>
          
          <p className="mx-auto max-w-2xl text-lg text-slate-300 md:text-xl font-medium tracking-wide">
            AI가 제안하는 나만의 K-팝 & K-뷰티 서울 여행 가이드
          </p>
        </div>

        {/* Central Massive CTA */}
        <div className="mt-14 animate-pulse-slow">
          <Link
            href="/home"
            className="group relative inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-violet-600 to-pink-600 px-10 py-5 text-xl font-bold text-white shadow-[0_0_60px_-10px_rgba(236,72,153,0.5)] transition-all hover:scale-105 active:scale-95"
          >
            Create My Trip
            <svg
              className="h-6 w-6 transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>

      </main>

      {/* Trust Badge / Social Proof */}
      <footer className="relative z-10 border-t border-white/10 bg-slate-950/50 backdrop-blur-sm py-6">
        <div className="flex flex-col items-center justify-center gap-4 px-6 text-center sm:flex-row sm:gap-6">
          
          <div className="flex -space-x-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <img
                key={i}
                src={`https://i.pravatar.cc/100?img=${i + 10}`}
                alt="User"
                className="h-10 w-10 rounded-full border-2 border-slate-950 object-cover"
              />
            ))}
            <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-slate-950 bg-violet-600 text-xs font-bold">
              +15k
            </div>
          </div>

          <div className="flex flex-col items-center sm:items-start">
            <div className="flex gap-1 text-amber-400">
              <span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span>
            </div>
            <p className="mt-1 text-sm font-medium text-slate-300">
              "이미 15,200명의 글로벌 K-Fan이 K-Vibe로 특별한 서울을 경험했습니다."
            </p>
          </div>

        </div>
      </footer>
    </div>
  );
}
