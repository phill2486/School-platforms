import Link from "next/link";
import { normalizeSchoolData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 3 - Hero Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives normalized school data from parent.
 * Normalizes again to ensure both field formats are available.
 * Renders hero section with theme-specific styling.
 */
export default function HeroSection({ school }: { school: any }) {
  // Normalize school data to ensure both formats available
  const normalized = normalizeSchoolData(school);
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div 
          className="rounded-[3rem] p-12 md:p-20 text-center shadow-2xl"
          style={{ 
            background: `linear-gradient(135deg, ${normalized.primary_color} 0%, ${normalized.secondary_color} 100%)` 
          }}
        >
          <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full mb-6">
            <span className="text-2xl">✨</span>
            <span className="text-white font-bold text-lg">Welcome</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6">
            {normalized.name}
          </h1>
          <p className="text-3xl text-white/95 mb-4 font-medium">
            {normalized.tagline}
          </p>
          <p className="text-xl text-white/80 mb-10">
            {normalized.city}, Uganda
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href={`/${normalized.id}/contact`}
              className="px-10 py-4 bg-white text-purple-600 rounded-full font-bold text-lg hover:bg-purple-50 transition shadow-xl"
            >
              Enroll Today
            </Link>
            <Link 
              href={`/${normalized.id}/about`}
              className="px-10 py-4 bg-purple-900/30 text-white border-2 border-white rounded-full font-bold text-lg hover:bg-purple-900/50 transition backdrop-blur-sm"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
