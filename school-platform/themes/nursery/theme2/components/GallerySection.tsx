import { getGalleryData, normalizeGalleryData } from "@/lib/db/fetch-school-data";

/**
 * Nursery Theme 2 - Gallery Section
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Fetches gallery from database with fallback to static data.
 * Normalizes gallery data to handle both formats.
 * Renders gallery in a grid layout with emoji placeholders.
 */
export default async function GallerySection({ school }: { school: any }) {
  // Fetch gallery from database with fallback to static data
  const galleryData = await getGalleryData(school.id);
  
  // Normalize gallery to handle both database and static formats
  const gallery = normalizeGalleryData(galleryData);

  if (!gallery || gallery.length === 0) {
    return null;
  }

  return (
    <section id="gallery" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-6 py-2 bg-yellow-100 text-yellow-700 rounded-full font-bold mb-4 text-lg">
            Gallery
          </span>
          <h2 className="text-5xl font-black text-gray-900 mb-6">
            Happy Memories 📸
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {gallery.map((item: any, index: number) => (
            <div 
              key={index}
              className={`group relative aspect-square rounded-[2rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all ${
                index % 3 === 0 ? 'bg-gradient-to-br from-pink-300 to-rose-300' :
                index % 3 === 1 ? 'bg-gradient-to-br from-blue-300 to-cyan-300' :
                'bg-gradient-to-br from-yellow-300 to-orange-300'
              }`}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-7xl">
                  {["🎨", "📚", "🎵", "🎪", "🌈", "⭐"][index % 6]}
                </span>
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-end p-6">
                <p className="text-white font-black text-xl opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
