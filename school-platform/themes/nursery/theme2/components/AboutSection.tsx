/**
 * Nursery Theme 2 - About Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives normalized school data from parent.
 * Uses school object passed from parent (no database queries needed).
 * Renders about section with school information.
 */
export default function AboutSection({ school }: { school: any }) {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-6 py-2 bg-green-100 text-green-700 rounded-full font-bold mb-4 text-lg">
            About Us
          </span>
          <h2 className="text-5xl font-black text-gray-900 mb-6">
            Growing Together 🌈
          </h2>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-[3rem] p-12 shadow-xl mb-12">
          <p className="text-2xl text-gray-700 leading-relaxed text-center">
            {school.about}
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-pink-100 p-10 rounded-[2rem] text-center transform hover:rotate-3 transition-transform">
            <div className="text-7xl mb-4">🎨</div>
            <h3 className="text-2xl font-black text-gray-900 mb-2">Creative Fun</h3>
            <p className="text-gray-700">Express and explore</p>
          </div>
          <div className="bg-blue-100 p-10 rounded-[2rem] text-center transform hover:-rotate-3 transition-transform">
            <div className="text-7xl mb-4">🎵</div>
            <h3 className="text-2xl font-black text-gray-900 mb-2">Music & Play</h3>
            <p className="text-gray-700">Rhythm and movement</p>
          </div>
          <div className="bg-yellow-100 p-10 rounded-[2rem] text-center transform hover:rotate-3 transition-transform">
            <div className="text-7xl mb-4">🌟</div>
            <h3 className="text-2xl font-black text-gray-900 mb-2">Safe Space</h3>
            <p className="text-gray-700">Nurturing environment</p>
          </div>
        </div>
      </div>
    </section>
  );
}
