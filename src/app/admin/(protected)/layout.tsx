import { ReactNode } from 'react';
import { AuthGuard } from '@/components/admin/auth-guard';

export default function ProtectedAdminLayout({
  children
}: {
  children: ReactNode;
}) {
  return <AuthGuard>{children}</AuthGuard>;
}

