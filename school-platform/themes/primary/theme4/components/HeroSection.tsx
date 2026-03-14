/**
 * Primary Theme 4 - Hero Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives normalized school data from parent.
 * Uses school object passed from parent (no database queries needed).
 * Renders hero section with school information.
 */
export default function HeroSection({ school }: { school: any }) {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-5 gap-8 items-center">
          <div className="md:col-span-3">
            <div className="mb-6">
              <span className="inline-block px-6 py-3 bg-orange-500 text-white rounded-full font-bold text-lg shadow-lg">
                Welcome to Our School
              </span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-gray-900 mb-6 leading-none">
              {school.name}
            </h1>
            <p className="text-3xl text-orange-600 mb-4 font-bold">
              {school.tagline}
            </p>
            <p className="text-2xl text-gray-600 mb-10">
              📍 {school.city}, Uganda
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={`/${school.id}/contact`}
                className="px-12 py-5 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full font-black text-xl hover:shadow-2xl transition-all transform hover:scale-105"
              >
                Apply Today
              </a>
              <a 
                href={`/${school.id}/about`}
                className="px-12 py-5 bg-white text-orange-600 border-4 border-orange-500 rounded-full font-black text-xl hover:bg-orange-50 transition-all"
              >
                Learn More
              </a>
            </div>
          </div>
          <div className="md:col-span-2">
            <div className="w-full aspect-square bg-gradient-to-br from-orange-300 via-red-300 to-pink-300 rounded-full shadow-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
