/**
 * Secondary Theme 4 - Departments Section Component
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives programs data as a separate prop.
 * Renders departments using programs data.
 */

import type { Program } from "@/lib/db/validation";
import { normalizeProgramData } from "../../../../lib/db/fetch-school-data";

interface DepartmentsProgramsSectionProps {
  school: {
    id: string;
    primaryColor?: string;
    primary_color?: string;
  };
  programs: Program[];
}

export default function DepartmentsSection({ school, programs }: DepartmentsProgramsSectionProps) {

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-6xl font-black text-gray-900 mb-6">
            Academic Departments
          </h2>
          <div className="flex justify-center space-x-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: school.primaryColor || school.primary_color }}></div>
            <div className="w-3 h-3 bg-slate-400 rounded-full"></div>
            <div className="w-3 h-3 bg-slate-300 rounded-full"></div>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {programs.map((program: Program, index: number) => {
            const normalizedProgram = normalizeProgramData(program);
            return (
              <div 
                key={index}
                className="bg-white rounded-[2rem] p-10 shadow-2xl hover:shadow-3xl transition-all border-t-8"
                style={{ borderColor: school.primaryColor || school.primary_color }}
              >
                <div className="flex items-start space-x-6">
                  <div 
                    className="w-24 h-24 rounded-3xl flex items-center justify-center text-white text-3xl font-bold shadow-xl flex-shrink-0"
                    style={{ backgroundColor: school.primaryColor || school.primary_color }}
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
