'use client';

import { useState } from 'react';
import { isValidYouTubeUrl, getYouTubeEmbedUrl, getYouTubeThumbnail, extractYouTubeId } from '@/lib/imgbb-upload';
import toast from 'react-hot-toast';

interface YouTubeInputProps {
  value?: string;
  onChange: (url: string) => void;
  label?: string;
  className?: string;
}

export function YouTubeInput({
  value,
  onChange,
  label = 'YouTube Video',
  className = ''
}: YouTubeInputProps) {
  const [inputValue, setInputValue] = useState(value || '');
  const [isValid, setIsValid] = useState<boolean | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value;
    setInputValue(url);
    
    if (url.trim() === '') {
      setIsValid(null);
      onChange('');
      return;
    }

    const valid = isValidYouTubeUrl(url);
    setIsValid(valid);
    
    if (valid) {
      onChange(url);
      toast.success('YouTube URL validated');
    } else if (url.length > 10) {
      toast.error('Invalid YouTube URL');
    }
  };

  const videoId = inputValue ? extractYouTubeId(inputValue) : null;
  const thumbnailUrl = videoId ? getYouTubeThumbnail(videoId) : null;

  return (
    <div className={className}>
      <label className="block text-xs text-slate-600 mb-1">{label}</label>
      <div className="space-y-2">
        <input
          type="text"
          value={inputValue}
          onChange={handleChange}
          placeholder="https://www.youtube.com/watch?v=..."
          className={`w-full border rounded px-3 py-2 ${
            isValid === false ? 'border-red-300' : isValid === true ? 'border-green-300' : ''
          }`}
        />
        {isValid === false && inputValue.length > 10 && (
          <p className="text-xs text-red-600">Please enter a valid YouTube URL</p>
        )}
        {isValid === true && videoId && (
          <div className="border rounded p-3 bg-slate-50">
            <div className="flex items-start gap-3">
              {thumbnailUrl && (
                <img
                  src={thumbnailUrl}
                  alt="Video thumbnail"
                  className="w-32 h-20 object-cover rounded"
                />
              )}
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-800">YouTube Video</p>
                <p className="text-xs text-slate-500 mt-1">Video ID: {videoId}</p>
                <a
                  href={inputValue}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-brand-600 hover:underline mt-1 inline-block"
                >
                  Open on YouTube →
                </a>
              </div>
            </div>
          </div>
        )}
        <p className="text-xs text-slate-500">
          Supported formats: youtube.com/watch?v=..., youtu.be/..., youtube.com/embed/...
        </p>
      </div>
    </div>
  );
}
