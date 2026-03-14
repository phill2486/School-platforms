import { getGalleryData, normalizeGalleryData, normalizeSchoolData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 5 - Gallery Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Fetches gallery from database with fallback to static data.
 * Normalizes gallery data to handle both formats.
 * Renders gallery in a grid layout with theme-specific styling.
 */
export default async function GallerySection({ school }: { school: any }) {
  // Normalize school data to ensure both formats available
  const normalized = normalizeSchoolData(school);
  
  // Fetch gallery from database with fallback to static data
  const galleryData = await getGalleryData(normalized.id);
  
  // Normalize gallery to handle both database and static formats
  const gallery = normalizeGalleryData(galleryData);
  return (
    <section id="gallery" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block px-5 py-2 bg-pink-100 text-pink-700 rounded-full font-bold mb-4">
            Our Gallery
          </div>
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            <span className="bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent">
              Precious Moments 📸
            </span>
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {gallery.map((item: any, index: number) => (
            <div 
              key={index}
              className="group relative aspect-square bg-white/60 backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div 
                  className={`w-28 h-28 rounded-full flex items-center justify-center text-5xl shadow-xl bg-gradient-to-br ${
                    index % 4 === 0 ? 'from-blue-400 to-cyan-400' :
                    index % 4 === 1 ? 'from-purple-400 to-pink-400' :
                    index % 4 === 2 ? 'from-yellow-400 to-orange-400' :
                    'from-green-400 to-emerald-400'
                  }`}
                >
                  {["🎨", "📚", "🎵", "🎪", "🌈", "⭐"][index % 6]}
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <p className="text-white font-bold text-lg">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
