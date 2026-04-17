import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "School Exam & Result Management Software | Auto Report Cards",
  description: "Generate error-free report cards in minutes with ScholaVue. Manage online exams, offline marks entry, and customized result formats for any board.",
  keywords: [
    "school exam management software",
    "result generation software for schools",
    "student report card software",
    "online exam software for schools",
    "marksheet generator software",
    "school result ERP"
  ],
  alternates: {
    canonical: "https://www.schoolmanagementsoftwares.com/features/exam-management",
  },
};

export default function ExamPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "ScholaVue Exam & Result Module",
    "applicationCategory": "EducationalApplication",
    "description": "Comprehensive examination and result management system for schools to automate report card generation."
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] font-sans selection:bg-rose-100 selection:text-rose-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* Premium Hero Section */}
      <header className="pt-24 pb-20 px-6 text-center flex flex-col items-center relative overflow-hidden">
        {/* Soft Rose/Pink glow */}
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-rose-50/70 rounded-full blur-3xl -z-10"></div>
        
        <div className="max-w-4xl mx-auto z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-50 text-rose-700 font-semibold text-xs tracking-wider mb-8 uppercase">
            <span className="text-lg">📊</span> Academics & Grading
          </div>
          
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6 leading-[1.1]">
            Report cards in minutes, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-red-500">
              not months.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed">
            Empower your teachers. Input marks once and let ScholaVue automatically calculate grades, percentages, and generate stunning, board-compliant report cards.
          </p>
          
          <Link href="/contact" className="inline-block bg-[#0F172A] hover:bg-[#1E293B] text-white font-medium py-3.5 px-8 rounded-full text-base transition-all shadow-lg hover:shadow-xl">
            See Result Generator
          </Link>
        </div>
      </header>

      {/* Feature Highlights */}
      <section className="max-w-6xl mx-auto py-16 px-6">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:border-rose-100 transition-colors">
            <h3 className="text-xl font-bold text-slate-900 mb-3">Custom Result Templates</h3>
            <p className="text-slate-500">Design your own report cards. Add your school logo, watermarks, and signature slots for a premium look.</p>
          </div>
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:border-rose-100 transition-colors">
            <h3 className="text-xl font-bold text-slate-900 mb-3">Online Exam Portal</h3>
            <p className="text-slate-500">Conduct secure objective (MCQ) and subjective exams directly through the student app with auto-grading.</p>
          </div>
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:border-rose-100 transition-colors">
            <h3 className="text-xl font-bold text-slate-900 mb-3">Rank & Topper Analysis</h3>
            <p className="text-slate-500">Instantly generate class-wise and subject-wise rank lists, identifying top performers and students needing help.</p>
          </div>
        </div>
      </section>
    </div>
  );
}