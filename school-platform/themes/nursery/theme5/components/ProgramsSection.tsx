import { getProgramsData, normalizeProgramData, normalizeSchoolData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 5 - Programs Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Fetches programs from database with fallback to static data.
 * Normalizes program data to handle both formats.
 * Renders programs in a grid layout with theme-specific styling.
 */
export default async function ProgramsSection({ school }: { school: any }) {
  // Normalize school data to ensure both formats available
  const normalized = normalizeSchoolData(school);
  
  // Fetch programs from database with fallback to static data
  const programsData = await getProgramsData(normalized.id);
  
  // Normalize programs to handle both database and static formats
  const programs = programsData.map(normalizeProgramData);
  return (
    <section id="programs" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block px-5 py-2 bg-purple-100 text-purple-700 rounded-full font-bold mb-4">
            Our Programs
          </div>
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Learning Adventures 🎪
            </span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program: any, index: number) => (
            <div 
              key={index}
              className="group bg-white/60 backdrop-blur-sm p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all"
            >
              <div 
                className="w-16 h-16 rounded-2xl mb-6 flex items-center justify-center text-white text-3xl shadow-lg group-hover:scale-110 transition-transform"
                style={{ backgroundColor: normalized.primaryColor }}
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
