/**
 * Secondary Theme 5 - Gallery Section Component
 * 
 * PHASE 2 REFACTOR: Database Integration
 * 
 * Uses getGalleryData and normalizeGalleryData for gallery data.
 * Supports both database and static data sources with normalization.
 */

import { getGalleryData, normalizeGalleryData } from "../../../../lib/db/fetch-school-data";

export default async function GallerySection({ school }: { school: any }) {
  // Fetch gallery from database with fallback to static data
  const galleryData = await getGalleryData(school.id);
  
  // Normalize gallery to handle both database and static formats
  const gallery = normalizeGalleryData(galleryData);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block px-5 py-2 bg-cyan-100 text-cyan-700 rounded-full font-bold mb-4">
            Gallery
          </div>
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
              Campus Life
            </span>
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {gallery.map((item, index) => (
            <div 
              key={index}
              className="group relative aspect-square bg-white/70 backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div 
                  className={`w-28 h-28 rounded-full flex items-center justify-center shadow-xl bg-gradient-to-br ${
                    index % 4 === 0 ? 'from-blue-400 to-cyan-400' :
                    index % 4 === 1 ? 'from-indigo-400 to-purple-400' :
                    index % 4 === 2 ? 'from-purple-400 to-pink-400' :
                    'from-pink-400 to-rose-400'
                  }`}
                >
                  <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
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
