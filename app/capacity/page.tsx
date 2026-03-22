'use client';

import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { useTasksQuery } from '@/lib/hooks/useTasksQuery';
import { CapacityBars } from '@/components/shared/CapacityBars';
import { TEAM } from '@/lib/constants/team';
import { getScheduledHours, getCapacityState } from '@/lib/utils/capacity';
import { formatDisplayDate, getTodayString, getOffsetDateString } from '@/lib/utils/dates';

export default function CapacityPage() {
  const { data: tasks = [] } = useTasksQuery();
  const today = getTodayString();

  const dates = [-1, 0, 1, 2, 3].map(offset => getOffsetDateString(offset));
  const labels = dates.map((d, i) => {
    const label = formatDisplayDate(d);
    return i === 0 ? label + ' אתמול' : i === 1 ? label + ' היום' : label;
  });

  const [selectedDate, setSelectedDate] = useState(today);

  return (
    <AppShell>
      <div className="flex gap-1.5 mb-4 flex-wrap">
        {dates.map((d, i) => (
          <button
            key={d}
            onClick={() => setSelectedDate(d)}
            className={`px-2.5 py-0.5 rounded-full border text-[11px] font-semibold transition-all ${
              selectedDate === d
                ? 'border-pf-accent text-pf-accent bg-[rgba(200,241,53,.1)]'
                : 'border-pf-border text-pf-text2 bg-transparent hover:bg-pf-surface2'
            }`}
          >
            {labels[i]}
          </button>
        ))}
      </div>

      <div className="bg-pf-surface border border-pf-border rounded-pf overflow-hidden mb-3">
        <div className="flex items-center justify-between p-3 px-4 border-b border-pf-border">
          <span className="text-xs font-extrabold">📊 עומס יומי — לפי שעות</span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[rgba(200,241,53,.1)] text-pf-accent">
            {formatDisplayDate(selectedDate)}
          </span>
        </div>
        <div className="p-3 px-4">
          <CapacityBars tasks={tasks} date={selectedDate} />
        </div>
      </div>

      <div className="bg-pf-surface border border-pf-border rounded-pf overflow-hidden">
        <div className="p-3 px-4 border-b border-pf-border">
          <span className="text-xs font-extrabold">📅 עומס שבועי — כל הצוות</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 px-3 border-b border-pf-border text-right whitespace-nowrap">שם</th>
                <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 px-3 border-b border-pf-border text-right whitespace-nowrap">תפקיד</th>
                {dates.map((d, i) => (
                  <th key={d} className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 px-3 border-b border-pf-border text-right whitespace-nowrap">
                    {labels[i]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TEAM.map(member => (
                <tr key={member.id} className="hover:bg-white/[.013]">
                  <td className="p-2 px-3 border-b border-pf-border/50 text-[12.5px] font-bold">{member.name}</td>
                  <td className="p-2 px-3 border-b border-pf-border/50 text-[12.5px] text-pf-text3">{member.role}</td>
                  {dates.map(d => {
                    const used = getScheduledHours(tasks, member.id, d);
                    const cap = getCapacityState(used, member.capacity_hours);
                    const color = cap.level === 'over' ? 'text-pf-red' : cap.level === 'warn' ? 'text-pf-yellow' : 'text-pf-green';
                    return (
                      <td key={d} className={`p-2 px-3 border-b border-pf-border/50 text-[12.5px] font-bold ${color}`}>
                        {used}h<span className="text-pf-text3 font-normal text-[10px]"> /{member.capacity_hours}h</span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
}
