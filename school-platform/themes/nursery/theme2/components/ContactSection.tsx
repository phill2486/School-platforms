/**
 * Nursery Theme 2 - Contact Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives normalized school data from parent.
 * Uses school object passed from parent (no database queries needed).
 * Renders contact section with school contact information.
 */
export default function ContactSection({ school }: { school: any }) {
  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-100 to-teal-100">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-6 py-2 bg-white text-green-700 rounded-full font-bold mb-4 text-lg">
            Contact Us
          </span>
          <h2 className="text-5xl font-black text-gray-900 mb-6">
            Let's Connect! 📞
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-10 rounded-[2rem] text-center shadow-xl hover:shadow-2xl transition-all">
            <div className="w-24 h-24 bg-gradient-to-br from-pink-400 to-rose-400 rounded-3xl mx-auto mb-6 flex items-center justify-center text-5xl shadow-lg">
              📧
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-3">Email</h3>
            <p className="text-gray-600 text-lg">{school.email}</p>
          </div>
          <div className="bg-white p-10 rounded-[2rem] text-center shadow-xl hover:shadow-2xl transition-all">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-3xl mx-auto mb-6 flex items-center justify-center text-5xl shadow-lg">
              📱
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-3">Phone</h3>
            <p className="text-gray-600 text-lg">{school.phone}</p>
          </div>
          <div className="bg-white p-10 rounded-[2rem] text-center shadow-xl hover:shadow-2xl transition-all">
            <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-3xl mx-auto mb-6 flex items-center justify-center text-5xl shadow-lg">
              📍
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-3">Location</h3>
            <p className="text-gray-600 text-lg">{school.address}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
