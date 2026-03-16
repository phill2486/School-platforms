/**
 * File Storage System using Cloudinary
 * 
 * Handles secure file uploads with school isolation
 */

import { v2 as cloudinary } from 'cloudinary';

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export interface UploadResult {
  public_id: string;
  secure_url: string;
  width?: number;
  height?: number;
  format: string;
  resource_type: string;
}

/**
 * Upload file to Cloudinary with school isolation
 */
export async function uploadFile(
  file: File,
  schoolId: string,
  folder: 'logos' | 'heroes' | 'gallery' | 'events' | 'documents' = 'gallery'
): Promise<UploadResult> {
  try {
    // Convert file to base64
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const base64 = buffer.toString('base64');
    const dataURI = `data:${file.type};base64,${base64}`;

    // Upload with school-specific folder structure
    const result = await cloudinary.uploader.upload(dataURI, {
      folder: `school-platform/${schoolId}/${folder}`,
      resource_type: 'auto',
      transformation: folder === 'gallery' ? [
        { width: 1200, height: 800, crop: 'limit', quality: 'auto' }
      ] : undefined,
    });

    return {
      public_id: result.public_id,
      secure_url: result.secure_url,
      width: result.width,
      height: result.height,
      format: result.format,
      resource_type: result.resource_type,
    };
  } catch (error) {
    console.error('Upload error:', error);
    throw new Error('Failed to upload file');
  }
}

/**
 * Delete file from Cloudinary
 */
export async function deleteFile(publicId: string): Promise<void> {
  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (error) {
    console.error('Delete error:', error);
    throw new Error('Failed to delete file');
  }
}

/**
 * Validate file type and size
 */
export function validateFile(file: File, type: 'image' | 'document' = 'image'): string | null {
  const maxSize = type === 'image' ? 5 * 1024 * 1024 : 10 * 1024 * 1024; // 5MB for images, 10MB for docs
  
  if (file.size > maxSize) {
    return `File size must be less than ${maxSize / 1024 / 1024}MB`;
  }

  const allowedTypes = type === 'image' 
    ? ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
    : ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];

  if (!allowedTypes.includes(file.type)) {
    return `Invalid file type. Allowed: ${allowedTypes.join(', ')}`;
  }

  return null;
}