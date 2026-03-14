/**
 * Gallery Management Page
 * 
 * Allows admins to manage school gallery images.
 * Provides interface for uploading, organizing, and editing gallery content.
 */

import { redirect } from "next/navigation";
import Link from "next/link";
import { requirePermission } from "@/lib/auth/rbac";
import { GalleryRepository, SchoolRepository } from "@/lib/db/repositories";

export default async function GalleryPage() {
  // Require permission to manage gallery
  let user;
  try {
    user = await requirePermission("MANAGE_GALLERY");
  } catch (error) {
    redirect("/admin/login");
  }

  // Get school and gallery data
  let school = null;
  let gallery = null;

  try {
    school = await SchoolRepository.getById(user.school_id);
    gallery = await GalleryRepository.getBySchoolId(user.school_id);
  } catch (error) {
    console.error("Error loading gallery:", error);
  }

  if (!school) {
    redirect("/admin/login?error=no_school");
  }

  // Parse gallery images if they exist
  let images: Array<{ url: string; caption: string }> = [];
  if (gallery && gallery.images && gallery.captions) {
    const imageUrls = Array.isArray(gallery.images) ? gallery.images : JSON.parse(gallery.images);
    const imageCaptions = Array.isArray(gallery.captions) ? gallery.captions : JSON.parse(gallery.captions);
    
    images = imageUrls.map((url: string, index: number) => ({
      url,
      caption: imageCaptions[index] || ""
    }));
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gallery</h1>
          <p className="text-gray-600 mt-1">
            Manage photo gallery for {school.name}
          </p>
        </div>
        
        <Link
          href="/admin/gallery/upload"
          className="inline-flex items-center px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Upload Images
        </Link>
      </div>

      {/* Gallery Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="text-2xl mr-3">🖼️</div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{images.length}</p>
              <p className="text-sm text-gray-600">Total Images</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="text-2xl mr-3">📝</div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {images.filter(img => img.caption).length}
              </p>
              <p className="text-sm text-gray-600">With Captions</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="text-2xl mr-3">📊</div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {gallery ? gallery.order : 0}
              </p>
              <p className="text-sm text-gray-600">Display Order</p>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Images */}
      {images.length > 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Gallery Images ({images.length})
            </h2>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              Reorder Images
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {images.map((image, index) => (
              <div key={index} className="group relative">
                <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                  <img
                    src={image.url}
                    alt={image.caption || `Gallery image ${index + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Crect width='200' height='200' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='0.3em' fill='%236b7280'%3EImage not found%3C/text%3E%3C/svg%3E";
                    }}
                  />
                </div>
                
                {image.caption && (
                  <div className="mt-2">
                    <p className="text-sm text-gray-600 line-clamp-2">{image.caption}</p>
                  </div>
                )}
                
                {/* Image Actions */}
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex space-x-1">
                    <button className="p-1.5 bg-white rounded-lg shadow-sm hover:bg-gray-50 transition-colors">
                      <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button className="p-1.5 bg-white rounded-lg shadow-sm hover:bg-red-50 text-red-600 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        // Empty State
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <div className="text-6xl mb-4">🖼️</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Images Yet</h3>
          <p className="text-gray-600 mb-6">
            Start building your school's photo gallery by uploading your first images.
          </p>
          <Link
            href="/admin/gallery/upload"
            className="inline-flex items-center px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Upload First Images
          </Link>
        </div>
      )}

      {/* Gallery Settings */}
      {gallery && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Gallery Settings</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Gallery Title
              </label>
              <p className="text-gray-900">{gallery.title}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Last Updated
              </label>
              <p className="text-gray-600">
                {gallery.updated_at 
                  ? new Date(gallery.updated_at).toLocaleDateString()
                  : "Never"
                }
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}