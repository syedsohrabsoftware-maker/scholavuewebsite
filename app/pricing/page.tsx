"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Zap, ShieldCheck, Crown, ArrowRight, X, Lock, ChevronRight, Loader2, MessageCircle } from 'lucide-react';
import Image from 'next/image';

const plans = [
  {
    id: "starter",
    name: "Starter",
    desc: "Essential features for small institutions.",
    monthlyPrice: 999,
    yearlyPrice: 799,
    icon: Zap,
    color: "text-blue-600",
    bg: "bg-blue-50",
    features: ["Up to 300 Students", "Digital Attendance", "Basic Fee Management", "SMS Notifications", "Email Support"],
    popular: false,
    isCustom: false
  },
  {
    id: "professional",
    name: "Professional",
    desc: "Most popular for growing schools.",
    monthlyPrice: 2499,
    yearlyPrice: 1999,
    icon: Crown,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    features: ["Up to 1500 Students", "Parent-Teacher App", "Exam & Report Cards", "Online Fee Gateway", "Priority Support"],
    popular: true,
    isCustom: false
  },
  {
    id: "enterprise",
    name: "Enterprise",
    desc: "Custom solutions for large groups.",
    monthlyPrice: "Custom",
    yearlyPrice: "Custom",
    icon: ShieldCheck,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    features: ["Unlimited Students", "Multi-branch Control", "Custom API Access", "Dedicated Account Manager", "24/7 Phone Support"],
    popular: false,
    isCustom: true
  }
];

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Get selected plan details
  const activePlan = plans.find(p => p.id === selectedPlan);
  const activePrice = activePlan ? (isYearly ? activePlan.yearlyPrice : activePlan.monthlyPrice) : 0;

  const handlePlanSelect = (plan: typeof plans[0]) => {
    if (plan.isCustom) {
      window.location.href = "/contact";
      return;
    }
    setSelectedPlan(plan.id);
  };

  const handlePaymentComplete = async () => {
    setIsSubmitting(true);
    
    try {
      // Ye humari banayi hui API ko call karega
      const res = await fetch("/api/payment-notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planName: activePlan?.name,
          amount: (activePrice as number) * (isYearly ? 12 : 1),
          billingCycle: isYearly ? "Yearly" : "Monthly",
          timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
        }),
      });

      if (res.ok) {
        setPaymentSuccess(true);
        setTimeout(() => {
          setShowPaymentModal(false);
          setPaymentSuccess(false);
        }, 4000);
      }
    } catch (error) {
      console.error("Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="min-h-screen pt-32 pb-24 bg-[#fcfcff] relative overflow-hidden font-sans selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Background Decorative Glows */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-50/50 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-50/40 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight"
          >
            Simple & Transparent <br className="sm:hidden" />
            <span className="text-[#6366f1]">Pricing Plans</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-sm text-slate-500 max-w-lg mx-auto font-bold uppercase tracking-[0.2em] mb-10"
          >
            Choose the perfect fit for your campus
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-6 p-2 bg-white rounded-full border border-slate-200 shadow-sm"
          >
            <button 
              onClick={() => setIsYearly(false)}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${!isYearly ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Monthly
            </button>
            <div className="relative">
              <button 
                onClick={() => setIsYearly(true)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all flex items-center gap-2 ${isYearly ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:text-slate-900'}`}
              >
                Yearly
              </button>
              <span className="absolute -top-3 -right-3 bg-emerald-100 text-emerald-700 text-[9px] font-extrabold px-2 py-1 rounded-full uppercase border border-emerald-200 shadow-sm">
                Save 20%
              </span>
            </div>
          </motion.div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => {
            const isSelected = selectedPlan === plan.id;
            
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => handlePlanSelect(plan)}
                className={`relative p-8 rounded-[2.5rem] border-2 cursor-pointer transition-all duration-300 flex flex-col bg-white ${
                  isSelected 
                    ? 'border-[#6366f1] shadow-[0_20px_50px_rgba(99,102,241,0.15)] scale-[1.02]' 
                    : plan.popular 
                      ? 'border-indigo-100 hover:border-indigo-300 shadow-xl shadow-slate-200/50 hover:scale-[1.01]' 
                      : 'border-slate-100 hover:border-slate-200 shadow-sm hover:shadow-md hover:scale-[1.01]'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-md">
                    Most Popular
                  </div>
                )}

                <div className={`absolute top-6 right-6 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${isSelected ? 'border-[#6366f1] bg-[#6366f1]' : 'border-slate-200'}`}>
                  {isSelected && <CheckCircle2 size={14} className="text-white" />}
                </div>

                <div className="mb-8 pr-8">
                  <div className={`w-14 h-14 ${plan.bg} ${plan.color} rounded-2xl flex items-center justify-center mb-6 shadow-sm`}>
                    <plan.icon size={28} strokeWidth={2.5} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                  <p className="text-sm text-slate-500 font-medium">{plan.desc}</p>
                </div>

                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
                      {typeof plan.monthlyPrice === 'number' ? `₹${isYearly ? plan.yearlyPrice : plan.monthlyPrice}` : plan.monthlyPrice}
                    </span>
                    {typeof plan.monthlyPrice === 'number' && (
                      <span className="text-slate-400 text-sm font-bold uppercase tracking-wider">/mo</span>
                    )}
                  </div>
                  {/* FIX APPLIED HERE: Type casted plan.yearlyPrice to number */}
                  {typeof plan.monthlyPrice === 'number' && isYearly && (
                    <p className="text-xs text-emerald-600 font-bold mt-2">Billed ₹{(plan.yearlyPrice as number) * 12} annually</p>
                  )}
                </div>

                <ul className="space-y-4 mb-10 flex-1">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-slate-600">
                      <div className={`p-1 rounded-full ${plan.bg} ${plan.color}`}>
                        <CheckCircle2 size={14} strokeWidth={3} />
                      </div>
                      <span className="text-sm font-semibold">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  className={`w-full py-4 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2 group ${
                    isSelected
                      ? 'bg-[#6366f1] text-white shadow-lg shadow-indigo-200'
                      : plan.popular 
                        ? 'bg-slate-900 text-white hover:bg-black shadow-md' 
                        : 'bg-slate-50 text-slate-900 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {plan.isCustom ? "Contact Sales" : isSelected ? "Selected" : "Select Plan"}
                  {!isSelected && <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />}
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Floating Action Bar */}
      <AnimatePresence>
        {selectedPlan && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 w-full max-w-2xl px-4"
          >
            <div className="bg-slate-900/90 backdrop-blur-xl border border-slate-700 p-4 rounded-[2rem] shadow-2xl flex items-center justify-between gap-4">
              <div className="pl-4 text-white">
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">Selected Plan</p>
                <p className="font-bold text-lg">{activePlan?.name} <span className="text-indigo-400 ml-2">₹{activePrice}/mo</span></p>
              </div>
              <button 
                onClick={() => setShowPaymentModal(true)}
                className="bg-white text-slate-900 hover:bg-indigo-50 px-8 py-3.5 rounded-2xl font-bold text-sm transition-all flex items-center gap-2 shadow-lg"
              >
                Proceed to Pay <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Payment Modal with Local QR & WhatsApp Message */}
      <AnimatePresence>
        {showPaymentModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPaymentModal(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />

            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <Lock size={18} className="text-[#6366f1]" /> Secure Checkout
                </div>
                <button 
                  onClick={() => setShowPaymentModal(false)}
                  className="p-2 rounded-full hover:bg-slate-200 text-slate-500 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-8 text-center">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Complete Payment</h3>
                <p className="text-sm text-slate-500 font-medium mb-6">
                  Scan the QR code below to pay for the <strong>{activePlan?.name}</strong> plan.
                </p>

                {/* 100% Local Image - No External Links */}
                <div className="inline-flex p-4 border-2 border-dashed border-indigo-200 rounded-3xl bg-white shadow-inner mb-6 relative">
                  <Image 
                    src="/qr.png" 
                    alt="ScholaVue Payment QR Code" 
                    width={200} 
                    height={200}
                    className="rounded-xl object-contain"
                  />
                </div>

                <div className="bg-slate-50 rounded-2xl p-4 mb-4 border border-slate-100 flex justify-between items-center">
                  <span className="text-sm font-bold text-slate-500">Amount Payable:</span>
                  <span className="text-xl font-extrabold text-[#6366f1]">₹{(activePrice as number) * (isYearly ? 12 : 1)}</span>
                </div>

                {/* WhatsApp Premium Instruction Box */}
                <div className="bg-[#ecfdf5] border border-[#a7f3d0] rounded-2xl p-4 mb-8">
                  <p className="text-[#059669] text-sm font-bold flex items-center justify-center gap-2">
                    <MessageCircle size={18} />
                    Send screenshot on WhatsApp after payment
                  </p>
                  <p className="text-[#047857] text-xs font-bold mt-1 tracking-wider">
                    +91 98765 43210 {/* <-- Apna WhatsApp number yahan change kar lena */}
                  </p>
                </div>

                {/* Submit Action */}
                {paymentSuccess ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full bg-emerald-50 text-emerald-700 border border-emerald-200 py-4 rounded-2xl font-bold text-sm flex flex-col items-center justify-center gap-1 shadow-sm"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={18} /> Request Sent Successfully!
                    </div>
                    <span className="text-[11px] font-medium text-emerald-600">Please send the WhatsApp screenshot to activate.</span>
                  </motion.div>
                ) : (
                  <button 
                    onClick={handlePaymentComplete}
                    disabled={isSubmitting}
                    className="w-full bg-[#111] hover:bg-slate-800 disabled:bg-slate-400 text-white py-4 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-lg"
                  >
                    {isSubmitting ? (
                      <><Loader2 size={16} className="animate-spin" /> Verifying...</>
                    ) : (
                      <>I have completed the payment <CheckCircle2 size={16} /></>
                    )}
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}