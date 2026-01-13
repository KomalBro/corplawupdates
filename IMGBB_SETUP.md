# ImgBB API Setup

## Overview

This application uses **ImgBB** for image and PDF hosting. ImgBB provides a free API service similar to image hosting platforms.

## Features

- ✅ **Image Upload**: JPEG, PNG, GIF, WebP
- ✅ **PDF Upload**: PDF documents
- ✅ **YouTube Integration**: Video embeds
- ✅ **Free Tier**: 32MB file size limit

## API Key Configuration

Your ImgBB API key has been added to `.env.local`:

```
NEXT_PUBLIC_IMGBB_API_KEY=5a9a4df0c64cde49735902ccdc60b7af
```

## How It Works

### Image Upload
1. When you upload an image in the admin panel, it's sent to ImgBB
2. ImgBB returns a direct URL to the hosted image
3. The URL is saved with your blog/post

### PDF Upload
1. PDFs are uploaded to ImgBB (same API)
2. ImgBB hosts the PDF and returns a direct download URL
3. Users can download/view PDFs directly

### YouTube Videos
1. Enter YouTube URL in the blog form
2. System validates and extracts video ID
3. Video is embedded using YouTube's embed API

## ImgBB Free Tier Limits

- **File Size**: Max 32MB per file
- **File Types**: Images (JPEG, PNG, GIF, WebP) and PDFs
- **Storage**: Permanent (no expiration unless specified)
- **Bandwidth**: Unlimited

## Alternative PDF Hosting Services

If you need a dedicated PDF hosting service, here are some free alternatives:

### 1. **Cloudinary** (Recommended)
- Free tier: 25GB storage, 25GB bandwidth/month
- Supports images, videos, and PDFs
- API: https://cloudinary.com
- **API Key**: Get from Cloudinary dashboard

### 2. **Uploadcare**
- Free tier: 1GB storage, 1GB bandwidth/month
- Supports multiple file types including PDFs
- API: https://uploadcare.com
- **API Key**: Get from Uploadcare dashboard

### 3. **PDFTron**
- Free tier available for PDF hosting
- Specialized for PDF documents
- API: https://www.pdftron.com

### 4. **Continue with ImgBB** (Current Setup)
- Already configured and working
- Supports PDFs natively
- No additional setup needed

## Current Implementation

The application currently uses **ImgBB for both images and PDFs**. This is the simplest solution as:
- ✅ One API key for everything
- ✅ Free tier is generous
- ✅ Easy to use
- ✅ No additional services needed

## Usage in Admin Panel

### Upload Images
1. Go to `/admin/blogs` or `/admin/posts`
2. Click "Upload Image" in the image uploader
3. Select an image file
4. Image uploads automatically to ImgBB

### Upload PDFs
1. Go to `/admin/blogs`
2. Scroll to "PDF Document" section
3. Click "Upload PDF"
4. PDF uploads to ImgBB and URL is saved

### Add YouTube Videos
1. Go to `/admin/blogs`
2. Find "YouTube Video" section
3. Paste YouTube URL (any format)
4. System validates and saves the URL

## Restart Required

After adding the API key, restart your development server:

```bash
npm run dev
```

The ImgBB integration is now ready to use!
