"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  GraduationCap, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  ArrowUpRight,
  Globe,
  Heart
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // 👇 Updated to include real URLs and our new SEO Links
  const footerLinks = [
    { 
      title: "Product", 
      links: [
        { name: "Features", href: "#" },
        { name: "Pricing", href: "/pricing" },
        { name: "Updates", href: "#" },
        { name: "Parent App", href: "/features/parent-app" }
      ] 
    },
    { 
      title: "Top Solutions", 
      links: [
        { name: "Best School ERP", href: "/top-school-management-erp" },
        { name: "Fee Management", href: "/features/fee-management" },
        { name: "CBSE School ERP", href: "/solutions/cbse" },
        { name: "Attendance System", href: "/features/attendance-management" }
      ] 
    },
    { 
      title: "Popular Cities", 
      links: [
        { name: "ERP in Gurugram", href: "/locations/gurugram" },
        { name: "ERP in Delhi", href: "/locations/delhi" },
        { name: "ERP in Mumbai", href: "/locations/mumbai" },
        { name: "ERP in Bangalore", href: "/locations/bangalore" }
      ] 
    },
    { 
      title: "Company", 
      links: [
        { name: "Help Center", href: "#" },
        { name: "Contact Us", href: "/contact" },
        { name: "Privacy Policy", href: "#" },
        { name: "Terms of Service", href: "#" }
      ] 
    }
  ];

  // Manual SVGs for Socials to avoid "Export not found" errors
  const socialIcons = [
    {
      name: "Twitter",
      href: "#",
      path: <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    },
    {
      name: "LinkedIn",
      href: "#",
      path: <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1-2 2 2 2 0 0 1 2-2z" />
    },
    {
      name: "Instagram",
      href: "#",
      path: (
        <>
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </>
      )
    }
  ];

  return (
    <footer className="bg-[#fcfcff] relative overflow-hidden border-t border-slate-200/60 font-sans">
      
      {/* Background Decorative Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-50/50 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-50/50 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-10 relative z-10">
        
        {/* --- Premium CTA Section --- */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-24 bg-white/70 border border-white shadow-[0_20px_50px_rgba(79,70,229,0.05)] p-8 md:p-14 rounded-[3rem] backdrop-blur-xl"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight leading-tight">
              Ready to elevate your <br />
              <span className="text-[#6366f1]">educational campus?</span>
            </h2>
            <p className="text-slate-500 font-medium text-lg">
              Start your journey with India&apos;s #1 School Management SaaS.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              href="/signup"
              className="bg-[#111] hover:bg-slate-800 text-white font-bold px-10 py-4 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-xl shadow-slate-200"
            >
              Start Free Trial <ArrowRight size={20} />
            </Link>
            <Link 
              href="/contact"
              className="bg-white border border-slate-200 hover:border-indigo-200 hover:bg-indigo-50/30 text-slate-700 font-bold px-8 py-4 rounded-2xl transition-all flex items-center justify-center"
            >
              Book a Demo
            </Link>
          </div>
        </motion.div>

        {/* --- Main Links Grid (Updated to lg:grid-cols-6) --- */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-12 mb-20">
          
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6 w-fit">
              <div className="bg-gradient-to-br from-[#8b5cf6] to-[#6366f1] p-2.5 rounded-2xl shadow-lg shadow-indigo-200">
                <GraduationCap className="text-white" size={26} />
              </div>
              <span className="text-2xl font-bold text-slate-900 tracking-tight">ScholaVue</span>
            </Link>
            <p className="text-slate-500 text-[15px] leading-relaxed mb-8 max-w-sm font-medium">
              Simplifying administrative workflows and building futuristic campuses with our premium institutional ERP.
            </p>
            <div className="flex gap-4">
              {socialIcons.map((social, i) => (
                <Link 
                  key={i} 
                  href={social.href} 
                  className="p-3 rounded-xl bg-white border border-slate-100 text-slate-400 hover:text-[#6366f1] hover:border-indigo-100 hover:shadow-md transition-all"
                  aria-label={social.name}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {social.path}
                  </svg>
                </Link>
              ))}
            </div>
          </div>

          {/* Render our updated links */}
          {footerLinks.map((section, idx) => (
            <div key={idx} className="col-span-1">
              <h3 className="text-slate-900 font-bold mb-7 text-sm uppercase tracking-[0.15em]">{section.title}</h3>
              <ul className="space-y-4">
                {section.links.map((link, i) => (
                  <li key={i}>
                    <Link 
                      href={link.href} 
                      className="text-slate-500 hover:text-[#6366f1] text-[15px] font-medium transition-colors flex items-center group w-fit"
                    >
                      {link.name}
                      <ArrowUpRight size={14} className="ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* --- Bottom Footer Bar --- */}
        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrap justify-center gap-6">
            <div className="flex items-center gap-2 text-[11px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
              <ShieldCheck size={14} className="text-emerald-500" /> Secured by SSL
            </div>
            <div className="flex items-center gap-2 text-[11px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
              <Zap size={14} className="text-amber-500" /> Fast Response
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end gap-1">
            <p className="text-slate-400 text-sm font-medium">
              © {currentYear} ScholaVue. All rights reserved.
            </p>
            <p className="text-slate-300 text-[10px] uppercase tracking-tighter flex items-center gap-1.5 font-bold">
              Made with <Heart size={10} className="fill-[#6366f1] text-[#6366f1]" /> for Indian Education.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}