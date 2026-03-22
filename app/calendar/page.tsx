'use client';

import { useState, useCallback } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { useAppStore } from '@/lib/stores/useAppStore';
import { useTasksQuery } from '@/lib/hooks/useTasksQuery';
import { useEpisodesQuery } from '@/lib/hooks/useEpisodesQuery';
import { EpisodeDetailModal } from '@/components/shared/EpisodeDetailModal';
import { STAGES, STAGE_COLORS } from '@/lib/constants/stages';
import { getTeamMember } from '@/lib/constants/team';
import { toDateString, getTodayString } from '@/lib/utils/dates';
import type { Episode, Task } from '@/types';

const MONTH_NAMES = ['ינואר','פברואר','מרץ','אפריל','מאי','יוני','יולי','אוגוסט','ספטמבר','אוקטובר','נובמבר','דצמבר'];
const DAY_HEADERS = ["א'","ב'","ג'","ד'","ה'","ו'","ש'"];

export default function CalendarPage() {
  const { data: tasks = [] } = useTasksQuery();
  const { data: episodes = [] } = useEpisodesQuery();
  const { calendarView, calMonth, calYear, stageFilter, setCalendarView, setStageFilter, navigateCalendar } = useAppStore();

  const [modalEp, setModalEp] = useState<Episode | null>(null);

  const today = getTodayString();

  const getEpsForDate = useCallback((dateStr: string) => {
    const seen = new Set<string>();
    return tasks.filter(t => {
      if (t.date !== dateStr) return false;
      const ep = episodes.find(e => e.id === t.episode_id);
      if (stageFilter !== 'all' && ep?.stage !== stageFilter) return false;
      if (seen.has(t.episode_id)) return false;
      seen.add(t.episode_id);
      return true;
    });
  }, [tasks, episodes, stageFilter]);

  const openEpModal = (epId: string) => {
    const ep = episodes.find(e => e.id === epId);
    if (ep) setModalEp(ep);
  };

  return (
    <AppShell>
      {/* Controls */}
      <div className="flex items-center gap-2 mb-3 flex-wrap">
        <div className="flex gap-0.5">
          <button onClick={() => setCalendarView('month')} className={`px-2.5 py-1 rounded-pf-sm border text-[11px] font-bold transition-all ${calendarView === 'month' ? 'bg-pf-accent border-pf-accent text-[#0d0e13]' : 'border-pf-border text-pf-text2 bg-transparent'}`}>חודש</button>
          <button onClick={() => setCalendarView('week')} className={`px-2.5 py-1 rounded-pf-sm border text-[11px] font-bold transition-all ${calendarView === 'week' ? 'bg-pf-accent border-pf-accent text-[#0d0e13]' : 'border-pf-border text-pf-text2 bg-transparent'}`}>שבוע</button>
        </div>
        <button onClick={() => navigateCalendar(-1)} className="bg-pf-surface2 border border-pf-border rounded-pf-sm px-2.5 py-1 text-pf-text2 text-[13px] hover:bg-pf-surface3 transition-colors">›</button>
        <div className="text-[15px] font-extrabold min-w-[140px] text-center">{MONTH_NAMES[calMonth]} {calYear}</div>
        <button onClick={() => navigateCalendar(1)} className="bg-pf-surface2 border border-pf-border rounded-pf-sm px-2.5 py-1 text-pf-text2 text-[13px] hover:bg-pf-surface3 transition-colors">‹</button>
      </div>

      {/* Stage filter bar */}
      <div className="flex gap-1.5 mb-3 flex-wrap items-center">
        <span className="text-[11px] text-pf-text3 font-bold shrink-0">שלב:</span>
        <button onClick={() => setStageFilter('all')} className={`px-2.5 py-0.5 rounded-full border text-[11px] font-semibold transition-all ${stageFilter === 'all' ? 'border-pf-accent text-pf-accent bg-[rgba(200,241,53,.1)]' : 'border-pf-border text-pf-text2'}`}>הכל</button>
        {[...STAGES, 'הושלם' as const].map(s => (
          <button key={s} onClick={() => setStageFilter(s)} className={`px-2.5 py-0.5 rounded-full border text-[11px] font-semibold transition-all ${stageFilter === s ? 'border-pf-accent text-pf-accent bg-[rgba(200,241,53,.1)]' : 'border-pf-border text-pf-text2'}`}>{s}</button>
        ))}
      </div>

      {/* Stage legend */}
      <div className="flex gap-2.5 flex-wrap mb-3">
        {Object.entries(STAGE_COLORS).filter(([k]) => k !== 'הושלם').map(([name, color]) => (
          <div key={name} className="flex items-center gap-1 text-[11px] text-pf-text2">
            <div className="w-[9px] h-[9px] rounded-[3px] shrink-0" style={{ background: color.fg }} />
            {name}
          </div>
        ))}
      </div>

      {/* Calendar body */}
      {calendarView === 'month' ? (
        <MonthView calMonth={calMonth} calYear={calYear} today={today} episodes={episodes} getEpsForDate={getEpsForDate} openEpModal={openEpModal} />
      ) : (
        <WeekView today={today} tasks={tasks} episodes={episodes} stageFilter={stageFilter} openEpModal={openEpModal} />
      )}

      <EpisodeDetailModal episode={modalEp} tasks={tasks} open={!!modalEp} onClose={() => setModalEp(null)} />
    </AppShell>
  );
}

function MonthView({ calMonth, calYear, today, episodes, getEpsForDate, openEpModal }: {
  calMonth: number; calYear: number; today: string; episodes: Episode[];
  getEpsForDate: (d: string) => Task[]; openEpModal: (id: string) => void;
}) {
  const first = new Date(calYear, calMonth, 1);
  const last = new Date(calYear, calMonth + 1, 0);
  const dow = first.getDay();

  const cells: { d: Date; other: boolean }[] = [];
  for (let i = 0; i < dow; i++) cells.push({ d: new Date(calYear, calMonth, 1 - dow + i), other: true });
  for (let d = 1; d <= last.getDate(); d++) cells.push({ d: new Date(calYear, calMonth, d), other: false });
  while (cells.length % 7 !== 0) {
    const l = cells[cells.length - 1].d;
    cells.push({ d: new Date(l.getFullYear(), l.getMonth(), l.getDate() + 1), other: true });
  }

  return (
    <>
      <div className="grid grid-cols-7 gap-0.5 mb-0.5">
        {DAY_HEADERS.map(d => (
          <div key={d} className="text-[10px] font-bold text-pf-text3 text-center py-1 uppercase tracking-wider">{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-0.5">
        {cells.map(({ d, other }, i) => {
          const ds = toDateString(d);
          const isToday = ds === today;
          const eps = getEpsForDate(ds);
          const overflow = eps.length - 3;

          return (
            <div key={i} className={`bg-pf-surface border rounded-pf-sm min-h-[86px] p-1.5 transition-colors ${isToday ? 'border-[rgba(200,241,53,.4)]' : 'border-pf-border'} ${other ? 'opacity-30' : ''}`}>
              <div className="text-[11px] font-bold text-pf-text3 mb-1 flex justify-between items-start">
                {isToday ? (
                  <>
                    <span />
                    <div className="w-[18px] h-[18px] rounded-full bg-pf-accent flex items-center justify-center text-[#0d0e13] text-[10px] font-black">{d.getDate()}</div>
                  </>
                ) : (
                  <span>{d.getDate()}</span>
                )}
              </div>
              {eps.slice(0, 3).map(t => {
                const ep = episodes.find(e => e.id === t.episode_id);
                const c = STAGE_COLORS[ep?.stage ?? ''] ?? { fg: '#888', bg: 'rgba(0,0,0,.3)' };
                return (
                  <div
                    key={t.id}
                    onClick={() => openEpModal(t.episode_id)}
                    className="text-[10px] font-bold px-1.5 py-0.5 rounded-[5px] mb-0.5 whitespace-nowrap overflow-hidden text-ellipsis cursor-pointer hover:opacity-75 transition-opacity"
                    style={{ background: c.bg, color: c.fg, border: `1px solid ${c.fg}28` }}
                  >
                    {t.episode_id} <span className="opacity-70 font-normal">{getTeamMember(t.owner_id)?.name ?? t.owner_id}</span>
                  </div>
                );
              })}
              {overflow > 0 && <div className="text-[10px] text-pf-text3 px-0.5">+{overflow}</div>}
            </div>
          );
        })}
      </div>
    </>
  );
}

function WeekView({ today, tasks, episodes, stageFilter, openEpModal }: {
  today: string; tasks: Task[]; episodes: Episode[]; stageFilter: string; openEpModal: (id: string) => void;
}) {
  const todayDate = new Date();
  const dow = todayDate.getDay();
  const weekStart = new Date(todayDate);
  weekStart.setDate(todayDate.getDate() - dow);

  const days: Date[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(weekStart);
    d.setDate(weekStart.getDate() + i);
    days.push(d);
  }

  return (
    <div className="border border-pf-border rounded-pf overflow-hidden">
      <div className="grid grid-cols-[56px_repeat(7,1fr)] bg-pf-surface2 border-b border-pf-border">
        <div className="p-2 border-l border-pf-border" />
        {days.map((d, i) => {
          const ds = toDateString(d);
          const isT = ds === today;
          return (
            <div key={i} className="p-2 px-1.5 text-center border-l border-pf-border">
              <div className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider">{DAY_HEADERS[i]}</div>
              <div className={`text-[15px] font-black leading-none mt-0.5 ${isT ? 'text-pf-accent' : ''}`}>{d.getDate()}</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-[56px_repeat(7,1fr)] border-b border-pf-border last:border-b-0">
        <div className="p-1.5 px-2 text-[10px] text-pf-text3 font-semibold border-l border-pf-border bg-pf-surface">09:00</div>
        {days.map((d, i) => {
          const ds = toDateString(d);
          const dayTasks = tasks.filter(t => {
            if (t.date !== ds) return false;
            if (stageFilter !== 'all') {
              const ep = episodes.find(e => e.id === t.episode_id);
              if (ep?.stage !== stageFilter) return false;
            }
            return true;
          });

          return (
            <div key={i} className="border-l border-pf-border p-0.5 min-h-[36px] bg-pf-surface">
              {dayTasks.map(t => {
                const ep = episodes.find(e => e.id === t.episode_id);
                const c = STAGE_COLORS[ep?.stage ?? ''] ?? { fg: '#888', bg: 'rgba(0,0,0,.3)' };
                const ename = getTeamMember(t.owner_id)?.name ?? t.owner_id;
                return (
                  <div
                    key={t.id}
                    onClick={() => openEpModal(t.episode_id)}
                    className="rounded-[5px] px-1.5 py-0.5 text-[10px] font-bold mb-0.5 cursor-pointer hover:opacity-80 transition-opacity leading-tight"
                    style={{ background: c.bg, color: c.fg, borderRight: `3px solid ${c.fg}` }}
                  >
                    {t.episode_id} <span className="opacity-70 font-normal">{ename}</span>
                    <br />
                    <span className="opacity-60 text-[9px]">{t.type.length > 18 ? t.type.slice(0, 18) + '…' : t.type}</span>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
