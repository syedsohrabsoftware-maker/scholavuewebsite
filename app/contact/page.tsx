"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfcff] relative overflow-hidden font-sans pt-24 pb-20">
      {/* Background Decorative Glows */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-indigo-50/60 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-50/60 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 font-semibold text-sm mb-6">
            <Mail size={16} /> Get In Touch
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Let's build your <span className="text-[#6366f1]">dream campus</span> together.
          </h1>
          <p className="text-lg text-slate-500 font-medium">
            Have questions about ScholaVue? Our team is ready to help you simplify your school's administration.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8 items-start">
          
          {/* Left Column: Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/40">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-indigo-50 text-[#6366f1]">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Email Us</p>
                    <a href="mailto:syedsohrab.software@gmail.com" className="text-lg font-semibold text-slate-800 hover:text-[#6366f1] transition-colors">
                      info@scholavue.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-indigo-50 text-[#6366f1]">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Call Us</p>
                    <p className="text-lg font-semibold text-slate-800">+91 (123) 456-7890</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-indigo-50 text-[#6366f1]">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Headquarters</p>
                    <p className="text-lg font-semibold text-slate-800">
                      Tech Park, Sector 62,<br />Noida, India 201309
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-3"
          >
            <div className="bg-white/70 backdrop-blur-xl p-8 md:p-10 rounded-[2.5rem] border border-white shadow-[0_20px_50px_rgba(79,70,229,0.05)]">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe" 
                      className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-[#6366f1] focus:ring-4 focus:ring-indigo-50 outline-none transition-all text-slate-700 font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@school.edu" 
                      className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-[#6366f1] focus:ring-4 focus:ring-indigo-50 outline-none transition-all text-slate-700 font-medium"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Subject</label>
                  <input 
                    type="text" 
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Demo Request / Pricing Inquiry" 
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-[#6366f1] focus:ring-4 focus:ring-indigo-50 outline-none transition-all text-slate-700 font-medium"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Message</label>
                  <textarea 
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your institution's needs..." 
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-[#6366f1] focus:ring-4 focus:ring-indigo-50 outline-none transition-all text-slate-700 font-medium resize-none"
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={status === "loading" || status === "success"}
                  className="w-full bg-[#111] hover:bg-slate-800 disabled:bg-slate-400 text-white font-bold px-8 py-4 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-xl shadow-slate-200"
                >
                  {status === "loading" ? (
                    <><Loader2 className="animate-spin" size={20} /> Sending...</>
                  ) : status === "success" ? (
                    <><CheckCircle size={20} /> Message Sent!</>
                  ) : (
                    <>Send Message <Send size={18} /></>
                  )}
                </button>

                {/* Status Messages */}
                {status === "success" && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 rounded-xl bg-emerald-50 text-emerald-700 flex items-center gap-2 font-medium text-sm border border-emerald-100">
                    <CheckCircle size={18} /> Thank you! We will get back to you soon.
                  </motion.div>
                )}
                {status === "error" && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 rounded-xl bg-red-50 text-red-700 flex items-center gap-2 font-medium text-sm border border-red-100">
                    <AlertCircle size={18} /> Something went wrong. Please try again later.
                  </motion.div>
                )}

              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}