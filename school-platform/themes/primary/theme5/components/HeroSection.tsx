/**
 * Primary Theme 5 - Hero Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives normalized school data from parent.
 * Uses school object passed from parent (no database queries needed).
 * Renders hero section with school information.
 */
export default function HeroSection({ school }: { school: any }) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg mb-8">
            <span className="font-bold text-blue-600">Welcome to</span>
          </div>
          <h1 className="text-7xl md:text-9xl font-black mb-6">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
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
            <a 
              href={`/${school.id}/contact`}
              className="px-10 py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all transform hover:scale-105"
            >
              Enroll Now
            </a>
            <a 
              href={`/${school.id}/about`}
              className="px-10 py-5 bg-white/80 backdrop-blur-sm text-blue-600 border-2 border-blue-600 rounded-full font-bold text-lg hover:bg-white transition-all"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
