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
 * Primary Theme 4 - Programs Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives programs data as a separate prop.
 * Renders programs in a grid layout.
 */
export default function ProgramsSection({ school, programs }: ProgramsSectionProps) {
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
          {programs.map((program: Program, index: number) => {
            const normalizedProgram = normalizeProgramData(program);
            return (
              <div 
                key={index}
                className="bg-white rounded-[2rem] p-10 shadow-2xl hover:shadow-3xl transition-all border-t-8"
                style={{ borderColor: school.primary_color }}
              >
                <div className="flex items-start space-x-6">
                  <div 
                    className="w-24 h-24 rounded-3xl flex items-center justify-center text-white text-3xl font-bold shadow-xl flex-shrink-0"
                    style={{ backgroundColor: school.primary_color }}
                  >
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="text-3xl font-black text-gray-900 mb-4">
                      {normalizedProgram.title}
                    </h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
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
