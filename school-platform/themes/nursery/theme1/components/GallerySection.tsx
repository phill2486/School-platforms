import { normalizeSchoolData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 1 - Gallery Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Receives normalized school data from parent.
 * Normalizes again to ensure both field formats are available.
 * Renders gallery section with theme-specific styling.
 */
export default function GallerySection({ school }: { school: any }) {
  // Normalize school data to ensure both formats available
  const normalized = normalizeSchoolData(school);
  
  return (
    <section id="gallery" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Our Happy Moments 📸
          </h2>
          <div 
            className="w-32 h-2 mx-auto rounded-full"
            style={{ backgroundColor: normalized.primaryColor }}
          ></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {(normalized.gallery || []).map((item: any, index: number) => (
            <div 
              key={index}
              className="group relative aspect-square bg-gradient-to-br from-purple-200 to-pink-200 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div 
                  className="w-24 h-24 rounded-full flex items-center justify-center text-white text-4xl"
                  style={{ backgroundColor: normalized.primaryColor }}
                >
                  {["🎨", "📚", "🎵", "🎪", "🌈", "⭐"][index % 6]}
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white font-bold text-lg">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
