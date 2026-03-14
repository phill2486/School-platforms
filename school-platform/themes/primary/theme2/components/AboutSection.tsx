/**
 * Primary Theme 2 - About Section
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
          <span className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full font-semibold mb-4">
            About Us
          </span>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Building Strong Foundations
          </h2>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl p-10 shadow-lg">
          <p className="text-lg text-gray-700 leading-relaxed text-center">
            {school.about}
          </p>
        </div>
      </div>
    </section>
  );
}
