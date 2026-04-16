"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { IdCard, FileText, Trophy, Ticket, Sparkles, CheckCircle2, Zap } from 'lucide-react';

const proFeatures = [
  { id: 1, title: "10+ ID Designs", icon: <IdCard size={22} />, img: "/id.png", color: "bg-blue-500" },
  { id: 2, title: "One-Click Report", icon: <FileText size={22} />, img: "/id1.png", color: "bg-purple-500" },
  { id: 3, title: "Excellence Cards", icon: <Trophy size={22} />, img: "/id2.png", color: "bg-indigo-500" },
  { id: 6, title: "Exam Analysis", icon: <CheckCircle2 size={22} />, img: "/dashboard-main.png", color: "bg-rose-500" },
];

// Duplicate list for seamless infinite loop
const doubleFeatures = [...proFeatures, ...proFeatures];

export default function FeaturesMarquee() {
  // Track hover state for pausing animation
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="py-24 bg-white overflow-hidden relative font-sans">
      
      {/* --- Apple Style Header --- */}
      <div className="container mx-auto px-6 mb-16 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50 text-slate-500 text-[11px] font-black uppercase tracking-[0.2em] mb-6 border border-slate-100"
        >
          <Sparkles size={14} className="text-indigo-500" /> Automation Powerhouse
        </motion.div>
        <h2 className="text-4xl md:text-6xl font-semibold text-slate-900 tracking-tight mb-4">
          Everything in <span className="text-indigo-600 italic">One Click.</span>
        </h2>
        <p className="text-slate-500 text-lg font-medium max-w-2xl mx-auto">
          Experience the most advanced document generation engine. 100% automated, 100% professional, and 100% Free.
        </p>
      </div>

      {/* --- Infinite Marquee Container --- */}
      {/* Added onMouseEnter & onMouseLeave here */}
      <div 
        className="flex relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Gradient Fades for Smooth Edges */}
        <div className="absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        <motion.div 
          className="flex gap-8 px-4"
          // If hovered, animation stops at current position. If not, it moves.
          animate={isHovered ? { x: undefined } : { x: [0, -1920] }} 
          transition={{ 
            duration: 30, 
            repeat: Infinity, 
            ease: "linear",
            // Remove pauseOnHover from here as it's invalid in Framer Motion types
          }}
          style={{ width: "fit-content" }}
        >
          {doubleFeatures.map((item, idx) => (
            <div 
              key={idx}
              className="w-[380px] flex-shrink-0 group cursor-pointer"
            >
              <div className="bg-white rounded-[2.5rem] border border-slate-100 p-3 shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_40px_80px_rgba(0,0,0,0.08)] transition-all duration-500 group-hover:-translate-y-2">
                
                {/* Image Showcase Area */}
                <div className="relative aspect-[16/10] rounded-[2rem] overflow-hidden bg-slate-50 mb-6 border border-slate-50">
                    <img 
                        src={item.img} 
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Badge Overlay */}
                    <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-black text-indigo-600 shadow-sm border border-white">
                        FREE FEATURE
                    </div>
                </div>

                {/* Content Area */}
                <div className="px-5 pb-6">
                    <div className="flex items-center gap-4 mb-4">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg ${item.color}`}>
                            {item.icon}
                        </div>
                        <div>
                            <h4 className="text-xl font-bold text-slate-900 leading-none">{item.title}</h4>
                            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">One-Click Pro</p>
                        </div>
                    </div>
                    
                    <div className="pt-4 border-t border-slate-50 flex items-center justify-between text-[13px] font-bold text-slate-400 uppercase tracking-tighter">
                        <span className="flex items-center gap-1.5 text-emerald-500">
                             <Zap size={14} fill="currentColor" /> Ultra Fast
                        </span>
                        <span className="group-hover:text-indigo-600 transition-colors">Generate Now &rarr;</span>
                    </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* --- Bottom Trust Line --- */}
      <div className="mt-20 flex justify-center items-center gap-8 opacity-40 grayscale pointer-events-none overflow-hidden whitespace-nowrap">
          {["CBSE COMPLIANT", "ISO CERTIFIED", "PRO DESIGN", "HIGH RESOLUTION", "CLOUD BACKUP"].map((text) => (
              <span key={text} className="text-xs font-black tracking-[0.3em]">{text}</span>
          ))}
      </div>
    </section>
  );
}