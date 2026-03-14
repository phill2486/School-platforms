import { normalizeSchoolData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 1 - Events Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives normalized school data from parent.
 * Normalizes again to ensure both field formats are available.
 * Renders events section with theme-specific styling.
 */
export default function EventsSection({ school }: { school: any }) {
  // Normalize school data to ensure both formats available
  const normalized = normalizeSchoolData(school);
  
  return (
    <section id="events" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Upcoming Events 🎉
          </h2>
          <div 
            className="w-32 h-2 mx-auto rounded-full"
            style={{ backgroundColor: normalized.primaryColor }}
          ></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {(normalized.events || []).map((event: any, index: number) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div 
                className="w-16 h-16 rounded-2xl mb-6 flex items-center justify-center text-white text-3xl shadow-lg"
                style={{ backgroundColor: normalized.primaryColor }}
              >
                📅
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {event.title}
              </h3>
              <p className="text-lg font-semibold mb-3" style={{ color: normalized.primaryColor }}>
                {event.date}
              </p>
              <p className="text-gray-600 leading-relaxed">
                {event.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
