import { getEventsData, normalizeEventData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 3 - Events Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Fetches events from database with fallback to static data.
 * Normalizes event data to handle both formats.
 * Renders events in a grid layout with gradient backgrounds.
 */
export default async function EventsSection({ school }: { school: any }) {
  // Fetch events from database with fallback to static data
  const eventsData = await getEventsData(school.id);
  
  // Normalize events to handle both database and static formats
  const events = eventsData.map(normalizeEventData);

  // Normalize school colors (handle both formats)
  const primaryColor = school.primary_color || school.primary_color;

  return (
    <section id="events" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block px-5 py-2 bg-purple-100 text-purple-700 rounded-full font-bold mb-4">
            Upcoming Events
          </div>
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Join Our Events 🎉
          </h2>
          <div 
            className="w-24 h-1 mx-auto rounded-full"
            style={{ backgroundColor: primaryColor }}
          ></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-2xl border-2 border-purple-200 hover:border-purple-400 transition-all"
            >
              <div 
                className="w-16 h-16 rounded-2xl mb-6 flex items-center justify-center text-white text-3xl shadow-lg"
                style={{ backgroundColor: primaryColor }}
              >
                📅
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {event.title}
              </h3>
              <p className="text-lg font-semibold mb-3" style={{ color: primaryColor }}>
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
