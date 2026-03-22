'use client';

import { create } from 'zustand';
import { useEffect } from 'react';

interface ToastState {
  message: string;
  type: 'ok' | 'warn' | '';
  visible: boolean;
  show: (message: string, type?: 'ok' | 'warn' | '') => void;
  hide: () => void;
}

export const useToast = create<ToastState>((set) => ({
  message: '',
  type: '',
  visible: false,
  show: (message, type = '') => set({ message, type, visible: true }),
  hide: () => set({ visible: false }),
}));

export function toast(message: string, type: 'ok' | 'warn' | '' = '') {
  useToast.getState().show(message, type);
}

export function ToastContainer() {
  const { message, type, visible, hide } = useToast();

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(hide, 3200);
    return () => clearTimeout(timer);
  }, [visible, hide]);

  const borderColor =
    type === 'warn' ? 'border-pf-red text-pf-red' :
    type === 'ok' ? 'border-pf-green text-pf-green' :
    'border-pf-border';

  return (
    <div
      className={`fixed bottom-5 left-1/2 z-[400] flex items-center gap-2 rounded-pf bg-pf-surface border px-4 py-2.5 text-[12.5px] font-bold shadow-[0_6px_24px_rgba(0,0,0,.4)] transition-transform duration-300 ${borderColor} ${
        visible ? '-translate-x-1/2 translate-y-0' : '-translate-x-1/2 translate-y-14'
      }`}
    >
      {message}
    </div>
  );
}
