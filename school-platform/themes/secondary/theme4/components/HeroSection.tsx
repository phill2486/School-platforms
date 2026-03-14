/**
 * Secondary Theme 4 - Hero Section Component
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Uses normalized school data for consistent field access.
 * Supports both database and static data sources.
 */
import Link from "next/link";

export default function HeroSection({ school }: { school: any }) {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="mb-6">
              <span 
                className="inline-block px-6 py-3 text-white rounded-full font-bold text-lg shadow-lg"
                style={{ backgroundColor: school.primaryColor || school.primary_color }}
              >
                Welcome to Excellence
              </span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-white mb-6 leading-none">
              {school.name}
            </h1>
            <p className="text-3xl text-slate-300 mb-4 font-bold">
              {school.tagline}
            </p>
            <p className="text-2xl text-slate-400 mb-10">
              📍 {school.city}, Uganda
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href={`/${school.id}/admissions`}
                className="px-12 py-5 text-white rounded-lg font-black text-xl hover:shadow-2xl transition-all transform hover:scale-105"
                style={{ backgroundColor: school.primaryColor || school.primary_color }}
              >
                Apply Now
              </Link>
              <Link 
                href={`/${school.id}/about`}
                className="px-12 py-5 bg-slate-700 text-white border-4 border-slate-600 rounded-lg font-black text-xl hover:bg-slate-600 transition-all"
              >
                Learn More
              </Link>
            </div>
          </div>
          <div>
            <div 
              className="w-full aspect-square rounded-3xl shadow-2xl"
              style={{ 
                background: `linear-gradient(135deg, ${school.primaryColor || school.primary_color} 0%, ${school.secondaryColor || school.secondary_color} 100%)` 
              }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
}
