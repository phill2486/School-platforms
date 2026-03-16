import { getEventsData, normalizeEventData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 2 - Events Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Fetches events from database with fallback to static data.
 * Normalizes event data to handle both formats.
 * Renders events in a grid layout with emoji badges.
 */
export default async function EventsSection({ school }: { school: any }) {
  // Fetch events from database with fallback to static data
  const eventsData = await getEventsData(school.id);
  
  // Normalize events to handle both database and static formats
  const events = eventsData.map(normalizeEventData);

  // Normalize school colors (handle both formats)
  const primaryColor = school.primary_color || school.primary_color;

  return (
    <section id="events" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-6 py-2 bg-purple-100 text-purple-700 rounded-full font-bold mb-4 text-lg">
            Events
          </span>
          <h2 className="text-5xl font-black text-gray-900 mb-6">
            Upcoming Events 🎉
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-green-50 to-teal-50 p-10 rounded-[2rem] shadow-xl hover:shadow-2xl transition-all"
            >
              <div 
                className="w-20 h-20 rounded-2xl mb-6 flex items-center justify-center text-4xl shadow-lg"
                style={{ backgroundColor: primaryColor }}
              >
                📅
              </div>
              <h3 className="text-3xl font-black text-gray-900 mb-2">
                {event.title}
              </h3>
              <p className="text-xl font-bold mb-3" style={{ color: primaryColor }}>
                {event.date}
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                {event.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
