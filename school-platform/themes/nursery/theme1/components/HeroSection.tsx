import Link from "next/link";
import { normalizeSchoolData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 1 - Hero Section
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
    <section 
      className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={{ 
        background: `linear-gradient(135deg, ${normalized.primary_color} 0%, ${normalized.secondary_color} 100%)` 
      }}
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-white rounded-full"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-white rounded-full"></div>
      </div>
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          {normalized.name}
        </h1>
        <p className="text-3xl md:text-4xl text-white/95 mb-4 font-light">
          {normalized.tagline}
        </p>
        <p className="text-2xl text-white/90 mb-10">
          📍 {normalized.city}, Uganda
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href={`/${normalized.id}/contact`}
            className="px-10 py-4 bg-white text-gray-900 rounded-full font-bold text-lg hover:bg-gray-100 transition shadow-xl transform hover:scale-105"
          >
            Enroll Now 🎉
          </Link>
          <Link 
            href={`/${normalized.id}/about`}
            className="px-10 py-4 bg-white/20 text-white border-3 border-white rounded-full font-bold text-lg hover:bg-white/30 transition backdrop-blur-sm"
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}
