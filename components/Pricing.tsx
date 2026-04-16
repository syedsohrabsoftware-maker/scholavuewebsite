"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Zap, ShieldCheck, Crown, ArrowRight } from 'lucide-react';

const plans = [
  {
    name: "Starter",
    desc: "Essential features for small institutions.",
    monthlyPrice: 999,
    yearlyPrice: 799,
    icon: Zap,
    color: "text-blue-600",
    bg: "bg-blue-50",
    features: ["Up to 300 Students", "Digital Attendance", "Basic Fee Management", "SMS Notifications", "Email Support"],
    cta: "Start Free Trial",
    popular: false
  },
  {
    name: "Professional",
    desc: "Most popular for growing schools.",
    monthlyPrice: 2499,
    yearlyPrice: 1999,
    icon: Crown,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    features: ["Up to 1500 Students", "Parent-Teacher App", "Exam & Report Cards", "Online Fee Gateway", "Priority Support"],
    cta: "Get Started Pro",
    popular: true
  },
  {
    name: "Enterprise",
    desc: "Custom solutions for large groups.",
    monthlyPrice: "Custom",
    yearlyPrice: "Custom",
    icon: ShieldCheck,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    features: ["Unlimited Students", "Multi-branch Control", "Custom API Access", "Dedicated Account Manager", "24/7 Phone Support"],
    cta: "Contact Sales",
    popular: false
  }
];

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section className="py-24 bg-white relative overflow-hidden" id="pricing">
      {/* Background Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-indigo-50/40 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header matching Serif Style */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0f172a] mb-4 font-serif italic">
            Simple & Transparent <br className="sm:hidden" />
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
               Pricing Plans
               <span className="absolute -bottom-1.5 left-0 w-full opacity-30">
                  <svg viewBox="0 0 318 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto text-indigo-500">
                    <path d="M2 10C50 3 150 3 316 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
               </span>
            </span>
          </h2>
          <p className="text-[10px] sm:text-[11px] text-slate-500 max-w-lg mx-auto font-bold uppercase tracking-[0.25em] mb-10">
            Choose the plan that fits your institution
          </p>

          {/* Monthly/Yearly Toggle */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className={`text-xs font-bold ${!isYearly ? 'text-slate-900' : 'text-slate-400'}`}>Monthly</span>
            <button 
              onClick={() => setIsYearly(!isYearly)}
              className="w-12 h-6 bg-slate-100 rounded-full p-1 relative transition-colors border border-slate-200"
            >
              <motion.div 
                animate={{ x: isYearly ? 24 : 0 }}
                className="w-4 h-4 bg-indigo-600 rounded-full shadow-sm"
              />
            </button>
            <span className={`text-xs font-bold ${isYearly ? 'text-slate-900' : 'text-slate-400'}`}>Yearly</span>
            <span className="bg-emerald-100 text-emerald-700 text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase">Save 20%</span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative p-8 rounded-[2.5rem] border ${plan.popular ? 'border-indigo-200 bg-white shadow-2xl shadow-indigo-500/10' : 'border-slate-100 bg-slate-50/30'} flex flex-col`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-[9px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <div className={`w-12 h-12 ${plan.bg} ${plan.color} rounded-2xl flex items-center justify-center mb-6`}>
                  <plan.icon size={24} strokeWidth={2.5} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                <p className="text-xs text-slate-500 font-medium">{plan.desc}</p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-slate-900 font-serif">
                    {typeof plan.monthlyPrice === 'number' ? `₹${isYearly ? plan.yearlyPrice : plan.monthlyPrice}` : plan.monthlyPrice}
                  </span>
                  {typeof plan.monthlyPrice === 'number' && (
                    <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">/mo</span>
                  )}
                </div>
              </div>

              <ul className="space-y-4 mb-10 flex-1">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-slate-600">
                    <CheckCircle2 size={16} className={`${plan.color} flex-shrink-0`} strokeWidth={3} />
                    <span className="text-xs font-bold">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-2xl font-bold text-xs transition-all flex items-center justify-center gap-2 group ${
                plan.popular 
                ? 'bg-[#0f172a] text-white hover:bg-black shadow-xl shadow-indigo-500/10' 
                : 'bg-white text-slate-900 border border-slate-200 hover:bg-slate-50 shadow-sm'
              }`}>
                {plan.cta} <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Bottom Contact Nudge */}
        <div className="text-center mt-16">
           <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">
             Need a custom plan for 5000+ students? <button className="text-indigo-600 underline ml-1">Talk to our experts</button>
           </p>
        </div>
      </div>
    </section>
  );
}