"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/app/providers";

export default function GNB() {
  const pathname = usePathname();
  const { isLoggedIn, logout } = useApp();

  const navLinks = [
    { name: "Home", href: "/home" },
    { name: "Explore", href: "/home#explore" },
    { name: "Beauty", href: "/home#beauty" },
    { name: "K-Pop Spots", href: "/home#kpop" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-slate-950/60 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-6 sm:px-8">
        
        {/* Brand Logo & Navigation */}
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="group flex items-center gap-2 text-xl font-black tracking-wider text-white"
          >
            <span className="bg-gradient-to-r from-violet-500 via-pink-500 to-amber-400 bg-clip-text text-transparent transition-all group-hover:brightness-110">
              K-VIBE
            </span>
          </Link>

          {/* Nav links */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition-all ${
                  pathname === link.href
                    ? "text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right side items */}
        <div className="flex items-center gap-4">
          {/* Search Bar (Mock) */}
          <div className="hidden sm:flex items-center relative">
            <input 
              type="text" 
              placeholder="Search..." 
              className="w-40 rounded-full border border-white/10 bg-white/5 py-1.5 pl-8 pr-4 text-xs text-white placeholder-slate-500 outline-none focus:border-violet-500 focus:bg-white/10 transition-all"
            />
            <svg className="absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          {isLoggedIn ? (
            <div className="flex items-center gap-4">
              {/* Profile Avatar & Greeting */}
              <Link href="/dashboard" className="flex items-center gap-2 cursor-pointer group">
                <div className="h-8 w-8 rounded-full border border-white/20 overflow-hidden bg-slate-800">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80"
                    alt="Profile"
                    className="h-full w-full object-cover transition-transform group-hover:scale-110"
                  />
                </div>
                <span className="text-sm font-semibold text-white">민우님</span>
              </Link>

              {/* Logout Button */}
              <button
                onClick={logout}
                className="text-xs text-slate-400 hover:text-white transition-colors cursor-pointer px-2 py-1 rounded border border-transparent hover:border-white/10"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="rounded-full bg-white px-4 py-2 text-xs font-bold text-slate-950 transition-all hover:bg-slate-200 active:scale-[0.98]"
              >
                Login
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
