import type { School, Event } from "@/lib/db/validation";

interface NewsEventsSectionProps {
  school: School;
  events: Event[];
}

export default function NewsSection({ school, events }: NewsEventsSectionProps) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-semibold mb-4">
            News & Events
          </span>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Latest Updates
          </h2>
        </div>
        <div className="space-y-6">
          {events.map((event: Event, index: number) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition-all"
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
                  style={{ backgroundColor: school.primary_color }}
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
