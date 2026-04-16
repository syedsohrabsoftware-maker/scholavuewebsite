"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { 
  Users, CreditCard, FileText, MessageSquare, 
  BarChart, Shield, X, CheckCircle2, ArrowRight, PlayCircle,
  Zap, Sparkles
} from 'lucide-react';

const features = [
  { 
    id: 1,
    icon: Users, 
    title: "AI Attendance Management", 
    desc: "AI-driven tracking with instant SMS & app alerts to parents.",
    details: "ScholaVue uses biometric-integrated AI to cross-verify attendance data. It provides instant multi-channel notifications and manages complex leave workflows automatically.",
    subFeatures: [
      { t: "Instant Push Alerts", d: "Real-time notifications to parents via App & SMS." },
      { t: "Biometric & RFID Sync", d: "Seamless integration with hardware devices." },
      { t: "Geo-Fencing", d: "Track staff location-based check-ins." },
      { t: "Digital Registers", d: "Generate government-ready registers in one click." }
    ],
    color: "text-blue-600",
    bg: "bg-blue-50/80",
    accent: "text-blue-600"
  },
  { 
    id: 2,
    icon: CreditCard, 
    title: "Unified Fee Collection", 
    desc: "Automated fee management, reminders & online payment gateways.",
    details: "Our FinTech-ready fee module handles everything from multi-tier fee structures to automated fine calculations and multi-gateway online payments.",
    subFeatures: [
      { t: "Auto-Invoicing", d: "Generate digital receipts and invoices instantly." },
      { t: "Multi-Gateway", d: "UPI, Cards, and Net-banking with zero friction." },
      { t: "AI Reminders", d: "Schedule smart reminders to reduce defaults." },
      { t: "Installments", d: "Customizable installments for parents' convenience." }
    ],
    color: "text-purple-600",
    bg: "bg-purple-50/80",
    accent: "text-purple-600"
  },
  { 
    id: 3,
    icon: FileText, 
    title: "Student 360 Records", 
    desc: "Maintain complete digital academic, personal & medical history.",
    details: "A centralized digital vault for student data. Access academic progress, behavioral analytics, and essential documentation from a single interface.",
    subFeatures: [
      { t: "Digital Vault", d: "Store Birth Certificates, TCs, and Marksheets." },
      { t: "Medical Logs", d: "Track allergies, vaccinations, and check-ups." },
      { t: "Discipline Log", d: "Real-time logging of behavioral incidents." },
      { t: "Smart Search", d: "Find any student record within milliseconds." }
    ],
    color: "text-emerald-600",
    bg: "bg-emerald-50/80",
    accent: "text-emerald-600"
  },
  { 
    id: 4,
    icon: MessageSquare, 
    title: "Omni-Channel App", 
    desc: "Bridge the gap with integrated mobile communication & circulars.",
    details: "The dedicated ScholaVue app transforms school-parent relations. Send rich media homework, circulars, and messages with read-receipts.",
    subFeatures: [
      { t: "Media Notices", d: "Share PDFs, Images, and Videos instantly." },
      { t: "Direct Chat", d: "Secure, monitored messaging for concerns." },
      { t: "Homework Feed", d: "No more missed assignments or diaries." },
      { t: "Calendar Sync", d: "Auto-sync school holidays with parent phones." }
    ],
    color: "text-amber-600",
    bg: "bg-amber-50/80",
    accent: "text-amber-600"
  },
  { 
    id: 5,
    icon: BarChart, 
    title: "Smart Exam ERP", 
    desc: "Define exams, grades, Marksheets & class performance analytics.",
    details: "From seat planning to automated grading and rank generation, our Exam module handles the most hectic time of the year flawlessly.",
    subFeatures: [
      { t: "Custom Grading", d: "Support for CBSE, ICSE, and State Boards." },
      { t: "Auto-Ranking", d: "Complex class-ranking algorithms built-in." },
      { t: "Trend Analysis", d: "Track performance trends over years." },
      { t: "Digital Reports", d: "Beautiful, printable templates ready to go." }
    ],
    color: "text-rose-600",
    bg: "bg-rose-50/80",
    accent: "text-rose-600"
  },
  { 
    id: 6,
    icon: Shield, 
    title: "Enterprise Grade Security", 
    desc: "Bank-grade data encryption, daily backups, and protected access.",
    details: "Security isn't a feature; it's our foundation. We use high-end encryption and isolated architecture to keep your data safe.",
    subFeatures: [
      { t: "Encrypted Data", d: "Data is scrambled during transit and storage." },
      { t: "Role-Based Access", d: "Control who sees what at a granular level." },
      { t: "Daily Backups", d: "Never lose a single byte of school data." },
      { t: "Activity Logs", d: "Track every login and edit for accountability." }
    ],
    color: "text-indigo-600",
    bg: "bg-indigo-50/80",
    accent: "text-indigo-600"
  }
];

// FIXED: Icon Renderer with explicit size and color
const FeatureIcon = ({ icon: Icon, colorClass }: { icon: any, colorClass: string }) => (
  <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-white shadow-md border border-slate-50 mb-6 flex-shrink-0">
    <Icon className={`${colorClass}`} size={24} strokeWidth={2.5} />
  </div>
);

export default function Features() {
  const [selectedFeature, setSelectedFeature] = useState<typeof features[0] | null>(null);

  return (
    <section className="py-4 bg-white relative" id="features">
      {/* Top Margin Fix: Removed extra paddings, using standard py-16 */}
      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header - Compact Serif Style */}
        <div className="text-center mb-16">
          <motion.h2 
             initial={{ opacity: 0, y: 10 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-3xl md:text-4xl font-extrabold text-[#0f172a] mb-3 font-serif italic"
          >
            Powerful Modules to <br className="sm:hidden" />
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
               Master School Efficiency
               <span className="absolute -bottom-1 left-0 w-full opacity-30">
                  <svg viewBox="0 0 318 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto text-indigo-500">
                    <path d="M2 10C50 3 150 3 316 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
               </span>
            </span>
          </motion.h2>
          <p className="text-[10px] sm:text-[11px] text-slate-500 max-w-lg mx-auto font-bold uppercase tracking-[0.2em]">
            Precision Engineering for Modern Educators
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {features.map((f, i) => (
            <motion.div 
              key={f.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              onClick={() => setSelectedFeature(f)}
              className={`relative group ${f.bg} p-10 rounded-[2.5rem] border border-white shadow-sm cursor-pointer transition-all duration-300 hover:shadow-xl`}
            >
              {/* FIXED ICON CALL */}
              <FeatureIcon icon={f.icon} colorClass={f.accent} />
              
              <h3 className="text-lg font-bold text-gray-900 mb-3">{f.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-medium mb-8 opacity-80">{f.desc}</p>
              
              <div className="flex items-center text-[10px] font-bold text-gray-900 uppercase tracking-widest group-hover:text-indigo-600">
                <span>Explore Feature</span>
                <ArrowRight size={12} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* --- PREMIUM MODAL --- */}
      <AnimatePresence>
        {selectedFeature && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedFeature(null)}
              className="absolute inset-0 bg-[#0f172a]/60 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden p-8 sm:p-12"
            >
              <button onClick={() => setSelectedFeature(null)} className="absolute top-6 right-6 p-2 text-slate-400 hover:text-gray-950">
                <X size={20} />
              </button>

              <div className="flex items-center gap-5 mb-8">
                 <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center">
                    {<selectedFeature.icon size={28} className={selectedFeature.accent} />}
                 </div>
                 <h3 className="text-2xl font-bold text-gray-900 font-serif italic">{selectedFeature.title}</h3>
              </div>
                
              <p className="text-slate-500 text-sm leading-relaxed mb-8">{selectedFeature.details}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                {selectedFeature.subFeatures.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <CheckCircle2 size={14} className={`${selectedFeature.accent} mt-0.5`} />
                    <div>
                       <div className="text-xs font-bold text-gray-900">{item.t}</div>
                       <div className="text-[10px] text-gray-500">{item.d}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-4">
                <button className="flex-1 py-4 bg-[#0f172a] text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2">
                   Live Demo <Zap size={14} fill="white" />
                </button>
                <button onClick={() => setSelectedFeature(null)} className="flex-1 py-4 bg-slate-50 text-gray-700 rounded-xl font-bold text-xs">
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}