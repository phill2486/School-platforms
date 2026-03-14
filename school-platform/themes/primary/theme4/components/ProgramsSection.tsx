import { getProgramsData, normalizeProgramData } from "@/lib/db/fetch-school-data";

/**
 * Primary Theme 4 - Programs Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Fetches programs from database with fallback to static data.
 * Normalizes program data to handle both formats.
 * Renders programs in a grid layout.
 */
export default async function ProgramsSection({ school }: { school: any }) {
  // Fetch programs from database with fallback to static data
  const programsData = await getProgramsData(school.id);
  
  // Normalize programs to handle both database and static formats
  const programs = programsData.map(normalizeProgramData);

  // Normalize school colors (handle both formats)
  const primaryColor = school.primary_color || school.primaryColor;

  return (
    <section id="programs" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-orange-50 to-red-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-6xl font-black text-gray-900 mb-6">
            Our Programs
          </h2>
          <div className="flex justify-center space-x-2">
            <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-pink-500 rounded-full"></div>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {programs.map((program: any, index: number) => (
            <div 
              key={index}
              className="bg-white rounded-[2rem] p-10 shadow-2xl hover:shadow-3xl transition-all border-t-8"
              style={{ borderColor: primaryColor }}
            >
              <div className="flex items-start space-x-6">
                <div 
                  className="w-24 h-24 rounded-3xl flex items-center justify-center text-white text-3xl font-bold shadow-xl flex-shrink-0"
                  style={{ backgroundColor: primaryColor }}
                >
                  {index + 1}
                </div>
                <div>
                  <h3 className="text-3xl font-black text-gray-900 mb-4">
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
