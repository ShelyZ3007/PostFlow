'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/stores/useAppStore';
import { getRole, getNavDefsForRole } from '@/lib/constants/roles';
import { getTeamMember } from '@/lib/constants/team';

export function TopNav() {
  const pathname = usePathname();
  const router = useRouter();
  const currentRole = useAppStore(s => s.currentRole);
  const setRole = useAppStore(s => s.setRole);

  if (!currentRole) return null;

  const role = getRole(currentRole);
  if (!role) return null;

  const navDefs = getNavDefsForRole(currentRole);
  const member = getTeamMember(currentRole);
  const currentView = pathname.split('/')[1] || '';

  const handleLogout = () => {
    setRole(null);
    document.cookie = 'pf-role=; path=/; max-age=0';
    router.push('/login');
  };

  return (
    <div className="flex items-center px-5 bg-pf-surface border-b border-pf-border h-[52px] shrink-0 gap-0">
      <div className="text-[15px] font-black text-pf-accent tracking-tight ml-6 shrink-0">
        PostFlow
      </div>

      <div className="flex items-center gap-0.5 flex-1 overflow-x-auto">
        {navDefs.map(nav => {
          const active = currentView === nav.id || (currentView === '' && nav.id === navDefs[0]?.id);
          return (
            <button
              key={nav.id}
              onClick={() => router.push(`/${nav.id}`)}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-pf-sm text-[12.5px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-[rgba(200,241,53,.1)] text-pf-accent font-bold'
                  : 'text-pf-text2 hover:bg-pf-surface2 hover:text-pf-text'
              }`}
            >
              <span>{nav.icon}</span>
              <span>{nav.label}</span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-2 mr-auto shrink-0">
        <div className="flex items-center gap-1.5 px-2.5 py-1 bg-pf-surface2 border border-pf-border rounded-full text-[11px] font-semibold">
          <div
            className="w-[7px] h-[7px] rounded-full shrink-0"
            style={{ background: member?.dot_color ?? role.dot }}
          />
          <span>{role.label} — {role.sub}</span>
        </div>
        <button
          onClick={handleLogout}
          className="px-2.5 py-1 bg-transparent border border-pf-border rounded-pf-sm text-pf-text3 text-[11px] font-bold hover:bg-pf-surface2 hover:text-pf-text transition-colors"
        >
          יציאה
        </button>
      </div>
    </div>
  );
}
