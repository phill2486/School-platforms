/**
 * Primary Theme 5 - About Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives normalized school data from parent.
 * Uses school object passed from parent (no database queries needed).
 * Renders about section with school information.
 */
export default function AboutSection({ school }: { school: any }) {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block px-5 py-2 bg-blue-100 text-blue-700 rounded-full font-bold mb-4">
            About Our School
          </div>
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Excellence in Education
            </span>
          </h2>
        </div>
        <div className="bg-white/60 backdrop-blur-sm rounded-[3rem] p-12 shadow-xl">
          <p className="text-xl text-gray-700 leading-relaxed text-center">
            {school.about}
          </p>
        </div>
      </div>
    </section>
  );
}
