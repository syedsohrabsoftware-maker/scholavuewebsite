"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: "Dr. Rajesh Khanna",
    role: "Principal, New Era Public School",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    content: "ScholaVue has transformed how we manage our school. The fee collection module alone saved us 20+ hours of manual work every month.",
    stars: 5
  },
  {
    name: "Meera Deshmukh",
    role: "Admin Head, St. Xavier's Academy",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    content: "The Parent-Teacher app is a game changer. Our communication is now instant, and parents are much more engaged with student progress.",
    stars: 5
  },
  {
    name: "Amit Sharma",
    role: "Director, Bright Future Group",
    image: "https://randomuser.me/api/portraits/men/85.jpg",
    content: "Best decision for our group of schools. Multi-branch tracking is seamless and the data security features are truly enterprise-grade.",
    stars: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-slate-50/50 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header matching your Serif style */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0f172a] mb-4 font-serif italic">
            Trusted by Leading <br className="sm:hidden" />
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
               Educators & Principals
               <span className="absolute -bottom-1.5 left-0 w-full opacity-30">
                  <svg viewBox="0 0 318 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto text-indigo-500">
                    <path d="M2 10C50 3 150 3 316 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
               </span>
            </span>
          </h2>
          <p className="text-[10px] sm:text-[11px] text-slate-500 max-w-lg mx-auto font-bold uppercase tracking-[0.25em]">
            Real feedback from our school partners
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm relative group hover:shadow-xl transition-all"
            >
              <Quote className="absolute top-6 right-8 text-slate-100 group-hover:text-indigo-50 transition-colors" size={48} />
              
              <div className="flex gap-1 mb-4">
                {[...Array(rev.stars)].map((_, idx) => (
                  <Star key={idx} size={14} className="fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-sm text-slate-600 leading-relaxed font-medium mb-8 relative z-10">
                "{rev.content}"
              </p>

              <div className="flex items-center gap-4">
                <img 
                  src={rev.image} 
                  alt={rev.name} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-slate-50"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{rev.name}</h4>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{rev.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}