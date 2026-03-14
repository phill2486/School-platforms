import { normalizeSchoolData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 1 - About Section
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
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Welcome to Our Nursery! 🌈
          </h2>
          <div 
            className="w-32 h-2 mx-auto rounded-full"
            style={{ backgroundColor: normalized.primaryColor }}
          ></div>
        </div>
        <p className="text-xl text-gray-700 leading-relaxed text-center max-w-4xl mx-auto mb-12">
          {normalized.about}
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-8 bg-gradient-to-br from-pink-100 to-pink-50 rounded-3xl shadow-lg">
            <div className="text-6xl mb-4">🎨</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Creative Play</h3>
            <p className="text-gray-600">Art, music, and imaginative activities</p>
          </div>
          <div className="text-center p-8 bg-gradient-to-br from-blue-100 to-blue-50 rounded-3xl shadow-lg">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Early Learning</h3>
            <p className="text-gray-600">Foundation skills for future success</p>
          </div>
          <div className="text-center p-8 bg-gradient-to-br from-green-100 to-green-50 rounded-3xl shadow-lg">
            <div className="text-6xl mb-4">❤️</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Loving Care</h3>
            <p className="text-gray-600">Safe and nurturing environment</p>
          </div>
        </div>
      </div>
    </section>
  );
}
