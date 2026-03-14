/**
 * Primary Theme 4 - Contact Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives normalized school data from parent.
 * Uses school object passed from parent (no database queries needed).
 * Renders contact section with school information.
 */
export default function ContactSection({ school }: { school: any }) {
  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-6xl font-black text-gray-900 mb-6">
            Contact Us
          </h2>
          <div className="flex justify-center space-x-2">
            <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-pink-500 rounded-full"></div>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z", title: "Email", info: school.contact.email, gradient: "from-pink-500 to-rose-500" },
            { icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z", title: "Phone", info: school.contact.phone, gradient: "from-orange-500 to-red-500" },
            { icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z", title: "Address", info: school.contact.address, gradient: "from-yellow-500 to-orange-500" }
          ].map((item, index) => (
            <div 
              key={index}
              className="bg-white rounded-[2rem] p-10 text-center shadow-2xl hover:shadow-3xl transition-all"
            >
              <div className={`w-28 h-28 bg-gradient-to-br ${item.gradient} rounded-full mx-auto mb-6 flex items-center justify-center shadow-xl`}>
                <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                </svg>
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-4">{item.title}</h3>
              <p className="text-gray-600 text-lg font-medium">{item.info}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
