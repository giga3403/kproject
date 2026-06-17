"use client";

import React, { useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import { useApp } from "@/app/providers";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const { isLoggedIn } = useApp();
  const router = useRouter();

  // If not logged in, redirect to login page
  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login");
    }
  }, [isLoggedIn, router]);

  if (!isLoggedIn) {
    return <div className="min-h-screen bg-slate-950" />; // Empty state while redirecting
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
      {/* Fixed Left Sidebar */}
      <Sidebar />

      {/* Main Panel Content - offset by w-64 */}
      <main className="flex-1 pl-64 min-h-screen flex flex-col">
        
        {/* Top Header */}
        <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/80 px-8 py-4 backdrop-blur-md flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold tracking-tight text-white">Dashboard</h1>
          </div>
          
          <div className="flex items-center gap-6">
            <button className="relative text-slate-400 hover:text-white transition-colors cursor-pointer">
              <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-pink-500"></span>
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
            <div className="flex items-center gap-2 cursor-pointer group">
              <div className="h-8 w-8 rounded-full border border-white/20 overflow-hidden bg-slate-800">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80"
                  alt="Profile"
                  className="h-full w-full object-cover transition-transform group-hover:scale-110"
                />
              </div>
              <span className="text-sm font-semibold text-white">민우님 프로필</span>
            </div>
          </div>
        </header>

        {/* Dashboard Content Body */}
        <div className="flex-1 p-8">
          
          <div className="mb-6">
            <h2 className="text-xl font-black bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent flex items-center gap-2">
              <span className="text-2xl">🤖</span> 민우님을 위한 AI 맞춤 코스 추천 (Today)
            </h2>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            
            {/* Left Column: Map & GPS Widgets */}
            <div className="xl:col-span-2 space-y-6">
              
              {/* Real-time Route Map Widget */}
              <div className="rounded-2xl border border-white/10 bg-slate-900/50 overflow-hidden flex flex-col h-[400px]">
                <div className="border-b border-white/5 bg-slate-800/50 px-5 py-3 flex items-center gap-2">
                  <span className="text-lg">📍</span>
                  <h3 className="font-semibold text-white">실시간 동선 지도 (Seoul Map)</h3>
                </div>
                
                <div className="relative flex-1 p-6 bg-slate-950 flex flex-col items-center justify-center">
                  {/* Decorative Map Background Elements */}
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-violet-400 to-transparent blur-md" />
                  
                  {/* Route Visualizer */}
                  <div className="relative z-10 w-full max-w-lg flex items-center justify-between">
                    
                    {/* Stop 1 */}
                    <div className="flex flex-col items-center gap-2">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-slate-950 bg-pink-500 shadow-[0_0_15px_rgba(236,72,153,0.5)] z-10">
                        <span className="text-sm">📍</span>
                      </div>
                      <span className="text-sm font-bold text-white">성수</span>
                    </div>

                    {/* Path 1 */}
                    <div className="flex-1 h-1 bg-gradient-to-r from-pink-500 to-violet-500 relative">
                      <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 bg-slate-900 border border-white/10 px-2 py-0.5 rounded text-[10px] text-slate-400">
                        지하철 15분
                      </div>
                    </div>

                    {/* Stop 2 */}
                    <div className="flex flex-col items-center gap-2">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-slate-950 bg-violet-500 shadow-[0_0_15px_rgba(139,92,246,0.5)] z-10">
                        <span className="text-sm">📍</span>
                      </div>
                      <span className="text-sm font-bold text-white">압구정</span>
                    </div>

                    {/* Path 2 */}
                    <div className="flex-1 h-1 bg-gradient-to-r from-violet-500 to-amber-500 relative">
                      <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 bg-slate-900 border border-white/10 px-2 py-0.5 rounded text-[10px] text-slate-400">
                        택시 10분
                      </div>
                    </div>

                    {/* Stop 3 */}
                    <div className="flex flex-col items-center gap-2">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-slate-950 bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.5)] z-10">
                        <span className="text-sm">📍</span>
                      </div>
                      <span className="text-sm font-bold text-white">한강</span>
                    </div>

                  </div>
                </div>
              </div>

              {/* Nearby GPS Widget */}
              <div className="rounded-2xl border border-pink-500/30 bg-gradient-to-r from-pink-900/20 to-violet-900/20 p-5 flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pink-500/20 text-xl">
                  📍
                </div>
                <div>
                  <h3 className="font-bold text-pink-400">Nearby For You (내 주변 GPS 기반 추천)</h3>
                  <p className="mt-1 text-sm font-medium text-white">
                    "지금 계신 성수역 500m 이내에 숏폼 촬영 핫플 카페가 있습니다!"
                  </p>
                  <button className="mt-3 text-xs font-bold text-pink-300 hover:text-pink-200 transition-colors">
                    길찾기 안내 보기 →
                  </button>
                </div>
              </div>

            </div>

            {/* Right Column: Timeline Widget */}
            <div className="xl:col-span-1">
              <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-6 h-full">
                <div className="flex items-center gap-2 mb-6">
                  <span className="text-xl">🎵</span>
                  <h3 className="font-bold text-white">K-POP Fan 일정 (타임라인)</h3>
                </div>

                <div className="relative border-l-2 border-white/10 ml-3 space-y-8 pb-4">
                  
                  {/* Morning */}
                  <div className="relative pl-6">
                    <span className="absolute -left-[17px] top-1 flex h-8 w-8 items-center justify-center rounded-full border-4 border-slate-900 bg-amber-400 text-sm">
                      ☀️
                    </span>
                    <div className="pt-1.5">
                      <span className="text-xs font-bold uppercase tracking-wider text-amber-400">오전</span>
                      <p className="mt-1 text-sm font-semibold text-white">성수동 팝업 스토어</p>
                      <p className="text-[10px] text-slate-400 mt-1">10:00 AM - 12:30 PM</p>
                    </div>
                  </div>

                  {/* Lunch */}
                  <div className="relative pl-6">
                    <span className="absolute -left-[17px] top-1 flex h-8 w-8 items-center justify-center rounded-full border-4 border-slate-900 bg-orange-400 text-sm">
                      🍔
                    </span>
                    <div className="pt-1.5">
                      <span className="text-xs font-bold uppercase tracking-wider text-orange-400">점심</span>
                      <p className="mt-1 text-sm font-semibold text-white">아이돌 단골 맛집</p>
                      <p className="text-[10px] text-slate-400 mt-1">1:00 PM - 2:00 PM</p>
                    </div>
                  </div>

                  {/* Afternoon */}
                  <div className="relative pl-6">
                    <span className="absolute -left-[17px] top-1 flex h-8 w-8 items-center justify-center rounded-full border-4 border-slate-900 bg-pink-400 text-sm">
                      💄
                    </span>
                    <div className="pt-1.5">
                      <span className="text-xs font-bold uppercase tracking-wider text-pink-400">오후</span>
                      <p className="mt-1 text-sm font-semibold text-white">예약된 아이돌 메이크업</p>
                      <div className="mt-2 inline-flex items-center gap-1 rounded bg-pink-500/10 border border-pink-500/20 px-2 py-1 text-[10px] font-bold text-pink-400">
                        <span>✓</span> 예약 확정
                      </div>
                    </div>
                  </div>

                  {/* Evening */}
                  <div className="relative pl-6">
                    <span className="absolute -left-[17px] top-1 flex h-8 w-8 items-center justify-center rounded-full border-4 border-slate-900 bg-violet-400 text-sm">
                      🌙
                    </span>
                    <div className="pt-1.5">
                      <span className="text-xs font-bold uppercase tracking-wider text-violet-400">저녁</span>
                      <p className="mt-1 text-sm font-semibold text-white">한강 뚝섬 돗자리 야경</p>
                      <p className="text-[10px] text-slate-400 mt-1">6:30 PM - 9:00 PM</p>
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
