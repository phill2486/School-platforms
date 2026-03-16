/**
 * Gallery Manager Component
 * 
 * Handles gallery image management with upload, delete, and reorder
 */

"use client";

import { useState, useRef } from "react";
import { Gallery } from "@/lib/db/validation";

interface GalleryManagerProps {
  gallery: Gallery | null;
  schoolId: string;
}

export default function GalleryManager({ gallery, schoolId }: GalleryManagerProps) {
  const [images, setImages] = useState<string[]>(gallery?.images || []);
  const [captions, setCaptions] = useState<string[]>(gallery?.captions || []);
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    setMessage("");

    try {
      const uploadPromises = Array.from(files).map(async (file) => {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("folder", "gallery");

        const response = await fetch("/api/admin/upload", {
          method: "POST",
          body: formData,
        });

        if (!response.ok) {
          throw new Error("Upload failed");
        }

        const result = await response.json();
        return result.file.secure_url;
      });

      const uploadedUrls = await Promise.all(uploadPromises);
      
      // Add new images
      const newImages = [...images, ...uploadedUrls];
      const newCaptions = [...captions, ...uploadedUrls.map(() => "")];
      
      setImages(newImages);
      setCaptions(newCaptions);
      
      // Save to database
      await saveGallery(newImages, newCaptions);
      
      setMessage("Images uploaded successfully!");
      setTimeout(() => setMessage(""), 3000);
      
    } catch (error) {
      setMessage("Failed to upload images");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };
  const saveGallery = async (newImages: string[], newCaptions: string[]) => {
    try {
      const url = gallery ? `/api/admin/gallery/${gallery.id}` : "/api/admin/gallery";
      const method = gallery ? "PUT" : "POST";
      
      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          school_id: schoolId,
          title: "School Gallery",
          images: newImages,
          captions: newCaptions,
          order: 1,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to save gallery");
      }
    } catch (error) {
      console.error("Save gallery error:", error);
      throw error;
    }
  };

  const handleDeleteImage = async (index: number) => {
    if (!confirm("Are you sure you want to delete this image?")) return;

    const newImages = images.filter((_, i) => i !== index);
    const newCaptions = captions.filter((_, i) => i !== index);
    
    setImages(newImages);
    setCaptions(newCaptions);
    
    try {
      await saveGallery(newImages, newCaptions);
      setMessage("Image deleted successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      setMessage("Failed to delete image");
    }
  };

  const handleCaptionChange = async (index: number, caption: string) => {
    const newCaptions = [...captions];
    newCaptions[index] = caption;
    setCaptions(newCaptions);
    
    try {
      await saveGallery(images, newCaptions);
    } catch (error) {
      console.error("Failed to update caption:", error);
    }
  };
  return (
    <div className="space-y-6">
      {message && (
        <div className={`p-4 rounded-md ${
          message.includes("successfully") 
            ? "bg-green-50 text-green-800" 
            : "bg-red-50 text-red-800"
        }`}>
          {message}
        </div>
      )}

      {/* Upload Section */}
      <div className="bg-white shadow rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Upload Images</h3>
        <div className="flex items-center space-x-4">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-4 py-2 rounded-lg font-medium"
          >
            {isUploading ? "Uploading..." : "Choose Images"}
          </button>
          <span className="text-sm text-gray-500">
            Select multiple images to upload
          </span>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">
            Gallery Images ({images.length})
          </h3>
        </div>
        
        {images.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            <p>No images uploaded yet. Upload some images to get started.</p>
          </div>
        ) : (
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                <div className="aspect-w-16 aspect-h-9">
                  <img
                    src={image}
                    alt={captions[index] || `Gallery image ${index + 1}`}
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="p-4 space-y-3">
                  <input
                    type="text"
                    placeholder="Add caption..."
                    value={captions[index] || ""}
                    onChange={(e) => handleCaptionChange(index, e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    onClick={() => handleDeleteImage(index)}
                    className="w-full bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Delete Image
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
