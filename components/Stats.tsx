"use client";

import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import { Users, School, GraduationCap, Globe } from 'lucide-react';

const stats = [
  { 
    id: 1, 
    label: "Partner Schools", 
    target: 1200,
    suffix: "+", 
    icon: School,
    color: "text-blue-600",
    bg: "bg-blue-50"
  },
  { 
    id: 2, 
    label: "Active Students", 
    target: 450,
    suffix: "K+", 
    icon: Users,
    color: "text-purple-600",
    bg: "bg-purple-50"
  },
  { 
    id: 3, 
    label: "Expert Teachers", 
    target: 25000,
    suffix: "+", 
    icon: GraduationCap,
    color: "text-emerald-600",
    bg: "bg-emerald-50"
  },
  { 
    id: 4, 
    label: "Cities Covered", 
    target: 150,
    suffix: "+", 
    icon: Globe,
    color: "text-amber-600",
    bg: "bg-amber-50"
  }
];

// --- Counter Component Logic ---
const Counter = ({ value, suffix }: { value: number, suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, value, {
        duration: 2,
        ease: "easeOut",
        onUpdate: (value) => setCount(Math.floor(value)),
      });
      return () => controls.stop();
    }
  }, [isInView, value]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
};

export default function Stats() {
  return (
    <section className="py-12 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="bg-slate-50/50 border border-slate-100 rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden">
          
          {/* Subtle Background Glow */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-100/30 blur-3xl rounded-full"></div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 relative z-10">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.8, 
                  delay: i * 0.1,
                  ease: [0.21, 0.47, 0.32, 0.98] 
                }}
                className="flex flex-col items-center lg:items-start text-center lg:text-left group"
              >
                {/* Icon with hover bounce */}
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`w-11 h-11 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-5 shadow-sm border border-white`}
                >
                  <stat.icon size={22} strokeWidth={2.5} />
                </motion.div>

                {/* Animated Number */}
                <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-serif italic leading-none">
                  <Counter value={stat.target} suffix={stat.suffix} />
                </h3>

                {/* Label - Small & Modern */}
                <p className="text-[10px] md:text-[11px] font-extrabold text-slate-400 uppercase tracking-[0.25em] mt-3 group-hover:text-slate-600 transition-colors">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}