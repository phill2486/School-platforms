/**
 * Primary Theme 2 - Contact Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives normalized school data from parent.
 * Uses school object passed from parent (no database queries needed).
 * Renders contact section with school information.
 */
export default function ContactSection({ school }: { school: any }) {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full font-semibold mb-4">
            Contact
          </span>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Get In Touch
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-green-50 to-teal-50 p-8 rounded-2xl text-center shadow-lg">
            <div 
              className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg"
              style={{ backgroundColor: school.primaryColor }}
            >
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Email</h3>
            <p className="text-gray-600">{school.contact.email}</p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-teal-50 p-8 rounded-2xl text-center shadow-lg">
            <div 
              className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg"
              style={{ backgroundColor: school.primaryColor }}
            >
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Phone</h3>
            <p className="text-gray-600">{school.contact.phone}</p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-teal-50 p-8 rounded-2xl text-center shadow-lg">
            <div 
              className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg"
              style={{ backgroundColor: school.primaryColor }}
            >
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Address</h3>
            <p className="text-gray-600">{school.contact.address}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
