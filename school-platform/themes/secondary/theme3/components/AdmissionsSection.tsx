/**
 * Secondary Theme 3 - Admissions Section Component
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Uses normalized school data for consistent field access.
 * Supports both database and static data sources.
 */
import Link from "next/link";

export default function AdmissionsSection({ school }: { school: any }) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block px-5 py-2 bg-indigo-100 text-indigo-700 rounded-full font-bold mb-4">
            Admissions
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Join Our Academic Community
          </h2>
          <div 
            className="w-24 h-1 mx-auto rounded-full mb-8"
            style={{ backgroundColor: school.primaryColor || school.primary_color }}
          ></div>
        </div>
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-12 shadow-lg border-2 border-indigo-200">
          <h3 className="text-3xl font-bold text-gray-900 mb-6 text-center">Admissions Information</h3>
          <p className="text-lg text-gray-700 leading-relaxed text-center mb-8">
            We welcome applications from motivated students who are ready to excel academically and contribute to our vibrant school community. Our admissions process evaluates academic achievement, character, and potential.
          </p>
          <div className="text-center">
            <Link 
              href={`/${school.id}/contact`}
              className="inline-block px-10 py-4 text-white rounded-full font-bold hover:shadow-xl transition"
              style={{ backgroundColor: school.primaryColor || school.primary_color }}
            >
              Contact Admissions Office
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
