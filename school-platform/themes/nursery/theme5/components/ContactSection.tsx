import { normalizeSchoolData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 5 - Contact Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives normalized school data from parent.
 * Normalizes again to ensure both field formats are available.
 * Renders contact section with theme-specific styling.
 */
export default function ContactSection({ school }: { school: any }) {
  // Normalize school data to ensure both formats available
  const normalized = normalizeSchoolData(school);
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block px-5 py-2 bg-cyan-100 text-cyan-700 rounded-full font-bold mb-4">
            Get In Touch
          </div>
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
              Contact Us 📞
            </span>
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: "📧", title: "Email", info: normalized.contact.email, gradient: "from-pink-500 to-rose-500" },
            { icon: "📱", title: "Phone", info: normalized.contact.phone, gradient: "from-blue-500 to-cyan-500" },
            { icon: "📍", title: "Address", info: normalized.contact.address, gradient: "from-purple-500 to-indigo-500" }
          ].map((item, index) => (
            <div 
              key={index}
              className="group bg-white/60 backdrop-blur-sm p-10 rounded-3xl text-center shadow-lg hover:shadow-2xl transition-all"
            >
              <div className={`w-24 h-24 bg-gradient-to-br ${item.gradient} rounded-3xl mx-auto mb-6 flex items-center justify-center text-5xl shadow-xl group-hover:scale-110 transition-transform`}>
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-gray-600 text-lg">{item.info}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
