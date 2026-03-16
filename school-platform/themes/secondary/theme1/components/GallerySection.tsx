import type { School, Gallery } from "@/lib/db/validation";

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
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Campus Gallery</h2>
          <div 
            className="w-24 h-1 mx-auto rounded-full"
            style={{ backgroundColor: school.primary_color }}
          ></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {gallery.map((item: GalleryItem, index: number) => (
            <div 
              key={index}
              className="group relative aspect-[4/3] bg-gray-200 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all"
            >
              {/* Show image if signed URL exists, else fallback icon */}
              {item.url ? (
                <img
                  src={item.url}
                  alt={item.caption || "Gallery image"}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center">
                  <svg className="w-20 h-20 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              )}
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
