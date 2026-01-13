import { uploadToImgBB } from './imgbb-upload';

/**
 * Upload image to ImgBB
 */
export async function uploadImage(
  file: File,
  folder: 'posts' | 'blogs' | 'general' = 'general'
): Promise<string> {
  try {
    // Use ImgBB for image uploads
    return await uploadToImgBB(file);
  } catch (error: any) {
    console.error('Image upload error:', error);
    throw new Error(error.message || 'Failed to upload image');
  }
}

/**
 * Upload PDF to ImgBB
 */
export async function uploadPDF(file: File): Promise<string> {
  try {
    if (file.type !== 'application/pdf') {
      throw new Error('File must be a PDF');
    }
    return await uploadToImgBB(file);
  } catch (error: any) {
    console.error('PDF upload error:', error);
    throw new Error(error.message || 'Failed to upload PDF');
  }
}

/**
 * Extract image from file input and return preview URL
 */
export function getImagePreview(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        resolve(e.target.result as string);
      } else {
        reject(new Error('Failed to read file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}
