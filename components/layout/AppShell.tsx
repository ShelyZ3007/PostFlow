'use client';

import { useEffect, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/stores/useAppStore';
import { TopNav } from './TopNav';
import { ToastContainer } from '@/components/shared/Toast';

export function AppShell({ children }: { children: ReactNode }) {
  const currentRole = useAppStore(s => s.currentRole);
  const setRole = useAppStore(s => s.setRole);
  const router = useRouter();

  useEffect(() => {
    if (!currentRole) {
      const cookie = document.cookie.split('; ').find(c => c.startsWith('pf-role='));
      const savedRole = cookie?.split('=')[1];
      if (savedRole) {
        setRole(savedRole as never);
      } else {
        router.push('/login');
      }
    }
  }, [currentRole, setRole, router]);

  if (!currentRole) return null;

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <TopNav />
      <main className="flex-1 overflow-y-auto p-5 md:px-6">
        {children}
      </main>
      <ToastContainer />
    </div>
  );
}
