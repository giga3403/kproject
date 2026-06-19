"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { useParams } from "next/navigation";

export default function ExploreDetailPage() {
  const params = useParams();
  
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-pink-500/30">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-[60vh] min-h-[500px] w-full overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="/images/sample/karina aespa.jpeg" 
            alt="KPOP Idol Cafe" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 to-transparent" />
        </div>

        {/* Top Navigation */}
        <nav className="absolute top-0 left-0 w-full p-6 z-20 flex justify-between items-center">
          <Link href="/explore" className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-black/20 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-colors">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </Link>
          <button className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-black/20 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-colors">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
          </button>
        </nav>

        {/* Hero Content */}
        <div className="absolute bottom-0 left-0 w-full p-6 lg:p-12 z-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/20 border border-pink-500/30 text-pink-300 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
                🔥 TikTok Viral
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-white text-xs font-bold uppercase tracking-wider backdrop-blur-md">
                📍 Seongsu
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-2">
              KPOP Idol Cafe {params?.id ? `(${params.id})` : ''}
            </h1>
            
            <div className="flex items-center gap-4 text-sm font-medium text-slate-300">
              <div className="flex text-amber-400">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <span>4.9 (2,104 reviews)</span>
              <span className="text-pink-400 font-bold">+342% this week</span>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 grid lg:grid-cols-3 gap-12">
        
        {/* LEFT COLUMN: Info & Highlights */}
        <div className="lg:col-span-1 flex flex-col gap-8">
          
          {/* Why It's Trending */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm"
          >
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-xl">✨</span> Why It's Trending
            </h3>
            <ul className="space-y-3">
              {[
                "TikTok 언급 급증 (1M+ Views)",
                "KPOP 팬 필수 인증샷 명소",
                "외국인 관광객 방문율 1위"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-300">
                  <span className="text-pink-500 mt-0.5">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Best Time */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-6 rounded-3xl bg-gradient-to-br from-violet-500/10 to-pink-500/5 border border-violet-500/20 backdrop-blur-sm"
          >
            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <span className="text-xl">🕒</span> Best Time to Visit
            </h3>
            <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-400">
              14:00 ~ 17:00
            </div>
            <p className="text-sm text-slate-400 mt-2">
              자연광이 가장 예쁘게 들어오는 시간대입니다.
            </p>
          </motion.div>

          {/* Map/Location Preview */}
          <div className="h-48 rounded-3xl bg-slate-900 border border-white/10 overflow-hidden relative group cursor-pointer">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 group-hover:bg-black/20 transition-colors">
              <div className="h-12 w-12 rounded-full bg-violet-600 flex items-center justify-center shadow-lg shadow-violet-600/50 mb-3 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </div>
              <span className="font-bold text-white tracking-wide">Open Map</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Micro Route & Actions */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          
          {/* Micro Route Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="p-8 rounded-[2.5rem] bg-slate-900 border border-slate-800 shadow-2xl relative overflow-hidden"
          >
            {/* Glow effect */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/10 rounded-full blur-[80px]" />

            <div className="relative z-10">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <h2 className="text-3xl font-extrabold text-white mb-2">🎵 Idol Cafe Tour</h2>
                  <p className="text-slate-400">성수동 핫플 반나절 완성 코스</p>
                </div>
                <div className="text-right flex gap-6">
                  <div>
                    <div className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">소요시간</div>
                    <div className="text-xl font-bold text-white">3시간</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">예상비용</div>
                    <div className="text-xl font-bold text-white">40 USD</div>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="relative pl-6 space-y-8 before:absolute before:inset-0 before:ml-7 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-violet-500 before:via-pink-500 before:to-slate-800">
                {[
                  { title: "Idol Cafe", desc: "시그니처 음료 & 포토존", time: "14:00" },
                  { title: "KPOP Popup Store", desc: "한정판 굿즈 구경", time: "15:30" },
                  { title: "Photo Zone", desc: "네컷 사진 찍기", time: "16:30" },
                  { title: "Famous Dessert", desc: "유명 디저트로 마무리", time: "17:00" },
                ].map((stop, index) => (
                  <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full border-4 border-slate-900 bg-pink-500 text-slate-900 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10">
                      <span className="text-xs font-bold text-white">{index + 1}</span>
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="font-bold text-white text-lg">{stop.title}</h4>
                        <span className="text-xs font-bold text-violet-400 bg-violet-400/10 px-2 py-1 rounded-md">{stop.time}</span>
                      </div>
                      <p className="text-sm text-slate-400">{stop.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex justify-center">
                <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-slate-950 font-bold text-lg shadow-[0_0_40px_-10px_rgba(255,255,255,0.5)] hover:scale-105 transition-all">
                  + Add Entire Route
                </button>
              </div>
            </div>
          </motion.div>

          {/* AI Recommendation */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="p-8 rounded-[2.5rem] bg-gradient-to-br from-violet-900/40 to-slate-900 border border-violet-500/20"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-violet-600 to-pink-500 flex items-center justify-center shrink-0">
                <span className="text-2xl">🤖</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">AI Recommendation</h3>
                <p className="text-slate-300 text-sm">
                  당신이 <span className="font-bold text-pink-400">KPOP</span>을 선택했으므로, 이 경험들도 완벽하게 어울립니다.
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { title: "Idol Makeup", img: "/images/sample/다운로드 (2).jpeg" },
                { title: "SMTOWN Tour", img: "/images/sample/Seoul Cityscape, South Korea Travel Inspiration.jpeg" },
                { title: "MV Spot Visit", img: "/images/sample/다운로드 (3).jpeg" },
              ].map((rec, i) => (
                <div key={i} className="group relative h-32 rounded-2xl overflow-hidden cursor-pointer">
                  <img src={rec.img} alt={rec.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center">
                    <span className="font-bold text-sm text-white">{rec.title}</span>
                    <div className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-white text-xs font-bold">+</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>

      {/* BOTTOM FLOATING ACTION BAR */}
      <div className="fixed bottom-0 left-0 w-full p-4 lg:p-6 z-50 pointer-events-none">
        <div className="max-w-5xl mx-auto bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-4 shadow-2xl pointer-events-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div className="hidden sm:block pl-2">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">✨ Complete This Experience</div>
            <div className="flex gap-2 text-sm font-medium text-white">
              <span>💄 Idol Makeup</span>
              <span className="text-slate-600">|</span>
              <span>🎨 Personal Color</span>
              <span className="text-slate-600">|</span>
              <span>🎵 KPOP Popup</span>
            </div>
          </div>

          <div className="flex w-full sm:w-auto gap-3">
            <button className="flex-1 sm:flex-none px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/5 text-white font-bold text-sm transition-colors">
              Add To My Trip
            </button>
            <button className="flex-1 sm:flex-none px-6 py-3 rounded-full bg-gradient-to-r from-violet-600 to-pink-600 text-white font-bold text-sm shadow-lg shadow-pink-500/25 hover:shadow-pink-500/40 hover:scale-105 transition-all">
              Book Beauty
            </button>
            <button className="hidden md:block px-6 py-3 rounded-full bg-white text-slate-950 font-bold text-sm hover:scale-105 transition-transform">
              Generate Full Day
            </button>
          </div>
        </div>
      </div>

      {/* Spacing for floating bar */}
      <div className="h-24"></div>

    </div>
  );
}
