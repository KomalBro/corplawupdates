import { getFirestoreDb } from './firebase/client';
import { collection, getDocs, doc, setDoc, deleteDoc, query, where, orderBy, getDoc } from 'firebase/firestore';
import { BlogDoc } from '@/types/content';

/**
 * Save blog to Firestore
 */
/**
 * Remove undefined values from an object (Firestore doesn't allow undefined)
 */
function removeUndefinedFields<T extends Record<string, any>>(obj: T): Partial<T> {
  const cleaned: any = {};
  for (const [key, value] of Object.entries(obj)) {
    if (value !== undefined) {
      cleaned[key] = value;
    }
  }
  return cleaned;
}

export async function saveBlogToFirestore(blog: BlogDoc): Promise<void> {
  let db: any;
  try {
    db = getFirestoreDb();
    
    // Validate that db is a Firestore instance
    if (!db || typeof db !== 'object') {
      throw new Error(`Firestore database is not initialized. db type: ${typeof db}, value: ${db}`);
    }
    
    const blogsRef = collection(db, 'blogs');
    if (!blogsRef) {
      throw new Error('Failed to get blogs collection reference');
    }
    
    // Remove undefined fields before saving (Firestore doesn't allow undefined)
    const cleanedBlog = removeUndefinedFields(blog);
    
    await setDoc(doc(blogsRef, blog.id), cleanedBlog);
    console.log('Blog saved successfully:', blog.id);
  } catch (error: any) {
    console.error('Error saving blog:', error);
    console.error('Error details:', {
      code: error?.code,
      message: error?.message,
      stack: error?.stack,
      dbType: typeof db,
      dbValue: db
    });
    throw error;
  }
}

/**
 * Get all published blogs from Firestore
 */
export async function getPublishedBlogs(): Promise<BlogDoc[]> {
  try {
    const db = getFirestoreDb();
    const blogsRef = collection(db, 'blogs');
    const q = query(
      blogsRef,
      where('status', '==', 'published'),
      orderBy('createdAt', 'desc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data()
    })) as BlogDoc[];
  } catch (error) {
    console.error('Error fetching blogs:', error);
    return [];
  }
}

/**
 * Get blog by slug from Firestore
 */
export async function getBlogBySlug(slug: string): Promise<BlogDoc | null> {
  try {
    const db = getFirestoreDb();
    const blogsRef = collection(db, 'blogs');
    const q = query(blogsRef, where('slug', '==', slug), where('status', '==', 'published'));
    const snapshot = await getDocs(q);
    
    if (snapshot.empty) return null;
    
    return {
      id: snapshot.docs[0].id,
      ...snapshot.docs[0].data()
    } as BlogDoc;
  } catch (error) {
    console.error('Error fetching blog by slug:', error);
    return null;
  }
}

/**
 * Get all blogs (for admin)
 */
export async function getAllBlogs(): Promise<BlogDoc[]> {
  try {
    const db = getFirestoreDb();
    if (!db) {
      throw new Error('Firestore database is not initialized. Check Firebase configuration.');
    }
    
    const blogsRef = collection(db, 'blogs');
    if (!blogsRef) {
      throw new Error('Failed to get blogs collection reference');
    }
    
    // Try with orderBy first, fallback to simple query if it fails (e.g., no index)
    let snapshot;
    try {
      const q = query(blogsRef, orderBy('createdAt', 'desc'));
      snapshot = await getDocs(q);
    } catch (orderByError: any) {
      // If orderBy fails (e.g., missing index), try without it
      if (orderByError?.code === 'failed-precondition' || orderByError?.message?.includes('index')) {
        console.warn('Firestore index missing for createdAt. Fetching without orderBy.');
        snapshot = await getDocs(blogsRef);
      } else {
        console.error('OrderBy error:', orderByError);
        throw orderByError;
      }
    }
    
    const blogs = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data()
    })) as BlogDoc[];
    
    // Sort manually if orderBy failed
    if (blogs.length > 0 && blogs[0].createdAt) {
      blogs.sort((a, b) => {
        const dateA = new Date(a.createdAt).getTime();
        const dateB = new Date(b.createdAt).getTime();
        return dateB - dateA; // Descending order
      });
    }
    
    return blogs;
  } catch (error: any) {
    console.error('Error fetching all blogs:', error);
    console.error('Error code:', error?.code);
    console.error('Error message:', error?.message);
    
    // Re-throw to let the caller handle it with better error messages
    throw error;
  }
}

/**
 * Delete blog from Firestore
 */
export async function deleteBlogFromFirestore(blogId: string): Promise<void> {
  try {
    const db = getFirestoreDb();
    if (!db) {
      throw new Error('Firestore database is not initialized');
    }
    const blogsRef = collection(db, 'blogs');
    await deleteDoc(doc(blogsRef, blogId));
  } catch (error: any) {
    console.error('Error deleting blog:', error);
    console.error('Error details:', {
      code: error?.code,
      message: error?.message
    });
    throw error;
  }
}
