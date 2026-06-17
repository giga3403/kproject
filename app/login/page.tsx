"use client";

import Link from "next/link";
import { useApp } from "@/app/providers";

export default function LoginPage() {
  const { login } = useApp();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(); // Simulates instant login and redirects to dashboard
  };

  return (
    <div className="flex min-h-screen w-full bg-slate-950">
      
      {/* Left Pane: Brand Identity */}
      <div className="relative hidden w-1/2 flex-col items-center justify-center overflow-hidden bg-slate-900 lg:flex">
        
        {/* Pastel Gradient Art Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-600 via-pink-500 to-amber-400 opacity-20" />
        <div className="absolute top-0 left-0 h-full w-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent to-slate-950/80" />
        
        {/* Floating elements for K-Pop vibe */}
        <div className="absolute top-20 left-20 h-40 w-40 rounded-full bg-violet-400/30 blur-[60px]" />
        <div className="absolute bottom-20 right-20 h-64 w-64 rounded-full bg-pink-400/30 blur-[80px]" />

        <div className="relative z-10 flex flex-col items-center space-y-6 text-center">
          <Link href="/" className="inline-block text-5xl font-black tracking-widest text-white drop-shadow-lg">
            K-VIBE
          </Link>
          <p className="text-lg font-medium text-slate-200 tracking-wide drop-shadow-md">
            Experience Korea Like a Star
          </p>
        </div>
      </div>

      {/* Right Pane: Login Form */}
      <div className="flex w-full flex-col items-center justify-center p-8 lg:w-1/2 bg-white text-slate-900">
        
        <div className="w-full max-w-sm space-y-8">
          
          <div className="text-center">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Welcome Back!
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Log in to your <span className="font-bold text-slate-800">K-Vibe</span> account
            </p>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => login()}
              className="flex w-full items-center justify-center gap-3 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-200 cursor-pointer"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              Continue with Google
            </button>
            <button
              onClick={() => login()}
              className="flex w-full items-center justify-center gap-3 rounded-lg bg-black px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900 cursor-pointer"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.82M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.69-1.12 1.84-.98 2.94 1.07.08 2.15-.52 2.81-1.33z"
                />
              </svg>
              Continue with Apple
            </button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-sm font-medium">
              <span className="bg-white px-4 text-slate-400">Or continue with email</span>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Email Address</label>
              <input
                type="email"
                placeholder="hello@kvibe.com"
                className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-slate-900 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-slate-900 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500"
                required
              />
            </div>
            
            <div className="pt-2">
              <button
                type="submit"
                className="w-full cursor-pointer rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:ring-offset-2 transition-all"
              >
                Sign In
              </button>
            </div>
          </form>

          <p className="text-center text-sm text-slate-500">
            Don't have an account?{" "}
            <a href="#" className="font-semibold text-violet-600 hover:text-violet-500">
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
