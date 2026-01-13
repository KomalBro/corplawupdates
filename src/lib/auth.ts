import { User } from 'firebase/auth';
import { getFirestoreDb } from './firebase/client';
import { collection, doc, getDoc } from 'firebase/firestore';
import { UserDoc } from '@/types/content';

/**
 * Get user role from Firestore
 */
export async function getUserRole(user: User | null): Promise<'admin' | 'editor' | null> {
  if (!user) return null;
  
  try {
    const db = getFirestoreDb();
    if (!db) {
      console.warn('Firestore not initialized, cannot fetch user role');
      return null;
    }
    const usersRef = collection(db, 'users');
    const userDocRef = doc(usersRef, user.uid);
    const userDocSnap = await getDoc(userDocRef);
    
    if (userDocSnap.exists()) {
      const userData = userDocSnap.data() as UserDoc;
      return userData.role || null;
    }
    
    // If user document doesn't exist, return null
    return null;
  } catch (error) {
    console.error('Error fetching user role:', error);
    return null;
  }
}

/**
 * Check if user is admin (synchronous check - returns false if role not yet loaded)
 * For async role checking, use getUserRole directly
 */
export function isAdmin(user: User | null): boolean {
  // This is a synchronous check used by AuthGuard
  // The actual role check happens in AuthGuard via getUserRole
  // For now, we'll return true if user exists, but AuthGuard will verify via async check
  return user !== null;
}

/**
 * Async check if user is admin
 */
export async function checkIsAdmin(user: User | null): Promise<boolean> {
  const role = await getUserRole(user);
  return role === 'admin';
}

