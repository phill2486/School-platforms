import { getEventsData, normalizeEventData, normalizeSchoolData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 5 - Events Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Fetches events from database with fallback to static data.
 * Normalizes event data to handle both formats.
 * Renders events in a grid layout with theme-specific styling.
 */
export default async function EventsSection({ school }: { school: any }) {
  // Normalize school data to ensure both formats available
  const normalized = normalizeSchoolData(school);
  
  // Fetch events from database with fallback to static data
  const eventsData = await getEventsData(normalized.id);
  
  // Normalize events to handle both database and static formats
  const events = eventsData.map(normalizeEventData);
  return (
    <section id="events" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block px-5 py-2 bg-cyan-100 text-cyan-700 rounded-full font-bold mb-4">
            Upcoming Events
          </div>
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
              Join Our Events 🎉
            </span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event: any, index: number) => (
            <div 
              key={index}
              className="bg-white/60 backdrop-blur-sm p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all"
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
              <p className="text-gray-600">
                {event.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
