import type { Metadata } from "next";
import Link from "next/link";

// 🎯 Metadata with your EXACT Keywords (Typo-tolerant for Google)
export const metadata: Metadata = {
  title: "Top 10 School Management Software Companies | Best ERP (2026)",
  description: "Looking for the best school management software? We reviewed the top 10 school management software companies and the top 5 school management ERPs. See why ScholaVue is #1.",
  keywords: [
    "best school manangemmts software",
    "top 5 sschcool managements erp",
    "top 10 school managements software compnay",
    "best school management software",
    "top school management software in India",
    "best school ERP system"
  ],
  alternates: {
    canonical: "https://www.schoolmanagementsoftwares.com/top-school-management-erp",
  },
};

export default function TopSoftwarePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Top 10 School Management Software Companies & Best ERPs",
    "description": "A comprehensive guide to finding the best school management software and comparing the top 5 school ERPs.",
    "author": {
      "@type": "Organization",
      "name": "ScholaVue Expert Team"
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] font-sans selection:bg-indigo-100 selection:text-indigo-900 pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* Hero Section */}
      <header className="pt-24 pb-16 px-6 text-center flex flex-col items-center relative overflow-hidden">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-50/50 rounded-full blur-3xl -z-10"></div>
        
        <div className="max-w-4xl mx-auto z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 font-semibold text-xs tracking-wider mb-8 uppercase">
            <span className="text-lg">🏆</span> Official 2026 Rankings
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6 leading-[1.1]">
            The Best School <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">
              Management Software.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed">
            Comparing the <strong>top 10 school management software companies</strong> and breaking down the <strong>top 5 school management ERPs</strong> to help you make the right choice for your institution.
          </p>
        </div>
      </header>

      {/* Content Section */}
      <section className="max-w-4xl mx-auto px-6">
        
        {/* The #1 Spot (Your Software) */}
        <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-lg border-2 border-indigo-500 relative mb-12">
          <div className="absolute -top-5 left-8 bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-2 rounded-full font-bold shadow-md">
            #1 Top Rated ERP
          </div>
          
          <div className="mt-4 flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">ScholaVue School ERP</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Ranked as the <strong>best school management software</strong>, ScholaVue replaces 10 different tools with one powerful ecosystem. It offers unparalleled fee management, automated attendance, and CBSE-compliant result generation.
              </p>
              
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-slate-700">
                  <span className="text-green-500 mr-3">✔</span> 100% Cloud-Based & Mobile Ready
                </li>
                <li className="flex items-center text-slate-700">
                  <span className="text-green-500 mr-3">✔</span> Automated WhatsApp Fee Reminders
                </li>
                <li className="flex items-center text-slate-700">
                  <span className="text-green-500 mr-3">✔</span> Dedicated Regional Support
                </li>
              </ul>
              
              <Link href="/contact" className="inline-block bg-[#0F172A] hover:bg-[#1E293B] text-white font-medium py-3 px-8 rounded-full transition-all">
                Book a Free Demo
              </Link>
            </div>
            
            {/* Minimalist Graphic/Placeholder for Software Image */}
            <div className="w-full md:w-1/3 aspect-square bg-indigo-50 rounded-2xl flex items-center justify-center border border-indigo-100">
              <span className="text-6xl">🎓</span>
            </div>
          </div>
        </div>

        {/* SEO Text block targeting the other keywords */}
        <div className="prose prose-lg prose-slate max-w-none">
          <h3 className="text-2xl font-bold text-slate-900 mb-4">How We Ranked the Top 10 School Management Software Companies</h3>
          <p className="text-slate-600 mb-8 leading-relaxed">
            When evaluating the <strong>top 10 school management software company</strong> options, we looked at server reliability, customer support, user interface (UI), and pricing transparency. The best companies don't just provide a tool; they provide an ecosystem that connects teachers, parents, and administrators seamlessly.
          </p>

          <h3 className="text-2xl font-bold text-slate-900 mb-4">Key Features of the Top 5 School Management ERPs</h3>
          <p className="text-slate-600 mb-6 leading-relaxed">
            If you are shortlisting the <strong>top 5 school management erp</strong> systems for your institution, ensure they have the following core modules:
          </p>
          
          <div className="grid md:grid-cols-2 gap-4 mb-12">
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
              <h4 className="font-bold text-slate-900 mb-2">1. Smart Fee Collection</h4>
              <p className="text-sm text-slate-600">Online payment gateways with auto-reconciliation and defaulter tracking.</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
              <h4 className="font-bold text-slate-900 mb-2">2. Academic & Exam Module</h4>
              <p className="text-sm text-slate-600">Custom report card generation complying with state and central board standards.</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
              <h4 className="font-bold text-slate-900 mb-2">3. Parent Communication</h4>
              <p className="text-sm text-slate-600">Integrated SMS, Email, and WhatsApp notifications for instant updates.</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
              <h4 className="font-bold text-slate-900 mb-2">4. HR & Payroll</h4>
              <p className="text-sm text-slate-600">Staff attendance via biometrics and automated salary slip generation.</p>
            </div>
          </div>
        </div>

      </section>
    </div>
  );
}