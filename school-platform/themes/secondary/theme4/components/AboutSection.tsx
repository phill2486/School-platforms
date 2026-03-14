/**
 * Secondary Theme 4 - About Section Component
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Uses normalized school data for consistent field access.
 * Supports both database and static data sources.
 */

export default function AboutSection({ school }: { school: any }) {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-6xl font-black text-gray-900 mb-6">
            About Our Institution
          </h2>
          <div className="flex justify-center space-x-2 mb-8">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: school.primaryColor || school.primary_color }}></div>
            <div className="w-3 h-3 bg-slate-400 rounded-full"></div>
            <div className="w-3 h-3 bg-slate-300 rounded-full"></div>
          </div>
        </div>
        <div className="bg-slate-50 rounded-[3rem] p-12 md:p-16 shadow-2xl border-4 border-slate-200">
          <p className="text-2xl text-gray-800 leading-relaxed text-center font-medium">
            {school.about}
          </p>
        </div>
      </div>
    </section>
  );
}
