import Link from "next/link";
import { normalizeSchoolData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 4 - Hero Section Component
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Uses normalized school data for consistent field access.
 * Supports both database (snake_case) and static (camelCase) formats.
 */
export default function HeroSection({ school }: { school: any }) {
  // Normalize school data to handle both database and static formats
  const normalizedSchool = normalizeSchoolData(school);
  return (
    <section className="relative py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-100 via-red-100 to-pink-100 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-300 rounded-full animate-bounce"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-pink-300 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        <div className="absolute bottom-20 left-1/4 w-28 h-28 bg-orange-300 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
        <div className="absolute bottom-40 right-1/3 w-20 h-20 bg-red-300 rounded-full animate-bounce" style={{ animationDelay: '0.6s' }}></div>
      </div>
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <div className="inline-block px-8 py-3 bg-yellow-400 text-red-600 rounded-full font-black mb-8 text-xl shadow-xl animate-pulse">
          🌟 Welcome! 🌟
        </div>
        <h1 className="text-7xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600 mb-6 drop-shadow-2xl">
          {normalizedSchool.name}
        </h1>
        <p className="text-4xl md:text-5xl text-red-600 mb-4 font-black">
          {normalizedSchool.tagline}
        </p>
        <p className="text-2xl text-orange-600 mb-12 font-bold">
          📍 {normalizedSchool.city}, Uganda
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link 
            href={`/${normalizedSchool.id}/contact`}
            className="px-12 py-6 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full font-black text-2xl shadow-2xl hover:shadow-3xl transition transform hover:scale-110 animate-pulse"
          >
            Join Us Now! 🎉
          </Link>
          <Link 
            href={`/${normalizedSchool.id}/about`}
            className="px-12 py-6 bg-white text-red-600 border-4 border-red-600 rounded-full font-black text-2xl hover:bg-red-50 transition transform hover:scale-110"
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}
