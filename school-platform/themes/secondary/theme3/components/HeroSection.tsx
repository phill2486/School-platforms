/**
 * Secondary Theme 3 - Hero Section Component
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Uses normalized school data for consistent field access.
 * Supports both database and static data sources.
 */
import Link from "next/link";

export default function HeroSection({ school }: { school: any }) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div 
          className="rounded-3xl p-16 text-center shadow-2xl"
          style={{ 
            background: `linear-gradient(135deg, ${school.primaryColor || school.primary_color} 0%, ${school.secondaryColor || school.secondary_color} 100%)` 
          }}
        >
          <h1 className="text-6xl font-bold text-white mb-6">
            {school.name}
          </h1>
          <p className="text-3xl text-white/95 mb-4">
            {school.tagline}
          </p>
          <p className="text-xl text-white/80 mb-10">
            {school.city}, Uganda
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href={`/${school.id}/admissions`}
              className="px-10 py-4 bg-white text-indigo-600 rounded-full font-bold text-lg hover:bg-indigo-50 transition shadow-xl"
            >
              Apply Now
            </Link>
            <Link 
              href={`/${school.id}/about`}
              className="px-10 py-4 bg-indigo-900/30 text-white border-2 border-white rounded-full font-bold text-lg hover:bg-indigo-900/50 transition backdrop-blur-sm"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
