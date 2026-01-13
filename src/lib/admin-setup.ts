import { getFirestoreDb } from './firebase/client';
import { collection, query, where, getDocs, doc, setDoc } from 'firebase/firestore';
import { UserDoc } from '@/types/content';

/**
 * Check if any admin user exists in Firestore
 */
export async function hasAnyAdmin(): Promise<boolean> {
  try {
    const db = getFirestoreDb();
    if (!db) {
      console.warn('Firestore not initialized, assuming no admin exists');
      return false;
    }
    const usersRef = collection(db, 'users');
    const adminQuery = query(usersRef, where('role', '==', 'admin'));
    const snapshot = await getDocs(adminQuery);
    return !snapshot.empty;
  } catch (error) {
    console.error('Error checking for admin:', error);
    // If there's an error (e.g., Firestore not initialized), assume no admin exists
    return false;
  }
}

/**
 * Create an admin user document in Firestore
 */
export async function createAdminUser(uid: string, email: string): Promise<void> {
  try {
    const db = getFirestoreDb();
    if (!db) {
      throw new Error('Firestore database is not initialized');
    }
    const usersRef = collection(db, 'users');
    const userDoc: UserDoc = {
      uid,
      email,
      role: 'admin'
    };
    await setDoc(doc(usersRef, uid), userDoc);
  } catch (error: any) {
    console.error('Error creating admin user:', error);
    console.error('Error details:', {
      code: error?.code,
      message: error?.message
    });
    throw error;
  }
}
