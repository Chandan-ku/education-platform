'use client';

import { useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';

interface UseAdminGuardResult {
  isChecking: boolean;
  isAdmin: boolean;
}

export function useAdminGuard(): UseAdminGuardResult {
  const router = useRouter();
  const hasWindow = typeof window !== 'undefined';
  const token = hasWindow ? localStorage.getItem('token') : null;
  const rawRole = hasWindow ? localStorage.getItem('role') : null;
  const normalizedRole = rawRole ? rawRole.trim().toUpperCase().replace(/^ROLE_/, '') : '';
  const isAdmin = Boolean(token) && normalizedRole === 'ADMIN';
  const isChecking = !hasWindow;

  useEffect(() => {
    if (!isAdmin) {
      router.replace('/login?redirect=/admin/dashboard');
    }
  }, [isAdmin, router]);

  return useMemo(
    () => ({
      isChecking,
      isAdmin,
    }),
    [isAdmin, isChecking]
  );
}
