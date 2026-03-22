'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/stores/useAppStore';
import { ROLES, getRole } from '@/lib/constants/roles';
import type { RoleId } from '@/types';

export default function LoginPage() {
  const [selected, setSelected] = useState<RoleId | null>(null);
  const [loading, setLoading] = useState(false);
  const setRole = useAppStore(s => s.setRole);
  const router = useRouter();

  const handleLogin = () => {
    if (!selected) return;
    setLoading(true);
    const role = getRole(selected);
    if (!role) return;

    setRole(selected);
    document.cookie = `pf-role=${selected}; path=/; max-age=${60 * 60 * 24 * 30}`;

    const firstView = role.views[0];
    router.push(`/${firstView}`);
  };

  return (
    <div
      className="fixed inset-0 bg-pf-bg flex items-center justify-center z-[200]"
      style={{
        backgroundImage:
          'radial-gradient(ellipse at 65% 25%, rgba(200,241,53,.05) 0%, transparent 55%), radial-gradient(ellipse at 15% 75%, rgba(91,156,246,.04) 0%, transparent 50%)',
      }}
    >
      <div className="w-[440px] max-w-[95vw]">
        <div className="text-[34px] font-black text-pf-accent tracking-tight mb-1">
          PostFlow
        </div>
        <div className="text-xs text-pf-text3 mb-9">
          Post Production Management — Real Team
        </div>
        <div className="text-[10px] font-extrabold text-pf-text3 uppercase tracking-widest mb-2.5">
          כניסה לפי תפקיד
        </div>

        <div
          className="flex flex-col gap-[7px] mb-6 max-h-[68vh] overflow-y-auto pb-1"
          style={{
            maskImage: 'linear-gradient(to bottom, black calc(100% - 32px), transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black calc(100% - 32px), transparent 100%)',
          }}
        >
          {ROLES.map(role => {
            const isSelected = selected === role.id;
            return (
              <button
                key={role.id}
                onClick={() => setSelected(role.id)}
                className={`flex items-center gap-3 p-3 px-4 rounded-pf border transition-all text-right ${
                  isSelected
                    ? 'border-pf-accent bg-[rgba(200,241,53,.1)]'
                    : 'border-pf-border bg-pf-surface hover:bg-pf-surface2 hover:border-pf-border2'
                }`}
              >
                <div
                  className="w-[34px] h-[34px] rounded-pf-sm flex items-center justify-center text-base shrink-0"
                  style={{ background: role.dot + '22' }}
                >
                  {role.icon}
                </div>
                <div className="flex-1">
                  <div className="text-[13px] font-extrabold">{role.label}</div>
                  <div className="text-[10px] text-pf-text3 mt-0.5">{role.sub}</div>
                </div>
                <div
                  className={`w-[17px] h-[17px] rounded-full border-2 flex items-center justify-center text-[9px] shrink-0 transition-all ${
                    isSelected
                      ? 'bg-pf-accent border-pf-accent text-[#0d0e13] font-black'
                      : 'border-pf-border'
                  }`}
                >
                  {isSelected ? '✓' : ''}
                </div>
              </button>
            );
          })}
        </div>

        <button
          onClick={handleLogin}
          disabled={!selected || loading}
          className="w-full p-3 bg-pf-accent text-[#0d0e13] rounded-pf font-extrabold text-sm hover:bg-[#b8e02e] hover:-translate-y-px transition-all disabled:opacity-35 disabled:cursor-not-allowed disabled:translate-y-0"
        >
          {loading ? 'טוען...' : 'כניסה למערכת →'}
        </button>
      </div>
    </div>
  );
}
