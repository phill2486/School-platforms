import { normalizeSchoolData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 1 - Contact Section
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
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Get in Touch 📞
          </h2>
          <div 
            className="w-32 h-2 mx-auto rounded-full"
            style={{ backgroundColor: normalized.primaryColor }}
          ></div>
        </div>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="text-center group">
            <div 
              className="w-24 h-24 rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300"
              style={{ backgroundColor: normalized.primaryColor }}
            >
              <span className="text-5xl">📧</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Email Us</h3>
            <p className="text-gray-600 text-lg">{normalized.contact.email}</p>
          </div>
          <div className="text-center group">
            <div 
              className="w-24 h-24 rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300"
              style={{ backgroundColor: normalized.primaryColor }}
            >
              <span className="text-5xl">📱</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Call Us</h3>
            <p className="text-gray-600 text-lg">{normalized.contact.phone}</p>
          </div>
          <div className="text-center group">
            <div 
              className="w-24 h-24 rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300"
              style={{ backgroundColor: normalized.primaryColor }}
            >
              <span className="text-5xl">📍</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Visit Us</h3>
            <p className="text-gray-600 text-lg">{normalized.contact.address}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
