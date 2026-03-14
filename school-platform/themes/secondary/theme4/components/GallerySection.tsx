/**
 * Secondary Theme 4 - Gallery Section Component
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
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-6xl font-black text-gray-900 mb-6">
            Campus Gallery
          </h2>
          <div className="flex justify-center space-x-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: school.primaryColor || school.primary_color }}></div>
            <div className="w-3 h-3 bg-slate-400 rounded-full"></div>
            <div className="w-3 h-3 bg-slate-300 rounded-full"></div>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {gallery.map((item, index) => (
            <div 
              key={index}
              className="group relative aspect-square rounded-[2rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all"
              style={{
                background: index % 3 === 0 ? `linear-gradient(135deg, ${school.primaryColor || school.primary_color} 0%, ${school.secondaryColor || school.secondary_color} 100%)` :
                           index % 3 === 1 ? 'linear-gradient(135deg, #64748b 0%, #475569 100%)' :
                           'linear-gradient(135deg, #94a3b8 0%, #64748b 100%)'
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-24 h-24 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-end p-6">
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
