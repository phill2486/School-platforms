import { getProgramsData, normalizeProgramData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 2 - Programs Section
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
    <section id="programs" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-teal-50 to-green-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-6 py-2 bg-teal-100 text-teal-700 rounded-full font-bold mb-4 text-lg">
            Our Programs
          </span>
          <h2 className="text-5xl font-black text-gray-900 mb-6">
            Fun Learning Activities 🎪
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {programs.map((program, index) => (
            <div 
              key={index}
              className="bg-white p-10 rounded-[2rem] shadow-xl hover:shadow-2xl transition-all border-4 border-transparent hover:border-green-300"
            >
              <div className="flex items-start space-x-6">
                <div 
                  className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl shadow-lg flex-shrink-0"
                  style={{ backgroundColor: primaryColor }}
                >
                  {["🎨", "🎵", "📚", "🎪", "🌈", "⭐"][index % 6]}
                </div>
                <div>
                  <h3 className="text-3xl font-black text-gray-900 mb-3">
                    {program.title}
                  </h3>
                  <p className="text-gray-600 text-lg leading-relaxed">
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
