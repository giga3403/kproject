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
      <main className="relative z-10 mx-auto max-w-7xl flex-1 px-6 pt-12 lg:pt-20 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left: Text & CTA */}
          <div className="animate-fade-in space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-300 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pink-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-pink-500"></span>
              </span>
              New K-Vibe AI Travel Guide
            </div>

            <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl leading-tight">
              Experience Korea <br className="hidden lg:block" />
              <span className="bg-gradient-to-r from-amber-300 via-pink-500 to-violet-500 bg-clip-text text-transparent">
                Like a Star
              </span>
            </h1>
            
            <p className="mx-auto lg:mx-0 max-w-xl text-lg text-slate-300 md:text-xl font-medium tracking-wide leading-relaxed">
              AI가 제안하는 나만의 K-팝 & K-뷰티 서울 여행 가이드.<br className="hidden lg:block" />당신만의 특별한 Vibe를 발견해보세요.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Link
                href="/home"
                className="group relative inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-violet-600 to-pink-600 px-8 py-4 text-lg font-bold text-white shadow-[0_0_40px_-10px_rgba(236,72,153,0.6)] transition-all hover:scale-105 active:scale-95"
              >
                Create My Trip
                <svg
                  className="h-5 w-5 transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
              <Link
                href="/explore"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-lg font-bold text-white transition-all hover:bg-white/10"
              >
                Explore Spots
              </Link>
            </div>
          </div>

          {/* Right: Trendy Image Collage */}
          <div className="relative hidden lg:block h-[600px] w-full">
            {/* Decorative blurs behind images */}
            <div className="absolute top-1/2 left-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/20 blur-[100px] -z-10" />

            {/* Main Center Image */}
            <div className="absolute top-1/2 left-1/2 h-[380px] w-[260px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[32px] border border-white/10 shadow-2xl transition-transform duration-700 hover:scale-105 hover:z-30 z-20">
              <img src="/images/sample/karina aespa.jpeg" alt="K-Pop Star" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
            </div>

            {/* Top Right Floating Image */}
            <div className="absolute top-8 right-8 h-[240px] w-[200px] rotate-6 overflow-hidden rounded-[24px] border border-white/10 shadow-xl transition-all duration-700 hover:rotate-0 hover:scale-110 hover:z-30 z-10">
              <img src="/images/sample/다운로드 (1).jpeg" alt="Style" className="h-full w-full object-cover" />
            </div>

            {/* Bottom Left Floating Image */}
            <div className="absolute bottom-12 left-8 h-[220px] w-[240px] -rotate-6 overflow-hidden rounded-[24px] border border-white/10 shadow-xl transition-all duration-700 hover:rotate-0 hover:scale-110 hover:z-30 z-10">
              <img src="/images/sample/Seoul Cityscape, South Korea Travel Inspiration.jpeg" alt="Seoul Cityscape" className="h-full w-full object-cover" />
            </div>

            {/* Bottom Right Small Image */}
            <div className="absolute bottom-4 right-20 h-[180px] w-[160px] rotate-12 overflow-hidden rounded-[20px] border border-white/10 shadow-lg transition-all duration-700 hover:rotate-0 hover:scale-110 hover:z-30 z-10">
              <img src="/images/sample/다운로드 (3).jpeg" alt="Vibe" className="h-full w-full object-cover" />
            </div>
          </div>

          {/* Mobile Image Display (Visible only on small screens) */}
          <div className="lg:hidden mt-12 grid grid-cols-2 gap-4">
             <div className="h-48 rounded-2xl overflow-hidden shadow-lg border border-white/10">
               <img src="/images/sample/karina aespa.jpeg" className="w-full h-full object-cover" alt="Kpop" />
             </div>
             <div className="h-48 rounded-2xl overflow-hidden shadow-lg border border-white/10 mt-8">
               <img src="/images/sample/Seoul Cityscape, South Korea Travel Inspiration.jpeg" className="w-full h-full object-cover" alt="Seoul" />
             </div>
          </div>
          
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
