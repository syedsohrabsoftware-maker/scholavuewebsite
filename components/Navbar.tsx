"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { 
  X, ChevronDown, 
  Layout, Zap, Shield, BarChart,
  Star, Layers, CreditCard, BookOpen, GraduationCap, Mail
} from "lucide-react";

// --- Navigation Data with Contact Added ---
const navLinks = [
  { name: "Features", href: "/features", icon: Star },
  { 
    name: "Solutions", 
    href: "#",
    icon: Layers,
    submenu: [
      { name: "Analytics", href: "/solutions/analytics", icon: BarChart, desc: "Real-time data insights" },
      { name: "Security", href: "/solutions/security", icon: Shield, desc: "Bank-grade protection" },
      { name: "Integrations", href: "/solutions/integrations", icon: Layout, desc: "Connect your tools" },
      { name: "Automation", href: "/solutions/automation", icon: Zap, desc: "Streamline workflows" },
    ]
  },
  { name: "Pricing", href: "/pricing", icon: CreditCard },
  { name: "Resources", href: "/resources", icon: BookOpen },
  { name: "Contact", href: "/contact", icon: Mail }, // Added Contact Link
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  // Handle Scroll with a smoother threshold
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fix: Explicitly typed as Variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
  };

  // Fix: Explicitly typed as Variants
  const itemVariants: Variants = {
    hidden: { opacity: 0, x: 20 },
    show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-xl shadow-sm border-b border-gray-100 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main Navigation">
        <div className="flex items-center w-full">
          
          {/* Left Flow: Main Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <motion.div 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-3 z-50 relative group"
              >
                <div className="bg-gradient-to-tr from-[#6366f1] to-[#a855f7] p-2.5 rounded-xl text-white shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-all">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <span className="text-xl font-bold text-gray-900 tracking-tight">
                  ScholaVue
                </span>
              </motion.div>
            </Link>
          </div>

          {/* Right Flow: Navigation & Actions */}
          <div className="hidden lg:flex items-center justify-end flex-1 gap-8 ml-10">
            
            {/* Nav Links (Right Aligned) */}
            <ul className="flex items-center gap-8">
              {navLinks.map((item) => (
                <li 
                  key={item.name} 
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(item.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className="py-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors flex items-center gap-2 group relative"
                  >
                    <item.icon className="w-4 h-4 text-gray-400 group-hover:text-indigo-500 transition-colors" strokeWidth={2} />
                    {item.name}
                    {item.submenu && (
                      <ChevronDown className={`w-3.5 h-3.5 ml-0.5 transition-transform duration-300 ${activeDropdown === item.name ? "rotate-180 text-indigo-500" : "text-gray-400"}`} />
                    )}
                    {/* Subtle Hover Indicator */}
                    <span className="absolute left-0 right-0 -bottom-1.5 h-[2px] bg-gradient-to-r from-indigo-500 to-purple-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 rounded-full opacity-0 group-hover:opacity-100" />
                  </Link>

                  {/* Animated Dropdown Menu */}
                  {item.submenu && (
                    <AnimatePresence>
                      {activeDropdown === item.name && (
                        <motion.div
                          initial={{ opacity: 0, y: 15, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 15, scale: 0.95 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-80 bg-white rounded-2xl shadow-xl shadow-indigo-900/5 border border-gray-100 overflow-hidden"
                        >
                          <div className="p-3 grid grid-cols-1 gap-1 relative z-10">
                            {item.submenu.map((subItem) => (
                              <Link
                                key={subItem.name}
                                href={subItem.href}
                                className="flex items-start gap-3 p-3 rounded-xl hover:bg-indigo-50/50 transition-colors group"
                              >
                                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg group-hover:scale-110 transition-transform duration-300">
                                  <subItem.icon className="w-5 h-5" />
                                </div>
                                <div>
                                  <div className="text-sm font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">
                                    {subItem.name}
                                  </div>
                                  <div className="text-xs text-gray-500 mt-0.5">
                                    {subItem.desc}
                                  </div>
                                </div>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </li>
              ))}
            </ul>

            {/* Vertical Divider for Premium Look */}
            <div className="h-6 w-px bg-gray-200 mx-2"></div>

            {/* Actions */}
            <div className="flex items-center gap-6">
              <Link href="/login" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
                Log in
              </Link>

              {/* Book Demo Button with ambient glow */}
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#8b5cf6] to-[#6366f1] rounded-full blur-md opacity-40 group-hover:opacity-70 transition duration-500"></div>
                <Link
                  href="/signup"
                  className="relative flex items-center justify-center px-6 py-2.5 bg-[#0f172a] text-white text-sm font-medium rounded-full hover:bg-black transition-colors duration-300 shadow-sm"
                >
                  Book Demo
                </Link>
              </div>
            </div>

          </div>

          {/* Custom Styled Mobile Menu Toggle (3 Lines) */}
          <div className="lg:hidden flex items-center gap-2 ml-auto z-50">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="group p-2.5 rounded-xl border border-transparent hover:border-gray-200 hover:bg-gray-50 hover:shadow-sm transition-all duration-300 focus:outline-none"
              aria-label="Open menu"
            >
              <div className="w-5 h-3.5 flex flex-col justify-between items-start">
                <span className="w-full h-[2px] bg-gray-800 rounded-full transition-all duration-300 group-hover:bg-indigo-600"></span>
                {/* Middle line is shorter (60%) and expands to 100% on hover */}
                <span className="w-[60%] h-[2px] bg-gray-800 rounded-full transition-all duration-300 group-hover:w-full group-hover:bg-indigo-600"></span>
                <span className="w-full h-[2px] bg-gray-800 rounded-full transition-all duration-300 group-hover:bg-indigo-600"></span>
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-40 lg:hidden"
            />
            
            {/* Sidebar Plate */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-screen w-[85%] max-w-sm bg-white shadow-2xl z-50 lg:hidden flex flex-col px-6 py-6 overflow-y-auto border-l border-gray-100"
            >
              {/* Mobile Menu Header (Logo & Close Button) */}
              <div className="flex items-center justify-between mb-8">
                <Link 
                  href="/" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 group"
                >
                  <div className="bg-gradient-to-tr from-[#6366f1] to-[#a855f7] p-2 rounded-xl text-white shadow-md">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <span className="text-xl font-bold text-gray-900 tracking-tight">
                    ScholaVue
                  </span>
                </Link>
                
                {/* Custom Close Button with smooth rotation animation */}
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-gray-500 bg-gray-50 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-colors group"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5 transform transition-transform duration-300 group-hover:rotate-90" />
                </button>
              </div>

              {/* Navigation Links */}
              <motion.ul 
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="flex flex-col gap-2 flex-1"
              >
                {navLinks.map((item) => (
                  <motion.li variants={itemVariants} key={item.name} className="border-b border-gray-50 pb-2">
                    <Link
                      href={item.href}
                      onClick={() => !item.submenu && setMobileMenuOpen(false)}
                      className="flex items-center gap-3 text-lg font-semibold text-gray-900 py-3 group"
                    >
                      <div className="p-2 rounded-lg bg-indigo-50 text-indigo-500 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                        <item.icon className="w-5 h-5" />
                      </div>
                      {item.name}
                    </Link>

                    {item.submenu && (
                      <ul className="mt-1 ml-[42px] flex flex-col gap-1 border-l-2 border-indigo-100 pl-4 py-2">
                        {item.submenu.map((sub) => (
                          <li key={sub.name}>
                            <Link
                              href={sub.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="text-gray-500 hover:text-indigo-600 flex items-center gap-3 py-2 text-sm font-medium transition-colors"
                            >
                              <sub.icon className="w-4 h-4" />
                              {sub.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.li>
                ))}
              </motion.ul>
              
              {/* Bottom Actions */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ delay: 0.3 }}
                className="mt-8 flex flex-col gap-4"
              >
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3.5 text-center rounded-xl font-semibold border border-gray-200 text-gray-900 hover:bg-gray-50 transition-colors"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="relative w-full py-3.5 text-center rounded-xl font-medium bg-[#0f172a] text-white shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_25px_rgba(139,92,246,0.5)] transition-all"
                >
                  Book Demo
                </Link>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}