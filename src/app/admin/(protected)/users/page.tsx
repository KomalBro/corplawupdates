'use client';

import { useState, useEffect } from 'react';
import { AdminShell } from '@/components/admin/admin-shell';
import { getFirestoreDb } from '@/lib/firebase/client';
import { collection, getDocs, doc, updateDoc, deleteDoc, query, orderBy } from 'firebase/firestore';
import { UserDoc, UserRole } from '@/types/content';
import toast from 'react-hot-toast';

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editRole, setEditRole] = useState<UserRole>('admin');

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const db = getFirestoreDb();
      const usersRef = collection(db, 'users');
      const q = query(usersRef, orderBy('email', 'asc'));
      const snapshot = await getDocs(q);
      const usersData = snapshot.docs.map((doc) => ({
        ...doc.data(),
        uid: doc.id
      })) as UserDoc[];
      setUsers(usersData);
    } catch (error) {
      console.error('Error loading users:', error);
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateRole = async (uid: string, newRole: UserRole) => {
    try {
      const db = getFirestoreDb();
      const userRef = doc(db, 'users', uid);
      await updateDoc(userRef, { role: newRole });
      toast.success('User role updated');
      loadUsers();
      setEditingId(null);
    } catch (error) {
      console.error('Error updating role:', error);
      toast.error('Failed to update role');
    }
  };

  const handleDeleteUser = async (uid: string, email: string) => {
    if (!confirm(`Are you sure you want to delete user ${email}?`)) return;

    try {
      const db = getFirestoreDb();
      await deleteDoc(doc(db, 'users', uid));
      toast.success('User deleted');
      loadUsers();
    } catch (error) {
      console.error('Error deleting user:', error);
      toast.error('Failed to delete user');
    }
  };

  if (loading) {
    return (
      <AdminShell>
        <div className="flex items-center justify-center h-64 text-slate-600">
          Loading users...
        </div>
      </AdminShell>
    );
  }

  return (
    <AdminShell>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">User Management</h1>
          <div className="text-sm text-slate-500">
            {users.length} {users.length === 1 ? 'user' : 'users'}
          </div>
        </div>

        <div className="rounded border bg-white shadow-sm overflow-hidden">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50 border-b">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Email</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Role</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-4 py-8 text-center text-slate-500">
                    No users found
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user.uid} className="border-b hover:bg-slate-50">
                    <td className="px-4 py-3">{user.email}</td>
                    <td className="px-4 py-3">
                      {editingId === user.uid ? (
                        <div className="flex items-center gap-2">
                          <select
                            value={editRole}
                            onChange={(e) => setEditRole(e.target.value as UserRole)}
                            className="border rounded px-2 py-1 text-sm"
                          >
                            <option value="admin">Admin</option>
                            <option value="editor">Editor</option>
                          </select>
                          <button
                            onClick={() => handleUpdateRole(user.uid, editRole)}
                            className="text-xs px-2 py-1 bg-brand-600 text-white rounded"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className="text-xs px-2 py-1 bg-slate-200 text-slate-700 rounded"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2 py-1 rounded text-xs font-medium ${
                              user.role === 'admin'
                                ? 'bg-purple-100 text-purple-700'
                                : 'bg-blue-100 text-blue-700'
                            }`}
                          >
                            {user.role}
                          </span>
                          <button
                            onClick={() => {
                              setEditingId(user.uid);
                              setEditRole(user.role);
                            }}
                            className="text-xs text-brand-600 hover:underline"
                          >
                            Edit
                          </button>
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handleDeleteUser(user.uid, user.email)}
                        className="text-xs text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="rounded border bg-blue-50 border-blue-200 p-4">
          <p className="text-sm text-blue-800">
            <strong>Note:</strong> User accounts are created automatically when admins log in for the first time.
            To add more users, they need to log in once, and then you can manage their roles here.
          </p>
        </div>
      </div>
    </AdminShell>
  );
}
