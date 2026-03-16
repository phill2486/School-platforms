import type { School } from "@/lib/db/validation";
import { getEventsData } from "@/lib/db/fetch-school-data";

export default async function Events({ school }: { school: School }) {
  const events = await getEventsData(school.id);
  
  return (
    <section id="events" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Upcoming Events
          </h2>
          <div 
            className="w-24 h-1 mx-auto rounded-full"
            style={{ backgroundColor: school.primary_color }}
          ></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl border-2 border-gray-100 hover:border-gray-200 transition-all duration-300 hover:shadow-xl"
            >
              <div 
                className="inline-block px-4 py-2 rounded-lg text-white text-sm font-semibold mb-4"
                style={{ backgroundColor: school.primary_color }}
              >
                {event.date}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {event.title}
              </h3>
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
