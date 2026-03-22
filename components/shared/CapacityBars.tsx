'use client';

import type { Task } from '@/types';
import { TEAM } from '@/lib/constants/team';
import { getScheduledHours, getCapacityState } from '@/lib/utils/capacity';

interface Props {
  tasks: Task[];
  date: string;
}

export function CapacityBars({ tasks, date }: Props) {
  return (
    <div>
      {TEAM.map(member => {
        const used = getScheduledHours(tasks, member.id, date);
        const cap = getCapacityState(used, member.capacity_hours);
        const pct = Math.min(100, cap.percent);
        const barClass = cap.level === 'over' ? 'bg-pf-red' : cap.level === 'warn' ? 'bg-pf-yellow' : 'bg-pf-green';
        const numClass = cap.level === 'over' ? 'text-pf-red' : cap.level === 'warn' ? 'text-pf-yellow' : 'text-pf-green';

        return (
          <div key={member.id} className="flex items-center gap-2.5 py-2 border-b border-pf-border last:border-b-0">
            <div className="w-[68px] text-xs font-bold shrink-0">{member.name}</div>
            <div className="w-[58px] text-[10px] text-pf-text3 shrink-0">{member.role}</div>
            <div className="flex-1">
              <div className="h-[7px] bg-pf-surface3 rounded overflow-hidden">
                <div className={`h-full rounded transition-all duration-400 ${barClass}`} style={{ width: `${pct}%` }} />
              </div>
              <div className="text-[10px] text-pf-text3 mt-0.5">{cap.used}h / {member.capacity_hours}h</div>
            </div>
            <div className={`text-xs font-bold w-[52px] text-left shrink-0 ${numClass}`}>
              {cap.remaining > 0
                ? `+${cap.remaining}h`
                : cap.remaining === 0
                  ? '⚡ מלא'
                  : `🔴 ${Math.abs(cap.remaining)}h`}
            </div>
          </div>
        );
      })}
    </div>
  );
}
