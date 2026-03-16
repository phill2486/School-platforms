import type { School } from "@/lib/db/validation";
import { getProgramsData } from "@/lib/db/fetch-school-data";

export default async function Programs({ school }: { school: School }) {
  const programs = await getProgramsData(school.id);
  
  return (
    <section id="programs" className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Programs
          </h2>
          <div 
            className="w-24 h-1 mx-auto rounded-full"
            style={{ backgroundColor: school.primary_color }}
          ></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              <div 
                className="w-14 h-14 rounded-xl mb-6 flex items-center justify-center shadow-lg"
                style={{ backgroundColor: school.primary_color }}
              >
                <span className="text-white text-2xl font-bold">{index + 1}</span>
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
