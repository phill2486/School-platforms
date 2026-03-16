import type { Program } from "@/lib/db/validation";

interface ProgramsSectionProps {
  school: {
    id: string;
    primary_color: string;
  };
  programs: Program[];
}

/**
 * Primary Theme 5 - Programs Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives programs data as a separate prop.
 * Renders programs in a grid layout.
 */
export default function ProgramsSection({ school, programs }: ProgramsSectionProps) {
  return (
    <section id="programs" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block px-5 py-2 bg-purple-100 text-purple-700 rounded-full font-bold mb-4">
            Our Programs
          </div>
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Academic Programs
            </span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program: Program, index: number) => (
            <div 
              key={index}
              className="group bg-white/60 backdrop-blur-sm p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all"
            >
              <div 
                className="w-16 h-16 rounded-2xl mb-6 flex items-center justify-center text-white text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform"
                style={{ backgroundColor: school.primary_color }}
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
