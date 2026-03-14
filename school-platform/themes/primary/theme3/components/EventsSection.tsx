import { getEventsData, normalizeEventData } from "@/lib/db/fetch-school-data";

/**
 * Primary Theme 3 - Events Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Fetches events from database with fallback to static data.
 * Normalizes event data to handle both formats.
 * Renders events in a grid layout.
 */
export default async function EventsSection({ school }: { school: any }) {
  // Fetch events from database with fallback to static data
  const eventsData = await getEventsData(school.id);
  
  // Use fetched data or fallback to school.events
  const events = eventsData.length > 0 ? eventsData : (school.events || []);

  return (
    <section id="events" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-5 py-2 bg-purple-100 text-purple-700 rounded-full font-bold mb-4">
            Events
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Upcoming Events
          </h2>
          <div 
            className="w-24 h-1 mx-auto rounded-full"
            style={{ backgroundColor: school.primaryColor }}
          ></div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {events.map((event: any, index: number) => {
            const normalizedEvent = normalizeEventData(event);
            return (
              <div 
                key={index}
                className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-2xl border-2 border-purple-200 hover:border-purple-400 transition-all"
              >
                <div 
                  className="inline-block px-4 py-2 rounded-lg text-white text-sm font-semibold mb-4"
                  style={{ backgroundColor: school.primaryColor }}
                >
                  {normalizedEvent.date}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {normalizedEvent.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {normalizedEvent.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
