import Link from "next/link";

/**
 * Nursery Theme 2 - Hero Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives normalized school data from parent.
 * Uses school object passed from parent (no database queries needed).
 * Renders hero section with school information.
 */
export default function HeroSection({ school }: { school: any }) {
  return (
    <section className="relative py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-100 via-teal-50 to-blue-100">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-block px-6 py-2 bg-yellow-400 text-gray-900 rounded-full font-bold mb-6 text-lg">
            🌟 Welcome to
          </div>
          <h1 className="text-6xl md:text-7xl font-black text-gray-900 mb-6 leading-tight">
            {school.name}
          </h1>
          <p className="text-3xl text-gray-700 mb-4 font-semibold">
            {school.tagline}
          </p>
          <p className="text-xl text-gray-600 mb-8">
            📍 {school.city}, Uganda
          </p>
          <Link 
            href={`/${school.id}/contact`}
            className="inline-block px-12 py-5 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-full font-bold text-xl hover:shadow-2xl transition transform hover:scale-105"
          >
            Join Our Family 🎈
          </Link>
        </div>
        <div className="relative">
          <div className="w-full h-96 bg-gradient-to-br from-yellow-200 to-orange-200 rounded-[3rem] shadow-2xl flex items-center justify-center">
            <span className="text-9xl">🎨</span>
          </div>
          <div className="absolute -top-8 -right-8 w-32 h-32 bg-pink-400 rounded-full flex items-center justify-center text-6xl shadow-xl">
            ⭐
          </div>
          <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-blue-400 rounded-full flex items-center justify-center text-5xl shadow-xl">
            🎪
          </div>
        </div>
      </div>
    </section>
  );
}
