import { getProgramsData, normalizeProgramData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 3 - Programs Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Fetches programs from database with fallback to static data.
 * Normalizes program data to handle both formats.
 * Renders programs in a vertical list layout with emoji badges.
 */
export default async function ProgramsSection({ school }: { school: any }) {
  // Fetch programs from database with fallback to static data
  const programsData = await getProgramsData(school.id);
  
  // Normalize programs to handle both database and static formats
  const programs = programsData.map(normalizeProgramData);

  // Normalize school colors (handle both formats)
  const primaryColor = school.primary_color || school.primary_color;

  return (
    <section id="programs" className="py-20 px-4 sm:px-6 lg:px-8 bg-purple-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block px-5 py-2 bg-purple-100 text-purple-700 rounded-full font-bold mb-4">
            Our Programs
          </div>
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Learning Through Play 🎪
          </h2>
          <div 
            className="w-24 h-1 mx-auto rounded-full"
            style={{ backgroundColor: primaryColor }}
          ></div>
        </div>
        <div className="space-y-6">
          {programs.map((program, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border-l-8"
              style={{ borderColor: primaryColor }}
            >
              <div className="flex items-center space-x-6">
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-3xl shadow-lg flex-shrink-0"
                  style={{ backgroundColor: primaryColor }}
                >
                  {["🌟", "🎈", "🎯", "🚀", "🎨", "🎵"][index % 6]}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {program.title}
                  </h3>
                  <p className="text-gray-600 text-lg">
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
