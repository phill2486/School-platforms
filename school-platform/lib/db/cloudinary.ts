// Cloudinary utility for signed URLs and file deletion
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export function getSignedUrl(publicId: string) {
  return cloudinary.url(publicId, {
    secure: true,
    sign_url: true,
    type: 'authenticated',
    // Optionally set expiration
    // expires_at: Math.floor(Date.now() / 1000) + 3600
  });
}

export async function deleteCloudinaryFile(publicId: string) {
  return cloudinary.uploader.destroy(publicId, { resource_type: 'image' });
}
