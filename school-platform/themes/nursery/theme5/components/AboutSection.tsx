import { normalizeSchoolData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 5 - About Section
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
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block px-5 py-2 bg-blue-100 text-blue-700 rounded-full font-bold mb-4">
            About Our Nursery
          </div>
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Where Dreams Begin 🌈
            </span>
          </h2>
        </div>
        <div className="bg-white/60 backdrop-blur-sm rounded-[3rem] p-12 shadow-xl mb-16">
          <p className="text-xl text-gray-700 leading-relaxed text-center">
            {normalized.about}
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: "🎨", title: "Creative Arts", desc: "Painting, drawing, and crafts", color: "from-pink-400 to-rose-400" },
            { icon: "🎵", title: "Music & Dance", desc: "Songs, rhythm, and movement", color: "from-blue-400 to-cyan-400" },
            { icon: "📚", title: "Story Time", desc: "Reading and imagination", color: "from-purple-400 to-indigo-400" },
            { icon: "🎪", title: "Play Activities", desc: "Fun and learning", color: "from-yellow-400 to-orange-400" },
            { icon: "🌈", title: "Outdoor Fun", desc: "Fresh air and exercise", color: "from-green-400 to-emerald-400" },
            { icon: "❤️", title: "Loving Care", desc: "Safe environment", color: "from-red-400 to-pink-400" }
          ].map((item, index) => (
            <div 
              key={index}
              className="bg-white/60 backdrop-blur-sm p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl mb-4 flex items-center justify-center text-3xl shadow-lg`}>
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
