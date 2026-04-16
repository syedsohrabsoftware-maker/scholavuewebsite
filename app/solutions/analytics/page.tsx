"use client";

import React from "react";
import { motion } from "framer-motion";
import { BarChart2, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function AnalyticsPage() {
  return (
    <section className="min-h-screen pt-32 pb-24 bg-[#fcfcff] relative overflow-hidden font-sans">
      
      {/* Premium Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-50/50 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-50/40 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="max-w-3xl mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-16 h-16 bg-indigo-50 text-[#6366f1] rounded-2xl flex items-center justify-center mb-8 shadow-sm border border-indigo-100"
          >
            <BarChart2 size={32} strokeWidth={2.5} />
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight"
          >
            Real-time <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#8b5cf6]">Data Insights</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-500 font-medium max-w-2xl mb-10"
          >
            Make data-driven decisions for your institution. Track student performance, attendance trends, and financial health from one centralized dashboard.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link 
              href="/demo"
              className="px-8 py-4 rounded-2xl bg-[#111] hover:bg-slate-800 text-white font-bold transition-all shadow-xl shadow-slate-200 flex items-center justify-center gap-2"
            >
              See it in action <ArrowRight size={18} />
            </Link>
            <Link 
              href="/pricing"
              className="px-8 py-4 rounded-2xl bg-white text-slate-700 border border-slate-200 hover:border-indigo-200 hover:bg-indigo-50/30 font-bold transition-all flex items-center justify-center"
            >
              View Pricing
            </Link>
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-20"
        >
          {/* Feature 1 */}
          <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300">
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <CheckCircle2 className="text-[#6366f1]" size={20} /> Academic Reports
            </h3>
            <p className="text-slate-500 font-medium text-sm leading-relaxed">
              Generate detailed performance reports for individual students or entire batches with visually appealing graphs.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300">
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <CheckCircle2 className="text-[#6366f1]" size={20} /> Financial Forecasting
            </h3>
            <p className="text-slate-500 font-medium text-sm leading-relaxed">
              Track pending fees, revenue trends, and expected cash flow to keep your institution financially secure.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}