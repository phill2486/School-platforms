import { getGalleryData, normalizeGalleryData, normalizeSchoolData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 4 - Gallery Section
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
    <section id="gallery" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-red-50 to-orange-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-6 py-3 bg-pink-100 text-pink-700 rounded-full font-black mb-6 text-lg">
            Our Gallery
          </div>
          <h2 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600 mb-8">
            Happy Moments! 📸
          </h2>
          <div 
            className="w-32 h-2 mx-auto rounded-full"
            style={{ backgroundColor: normalized.primaryColor }}
          ></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {gallery.map((item: any, index: number) => (
            <div 
              key={index}
              className="group relative aspect-square bg-gradient-to-br from-orange-200 to-red-200 rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all transform hover:scale-110 hover:rotate-3"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-28 h-28 bg-white/80 rounded-full flex items-center justify-center text-6xl animate-bounce">
                  {["🎨", "📚", "🎵", "🎪", "🌈", "⭐", "🎈", "🌟"][index % 8]}
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <p className="text-white font-black text-lg">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
