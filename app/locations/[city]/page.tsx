import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllDistricts } from "@/lib/indianDistricts";

const formatCityName = (city: string) => {
  return city
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

interface LocationPageProps {
  params: Promise<{ city: string }>; 
}

export async function generateStaticParams() {
  const TARGET_CITIES = getAllDistricts();
  return TARGET_CITIES.map((city) => ({
    city: city.toLowerCase(),
  }));
}

export async function generateMetadata({ params }: LocationPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const city = resolvedParams.city.toLowerCase();
  const TARGET_CITIES = getAllDistricts();
  
  if (!TARGET_CITIES.includes(city)) {
    return {};
  }

  const cityName = formatCityName(city);

  return {
    title: `Best School Management Software in ${cityName} | ScholaVue`,
    description: `Replace 10 different tools with one powerful ecosystem. ScholaVue is the top school ERP in ${cityName}.`,
    // ... baaki metadata same rahega
  };
}

export default async function LocationPage({ params }: LocationPageProps) {
  const resolvedParams = await params;
  const city = resolvedParams.city.toLowerCase();
  const TARGET_CITIES = getAllDistricts();

  if (!TARGET_CITIES.includes(city)) {
    notFound();
  }

  const cityName = formatCityName(city);

  const localSchema = {
    // ... aapka schema same rahega
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localSchema) }}
      />

      {/* Hero Section - Matching your UI Screenshot */}
      <header className="pt-24 pb-20 px-6 text-center flex flex-col items-center justify-center relative overflow-hidden">
        
        {/* Soft background glow effect (optional, matching modern SaaS) */}
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-50/50 rounded-full blur-3xl -z-10"></div>

        <div className="max-w-4xl mx-auto z-10">
          
          {/* Badge matching the "EVERYTHING YOU NEED" vibe */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-600 font-semibold text-xs tracking-wider mb-8 uppercase">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Location: {cityName}
          </div>

          {/* Main Heading with Indigo Highlight */}
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6 leading-[1.1]">
            Run your school in <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">
              {cityName}.
            </span>
          </h1>

          {/* Subheading matching the gray text style */}
          <p className="text-lg md:text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed">
            Replace 10 different tools with one powerful ecosystem. ScholaVue handles the heavy lifting so your staff in {cityName} can focus on education.
          </p>

          {/* CTA Button matching "Book Demo" dark style */}
          <Link 
            href="/contact" 
            className="inline-block bg-[#0F172A] hover:bg-[#1E293B] text-white font-medium py-3.5 px-8 rounded-full text-base transition-all shadow-lg hover:shadow-xl"
          >
            Book a live demo in {cityName}
          </Link>
        </div>
      </header>

      {/* Content Section - Soft bordered cards */}
      <section className="max-w-6xl mx-auto py-16 px-6">
        <div className="grid md:grid-cols-3 gap-6">
          
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:border-indigo-100 transition-colors">
            <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6">
              <span className="text-2xl">📍</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Local Support</h3>
            <p className="text-slate-500 leading-relaxed">
              We understand the specific needs of {cityName} schools, offering dedicated regional support and training for your staff.
            </p>
          </div>

          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:border-indigo-100 transition-colors">
            <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6">
              <span className="text-2xl">📋</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Board Compliant</h3>
            <p className="text-slate-500 leading-relaxed">
              Generate report cards and manage grading systems exactly as required by state and central boards in {cityName}.
            </p>
          </div>

          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:border-indigo-100 transition-colors">
            <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6">
              <span className="text-2xl">💳</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Secure Payments</h3>
            <p className="text-slate-500 leading-relaxed">
              Integrated with top Indian payment gateways for seamless, contactless fee collection from parents.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
}