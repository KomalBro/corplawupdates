/**
 * ImgBB API integration for image and PDF uploads
 */

const IMGBB_API_KEY = process.env.NEXT_PUBLIC_IMGBB_API_KEY || '';
const IMGBB_UPLOAD_URL = 'https://api.imgbb.com/1/upload';

export interface ImgBBUploadResponse {
  data: {
    id: string;
    title: string;
    url_viewer: string;
    url: string;
    display_url: string;
    size: number;
    time: number;
    expiration: number;
  };
  success: boolean;
  status: number;
}

/**
 * Upload image or PDF to ImgBB
 */
export async function uploadToImgBB(
  file: File,
  expiration?: number // Expiration in seconds (optional, max 15552000 = 180 days)
): Promise<string> {
  if (!IMGBB_API_KEY) {
    throw new Error('ImgBB API key is not configured. Please add NEXT_PUBLIC_IMGBB_API_KEY to your .env.local file');
  }

  // Validate file type
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'application/pdf'];
  if (!validTypes.includes(file.type)) {
    throw new Error('File must be an image (JPEG, PNG, GIF, WebP) or PDF');
  }

  // Validate file size (max 32MB for ImgBB free tier)
  const maxSize = 32 * 1024 * 1024; // 32MB
  if (file.size > maxSize) {
    throw new Error('File size must be less than 32MB');
  }

  try {
    // Convert file to base64
    const base64 = await fileToBase64(file);

    // Prepare form data
    const formData = new FormData();
    formData.append('key', IMGBB_API_KEY);
    formData.append('image', base64);
    if (expiration) {
      formData.append('expiration', expiration.toString());
    }

    // Upload to ImgBB
    const response = await fetch(IMGBB_UPLOAD_URL, {
      method: 'POST',
      body: formData
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error?.message || `Upload failed: ${response.statusText}`);
    }

    const data: ImgBBUploadResponse = await response.json();

    if (!data.success) {
      throw new Error('Upload failed: ' + (data.data?.title || 'Unknown error'));
    }

    return data.data.url; // Direct URL to the image/PDF
  } catch (error: any) {
    console.error('ImgBB upload error:', error);
    throw new Error(error.message || 'Failed to upload to ImgBB');
  }
}

/**
 * Convert file to base64 string
 */
function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      // Remove data URL prefix (data:image/png;base64,)
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

/**
 * Extract YouTube video ID from URL
 */
export function extractYouTubeId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    /youtube\.com\/watch\?.*v=([^&\n?#]+)/
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1]) {
      return match[1];
    }
  }

  return null;
}

/**
 * Validate YouTube URL
 */
export function isValidYouTubeUrl(url: string): boolean {
  return extractYouTubeId(url) !== null;
}

/**
 * Get YouTube embed URL from video ID or URL
 */
export function getYouTubeEmbedUrl(videoIdOrUrl: string): string {
  const videoId = extractYouTubeId(videoIdOrUrl) || videoIdOrUrl;
  return `https://www.youtube.com/embed/${videoId}`;
}

/**
 * Get YouTube thumbnail URL
 */
export function getYouTubeThumbnail(videoIdOrUrl: string, quality: 'default' | 'mqdefault' | 'hqdefault' | 'sddefault' | 'maxresdefault' = 'hqdefault'): string {
  const videoId = extractYouTubeId(videoIdOrUrl) || videoIdOrUrl;
  return `https://img.youtube.com/vi/${videoId}/${quality}.jpg`;
}
