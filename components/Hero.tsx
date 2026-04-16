"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle, CheckCircle2, Star, GraduationCap, Search, MousePointer2 } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-24 pb-32 lg:pt-40 lg:pb-48 overflow-hidden bg-[#fcfcff] font-sans">
      
      {/* --- Advanced Background Decor (SaaS Style) --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Soft Indigo Ambient Glows */}
        <div className="absolute top-[-10%] left-[-5%] w-[800px] h-[800px] bg-indigo-50/50 rounded-full blur-[120px] opacity-60"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-blue-50/40 rounded-full blur-[100px] opacity-60"></div>

        {/* --- Modern Curve Lines (SVG) --- */}
        <svg 
            className="absolute right-0 top-0 h-full w-full opacity-[0.15]" 
            viewBox="0 0 1440 1024" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
        >
            <path 
                d="M1440 0C1100 200 800 100 400 500C0 900 -200 1100 -400 1024" 
                stroke="url(#grad1)" 
                strokeWidth="2" 
                className="animate-pulse"
            />
            <path 
                d="M1440 200C1200 400 900 300 600 600C300 900 100 1000 -100 1024" 
                stroke="url(#grad2)" 
                strokeWidth="1"
            />
            <defs>
                <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
                <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#6366f1" />
                </linearGradient>
            </defs>
        </svg>

        {/* Refined Right-Side Background Shape */}
        <div className="absolute right-0 top-0 h-full w-full md:w-[55%] z-0">
            <svg 
                className="absolute right-0 top-0 h-full w-auto" 
                viewBox="0 0 740 1024" 
                fill="none" 
                preserveAspectRatio="xMaxYMid slice"
            >
                <path 
                    d="M220 0H740V1024H320C240 900 120 700 250 600C400 480 450 380 340 250C250 140 180 60 220 0Z" 
                    fill="white" 
                    className="shadow-2xl"
                />
            </svg>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-4">
          
          {/* --- Left Side: Content (Adjusted Width) --- */}
          <div className="lg:w-[40%] text-center lg:text-left z-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Premium Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-indigo-600 text-[12px] font-bold mb-8 border border-indigo-50 shadow-[0_10px_30px_rgba(79,70,229,0.08)] uppercase tracking-[0.15em]">
                <div className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse"></div>
                #1 School Management SaaS in India
              </div>

              {/* Caliography-Inspired Headline */}
              <h1 className="text-5xl md:text-7xl font-medium text-[#0f172a] leading-[1.05] mb-8 tracking-[-0.04em]">
                The Smartest <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 font-semibold italic px-1">
                  School Management
                </span> <br />
                System for Modern Era
              </h1>

              <p className="text-lg md:text-xl text-slate-500 mb-12 max-w-lg mx-auto lg:mx-0 leading-relaxed font-medium">
                Simplify administration, track real-time attendance, and manage fees with India&apos;s most premium institutional ERP. 
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5 mb-16">
                <Link 
                  href="/signup" 
                  className="w-full sm:w-auto px-10 py-5 bg-[#111] text-white text-sm font-bold rounded-full shadow-[0_20px_40px_rgba(0,0,0,0.15)] hover:bg-black hover:scale-105 transition-all flex items-center justify-center gap-3 group"
                >
                  Start Free Trial <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <button className="w-full sm:w-auto px-10 py-5 bg-white text-slate-700 border border-slate-200 text-sm font-bold rounded-full hover:bg-slate-50 transition-all flex items-center justify-center gap-3 shadow-sm group">
                  <PlayCircle size={22} className="text-indigo-600 group-hover:scale-110 transition-transform" /> Watch Demo
                </button>
              </div>

              <div className="flex flex-wrap justify-center lg:justify-start gap-x-10 gap-y-4">
                <div className="flex items-center gap-2 text-[13px] font-bold text-slate-400 uppercase tracking-widest">
                  <CheckCircle2 size={18} className="text-emerald-500" /> No Setup Fee
                </div>
                <div className="flex items-center gap-2 text-[13px] font-bold text-slate-400 uppercase tracking-widest">
                  <Star size={18} className="fill-amber-400 text-amber-400" /> 1000+ Schools Trusted
                </div>
              </div>
            </motion.div>
          </div>

          {/* --- Right Side: Isometric Mega Image (60% Width) --- */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:w-[60%] relative w-full flex justify-center lg:justify-end z-10"
          >
            <div className="relative w-full max-w-[750px] h-[650px] flex items-center justify-center">
                
                {/* Main Image Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[90%] bg-indigo-100/30 blur-[120px] rounded-full -z-10"></div>

                {/* MEGA Isometric Mockup */}
                <motion.div 
                    className="relative w-[420px] md:w-[480px] z-10"
                    animate={{ y: [0, -15, 0] }}
                    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                >
                    <div className="p-2 rounded-[3rem] bg-white border border-slate-100 shadow-[0_50px_100px_-20px_rgba(79,70,229,0.15)] overflow-hidden">
                        <img 
                            src="dashboard-main.png" 
                            alt="ScholaVue Dashboard"
                            className="w-full h-auto rounded-[2.5rem]"
                        />
                    </div>

                    {/* Cursor Interaction Point */}
                    <motion.div 
                        animate={{ x: [0, 20, 0], y: [0, 40, 0] }}
                        transition={{ duration: 5, repeat: Infinity }}
                        className="absolute top-1/2 left-1/2 z-40 text-indigo-600 drop-shadow-lg"
                    >
                        <MousePointer2 size={32} fill="currentColor" className="opacity-80" />
                    </motion.div>
                </motion.div>

                {/* Advanced Floating Cards (Positioned relative to large image) */}
                <motion.div 
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-10 right-0 lg:-right-4 z-30 bg-white/90 backdrop-blur-md p-5 rounded-[2rem] shadow-2xl border border-white flex items-center gap-4"
                >
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center shadow-lg shadow-indigo-200">
                        <GraduationCap size={24} />
                    </div>
                    <div>
                        <p className="text-[12px] font-black text-slate-900 uppercase tracking-tighter">Admin Portal</p>
                        <p className="text-[10px] text-slate-500 font-bold">100% Automated</p>
                    </div>
                </motion.div>

                <motion.div 
                    animate={{ x: [0, -10, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-24 -left-4 lg:-left-12 z-30 bg-white/90 backdrop-blur-md p-5 rounded-[2rem] shadow-2xl border border-white flex items-center gap-4"
                >
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shadow-lg shadow-emerald-200">
                        <CheckCircle2 size={24} strokeWidth={3} />
                    </div>
                    <div>
                        <p className="text-[12px] font-black text-slate-900 uppercase tracking-tighter">Verified SaaS</p>
                        <p className="text-[10px] text-slate-500 font-bold">Secure Data</p>
                    </div>
                </motion.div>
                
                {/* Mega Search Bar */}
                <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 lg:left-[55%] w-[380px] z-20 bg-white p-5 rounded-2xl border border-slate-100 shadow-[0_30px_60px_rgba(0,0,0,0.1)] flex items-center gap-4">
                    <Search className="text-indigo-500" size={24} strokeWidth={3} />
                    <div className="text-lg text-slate-400 w-full font-medium italic">Find student records...</div>
                </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}