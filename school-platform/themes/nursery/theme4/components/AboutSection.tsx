import { normalizeSchoolData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 4 - About Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives normalized school data from parent.
 * Normalizes again to ensure both field formats are available.
 * Renders about section with theme-specific styling.
 */
export default function AboutSection({ school }: { school: any }) {
  // Normalize school data to ensure both formats available
  const normalized = normalizeSchoolData(school);
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-6 py-3 bg-orange-100 text-orange-700 rounded-full font-black mb-6 text-lg">
            About Us
          </div>
          <h2 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600 mb-8">
            Fun & Learning! 🎪
          </h2>
          <div 
            className="w-32 h-2 mx-auto rounded-full mb-8"
            style={{ backgroundColor: normalized.primaryColor }}
          ></div>
          <p className="text-2xl text-gray-700 leading-relaxed max-w-4xl mx-auto font-semibold">
            {normalized.about}
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: "🎨", title: "Creative Arts", desc: "Paint, draw, create!", color: "from-pink-400 to-rose-400" },
            { icon: "🎵", title: "Music Time", desc: "Sing, dance, play!", color: "from-orange-400 to-amber-400" },
            { icon: "📚", title: "Story Hour", desc: "Read and imagine!", color: "from-red-400 to-pink-400" },
            { icon: "🎪", title: "Play Fun", desc: "Games and joy!", color: "from-yellow-400 to-orange-400" },
            { icon: "🌈", title: "Outdoor Play", desc: "Run and explore!", color: "from-orange-400 to-red-400" },
            { icon: "❤️", title: "Loving Care", desc: "Safe and happy!", color: "from-red-400 to-rose-400" }
          ].map((item, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-orange-50 to-red-50 p-10 rounded-3xl border-4 border-orange-200 hover:border-red-400 transition-all transform hover:scale-105 hover:-rotate-2"
            >
              <div className={`w-20 h-20 bg-gradient-to-br ${item.color} rounded-full mb-6 flex items-center justify-center text-4xl shadow-xl mx-auto animate-bounce`}>
                {item.icon}
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-3 text-center">{item.title}</h3>
              <p className="text-gray-600 text-center font-semibold">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
