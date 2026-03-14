import { normalizeSchoolData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 4 - Contact Section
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
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-6 py-3 bg-orange-100 text-orange-700 rounded-full font-black mb-6 text-lg">
            Get In Touch
          </div>
          <h2 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600 mb-8">
            Contact Us! 📞
          </h2>
          <div 
            className="w-32 h-2 mx-auto rounded-full"
            style={{ backgroundColor: normalized.primaryColor }}
          ></div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: "📧", title: "Email", info: normalized.contact.email, gradient: "from-pink-500 to-rose-500" },
            { icon: "📱", title: "Phone", info: normalized.contact.phone, gradient: "from-orange-500 to-red-500" },
            { icon: "📍", title: "Address", info: normalized.contact.address, gradient: "from-red-500 to-pink-500" }
          ].map((item, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-orange-50 to-red-50 p-12 rounded-3xl text-center shadow-2xl hover:shadow-3xl transition-all transform hover:scale-105 border-4 border-orange-200 hover:border-red-400"
            >
              <div className={`w-28 h-28 bg-gradient-to-br ${item.gradient} rounded-full mx-auto mb-8 flex items-center justify-center text-6xl shadow-2xl animate-bounce`}>
                {item.icon}
              </div>
              <h3 className="text-3xl font-black text-gray-900 mb-4">{item.title}</h3>
              <p className="text-gray-600 text-lg font-semibold">{item.info}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
