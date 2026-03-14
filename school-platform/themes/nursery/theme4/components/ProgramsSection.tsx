import { getProgramsData, normalizeProgramData, normalizeSchoolData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 4 - Programs Section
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
    <section id="programs" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-orange-50 to-red-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-6 py-3 bg-red-100 text-red-700 rounded-full font-black mb-6 text-lg">
            Our Programs
          </div>
          <h2 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600 mb-8">
            Amazing Activities! 🎈
          </h2>
          <div 
            className="w-32 h-2 mx-auto rounded-full"
            style={{ backgroundColor: normalized.primaryColor }}
          ></div>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {programs.map((program: any, index: number) => (
            <div 
              key={index}
              className="bg-white p-10 rounded-3xl shadow-2xl hover:shadow-3xl transition-all border-l-8 transform hover:scale-105"
              style={{ borderColor: normalized.primaryColor }}
            >
              <div className="flex items-start space-x-6">
                <div 
                  className="w-20 h-20 rounded-full flex items-center justify-center text-white text-4xl shadow-2xl flex-shrink-0 animate-bounce"
                  style={{ backgroundColor: normalized.primaryColor }}
                >
                  {["🌟", "🎈", "🎯", "🚀", "🎨", "🎵"][index % 6]}
                </div>
                <div>
                  <h3 className="text-3xl font-black text-gray-900 mb-3">
                    {program.title}
                  </h3>
                  <p className="text-gray-600 text-lg font-semibold">
                    {program.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
