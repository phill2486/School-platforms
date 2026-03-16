import { getProgramsData, normalizeProgramData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 1 - Programs Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Fetches programs from database with fallback to static data.
 * Normalizes program data to handle both formats.
 * Renders programs in a grid layout with emoji badges.
 */
export default async function ProgramsSection({ school }: { school: any }) {
  // Fetch programs from database with fallback to static data
  const programsData = await getProgramsData(school.id);
  
  // Normalize programs to handle both database and static formats
  const programs = programsData.map(normalizeProgramData);

  // Normalize school colors (handle both formats)
  const primaryColor = school.primary_color || school.primary_color;

  return (
    <section id="programs" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-yellow-50 to-orange-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Our Programs 🎪
          </h2>
          <div 
            className="w-32 h-2 mx-auto rounded-full"
            style={{ backgroundColor: primaryColor }}
          ></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div 
                className="w-16 h-16 rounded-2xl mb-6 flex items-center justify-center text-white text-3xl shadow-lg"
                style={{ backgroundColor: primaryColor }}
              >
                {["🌟", "🎈", "🎯", "🚀", "🎨", "🎵"][index % 6]}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {program.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {program.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
