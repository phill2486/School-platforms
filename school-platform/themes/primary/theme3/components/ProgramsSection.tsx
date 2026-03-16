import type { Program } from "@/lib/db/validation";
import { normalizeProgramData } from "@/lib/db/fetch-school-data";

interface ProgramsSectionProps {
  school: {
    id: string;
    primary_color: string;
  };
  programs: Program[];
}

/**
 * Primary Theme 3 - Programs Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives programs data as a separate prop.
 * Renders programs in a grid layout.
 */
export default function ProgramsSection({ school, programs }: ProgramsSectionProps) {
  return (
    <section id="programs" className="py-20 px-4 sm:px-6 lg:px-8 bg-purple-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-5 py-2 bg-purple-100 text-purple-700 rounded-full font-bold mb-4">
            Our Programs
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Academic Programs
          </h2>
          <div 
            className="w-24 h-1 mx-auto rounded-full"
            style={{ backgroundColor: school.primary_color }}
          ></div>
        </div>
        <div className="space-y-6">
          {programs.map((program: Program, index: number) => {
            const normalizedProgram = normalizeProgramData(program);
            return (
              <div 
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border-l-8"
                style={{ borderColor: school.primary_color }}
              >
                <div className="flex items-center space-x-6">
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg flex-shrink-0"
                    style={{ backgroundColor: school.primary_color }}
                  >
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {normalizedProgram.title}
                    </h3>
                    <p className="text-gray-600 text-lg">
                      {normalizedProgram.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
