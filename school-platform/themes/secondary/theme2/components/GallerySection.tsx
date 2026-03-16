import type { School } from "@/lib/db/validation";

interface GalleryItem {
  url: string;
  caption: string;
}

interface GallerySectionProps {
  school: School;
  gallery: GalleryItem[];
}

export default function GallerySection({ school, gallery }: GallerySectionProps) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-semibold mb-4">
            Gallery
          </span>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Campus Life
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {gallery.map((item: GalleryItem, index: number) => (
            <div 
              key={index}
              className="group relative aspect-square bg-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all"
            >
              <div 
                className="absolute inset-0 flex items-center justify-center"
                style={{ backgroundColor: school.primary_color }}
              >
                <svg className="w-20 h-20 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-white font-semibold">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
