"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Building, User, Mail, Phone, Users, 
  ArrowRight, CheckCircle2, Loader2, GraduationCap, Star
} from "lucide-react";
import Link from "next/link";

export default function SignupPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    schoolName: "",
    email: "",
    phone: "",
    studentsCount: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Yahan aapki actual API call aayegi
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 2000);
  };

  return (
    <section className="min-h-screen bg-[#fcfcff] relative overflow-hidden font-sans flex items-center justify-center p-4 sm:p-8 lg:p-0">
      
      {/* Background Decorative Glows */}
      <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-indigo-100/60 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-50/60 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl w-full mx-auto relative z-10 lg:grid lg:grid-cols-2 lg:min-h-screen">
        
        {/* --- Left Column: Social Proof & Trust (Hidden on small mobile, visible on tablet/desktop) --- */}
        <div className="hidden lg:flex flex-col justify-center p-12 lg:pr-20">
          <Link href="/" className="inline-flex items-center gap-2 mb-12 group w-fit">
            <div className="bg-gradient-to-tr from-[#6366f1] to-[#a855f7] p-2.5 rounded-xl text-white shadow-lg shadow-indigo-500/30">
              <GraduationCap size={22} />
            </div>
            <span className="text-2xl font-bold text-slate-900 tracking-tight">ScholaVue</span>
          </Link>

          <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
            Transform your campus in <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#8b5cf6]">minutes.</span>
          </h1>
          
          <p className="text-lg text-slate-500 font-medium mb-10">
            Join 500+ forward-thinking schools in India automating their daily administration with ScholaVue.
          </p>

          {/* Value Props */}
          <div className="space-y-6 mb-12">
            {[
              "Complete digital onboarding support",
              "Free data migration from legacy systems",
              "24/7 dedicated account manager",
              "Bank-grade AES-256 data security"
            ].map((prop, i) => (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                key={i} 
                className="flex items-center gap-3"
              >
                <div className="w-6 h-6 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 size={14} className="text-emerald-500" />
                </div>
                <span className="text-slate-700 font-semibold">{prop}</span>
              </motion.div>
            ))}
          </div>

          {/* Testimonial Card */}
          <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-xl shadow-indigo-500/5 relative">
            <div className="flex text-amber-400 mb-3">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <p className="text-slate-600 font-medium text-sm leading-relaxed mb-4 italic">
              "ScholaVue completely changed how we operate. Fee collections are up by 40%, and our teachers save almost an hour every day on attendance."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
                RK
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">Rajesh Kumar</p>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Principal, DPS Bareilly</p>
              </div>
            </div>
          </div>
        </div>

        {/* --- Right Column: The Form --- */}
        <div className="flex flex-col justify-center lg:p-12 w-full max-w-[480px] mx-auto lg:max-w-none">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/80 backdrop-blur-2xl p-8 sm:p-10 rounded-[2.5rem] border border-white shadow-[0_20px_60px_rgba(79,70,229,0.08)]"
          >
            {isSubmitted ? (
              // Success State
              <div className="text-center py-10">
                <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={40} className="text-emerald-500" />
                </div>
                <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Request Received!</h2>
                <p className="text-slate-500 font-medium text-sm mb-8">
                  Thank you for your interest. Our education consultant will call you within 24 hours to schedule your personalized demo.
                </p>
                <Link href="/" className="inline-flex items-center justify-center px-8 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-2xl font-bold text-sm transition-colors">
                  Return to Home
                </Link>
              </div>
            ) : (
              // Form State
              <>
                <div className="text-center lg:text-left mb-8">
                  <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-2">
                    Book a Free Demo
                  </h2>
                  <p className="text-sm text-slate-500 font-medium">
                    Let's customize ScholaVue for your institution.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* Name & School Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider ml-1">Full Name</label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-[#6366f1] transition-colors">
                          <User size={16} />
                        </div>
                        <input type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="John Doe" 
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#6366f1] focus:bg-white focus:ring-4 focus:ring-indigo-50 outline-none transition-all text-sm font-medium"
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider ml-1">School Name</label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-[#6366f1] transition-colors">
                          <Building size={16} />
                        </div>
                        <input type="text" name="schoolName" required value={formData.schoolName} onChange={handleChange} placeholder="Greenwoods Intl." 
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#6366f1] focus:bg-white focus:ring-4 focus:ring-indigo-50 outline-none transition-all text-sm font-medium"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider ml-1">Official Email</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-[#6366f1] transition-colors">
                        <Mail size={16} />
                      </div>
                      <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="principal@school.edu" 
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#6366f1] focus:bg-white focus:ring-4 focus:ring-indigo-50 outline-none transition-all text-sm font-medium"
                      />
                    </div>
                  </div>

                  {/* Phone & Students Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider ml-1">Phone Number</label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-[#6366f1] transition-colors">
                          <Phone size={16} />
                        </div>
                        <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} placeholder="+91 98765 43210" 
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#6366f1] focus:bg-white focus:ring-4 focus:ring-indigo-50 outline-none transition-all text-sm font-medium"
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider ml-1">Total Students</label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-[#6366f1] transition-colors z-10">
                          <Users size={16} />
                        </div>
                        <select name="studentsCount" required value={formData.studentsCount} onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#6366f1] focus:bg-white focus:ring-4 focus:ring-indigo-50 outline-none transition-all text-sm font-medium text-slate-700 appearance-none cursor-pointer"
                        >
                          <option value="" disabled>Select size</option>
                          <option value="0-500">0 - 500</option>
                          <option value="501-1500">501 - 1,500</option>
                          <option value="1501-3000">1,501 - 3,000</option>
                          <option value="3000+">3,000+</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button 
                    type="submit" 
                    disabled={isLoading}
                    className="w-full mt-4 bg-[#6366f1] hover:bg-indigo-500 text-white py-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/30 group"
                  >
                    {isLoading ? (
                      <><Loader2 size={18} className="animate-spin" /> Submitting...</>
                    ) : (
                      <>Request Free Demo <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></>
                    )}
                  </button>
                  
                  <p className="text-center text-[11px] font-bold text-slate-400 mt-4">
                    By submitting, you agree to our <Link href="#" className="underline hover:text-slate-600">Privacy Policy</Link>.
                  </p>
                </form>
              </>
            )}
          </motion.div>

          {/* Login Link for Mobile/Bottom */}
          <p className="text-center text-sm font-medium text-slate-500 mt-8 relative z-10">
            Already have an account?{" "}
            <Link href="/login" className="text-[#6366f1] font-bold hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}