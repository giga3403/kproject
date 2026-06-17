"use client";

import Link from "next/link";
import { useApp } from "@/app/providers";

export default function Sidebar() {
  const { logout, savedPlans } = useApp();

  const reservationCount = savedPlans.filter((p) => p.type === "product").length;
  const courseCount = savedPlans.filter((p) => p.type === "course").length;

  return (
    <aside className="fixed top-0 left-0 z-30 flex h-screen w-64 flex-col border-r border-white/10 bg-slate-950/80 p-6 backdrop-blur-md">
      
      {/* Brand Logo in Sidebar */}
      <div className="mb-10 flex items-center gap-2">
        <Link
          href="/home"
          className="group flex items-center gap-2 text-xl font-black tracking-wider text-white"
        >
          <span className="bg-gradient-to-r from-violet-500 via-pink-500 to-amber-400 bg-clip-text text-transparent transition-all group-hover:brightness-110">
            K-VIBE
          </span>
          <span className="rounded-full bg-violet-500/10 px-1.5 py-0.5 text-[9px] font-bold text-violet-400 border border-violet-500/20">
            DASHBOARD
          </span>
        </Link>
      </div>

      {/* Main Navigation Menu */}
      <div className="flex flex-1 flex-col gap-8">
        
        {/* Navigation Section */}
        <div className="space-y-2">
          
          <Link
            href="/dashboard"
            className="flex items-center gap-3 rounded-xl bg-white/5 px-3 py-3 text-sm font-medium text-white transition-all group"
          >
            <span className="text-lg transition-transform group-hover:-translate-y-0.5">🗺️</span>
            <span>My Trip</span>
          </Link>

          <Link
            href="/dashboard?tab=reservations"
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white transition-all group"
          >
            <span className="text-lg transition-transform group-hover:scale-110">💄</span>
            <span className="flex-1">예약관리</span>
            {reservationCount > 0 && (
               <span className="rounded-full bg-pink-500/20 px-2 py-0.5 text-[10px] font-bold text-pink-400">
                 {reservationCount}
               </span>
            )}
          </Link>

          <Link
            href="/dashboard?tab=style"
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white transition-all group"
          >
            <span className="text-lg transition-transform group-hover:-rotate-12">🎨</span>
            <span>내 스타일</span>
          </Link>

          <Link
            href="/dashboard?tab=support"
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white transition-all group"
          >
            <span className="text-lg transition-transform group-hover:translate-x-1">💬</span>
            <span>고객지원</span>
          </Link>
        </div>
      </div>

      {/* User Info / Logout at bottom */}
      <div className="mt-auto border-t border-white/10 pt-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full border border-white/15 overflow-hidden bg-slate-800">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80"
              alt="User profile"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-white">민우님</span>
            <span className="text-[10px] text-slate-500">K-Vibe Member</span>
          </div>
        </div>

        <button
          onClick={logout}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/5 hover:bg-white/5 text-slate-400 hover:text-rose-400 transition-colors"
          title="Sign Out"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
            />
          </svg>
        </button>
      </div>
    </aside>
  );
}
