import { School } from "../../../../data/schools";

export default function NewsSection({ school }: { school: School }) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Latest News</h2>
          <div 
            className="w-24 h-1 mx-auto rounded-full"
            style={{ backgroundColor: school.primaryColor }}
          ></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {school.events.map((event, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all"
            >
              <div 
                className="inline-block px-4 py-2 rounded-lg text-white text-sm font-semibold mb-4"
                style={{ backgroundColor: school.primaryColor }}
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
