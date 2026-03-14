/**
 * Secondary Theme 5 - Admissions Section Component
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Uses normalized school data for consistent field access.
 * Supports both database and static data sources.
 */
import Link from "next/link";

export default function AdmissionsSection({ school }: { school: any }) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block px-5 py-2 bg-pink-100 text-pink-700 rounded-full font-bold mb-4">
            Admissions
          </div>
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Join Our Community
            </span>
          </h2>
        </div>
        <div 
          className="rounded-[3rem] p-16 shadow-2xl text-white"
          style={{ 
            background: `linear-gradient(135deg, ${school.primaryColor || school.primary_color} 0%, ${school.secondaryColor || school.secondary_color} 100%)` 
          }}
        >
          <h3 className="text-4xl font-bold mb-6 text-center">Admissions Process</h3>
          <p className="text-xl leading-relaxed text-center mb-8 text-white/95">
            We welcome applications from motivated students who demonstrate academic excellence, strong character, and leadership potential. Our holistic admissions process evaluates each candidate's unique strengths and potential contributions to our school community.
          </p>
          <div className="text-center">
            <Link 
              href={`/${school.id}/contact`}
              className="inline-block px-12 py-5 bg-white rounded-full font-bold text-xl hover:shadow-2xl transition-all"
              style={{ color: school.primaryColor || school.primary_color }}
            >
              Contact Admissions Office
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
