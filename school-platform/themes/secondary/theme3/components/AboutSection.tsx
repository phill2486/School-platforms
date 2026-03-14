/**
 * Secondary Theme 3 - About Section Component
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Uses normalized school data for consistent field access.
 * Supports both database and static data sources.
 */

export default function AboutSection({ school }: { school: any }) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block px-5 py-2 bg-indigo-100 text-indigo-700 rounded-full font-bold mb-4">
            About Our School
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Excellence in Secondary Education
          </h2>
          <div 
            className="w-24 h-1 mx-auto rounded-full mb-8"
            style={{ backgroundColor: school.primaryColor || school.primary_color }}
          ></div>
          <p className="text-lg text-gray-700 leading-relaxed max-w-4xl mx-auto">
            {school.about}
          </p>
        </div>
      </div>
    </section>
  );
}
