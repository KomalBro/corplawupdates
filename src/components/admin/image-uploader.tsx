'use client';

import { useState, useRef } from 'react';
import { uploadImage, uploadPDF } from '@/lib/image-upload';
import toast from 'react-hot-toast';

interface ImageUploaderProps {
  value?: string;
  onChange: (url: string) => void;
  folder?: 'posts' | 'blogs' | 'general';
  label?: string;
  className?: string;
  accept?: 'image' | 'pdf' | 'both';
}

export function ImageUploader({
  value,
  onChange,
  folder = 'general',
  label = 'Image',
  className = '',
  accept = 'image'
}: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(value || null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const getAcceptTypes = () => {
    if (accept === 'image') return 'image/*';
    if (accept === 'pdf') return 'application/pdf';
    return 'image/*,application/pdf';
  };

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (accept === 'image' && !file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }
    if (accept === 'pdf' && file.type !== 'application/pdf') {
      toast.error('Please select a PDF file');
      return;
    }

    // Show preview for images
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setPreview(null); // PDFs don't show preview
    }

    // Upload file
    setUploading(true);
    try {
      let url: string;
      if (file.type === 'application/pdf') {
        url = await uploadPDF(file);
        toast.success('PDF uploaded successfully');
      } else {
        url = await uploadImage(file, folder);
        toast.success('Image uploaded successfully');
      }
      onChange(url);
    } catch (error: any) {
      console.error('Upload error:', error);
      toast.error(error.message || 'Failed to upload file');
      setPreview(null);
    } finally {
      setUploading(false);
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleRemove = () => {
    setPreview(null);
    onChange('');
  };

  return (
    <div className={className}>
      <label className="block text-xs text-slate-600 mb-1">{label}</label>
      <div className="space-y-2">
        {preview ? (
          <div className="relative">
            <img
              src={preview}
              alt="Preview"
              className="w-full h-48 object-cover rounded border"
            />
            <button
              type="button"
              onClick={handleRemove}
              className="absolute top-2 right-2 px-2 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700"
            >
              Remove
            </button>
          </div>
        ) : (
          <div className="border-2 border-dashed border-slate-300 rounded p-4 text-center">
            <p className="text-sm text-slate-500 mb-2">No image selected</p>
            <input
              ref={fileInputRef}
              type="file"
              accept={getAcceptTypes()}
              onChange={handleFileSelect}
              disabled={uploading}
              className="hidden"
              id={`file-upload-${folder}-${accept}`}
            />
            <label
              htmlFor={`file-upload-${folder}-${accept}`}
              className={`inline-block px-4 py-2 text-sm rounded cursor-pointer transition-colors ${
                uploading
                  ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                  : 'bg-brand-600 text-white hover:bg-brand-700'
              }`}
            >
              {uploading ? 'Uploading...' : accept === 'pdf' ? 'Upload PDF' : accept === 'both' ? 'Upload Image/PDF' : 'Upload Image'}
            </label>
          </div>
        )}
        {value && !preview && (
          <div className="text-xs text-slate-500">
            Current: <a href={value} target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">{value.substring(0, 50)}...</a>
          </div>
        )}
      </div>
    </div>
  );
}
