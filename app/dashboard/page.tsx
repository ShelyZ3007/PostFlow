'use client';

import { AppShell } from '@/components/layout/AppShell';
import { useTasksQuery } from '@/lib/hooks/useTasksQuery';
import { useEpisodesQuery } from '@/lib/hooks/useEpisodesQuery';
import { CapacityBars } from '@/components/shared/CapacityBars';
import { StageTag } from '@/components/shared/StageTag';
import { StatusTag } from '@/components/shared/StatusTag';
import { formatDisplayDate, getTodayString } from '@/lib/utils/dates';
import { getTeamMember, TEAM } from '@/lib/constants/team';
import { getScheduledHours } from '@/lib/utils/capacity';
import type { TaskStatus } from '@/types';

export default function DashboardPage() {
  const { data: tasks = [] } = useTasksQuery();
  const { data: episodes = [] } = useEpisodesQuery();
  const today = getTodayString();

  const inProgress = episodes.filter(e => e.stage !== 'הושלם').length;
  const blocked = episodes.filter(e => e.blocked || !e.materials_ready).length;
  const completed = episodes.filter(e => e.stage === 'הושלם').length;
  const overCapacity = TEAM.filter(t => getScheduledHours(tasks, t.id, today) > t.capacity_hours);
  const overdueTasks = tasks.filter(t => t.status !== 'הושלם' && t.date < today);
  const recentTasks = [...tasks].reverse().slice(0, 8);

  const problemEpisodes = episodes.filter(e => e.blocked || !e.materials_ready);

  return (
    <AppShell>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        <StatCard value={inProgress} label="אפיזודות בעבודה" detail={`${completed} הושלמו`} />
        <StatCard value={blocked} label="חסומות / בעיות" detail="⚠ דורשות טיפול" color="red" />
        <StatCard value={completed} label="הושלמו החודש" detail={overdueTasks.length > 0 ? `${overdueTasks.length} משימות באיחור` : 'הכל בזמן ✓'} color="green" detailColor={overdueTasks.length > 0 ? 'red' : 'green'} />
        <StatCard value={overCapacity.length} label="עומס יתר היום" detail={overCapacity.map(t => t.name).join(', ') || 'אין'} color="blue" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
        <div className="bg-pf-surface border border-pf-border rounded-pf overflow-hidden">
          <div className="flex items-center justify-between p-3 px-4 border-b border-pf-border">
            <span className="text-xs font-extrabold">⚡ עומס צוות — היום</span>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[rgba(255,209,102,.1)] text-pf-yellow">{formatDisplayDate(today)}</span>
          </div>
          <div className="p-3 px-4">
            <CapacityBars tasks={tasks} date={today} />
          </div>
        </div>

        <div className="bg-pf-surface border border-pf-border rounded-pf overflow-hidden">
          <div className="p-3 px-4 border-b border-pf-border">
            <span className="text-xs font-extrabold">🚧 בעיות פעילות</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 px-3 border-b border-pf-border text-right">אפיזודה</th>
                  <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 px-3 border-b border-pf-border text-right">בעיה</th>
                  <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 px-3 border-b border-pf-border text-right">שלב</th>
                </tr>
              </thead>
              <tbody>
                {problemEpisodes.map(ep => (
                  <tr key={ep.id} className="hover:bg-white/[.013]">
                    <td className="p-2 px-3 border-b border-pf-border/50 text-[12.5px] font-bold">{ep.id}</td>
                    <td className="p-2 px-3 border-b border-pf-border/50 text-[12.5px]">
                      {!ep.materials_ready
                        ? <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[rgba(255,77,109,.1)] text-pf-red">חומרים חסרים</span>
                        : <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[rgba(255,77,109,.1)] text-pf-red">חסום</span>}
                    </td>
                    <td className="p-2 px-3 border-b border-pf-border/50 text-[12.5px]">
                      <StageTag stage={ep.stage} />
                    </td>
                  </tr>
                ))}
                {problemEpisodes.length === 0 && (
                  <tr>
                    <td colSpan={3} className="text-center text-pf-text3 p-4">אין בעיות פעילות ✓</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="bg-pf-surface border border-pf-border rounded-pf overflow-hidden">
        <div className="p-3 px-4 border-b border-pf-border">
          <span className="text-xs font-extrabold">📋 משימות אחרונות</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 px-3 border-b border-pf-border text-right whitespace-nowrap">משימה</th>
                <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 px-3 border-b border-pf-border text-right whitespace-nowrap">אפיזודה</th>
                <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 px-3 border-b border-pf-border text-right whitespace-nowrap">מבצע</th>
                <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 px-3 border-b border-pf-border text-right whitespace-nowrap">תאריך</th>
                <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 px-3 border-b border-pf-border text-right whitespace-nowrap">שעות</th>
                <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 px-3 border-b border-pf-border text-right whitespace-nowrap">בפועל</th>
                <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 px-3 border-b border-pf-border text-right whitespace-nowrap">סטטוס</th>
              </tr>
            </thead>
            <tbody>
              {recentTasks.map(t => (
                <tr key={t.id} className="hover:bg-white/[.013]">
                  <td className="p-2 px-3 border-b border-pf-border/50 text-[12.5px] font-bold">{t.type}</td>
                  <td className="p-2 px-3 border-b border-pf-border/50 text-[12.5px]">{t.episode_id}</td>
                  <td className="p-2 px-3 border-b border-pf-border/50 text-[12.5px]">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[rgba(91,156,246,.1)] text-pf-blue">{getTeamMember(t.owner_id)?.name ?? t.owner_id}</span>
                  </td>
                  <td className="p-2 px-3 border-b border-pf-border/50 text-[12.5px]">{formatDisplayDate(t.date)}</td>
                  <td className="p-2 px-3 border-b border-pf-border/50 text-[12.5px]">{t.hours}h</td>
                  <td className={`p-2 px-3 border-b border-pf-border/50 text-[12.5px] ${t.actual_hours > 0 ? 'text-pf-green' : 'text-pf-text3'}`}>
                    {t.actual_hours > 0 ? `${t.actual_hours}h` : '—'}
                  </td>
                  <td className="p-2 px-3 border-b border-pf-border/50 text-[12.5px]">
                    <StatusTag status={t.status as TaskStatus} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
}

function StatCard({ value, label, detail, color, detailColor }: {
  value: number;
  label: string;
  detail: string;
  color?: 'red' | 'green' | 'blue';
  detailColor?: 'red' | 'green';
}) {
  const valueColor = color === 'red' ? 'text-pf-red' : color === 'green' ? 'text-pf-green' : color === 'blue' ? 'text-pf-blue' : '';
  const borderColor = color === 'red' ? 'border-pf-red/20' : color === 'green' ? 'border-pf-green/20' : color === 'blue' ? 'border-pf-blue/20' : 'border-pf-border';
  const dc = detailColor === 'red' ? 'text-pf-red' : detailColor === 'green' ? 'text-pf-green' : 'text-pf-text3';

  return (
    <div className={`bg-pf-surface border ${borderColor} rounded-pf p-4`}>
      <div className={`text-[26px] font-black leading-none ${valueColor}`}>{value}</div>
      <div className="text-[11px] text-pf-text3 mt-1">{label}</div>
      <div className={`text-[10px] mt-1 ${dc}`}>{detail}</div>
    </div>
  );
}
