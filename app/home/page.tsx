"use client";

import React from "react";
import GNB from "@/components/GNB";
import { useApp } from "@/app/providers";

// Mock Data matching the ASCII diagram

const TRENDING_NOW = [
  {
    id: "t1",
    title: "성수",
    subtitle: "+340% 팝업",
    imageUrl: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=500&q=80",
    color: "from-pink-500/50"
  },
  {
    id: "t2",
    title: "압구정",
    subtitle: "K-Beauty",
    imageUrl: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&q=80",
    color: "from-violet-500/50"
  },
  {
    id: "t3",
    title: "홍대",
    subtitle: "밤거리 힙플",
    imageUrl: "https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?w=500&q=80",
    color: "from-amber-500/50"
  }
];

const BEAUTY_EXPERIENCES = [
  {
    id: "b1",
    title: "Idol Makeup",
    rating: "⭐⭐⭐⭐⭐",
    price: "From $80",
    imageUrl: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=500&q=80",
  },
  {
    id: "b2",
    title: "Personal Color",
    rating: "⭐⭐⭐⭐⭐",
    price: "From $60",
    imageUrl: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=500&q=80",
  },
  {
    id: "b3",
    title: "Glass Skin",
    rating: "⭐⭐⭐⭐⭐",
    price: "From $120",
    imageUrl: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=500&q=80",
  }
];

const KPOP_SPOTS = [
  {
    id: "k1",
    title: "도깨비 촬영지 투어",
    description: "Classic K-Drama locations in historic Seoul.",
    imageUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=500&q=80",
  },
  {
    id: "k2",
    title: "아이돌 단골 카페 순례",
    description: "Visit the cafes frequented by top K-Pop stars.",
    imageUrl: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=500&q=80",
  },
  {
    id: "k3",
    title: "뮤직비디오 배경 스팟",
    description: "Iconic music video filming locations.",
    imageUrl: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=500&q=80",
  }
];

export default function HomePage() {
  const { addToPlan } = useApp();

  const handleBookBeauty = (item: typeof BEAUTY_EXPERIENCES[0]) => {
    addToPlan({
      type: "product",
      title: item.title,
      price: item.price,
      imageUrl: item.imageUrl,
      date: new Date().toISOString().split("T")[0]
    });
  };

  const handleSaveSpot = (item: typeof KPOP_SPOTS[0]) => {
    addToPlan({
      type: "course",
      title: item.title,
      description: item.description,
      imageUrl: item.imageUrl,
      date: new Date().toISOString().split("T")[0]
    });
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-white flex flex-col pb-20">
      <GNB />

      <main className="mx-auto max-w-7xl w-full px-6 py-12 sm:px-8 space-y-16">
        
        {/* 🔥 Trending Now Section */}
        <section id="explore" className="space-y-6 scroll-mt-24">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🔥</span>
            <h2 className="text-2xl font-bold tracking-tight text-white">Trending Now</h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {TRENDING_NOW.map((trend) => (
              <div
                key={trend.id}
                className="group relative h-48 sm:h-56 overflow-hidden rounded-2xl border border-white/10 bg-slate-900 cursor-pointer"
              >
                <img
                  src={trend.imageUrl}
                  alt={trend.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${trend.color} to-transparent opacity-80`} />
                <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-transparent transition-colors" />
                
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="text-2xl font-black text-white drop-shadow-md">
                    {trend.title}
                  </h3>
                  <p className="mt-1 inline-block rounded bg-black/50 px-2 py-0.5 text-xs font-bold text-white backdrop-blur-md">
                    {trend.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 💄 Popular Beauty Experiences Section */}
        <section id="beauty" className="space-y-6 scroll-mt-24">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">💄</span>
              <h2 className="text-2xl font-bold tracking-tight text-white">Popular Beauty Experiences</h2>
            </div>
            <span className="text-xs font-semibold text-pink-400 bg-pink-500/10 px-3 py-1 rounded-full">Premium</span>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {BEAUTY_EXPERIENCES.map((beauty) => (
              <div
                key={beauty.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50 transition-all hover:bg-slate-900 hover:shadow-2xl hover:shadow-pink-900/20"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-800">
                  <img
                    src={beauty.imageUrl}
                    alt={beauty.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                  <div>
                    <h3 className="text-lg font-bold text-white">{beauty.title}</h3>
                    <div className="mt-1 text-xs tracking-widest">{beauty.rating}</div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-sm font-semibold text-slate-300">{beauty.price}</span>
                    <button
                      onClick={() => handleBookBeauty(beauty)}
                      className="rounded-lg bg-pink-600 px-4 py-2 text-xs font-bold text-white transition-all hover:bg-pink-500 active:scale-95 cursor-pointer"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 🎬 K-Drama & K-Pop Spots Section */}
        <section id="kpop" className="space-y-6 scroll-mt-24">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🎬</span>
            <h2 className="text-2xl font-bold tracking-tight text-white">K-Drama & K-Pop Spots</h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {KPOP_SPOTS.map((spot) => (
              <div
                key={spot.id}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50 transition-all hover:bg-slate-900"
              >
                <div className="aspect-video w-full overflow-hidden bg-slate-800">
                  <img
                    src={spot.imageUrl}
                    alt={spot.title}
                    className="h-full w-full object-cover opacity-80 transition-all duration-500 group-hover:opacity-100 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="text-base font-bold text-white">{spot.title}</h3>
                    <p className="mt-2 text-xs text-slate-400">{spot.description}</p>
                  </div>
                  <div className="mt-4 flex justify-end">
                    <button
                      onClick={() => handleSaveSpot(spot)}
                      className="rounded-lg bg-white/10 border border-white/20 px-3 py-1.5 text-xs font-bold text-white transition-all hover:bg-white/20 active:scale-95 cursor-pointer"
                    >
                      + Save to Plan
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}
