"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, BookOpen, PlayCircle, FileText, ArrowRight, 
  Download, Sparkles, TrendingUp, Users, Loader2, CheckCircle
} from "lucide-react";

// 1. Categories Data
const categories = ["All", "Guides", "Webinars", "Case Studies", "E-Books"];

// 2. Resources Data
const resourcesData = [
  {
    id: 1,
    title: "The Ultimate Guide to School ERP Implementation",
    desc: "Learn how to smoothly transition your institution from paper-based to a cloud ERP system without disruption.",
    category: "Guides",
    readTime: "8 min read",
    icon: BookOpen,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    border: "border-indigo-100",
    featured: true
  },
  {
    id: 2,
    title: "How DPS Bareilly Saved 40 Hrs/Month",
    desc: "Read how ScholaVue helped automate fee collection and attendance tracking for 2000+ students.",
    category: "Case Studies",
    readTime: "5 min read",
    icon: TrendingUp,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
    featured: false
  },
  {
    id: 3,
    title: "Future of Education: AI & Automation",
    desc: "Watch our exclusive webinar on how AI will shape the next decade of school administration.",
    category: "Webinars",
    readTime: "45 min watch",
    icon: PlayCircle,
    color: "text-rose-600",
    bg: "bg-rose-50",
    border: "border-rose-100",
    featured: false
  },
  {
    id: 4,
    title: "Parent-Teacher Communication Playbook",
    desc: "A step-by-step PDF guide to improving parent engagement using digital notification tools.",
    category: "E-Books",
    readTime: "Download PDF",
    icon: Download,
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-100",
    featured: false
  },
  {
    id: 5,
    title: "Managing Multi-Branch Institutions",
    desc: "Best practices for controlling data, staff, and payroll across multiple school branches.",
    category: "Guides",
    readTime: "6 min read",
    icon: Users,
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-100",
    featured: false
  },
  {
    id: 6,
    title: "ScholaVue Release Notes: v2.0",
    desc: "Discover the latest features, including the new dynamic QR payment gateway and advanced reporting.",
    category: "Case Studies", 
    readTime: "3 min read",
    icon: Sparkles,
    color: "text-purple-600",
    bg: "bg-purple-50",
    border: "border-purple-100",
    featured: false
  }
];

export default function ResourcesPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Newsletter Subscription States
  const [email, setEmail] = useState("");
  const [subStatus, setSubStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  // Filtering Logic
  const filteredResources = resourcesData.filter((res) => {
    const matchesCategory = activeCategory === "All" || res.category === activeCategory;
    const matchesSearch = res.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          res.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Subscribe Handler
  const handleSubscribe = async () => {
    if (!email) return;
    setSubStatus("loading");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        setSubStatus("success");
        setEmail(""); 
        setTimeout(() => setSubStatus("idle"), 4000); 
      } else {
        setSubStatus("error");
        setTimeout(() => setSubStatus("idle"), 3000);
      }
    } catch (error) {
      setSubStatus("error");
      setTimeout(() => setSubStatus("idle"), 3000);
    }
  };

  return (
    <section className="min-h-screen pt-32 pb-24 bg-[#fcfcff] relative overflow-hidden font-sans">
      
      {/* Background Decorative Glows */}
      <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-indigo-100/40 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-[40%] left-[-10%] w-[500px] h-[500px] bg-blue-50/50 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* --- Header Section --- */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 font-bold text-sm mb-6 uppercase tracking-widest"
          >
            <FileText size={16} /> Knowledge Hub
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight"
          >
            Resources to <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#8b5cf6]">supercharge</span> your school.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-500 font-medium"
          >
            Discover guides, case studies, and webinars designed to help educators build the campus of tomorrow.
          </motion.p>
        </div>

        {/* --- Search and Filter Section --- */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-16 space-y-8"
        >
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative group">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <Search className="text-slate-400 group-focus-within:text-[#6366f1] transition-colors" size={20} />
            </div>
            <input
              type="text"
              placeholder="Search for guides, topics, or features..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white py-5 pl-14 pr-6 rounded-full border border-slate-200 shadow-sm focus:border-[#6366f1] focus:ring-4 focus:ring-indigo-50 outline-none transition-all text-slate-700 font-medium text-lg placeholder:text-slate-400"
            />
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-slate-900 text-white shadow-md scale-105"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-[#6366f1] hover:text-[#6366f1]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* --- Resources Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredResources.length > 0 ? (
              filteredResources.map((resource, i) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  key={resource.id}
                  className={`group bg-white rounded-[2rem] p-6 sm:p-8 border ${resource.border} shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 flex flex-col h-full cursor-pointer hover:-translate-y-1`}
                >
                  <div className="flex items-start justify-between mb-8">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${resource.bg} ${resource.color} group-hover:scale-110 transition-transform duration-300`}>
                      <resource.icon size={26} strokeWidth={2.5} />
                    </div>
                    <span className="bg-slate-50 text-slate-500 border border-slate-100 text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full">
                      {resource.category}
                    </span>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#6366f1] transition-colors leading-tight">
                      {resource.title}
                    </h3>
                    <p className="text-sm text-slate-500 font-medium line-clamp-3 mb-6 leading-relaxed">
                      {resource.desc}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-slate-100 flex items-center justify-between mt-auto">
                    <span className="text-xs font-bold text-slate-400">
                      {resource.readTime}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-[#6366f1] transition-colors">
                      <ArrowRight size={16} className="text-slate-400 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full py-20 text-center"
              >
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100">
                  <Search className="text-slate-300" size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">No resources found</h3>
                <p className="text-slate-500 font-medium">Try adjusting your search or category filter.</p>
                <button 
                  onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}
                  className="mt-6 text-[#6366f1] font-bold hover:underline"
                >
                  Clear all filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* --- Bottom Newsletter CTA (Updated with Subscribe Logic) --- */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 bg-slate-900 rounded-[2.5rem] p-10 md:p-16 relative overflow-hidden text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#6366f1] rounded-full blur-[80px] opacity-20 pointer-events-none" />
          
          <div className="relative z-10 max-w-xl">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 tracking-tight">
              Stay ahead of the curve.
            </h2>
            <p className="text-slate-400 font-medium text-lg">
              Get the latest insights on school administration and EdTech delivered straight to your inbox every month.
            </p>
          </div>

          <div className="relative z-10 w-full md:w-auto flex-shrink-0">
            {subStatus === "success" ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                className="px-8 py-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold flex items-center justify-center gap-2 backdrop-blur-md"
              >
                <CheckCircle size={20} /> Thanks for subscribing!
              </motion.div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-3">
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="principal@school.edu"
                  className="px-6 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-slate-500 focus:outline-none focus:border-[#6366f1] min-w-[250px] font-medium backdrop-blur-md transition-all"
                  disabled={subStatus === "loading"}
                />
                <button 
                  onClick={handleSubscribe}
                  disabled={subStatus === "loading" || !email}
                  className="px-8 py-4 rounded-2xl bg-[#6366f1] hover:bg-indigo-500 disabled:bg-indigo-500/50 disabled:cursor-not-allowed text-white font-bold transition-all shadow-lg shadow-indigo-500/30 flex items-center justify-center gap-2"
                >
                  {subStatus === "loading" ? (
                    <><Loader2 size={18} className="animate-spin" /> Subscribing...</>
                  ) : subStatus === "error" ? (
                    "Try Again"
                  ) : (
                    <>Subscribe <Sparkles size={18} /></>
                  )}
                </button>
              </div>
            )}
          </div>
        </motion.div>

      </div>
    </section>
  );
}