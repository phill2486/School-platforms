import { getGalleryData, normalizeGalleryData, normalizeSchoolData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 3 - Gallery Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Fetches gallery from database with fallback to static data.
 * Normalizes gallery data to handle both formats.
 * Renders gallery in a grid layout with hover effects.
 */
export default async function GallerySection({ school }: { school: any }) {
  // Normalize school data to ensure both formats available
  const normalized = normalizeSchoolData(school);
  
  // Fetch gallery from database with fallback to static data
  const galleryData = await getGalleryData(normalized.id);
  
  // Normalize gallery to handle both database and static formats
  const gallery = normalizeGalleryData(galleryData);
  return (
    <section id="gallery" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block px-5 py-2 bg-purple-100 text-purple-700 rounded-full font-bold mb-4">
            Our Gallery
          </div>
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Precious Moments 📸
          </h2>
          <div 
            className="w-24 h-1 mx-auto rounded-full"
            style={{ backgroundColor: normalized.primaryColor }}
          ></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {gallery.map((item: any, index: number) => (
            <div 
              key={index}
              className="group relative aspect-square bg-gradient-to-br from-purple-200 to-pink-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-6xl">
                  {["🎨", "📚", "🎵", "🎪", "🌈", "⭐", "🎈", "🌟"][index % 8]}
                </span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <p className="text-white font-bold">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
