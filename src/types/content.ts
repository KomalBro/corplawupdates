export type UserRole = 'admin' | 'editor';

export interface UserDoc {
  uid: string;
  role: UserRole;
  email: string;
}

export interface SeoFields {
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
}

export type PostStatus = 'draft' | 'published';

export interface PostDoc {
  id: string;
  title: string;
  slug: string;
  content: string;
  category:
    | 'company-formation'
    | 'roc-compliances'
    | 'annual-filings'
    | 'amendments'
    | 'case-laws';
  tags: string[];
  status: PostStatus;
  createdAt: string;
  updatedAt: string;
  scheduledFor?: string | null;
  seo?: SeoFields;
  heroImageUrl?: string;
  readTimeMinutes?: number;
}

export interface McaUpdateDoc {
  id: string;
  title: string;
  authority: string;
  notification_no?: string;
  date: string;
  summary: string;
  fullText?: string;
  pdf_url?: string;
  tags: string[];
  createdAt: string;
  pinned?: boolean;
}

export interface ComplianceDoc {
  id: string;
  title: string;
  due_date: string;
  entity_type: string;
  section?: string;
  recurrence?: 'monthly' | 'yearly' | 'one-time';
}

export interface BlogDoc {
  id: string;
  title: string;
  slug: string;
  content: string; // HTML content
  excerpt?: string;
  author?: string;
  tags: string[];
  status: PostStatus;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
  seo?: SeoFields;
  featuredImageUrl?: string;
  videoUrl?: string; // YouTube URL
  pdfUrl?: string; // PDF URL (hosted on ImgBB)
  readTimeMinutes?: number;
  htmlSource?: string; // Original HTML if imported
}

