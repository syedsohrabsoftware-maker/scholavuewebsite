"use client";

import React from "react";
import { motion } from "framer-motion";
import { LayoutGrid, ArrowRight, CreditCard, MessageSquare } from "lucide-react";
import Link from "next/link";

export default function IntegrationsPage() {
  return (
    <section className="min-h-screen pt-32 pb-24 bg-[#fcfcff] relative overflow-hidden font-sans">
      
      {/* Premium Background Glow - Blue Theme */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50/60 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sky-50/50 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        <div className="max-w-3xl mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-8 shadow-sm border border-blue-100"
          >
            <LayoutGrid size={32} strokeWidth={2.5} />
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight"
          >
            Connect Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-500">Favorite Tools</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-500 font-medium max-w-2xl mb-10"
          >
            ScholaVue doesn't live in a silo. Seamlessly integrate with payment gateways, SMS providers, and communication tools you already use.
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
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-20"
        >
          <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 group">
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <CreditCard className="text-blue-600 group-hover:scale-110 transition-transform" size={20} /> Payment Gateways
            </h3>
            <p className="text-slate-500 font-medium text-sm leading-relaxed">
              Accept fees online effortlessly. Fully integrated with Razorpay, Stripe, and UPI gateways for instant settlements.
            </p>
          </div>

          <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 group">
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <MessageSquare className="text-blue-600 group-hover:scale-110 transition-transform" size={20} /> WhatsApp & SMS API
            </h3>
            <p className="text-slate-500 font-medium text-sm leading-relaxed">
              Connect official WhatsApp Business APIs and SMS gateways to send automated attendance alerts and fee reminders to parents.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}