'use client';

import { FormEvent, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getFirebaseAuth } from '@/lib/firebase/client';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import toast from 'react-hot-toast';
import { hasAnyAdmin, createAdminUser } from '@/lib/admin-setup';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [isFirstTime, setIsFirstTime] = useState<boolean | null>(null);

  useEffect(() => {
    // Check if this is the first-time setup
    const checkFirstTime = async () => {
      const hasAdmin = await hasAnyAdmin();
      setIsFirstTime(!hasAdmin);
    };
    checkFirstTime();
  }, []);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const auth = getFirebaseAuth();
      
      if (isFirstTime) {
        // First-time setup: create admin account
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await createAdminUser(userCredential.user.uid, email);
        toast.success('Admin account created successfully!');
        router.replace('/admin');
      } else {
        // Normal login: sign in with existing credentials
        await signInWithEmailAndPassword(auth, email, password);
        toast.success('Signed in');
        router.replace('/admin');
      }
    } catch (err: any) {
      console.error(err);
      const errorMessage = err?.code === 'auth/email-already-in-use' 
        ? 'This email is already registered. Please sign in instead.'
        : err?.code === 'auth/user-not-found' || err?.code === 'auth/wrong-password'
        ? 'Invalid email or password'
        : 'Sign-in failed';
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-sm mx-auto bg-white border rounded shadow-sm p-6 space-y-4">
      <h1 className="text-xl font-semibold text-center">Admin Login</h1>
      <form className="space-y-3" onSubmit={onSubmit}>
        <div className="space-y-1">
          <label className="text-sm text-slate-600">Email</label>
          <input
            className="w-full border rounded px-3 py-2"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="space-y-1">
          <label className="text-sm text-slate-600">Password</label>
          <input
            className="w-full border rounded px-3 py-2"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full px-3 py-2 rounded bg-brand-600 text-white font-semibold disabled:opacity-60"
        >
          {loading 
            ? (isFirstTime ? 'Creating admin...' : 'Signing in...') 
            : (isFirstTime ? 'Create Admin Account' : 'Sign in')}
        </button>
      </form>
      {isFirstTime === true && (
        <div className="rounded bg-blue-50 border border-blue-200 p-3">
          <p className="text-xs text-blue-800 text-center">
            <strong>First-time setup:</strong> No admin account found. Enter your email and password to create the first admin account.
          </p>
        </div>
      )}
      {isFirstTime === false && (
        <p className="text-xs text-slate-500 text-center">
          Access is limited to authorized admins. Sign in with your admin credentials.
        </p>
      )}
    </div>
  );
}

