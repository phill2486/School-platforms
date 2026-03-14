/**
 * Primary Theme 4 - About Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives normalized school data from parent.
 * Uses school object passed from parent (no database queries needed).
 * Renders about section with school information.
 */
export default function AboutSection({ school }: { school: any }) {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-6xl font-black text-gray-900 mb-6">
            About Our School
          </h2>
          <div className="flex justify-center space-x-2 mb-8">
            <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-pink-500 rounded-full"></div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-orange-100 to-red-100 rounded-[3rem] p-12 md:p-16 shadow-2xl">
          <p className="text-2xl text-gray-800 leading-relaxed text-center font-medium">
            {school.about}
          </p>
        </div>
      </div>
    </section>
  );
}
