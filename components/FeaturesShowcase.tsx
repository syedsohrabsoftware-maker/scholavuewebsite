"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  IdCard, 
  FileText, 
  Trophy, 
  Ticket, 
  Zap, 
  MousePointerClick, 
  LayoutDashboard,
  Sparkles,
  ArrowRight
} from 'lucide-react';

const proFeatures = [
  {
    id: "id-cards",
    title: "10+ Premium ID Cards",
    subtitle: "One-Click Generation",
    desc: "Bulk generate professional, high-quality ID cards for students and staff with 10+ modern templates. Just click and print.",
    icon: <IdCard className="text-indigo-500" size={24} />,
    image: "/899.png", // Yaha apni ID card ki preview image dalein
    color: "from-indigo-500 to-blue-500"
  },
  {
    id: "report-cards",
    title: "Smart Report Cards",
    subtitle: "Automated Grading",
    desc: "Transform complex marks into beautiful, easy-to-read report cards instantly. Supports custom grading and teacher remarks.",
    icon: <FileText className="text-purple-500" size={24} />,
    image: "/dashboard-main.png", // Yaha report card preview image dalein
    color: "from-purple-500 to-pink-500"
  },
  {
    id: "excellence",
    title: "Excellence Certificates",
    subtitle: "Appreciate Talent",
    desc: "Celebrate student achievements with 1-click excellence certificates. Fully customizable with your school logo and signature.",
    icon: <Trophy className="text-amber-500" size={24} />,
    image: "/899.png", 
    color: "from-amber-500 to-orange-500"
  },
  {
    id: "admit-cards",
    title: "Instant Admit Cards",
    subtitle: "Exam Ready in Seconds",
    desc: "Generate exam roll numbers and admit cards for the entire school in one go. Includes automated seating arrangements.",
    icon: <Ticket className="text-emerald-500" size={24} />,
    image: "/dashboard-main.png",
    color: "from-emerald-500 to-teal-500"
  }
];

export default function FeaturesShowcase() {
  const [activeTab, setActiveTab] = useState(proFeatures[0]);

  return (
    <section className="py-24 lg:py-32 bg-[#fcfcff] relative overflow-hidden font-sans">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50/50 -skew-x-12 translate-x-1/3 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-600 text-[11px] font-black uppercase tracking-[0.2em] mb-6 border border-indigo-100"
          >
            <Sparkles size={14} /> The Automation Engine
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
            Pro Features, <span className="text-[#6366f1] italic">Simplified.</span>
          </h2>
          <p className="text-slate-500 text-lg font-medium">
            Everything you used to do in hours, now happens in a single click. <br className="hidden md:block" />
            No pro-plan needed—all advanced tools are <b>100% Free</b>.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-20">
          
          {/* --- Left Side: Dynamic Preview (Sticky) --- */}
          <div className="lg:w-1/2 w-full lg:sticky lg:top-32 order-2 lg:order-1">
            <div className="relative aspect-[4/3] rounded-[3rem] bg-white shadow-2xl shadow-indigo-100 border border-slate-100 overflow-hidden group">
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab.id}
                  initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 1.1, rotate: 2 }}
                  transition={{ duration: 0.5, ease: "circOut" }}
                  className="w-full h-full p-8 flex items-center justify-center bg-slate-50"
                >
                  {/* Mockup Display */}
                  <img 
                    src={activeTab.image} 
                    alt={activeTab.title}
                    className="w-full h-auto drop-shadow-[0_30px_50px_rgba(0,0,0,0.12)] rounded-2xl"
                  />
                  
                  {/* Dynamic Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${activeTab.color} opacity-[0.03]`}></div>
                </motion.div>
              </AnimatePresence>

              {/* Floating Action Badge */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 px-6 py-3 bg-black/90 backdrop-blur-xl text-white rounded-full flex items-center gap-3 shadow-2xl">
                <MousePointerClick size={18} className="text-indigo-400 animate-bounce" />
                <span className="text-xs font-bold uppercase tracking-widest">Generate in 1-Click</span>
              </div>
            </div>
          </div>

          {/* --- Right Side: Interactive Feature List --- */}
          <div className="lg:w-1/2 w-full flex flex-col gap-6 order-1 lg:order-2">
            {proFeatures.map((feature) => (
              <button
                key={feature.id}
                onMouseEnter={() => setActiveTab(feature)}
                onClick={() => setActiveTab(feature)}
                className={`group text-left p-8 rounded-[2.5rem] transition-all duration-500 border-2 ${
                  activeTab.id === feature.id 
                  ? "bg-white border-indigo-200 shadow-2xl shadow-indigo-100/50 scale-[1.02]" 
                  : "bg-transparent border-transparent grayscale opacity-60 hover:opacity-100 hover:grayscale-0"
                }`}
              >
                <div className="flex items-start gap-6">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:rotate-12 ${
                    activeTab.id === feature.id ? `bg-gradient-to-br ${feature.color} text-white shadow-lg` : "bg-slate-100 text-slate-500"
                  }`}>
                    {feature.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${activeTab.id === feature.id ? "text-indigo-600" : "text-slate-400"}`}>
                        {feature.subtitle}
                      </span>
                      {activeTab.id === feature.id && (
                        <div className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-600 text-[10px] font-bold">FREE</div>
                      )}
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                    <p className="text-slate-500 text-sm font-medium leading-relaxed max-w-md">
                      {feature.desc}
                    </p>
                    
                    {activeTab.id === feature.id && (
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }} 
                        animate={{ opacity: 1, x: 0 }}
                        className="mt-6 flex items-center gap-2 text-indigo-600 font-bold text-sm"
                      >
                        Try Builder Now <ArrowRight size={16} />
                      </motion.div>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}