"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";

const experiences = [
  {
    id: "tiktok-viral",
    tag: "🔥 TikTok Viral",
    title: "성수동 포토존",
    subtitle: "+420%",
    description: "지금 SNS에서 폭발하는 장소",
    image: "/images/sample/다운로드 (1).jpeg",
  },
  {
    id: "beauty-hot",
    tag: "💄 Beauty Hot",
    title: "아이돌 메이크업 체험",
    subtitle: "예약 급증",
    description: "외국인이 실제 돈 쓰는 콘텐츠",
    image: "/images/sample/다운로드 (2).jpeg",
  },
  {
    id: "drama-route",
    tag: "🎬 Drama Route",
    title: "드라마 감성 야경코스",
    subtitle: "이번주 급상승",
    description: "드라마 팬 유입",
    image: "/images/sample/Seoul Cityscape, South Korea Travel Inspiration.jpeg",
  },
  {
    id: "idol-favorite",
    tag: "🎵 Idol Favorite",
    title: "연예인 방문 카페",
    subtitle: "최근 화제",
    description: "팬덤 유입",
    image: "/images/sample/karina aespa.jpeg",
  },
  {
    id: "local-favorite",
    tag: "🇰🇷 Local Favorite",
    title: "한국인들이 줄서는 맛집",
    subtitle: "외국인 아직 적음",
    description: "한국인이 진짜 가는 곳",
    image: "/images/sample/다운로드 (3).jpeg",
  },
];

export default function ExploreHubPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-pink-500/30">
      {/* Header */}
      <nav className="w-full p-6 flex justify-between items-center border-b border-white/5">
        <Link href="/" className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </Link>
        <h1 className="text-xl font-black tracking-widest text-white">K-VIBE</h1>
        <div className="w-10"></div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
        {/* Title */}
        <div className="mb-12">
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Discover <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-400">Korea</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl">
            지금 한국에서 가장 핫한 경험을 찾아보세요. 복잡한 검색 없이, 트렌드 해시태그로 나만의 여행을 시작할 수 있습니다.
          </p>
        </div>

        {/* Trending Now Grid Section */}
        <section className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            🔥 Trending Now
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-[600px]">
            {experiences.map((exp, index) => (
              <Link
                href={`/explore/${exp.id}`}
                key={exp.id}
                className={`group relative overflow-hidden rounded-3xl bg-slate-900 border border-white/10 shadow-xl block ${
                  index === 0 
                    ? "md:col-span-2 md:row-span-2 min-h-[400px] md:min-h-0" 
                    : "md:col-span-1 md:row-span-1 min-h-[250px] md:min-h-0"
                }`}
              >
                {/* Background Image & Overlay */}
                <div className="absolute inset-0">
                  <img 
                    src={exp.image} 
                    alt={exp.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${index === 0 ? "from-slate-950/90 via-slate-950/20" : "from-slate-950/90 via-slate-950/40"} to-transparent opacity-80 group-hover:opacity-100 transition-opacity`} />
                </div>

                {/* Content */}
                <div className="absolute inset-0 p-5 lg:p-6 flex flex-col justify-end">
                  <div className="relative z-10">
                    {/* Tag */}
                    <div className="bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 w-fit mb-3">
                      <span className="text-xs font-bold text-white uppercase tracking-wider">{exp.tag}</span>
                    </div>
                    
                    {/* Title */}
                    <h4 className={`${index === 0 ? "text-3xl lg:text-4xl mb-2" : "text-lg mb-1"} font-extrabold text-white leading-tight`}>
                      {exp.title}
                    </h4>
                    
                    {/* Subtitle */}
                    <div className="text-pink-400 font-bold text-xs lg:text-sm mb-2">{exp.subtitle}</div>
                    
                    {/* Description (Always show on main card, hide on small cards until hover if on desktop) */}
                    <p className={`text-slate-300 text-sm ${index === 0 ? "mb-6 max-w-sm block" : "hidden sm:block opacity-0 group-hover:opacity-100 h-0 group-hover:h-auto overflow-hidden transition-all duration-300"} `}>
                      {exp.description}
                    </p>

                    {/* Explore Button */}
                    <div className={`pt-1 ${index === 0 ? "block" : "hidden sm:block opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0"} transition-all duration-300`}>
                      <span className="inline-flex items-center justify-center rounded-xl bg-white/20 backdrop-blur-md border border-white/20 px-5 py-2 text-sm font-bold text-white group-hover:bg-white group-hover:text-slate-950 transition-colors shadow-lg">
                        Explore
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Trending Near You (Mock Section) */}
        <section>
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            📍 Trending Near You
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="flex gap-4 p-4 rounded-3xl bg-slate-900 border border-white/10 cursor-pointer hover:bg-slate-800 transition-colors">
              <div className="w-24 h-24 shrink-0 rounded-2xl overflow-hidden">
                <img src="/images/sample/다운로드.jpeg" alt="Dessert Cafe" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col justify-center">
                <div className="text-xs font-bold text-pink-400 mb-1">500m Away</div>
                <h4 className="font-bold text-white mb-1">TikTok Viral Dessert Cafe</h4>
                <div className="text-xs text-slate-400">🚶 5 min walk</div>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
