import { normalizeSchoolData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 3 - Contact Section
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
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-purple-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block px-5 py-2 bg-purple-100 text-purple-700 rounded-full font-bold mb-4">
            Get In Touch
          </div>
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Contact Us 📞
          </h2>
          <div 
            className="w-24 h-1 mx-auto rounded-full"
            style={{ backgroundColor: normalized.primaryColor }}
          ></div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: "📧", title: "Email", info: normalized.contact.email },
            { icon: "📱", title: "Phone", info: normalized.contact.phone },
            { icon: "📍", title: "Address", info: normalized.contact.address }
          ].map((item, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-2xl text-center shadow-lg hover:shadow-xl transition-all"
            >
              <div 
                className="w-20 h-20 rounded-2xl mx-auto mb-6 flex items-center justify-center text-4xl shadow-lg"
                style={{ backgroundColor: normalized.primaryColor }}
              >
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.info}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
