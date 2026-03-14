/**
 * Secondary Theme 5 - Hero Section Component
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
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-white/70 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg mb-8">
            <span className="font-bold text-indigo-600">Welcome to Excellence</span>
          </div>
          <h1 className="text-7xl md:text-9xl font-black mb-6">
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              {school.name}
            </span>
          </h1>
          <p className="text-3xl md:text-4xl text-gray-700 mb-4 font-semibold">
            {school.tagline}
          </p>
          <p className="text-xl text-gray-600 mb-12">
            📍 {school.city}, Uganda
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href={`/${school.id}/admissions`}
              className="px-10 py-5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all transform hover:scale-105"
            >
              Apply for Admission
            </Link>
            <Link 
              href={`/${school.id}/about`}
              className="px-10 py-5 bg-white/80 backdrop-blur-sm text-indigo-600 border-2 border-indigo-600 rounded-full font-bold text-lg hover:bg-white transition-all"
            >
              Explore More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
