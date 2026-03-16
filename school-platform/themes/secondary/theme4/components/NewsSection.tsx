/**
 * Secondary Theme 4 - News Section Component
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives events data as a separate prop.
 * Renders news using events data.
 */

import type { Event } from "@/lib/db/validation";
import { normalizeEventData } from "../../../../lib/db/fetch-school-data";

interface NewsEventsSectionProps {
  school: {
    id: string;
    primaryColor?: string;
    primary_color?: string;
  };
  events: Event[];
}

export default function NewsSection({ school, events }: NewsEventsSectionProps) {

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
          {events.map((event: Event, index: number) => {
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
