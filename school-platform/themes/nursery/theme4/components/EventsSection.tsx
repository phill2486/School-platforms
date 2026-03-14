import { getEventsData, normalizeEventData, normalizeSchoolData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 4 - Events Section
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
    <section id="events" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-6 py-3 bg-yellow-100 text-yellow-700 rounded-full font-black mb-6 text-lg">
            Upcoming Events
          </div>
          <h2 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600 mb-8">
            Join the Fun! 🎉
          </h2>
          <div 
            className="w-32 h-2 mx-auto rounded-full"
            style={{ backgroundColor: normalized.primaryColor }}
          ></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event: any, index: number) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-orange-50 to-red-50 p-10 rounded-3xl border-4 border-orange-200 hover:border-red-400 transition-all transform hover:scale-105"
            >
              <div 
                className="w-20 h-20 rounded-full mb-6 flex items-center justify-center text-white text-4xl shadow-2xl animate-bounce"
                style={{ backgroundColor: normalized.primaryColor }}
              >
                📅
              </div>
              <h3 className="text-3xl font-black text-gray-900 mb-3">
                {event.title}
              </h3>
              <p className="text-xl font-black mb-4" style={{ color: normalized.primaryColor }}>
                {event.date}
              </p>
              <p className="text-gray-600 font-semibold">
                {event.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
