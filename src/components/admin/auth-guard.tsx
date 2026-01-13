'use client';

import { ReactNode, useEffect, useState } from 'react';
import { getFirebaseAuth, onAuthStateChanged, type User } from '@/lib/firebase/client';
import { checkIsAdmin } from '@/lib/auth';
import { useRouter } from 'next/navigation';

interface AuthGuardProps {
  children: ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const auth = getFirebaseAuth();
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (!u) {
        setLoading(false);
        setIsAuthorized(false);
        router.replace('/admin/login');
        return;
      }
      
      // Check if user is admin via Firestore
      const adminStatus = await checkIsAdmin(u);
      setIsAuthorized(adminStatus);
      setLoading(false);
      
      if (!adminStatus) {
        router.replace('/admin/login');
      }
    });
    return () => unsub();
  }, [router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-slate-600">
        Checking access...
      </div>
    );
  }

  if (!user || !isAuthorized) {
    return null;
  }

  return <>{children}</>;
}

