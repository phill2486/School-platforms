/**
 * Secondary Theme 5 - Departments Section Component
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Uses getProgramsData for departments data (departments use programs data).
 * Supports both database and static data sources with normalization.
 */

import { getProgramsData, normalizeProgramData } from "../../../../lib/db/fetch-school-data";

export default async function DepartmentsSection({ school }: { school: any }) {
  // Fetch programs from database with fallback to static data
  const programsData = await getProgramsData(school.id);
  
  // Use fetched data or fallback to school.programs
  const programs = programsData.length > 0 ? programsData : (school.programs || []);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block px-5 py-2 bg-purple-100 text-purple-700 rounded-full font-bold mb-4">
            Departments
          </div>
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Academic Departments
            </span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => {
            const normalizedProgram = normalizeProgramData(program);
            return (
              <div 
                key={index}
                className="group bg-white/70 backdrop-blur-sm p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all"
              >
                <div 
                  className="w-16 h-16 rounded-2xl mb-6 flex items-center justify-center text-white text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: school.primaryColor || school.primary_color }}
                >
                  {index + 1}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {normalizedProgram.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {normalizedProgram.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
