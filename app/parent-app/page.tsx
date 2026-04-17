import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Best School Parent App | Parent Communication Software",
  description: "Keep parents engaged with the ScholaVue Parent App. Real-time attendance updates, online fee payments, and daily homework tracking on their mobile.",
  keywords: [
    "school parent app",
    "parent communication software for schools",
    "best school app for parents",
    "school mobile app in India",
    "parent teacher communication app",
    "white label school app"
  ],
  alternates: {
    canonical: "https://www.schoolmanagementsoftwares.com/features/parent-app",
  },
};

export default function ParentAppPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    "name": "ScholaVue Parent App",
    "operatingSystem": "iOS, Android",
    "applicationCategory": "EducationalApplication",
    "description": "A dedicated mobile application for parents to track student progress, pay fees, and receive school updates."
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] font-sans selection:bg-purple-100 selection:text-purple-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* Premium Hero Section */}
      <header className="pt-24 pb-20 px-6 text-center flex flex-col items-center relative overflow-hidden">
        {/* Soft Pink/Purple glow for a friendly, approachable vibe */}
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-fuchsia-50/60 rounded-full blur-3xl -z-10"></div>
        
        <div className="max-w-4xl mx-auto z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-fuchsia-50 text-fuchsia-700 font-semibold text-xs tracking-wider mb-8 uppercase">
            <span className="text-lg">📱</span> Mobile Experience
          </div>
          
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6 leading-[1.1]">
            Bring your school to <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-purple-600">
              every parent's pocket.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed">
            Boost parent satisfaction by 10x. The ScholaVue Parent App delivers real-time attendance, homework, and fee updates directly to iOS and Android devices.
          </p>
          
          <Link href="/contact" className="inline-block bg-[#0F172A] hover:bg-[#1E293B] text-white font-medium py-3.5 px-8 rounded-full text-base transition-all shadow-lg hover:shadow-xl">
            Get Your School App
          </Link>
        </div>
      </header>

      {/* Feature Highlights */}
      <section className="max-w-6xl mx-auto py-16 px-6">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:border-fuchsia-100 transition-colors">
            <h3 className="text-xl font-bold text-slate-900 mb-3">Live Attendance Alerts</h3>
            <p className="text-slate-500">Parents receive instant push notifications the moment their child is marked present or absent.</p>
          </div>
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:border-fuchsia-100 transition-colors">
            <h3 className="text-xl font-bold text-slate-900 mb-3">Digital Homework</h3>
            <p className="text-slate-500">Teachers can upload assignments, PDFs, and links. Parents can view and track completion from home.</p>
          </div>
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:border-fuchsia-100 transition-colors">
            <h3 className="text-xl font-bold text-slate-900 mb-3">1-Tap Fee Payment</h3>
            <p className="text-slate-500">No more queues. Parents can view dues, pay securely via UPI, and download receipts instantly.</p>
          </div>
        </div>
      </section>
    </div>
  );
}