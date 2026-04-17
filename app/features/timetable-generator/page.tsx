import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Automatic School Timetable Generator Software | ScholaVue",
  description: "Create conflict-free school schedules in 1-click. ScholaVue's smart timetable generator handles teacher substitution and proxy management effortlessly.",
  keywords: [
    "school timetable generator software",
    "automatic timetable software",
    "class scheduling software for schools",
    "teacher substitution software",
    "timetable management system",
    "best timetable generator India"
  ],
  alternates: {
    canonical: "https://www.schoolmanagementsoftwares.com/features/timetable-generator",
  },
};

export default function TimetablePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "ScholaVue Timetable Generator",
    "applicationCategory": "ProductivityApplication",
    "description": "AI-powered school timetable and scheduling software to eliminate conflicts and manage proxies."
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] font-sans selection:bg-amber-100 selection:text-amber-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* Premium Hero Section */}
      <header className="pt-24 pb-20 px-6 text-center flex flex-col items-center relative overflow-hidden">
        {/* Soft Amber/Yellow glow */}
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-amber-50/70 rounded-full blur-3xl -z-10"></div>
        
        <div className="max-w-4xl mx-auto z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 text-amber-700 font-semibold text-xs tracking-wider mb-8 uppercase">
            <span className="text-lg">🗓️</span> Scheduling & Operations
          </div>
          
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6 leading-[1.1]">
            Conflict-free timetables <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-500">
              in 1-Click.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed">
            Say goodbye to clashing schedules and confused teachers. Our smart algorithm generates perfect class routines and manages daily teacher substitutions instantly.
          </p>
          
          <Link href="/contact" className="inline-block bg-[#0F172A] hover:bg-[#1E293B] text-white font-medium py-3.5 px-8 rounded-full text-base transition-all shadow-lg hover:shadow-xl">
            Try Timetable Automation
          </Link>
        </div>
      </header>

      {/* Feature Highlights */}
      <section className="max-w-6xl mx-auto py-16 px-6">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:border-amber-100 transition-colors">
            <h3 className="text-xl font-bold text-slate-900 mb-3">Smart Substitution (Proxy)</h3>
            <p className="text-slate-500">When a teacher is absent, the system automatically suggests available teachers for proxy to keep students engaged.</p>
          </div>
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:border-amber-100 transition-colors">
            <h3 className="text-xl font-bold text-slate-900 mb-3">Zero Clashes</h3>
            <p className="text-slate-500">Advanced algorithms ensure no teacher is assigned to two different classes at the exact same time.</p>
          </div>
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:border-amber-100 transition-colors">
            <h3 className="text-xl font-bold text-slate-900 mb-3">Live App Sync</h3>
            <p className="text-slate-500">Once the timetable is published, it instantly updates on the Parent App and Teacher App. No paper printouts needed.</p>
          </div>
        </div>
      </section>
    </div>
  );
}