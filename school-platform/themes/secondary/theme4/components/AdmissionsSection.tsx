/**
 * Secondary Theme 4 - Admissions Section Component
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Uses normalized school data for consistent field access.
 * Supports both database and static data sources.
 */
import Link from "next/link";

export default function AdmissionsSection({ school }: { school: any }) {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-6xl font-black text-gray-900 mb-6">
            Admissions
          </h2>
          <div className="flex justify-center space-x-2 mb-8">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: school.primaryColor || school.primary_color }}></div>
            <div className="w-3 h-3 bg-slate-400 rounded-full"></div>
            <div className="w-3 h-3 bg-slate-300 rounded-full"></div>
          </div>
        </div>
        <div 
          className="rounded-[3rem] p-16 shadow-2xl text-white"
          style={{ 
            background: `linear-gradient(135deg, ${school.primaryColor || school.primary_color} 0%, ${school.secondaryColor || school.secondary_color} 100%)` 
          }}
        >
          <h3 className="text-4xl font-black mb-6 text-center">Join Our School</h3>
          <p className="text-xl leading-relaxed text-center mb-8 text-white/95">
            We seek exceptional students who demonstrate academic excellence, leadership potential, and a commitment to personal growth. Our comprehensive admissions process ensures we identify students who will thrive in our challenging academic environment.
          </p>
          <div className="text-center">
            <Link 
              href={`/${school.id}/contact`}
              className="inline-block px-12 py-5 bg-white rounded-full font-black text-xl hover:shadow-2xl transition-all"
              style={{ color: school.primaryColor || school.primary_color }}
            >
              Contact Admissions
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
