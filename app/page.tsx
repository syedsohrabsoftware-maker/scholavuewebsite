import { Metadata } from "next";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Stats from "@/components/Stats";
import VideoShowcase from '@/components/VideoShowcase';
import Pricing from "@/components/Pricing"; // ✅ Naya Pricing Component
import Testimonials from "@/components/Testimonials"; // ✅ Naya Pricing Component
import FeaturesShowcase from "@/components/FeaturesShowcase";
import FeaturesMarquee from "@/components/FeaturesMarquee";
// --- SEO Metadata (Google Ranking ke liye optimized) ---
export const metadata: Metadata = {
  title: "ScholaVue | Best School Management Software & ERP SaaS",
  description: "ScholaVue is a premium school management system to automate attendance, online fees, exams, and parent communication. Start your free trial today!",
  keywords: [
    "School Management System",
    "School ERP India",
    "Online Attendance Software",
    "SaaS for Schools",
    "Fee Management Software",
    "ScholaVue ERP"
  ],
  authors: [{ name: "ScholaVue Team" }],
  openGraph: {
    title: "ScholaVue | Smart Education Management",
    description: "The most modern and clean school ERP for progressive institutions.",
    type: "website",
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      
      {/* 1. Hero Section (Primary SEO H1) */}
      <Hero />

      

      {/* 3. Core Features Section (Advanced Modules) */}
      <Features />
<FeaturesMarquee />
 <VideoShowcase />
      {/* 4. Pricing Plans Section (Conversion Point) */}

      {/* 4. Features Showcase - 1-Click ID card, Report card wala pro section */}
      <FeaturesShowcase />
      <Pricing />

      <Testimonials />



{/* 2. Stats Section (Trust Building Numbers) */}
      <Stats />
      {/* 5. Future Sections (FAQ & Testimonials) yahan aayenge */}
    </main>
  );
}