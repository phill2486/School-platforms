import { getProgramsData, normalizeProgramData } from "@/lib/db/fetch-school-data";

/**
 * Secondary Theme 2 - Departments Section Component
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
          <span className="inline-block px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-semibold mb-4">
            Departments
          </span>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Academic Departments
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {programs.map((program, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border-l-4"
              style={{ borderColor: primaryColor }}
            >
              <div className="flex items-start space-x-6">
                <div 
                  className="w-16 h-16 rounded-xl flex items-center justify-center text-white text-2xl font-bold shadow-lg flex-shrink-0"
                  style={{ backgroundColor: primaryColor }}
                >
                  {index + 1}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {program.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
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
