'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const cookie = document.cookie.split('; ').find(c => c.startsWith('pf-role='));
    const role = cookie?.split('=')[1];
    if (role) {
      router.replace('/dashboard');
    } else {
      router.replace('/login');
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-pf-bg flex items-center justify-center">
      <div className="text-pf-text3 text-sm">טוען...</div>
    </div>
  );
}
