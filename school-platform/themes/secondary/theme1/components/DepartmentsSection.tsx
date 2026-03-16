import { getProgramsData, normalizeProgramData } from "@/lib/db/fetch-school-data";

/**
 * Secondary Theme 1 - Departments Section Component
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Fetches programs from database with fallback to static data.
 * Normalizes program data to handle both formats.
 * Renders departments using programs data.
 */
export default async function DepartmentsSection({ school }: { school: any }) {
  // Fetch programs from database with fallback to static data
  const programsData = await getProgramsData(school.id);
  
  // Normalize programs to handle both database and static formats
  const programs = programsData.map(normalizeProgramData);

  // Normalize school colors (handle both formats)
  const primaryColor = school.primary_color || school.primary_color;
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Academic Departments</h2>
          <div 
            className="w-24 h-1 mx-auto rounded-full"
            style={{ backgroundColor: primaryColor }}
          ></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all"
            >
              <div 
                className="w-14 h-14 rounded-lg mb-6 flex items-center justify-center text-white text-2xl font-bold shadow-lg"
                style={{ backgroundColor: primaryColor }}
              >
                {index + 1}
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
