/**
 * Secondary Theme 5 - News Section Component
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Uses getEventsData for news data (news uses events data).
 * Supports both database and static data sources with normalization.
 */

import { getEventsData, normalizeEventData } from "../../../../lib/db/fetch-school-data";

export default async function NewsSection({ school }: { school: any }) {
  // Fetch events from database with fallback to static data
  const eventsData = await getEventsData(school.id);
  
  // Use fetched data or fallback to school.events
  const events = eventsData.length > 0 ? eventsData : (school.events || []);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block px-5 py-2 bg-blue-100 text-blue-700 rounded-full font-bold mb-4">
            News & Events
          </div>
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Latest Updates
            </span>
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {events.map((event, index) => {
            const normalizedEvent = normalizeEventData(event);
            return (
              <div 
                key={index}
                className="bg-white/70 backdrop-blur-sm p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all"
              >
                <div 
                  className="inline-block px-4 py-2 rounded-lg text-white text-sm font-semibold mb-4"
                  style={{ backgroundColor: school.primaryColor || school.primary_color }}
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
