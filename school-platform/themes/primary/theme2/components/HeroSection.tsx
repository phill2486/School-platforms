/**
 * Primary Theme 2 - Hero Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives normalized school data from parent.
 * Uses school object passed from parent (no database queries needed).
 * Renders hero section with school information.
 */
export default function HeroSection({ school }: { school: any }) {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 to-teal-50">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full font-semibold mb-6">
            Welcome to
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            {school.name}
          </h1>
          <p className="text-2xl text-gray-700 mb-4 font-medium">
            {school.tagline}
          </p>
          <p className="text-lg text-gray-600 mb-8">
            📍 {school.city}, Uganda
          </p>
          <a 
            href={`/${school.id}/contact`}
            className="inline-block px-8 py-4 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-lg font-semibold hover:shadow-xl transition"
          >
            Apply Now
          </a>
        </div>
        <div className="relative">
          <div className="w-full h-96 bg-gradient-to-br from-green-200 to-teal-200 rounded-2xl shadow-2xl"></div>
        </div>
      </div>
    </section>
  );
}
