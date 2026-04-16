"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Wallet, Fingerprint, Smartphone, LineChart, 
  Bus, Users, ArrowRight, Sparkles, FileText, CheckCircle2
} from "lucide-react";
import Link from "next/link";

const features = [
  {
    title: "Automated Fee Collection",
    desc: "Set up auto-reminders, accept partial payments, and generate digital receipts instantly. Integrated with major UPI and banking gateways for seamless reconciliation.",
    icon: Wallet,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    colSpan: "lg:col-span-2",
    badge: "Most Used"
  },
  {
    title: "Biometric Attendance",
    desc: "Sync RFID and biometric machines directly with the cloud. Send instant absent alerts to parents.",
    icon: Fingerprint,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    colSpan: "lg:col-span-1",
  },
  {
    title: "Parent Connectivity App",
    desc: "A dedicated mobile portal for parents to track homework, view report cards, and chat with teachers securely.",
    icon: Smartphone,
    color: "text-purple-600",
    bg: "bg-purple-50",
    colSpan: "lg:col-span-1",
  },
  {
    title: "Advanced Exam Engine",
    desc: "Generate beautiful, CBSE/ICSE compliant report cards in one click. Analyze batch performance with detailed graphical insights.",
    icon: LineChart,
    color: "text-blue-600",
    bg: "bg-blue-50",
    colSpan: "lg:col-span-2",
  },
  {
    title: "Live Transport Tracking",
    desc: "Give parents peace of mind with live GPS tracking of school buses and automated proximity alerts.",
    icon: Bus,
    color: "text-amber-600",
    bg: "bg-amber-50",
    colSpan: "lg:col-span-2",
  },
  {
    title: "HR & Payroll Processing",
    desc: "Manage staff attendance, leave applications, and one-click salary slip generation with tax deductions.",
    icon: Users,
    color: "text-rose-600",
    bg: "bg-rose-50",
    colSpan: "lg:col-span-1",
  }
];

export default function FeaturesPage() {
  return (
    <section className="min-h-screen pt-32 pb-24 bg-[#fcfcff] relative overflow-hidden font-sans">
      
      {/* Background Decorative Glows */}
      <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-indigo-50/50 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[500px] h-[500px] bg-purple-50/40 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* --- Header Section --- */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 font-bold text-[11px] uppercase tracking-[0.2em] mb-6"
          >
            <Sparkles size={14} /> Everything you need
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight leading-tight"
          >
            Run your school on <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#8b5cf6]">Autopilot.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-sm md:text-base text-slate-500 font-medium max-w-2xl mx-auto"
          >
            Replace 10 different tools with one powerful ecosystem. ScholaVue handles the heavy lifting so your staff can focus on education.
          </motion.p>
        </div>

        {/* --- Bento Grid Section --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, i) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              key={i}
              className={`group bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300 relative overflow-hidden flex flex-col ${feature.colSpan}`}
            >
              {/* Subtle hover gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/0 to-purple-50/0 group-hover:from-indigo-50/50 group-hover:to-purple-50/50 transition-colors duration-500 pointer-events-none" />
              
              {feature.badge && (
                <span className="absolute top-6 right-6 bg-slate-900 text-white text-[9px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full z-10 shadow-sm">
                  {feature.badge}
                </span>
              )}

              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${feature.bg} ${feature.color} mb-6 relative z-10 group-hover:scale-110 transition-transform duration-500`}>
                <feature.icon size={22} strokeWidth={2.5} />
              </div>

              <div className="relative z-10 mt-auto">
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-[#6366f1] transition-colors">
                  {feature.title}
                </h3>
                {/* XS Font applied here for descriptions */}
                <p className="text-[12px] leading-relaxed text-slate-500 font-medium max-w-[90%]">
                  {feature.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- Bottom Feature List & CTA --- */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 max-w-4xl mx-auto bg-slate-900 rounded-[2.5rem] p-10 lg:p-14 text-center relative overflow-hidden shadow-2xl"
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#6366f1] rounded-full blur-[100px] opacity-40 pointer-events-none" />
          
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-8 relative z-10">
            Plus 40+ more administrative modules.
          </h2>
          
          <div className="flex flex-wrap items-center justify-center gap-4 mb-10 relative z-10">
            {["Library Management", "Hostel Allocation", "Inventory Tracking", "Alumni Portal", "ID Card Generation"].map((item, idx) => (
              <span key={idx} className="flex items-center gap-1.5 text-[11px] font-bold text-slate-300 bg-white/5 border border-white/10 px-4 py-2 rounded-full uppercase tracking-wider">
                <CheckCircle2 size={12} className="text-[#6366f1]" /> {item}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
            <Link 
              href="/pricing"
              className="px-8 py-4 rounded-2xl bg-white text-slate-900 hover:bg-indigo-50 font-bold transition-all shadow-lg flex items-center justify-center gap-2 text-sm"
            >
              View Pricing <ArrowRight size={16} />
            </Link>
            <Link 
              href="/contact"
              className="px-8 py-4 rounded-2xl bg-transparent border border-slate-700 text-white hover:border-slate-500 hover:bg-slate-800 font-bold transition-all flex items-center justify-center text-sm"
            >
              Talk to Sales
            </Link>
          </div>
        </motion.div>

      </div>
    </section>
  );
}