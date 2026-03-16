import { getEventsData, normalizeEventData } from "@/lib/db/fetch-school-data";

/**
 * Primary Theme 2 - Events Section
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
  
  // Normalize events to handle both database and static formats
  const events = eventsData.map(normalizeEventData);

  // Normalize school colors (handle both formats)
  const primaryColor = school.primary_color || school.primary_color;

  return (
    <section id="events" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full font-semibold mb-4">
            Events
          </span>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Upcoming Activities
          </h2>
        </div>
        <div className="space-y-6">
          {events.map((event, index) => (
            <div 
              key={index}
              className="bg-gradient-to-r from-green-50 to-teal-50 p-8 rounded-2xl shadow-md hover:shadow-lg transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {event.title}
                  </h3>
                  <p className="text-gray-600 mb-4 md:mb-0">
                    {event.description}
                  </p>
                </div>
                <div 
                  className="px-6 py-3 rounded-lg text-white font-semibold text-center md:ml-6"
                  style={{ backgroundColor: primaryColor }}
                >
                  {event.date}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
