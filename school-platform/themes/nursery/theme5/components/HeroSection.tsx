import Link from "next/link";
import { normalizeSchoolData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 5 - Hero Section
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
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg mb-8">
            <span className="text-2xl">✨</span>
            <span className="font-bold text-blue-600">Welcome to</span>
          </div>
          <h1 className="text-7xl md:text-9xl font-black mb-6">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              {normalized.name}
            </span>
          </h1>
          <p className="text-3xl md:text-4xl text-gray-700 mb-4 font-semibold">
            {normalized.tagline}
          </p>
          <p className="text-xl text-gray-600 mb-12 flex items-center justify-center space-x-2">
            <span className="text-2xl">📍</span>
            <span>{normalized.city}, Uganda</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href={`/${normalized.id}/contact`}
              className="group px-10 py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all transform hover:scale-105"
            >
              <span className="flex items-center justify-center space-x-2">
                <span>Enroll Now</span>
                <span className="group-hover:translate-x-1 transition-transform">🎉</span>
              </span>
            </Link>
            <Link 
              href={`/${normalized.id}/about`}
              className="px-10 py-5 bg-white/80 backdrop-blur-sm text-blue-600 border-2 border-blue-600 rounded-full font-bold text-lg hover:bg-white transition-all"
            >
              Learn More
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
          {['🎨', '🎵', '📚', '🎪'].map((emoji, index) => (
            <div 
              key={index}
              className="aspect-square bg-white/60 backdrop-blur-sm rounded-3xl shadow-lg flex items-center justify-center text-7xl hover:scale-110 transition-transform"
            >
              {emoji}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
