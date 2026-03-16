import type { Event } from "@/lib/db/validation";

interface EventsSectionProps {
  school: {
    id: string;
    primary_color: string;
  };
  events: Event[];
}

/**
 * Primary Theme 5 - Events Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives events data as a separate prop.
 * Renders events in a grid layout.
 */
export default function EventsSection({ school, events }: EventsSectionProps) {
  return (
    <section id="events" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block px-5 py-2 bg-pink-100 text-pink-700 rounded-full font-bold mb-4">
            Events
          </div>
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            <span className="bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent">
              Upcoming Events
            </span>
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {events.map((event: Event, index: number) => (
            <div 
              key={index}
              className="bg-white/60 backdrop-blur-sm p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all"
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
