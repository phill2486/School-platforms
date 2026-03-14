/**
 * Secondary Theme 4 - News Section Component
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
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-6xl font-black text-gray-900 mb-6">
            Latest News
          </h2>
          <div className="flex justify-center space-x-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: school.primaryColor || school.primary_color }}></div>
            <div className="w-3 h-3 bg-slate-400 rounded-full"></div>
            <div className="w-3 h-3 bg-slate-300 rounded-full"></div>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {events.map((event, index) => {
            const normalizedEvent = normalizeEventData(event);
            return (
              <div 
                key={index}
                className="bg-white p-8 rounded-[2rem] shadow-xl hover:shadow-2xl transition-all"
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
