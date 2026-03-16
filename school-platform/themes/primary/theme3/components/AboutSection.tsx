/**
 * Primary Theme 3 - About Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives normalized school data from parent.
 * Uses school object passed from parent (no database queries needed).
 * Renders about section with school information.
 */
export default function AboutSection({ school }: { school: any }) {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block px-5 py-2 bg-purple-100 text-purple-700 rounded-full font-bold mb-4">
            About Our School
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Excellence in Education
          </h2>
          <div 
            className="w-24 h-1 mx-auto rounded-full mb-8"
            style={{ backgroundColor: school.primary_color }}
          ></div>
          <p className="text-lg text-gray-700 leading-relaxed max-w-4xl mx-auto">
            {school.about}
          </p>
        </div>
      </div>
    </section>
  );
}
