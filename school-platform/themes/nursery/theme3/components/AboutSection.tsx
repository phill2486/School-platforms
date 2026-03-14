import { normalizeSchoolData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 3 - About Section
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
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block px-5 py-2 bg-purple-100 text-purple-700 rounded-full font-bold mb-4">
            About Our Nursery
          </div>
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Where Little Stars Shine ⭐
          </h2>
          <div 
            className="w-24 h-1 mx-auto rounded-full mb-8"
            style={{ backgroundColor: normalized.primaryColor }}
          ></div>
          <p className="text-xl text-gray-700 leading-relaxed max-w-4xl mx-auto">
            {normalized.about}
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {[
            { icon: "🎨", title: "Creative Arts", desc: "Painting, drawing, crafts" },
            { icon: "🎵", title: "Music & Dance", desc: "Songs, rhythm, movement" },
            { icon: "📚", title: "Story Time", desc: "Reading and imagination" },
            { icon: "🎪", title: "Play Activities", desc: "Fun and learning" },
            { icon: "🌈", title: "Outdoor Fun", desc: "Fresh air and exercise" },
            { icon: "❤️", title: "Loving Care", desc: "Safe environment" }
          ].map((item, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-2xl border-2 border-purple-200 hover:border-purple-400 transition-all"
            >
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
