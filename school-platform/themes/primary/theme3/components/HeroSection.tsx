/**
 * Primary Theme 3 - Hero Section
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
        <div 
          className="rounded-3xl p-16 text-center shadow-2xl"
          style={{ 
            background: `linear-gradient(135deg, ${school.primary_color} 0%, ${school.secondary_color} 100%)` 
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
            <a 
              href={`/${school.id}/contact`}
              className="px-10 py-4 bg-white text-purple-600 rounded-full font-bold text-lg hover:bg-purple-50 transition shadow-xl"
            >
              Enroll Now
            </a>
            <a 
              href={`/${school.id}/about`}
              className="px-10 py-4 bg-purple-900/30 text-white border-2 border-white rounded-full font-bold text-lg hover:bg-purple-900/50 transition backdrop-blur-sm"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
