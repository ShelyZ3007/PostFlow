'use client';

import { AppShell } from '@/components/layout/AppShell';
import { useTasksQuery } from '@/lib/hooks/useTasksQuery';
import { StageTag } from '@/components/shared/StageTag';
import { StatusTag } from '@/components/shared/StatusTag';
import { formatDisplayDate } from '@/lib/utils/dates';
import { TASK_TYPES } from '@/lib/constants/taskTypes';
import { getTeamMember } from '@/lib/constants/team';
import { safePercent } from '@/lib/utils/formatters';
import type { TaskStatus } from '@/types';

export default function WorklogPage() {
  const { data: tasks = [] } = useTasksQuery();

  const doneTasks = tasks.filter(t => t.actual_hours > 0 || t.status === 'הושלם');

  if (doneTasks.length === 0) {
    return (
      <AppShell>
        <div className="bg-pf-surface border border-pf-border rounded-pf p-10 text-center text-pf-text3">
          אין דיווחי שעות עדיין — עורכים טרם עדכנו שעות בפועל
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="bg-pf-surface border border-pf-border rounded-pf overflow-hidden">
        <div className="p-3 px-4 border-b border-pf-border">
          <span className="text-xs font-extrabold">◷ דיווחי שעות — כל הצוות</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 px-3 border-b border-pf-border text-right whitespace-nowrap">מבצע</th>
                <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 px-3 border-b border-pf-border text-right whitespace-nowrap">שלב</th>
                <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 px-3 border-b border-pf-border text-right whitespace-nowrap">משימה</th>
                <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 px-3 border-b border-pf-border text-right whitespace-nowrap">אפיזודה</th>
                <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 px-3 border-b border-pf-border text-right whitespace-nowrap">תאריך</th>
                <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 px-3 border-b border-pf-border text-right whitespace-nowrap">מתוכנן</th>
                <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 px-3 border-b border-pf-border text-right whitespace-nowrap">בפועל</th>
                <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 px-3 border-b border-pf-border text-right whitespace-nowrap">יעילות</th>
                <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 px-3 border-b border-pf-border text-right whitespace-nowrap">סטטוס</th>
              </tr>
            </thead>
            <tbody>
              {doneTasks.map(t => {
                const member = getTeamMember(t.owner_id);
                const td = TASK_TYPES[t.type];
                const eff = t.actual_hours > 0 && td?.avg && td.avg > 0
                  ? safePercent(td.avg, t.actual_hours)
                  : null;
                const effColor = eff != null
                  ? eff >= 100 ? 'text-pf-green' : eff >= 80 ? 'text-pf-yellow' : 'text-pf-red'
                  : 'text-pf-text3';

                return (
                  <tr key={t.id} className="hover:bg-white/[.013]">
                    <td className="p-2 px-3 border-b border-pf-border/50 text-[12.5px]">{member?.name ?? t.owner_id}</td>
                    <td className="p-2 px-3 border-b border-pf-border/50 text-[12.5px]"><StageTag stage={td?.stage ?? ''} /></td>
                    <td className="p-2 px-3 border-b border-pf-border/50 text-[12.5px]">{t.type}</td>
                    <td className="p-2 px-3 border-b border-pf-border/50 text-[12.5px]">{t.episode_id}</td>
                    <td className="p-2 px-3 border-b border-pf-border/50 text-[12.5px]">{formatDisplayDate(t.date)}</td>
                    <td className="p-2 px-3 border-b border-pf-border/50 text-[12.5px]">{t.hours}h</td>
                    <td className={`p-2 px-3 border-b border-pf-border/50 text-[12.5px] font-bold ${t.actual_hours >= t.hours ? 'text-pf-green' : 'text-pf-yellow'}`}>
                      {t.actual_hours}h
                    </td>
                    <td className={`p-2 px-3 border-b border-pf-border/50 text-[10px] ${effColor}`}>
                      {eff != null ? `${eff}%` : '—'}
                    </td>
                    <td className="p-2 px-3 border-b border-pf-border/50 text-[12.5px]">
                      <StatusTag status={t.status as TaskStatus} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
}
