'use client';

import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { useAppStore } from '@/lib/stores/useAppStore';
import { useTasksQuery, useUpdateTaskStatus } from '@/lib/hooks/useTasksQuery';
import { getTeamMember } from '@/lib/constants/team';
import { TASK_TYPES } from '@/lib/constants/taskTypes';
import { StageTag } from '@/components/shared/StageTag';
import { StatusTag } from '@/components/shared/StatusTag';
import { formatDisplayDate, getTodayString } from '@/lib/utils/dates';
import { getScheduledHours } from '@/lib/utils/capacity';
import { toast } from '@/components/shared/Toast';
import type { Task } from '@/types';

export default function MyBoardPage() {
  const currentRole = useAppStore(s => s.currentRole);
  const { data: tasks = [] } = useTasksQuery();
  const member = getTeamMember(currentRole ?? '');
  const today = getTodayString();

  if (!member || !currentRole) {
    return (
      <AppShell>
        <div className="text-center text-pf-text3 p-10">שגיאה בזיהוי משתמש</div>
      </AppShell>
    );
  }

  const myTasks = tasks
    .filter(t => t.owner_id === currentRole && t.status !== 'הושלם')
    .sort((a, b) => a.date.localeCompare(b.date));

  const overdue = myTasks.filter(t => t.date < today);
  const todayTasks = myTasks.filter(t => t.date === today);
  const upcoming = myTasks.filter(t => t.date > today);
  const usedH = getScheduledHours(tasks, currentRole, today);

  return (
    <AppShell>
      <div className="bg-[rgba(167,139,250,.06)] border border-[rgba(167,139,250,.18)] rounded-pf p-2.5 px-4 mb-4 flex items-center gap-2.5 text-xs text-pf-purple">
        🔒 תצוגת עורך — ניתן לעדכן סטטוס, שעות בפועל והערות. שיבוצים מנוהלים על ידי שרית.
      </div>

      <div className="bg-pf-surface border border-pf-border rounded-pf overflow-hidden">
        <div className="p-4 px-5 border-b border-pf-border bg-pf-surface2">
          <div className="text-base font-black">שלום, {member.name} 👋</div>
          <div className="text-[11px] text-pf-text3 mt-0.5">
            {usedH}h מתוכנן להיום · {myTasks.length} משימות פתוחות · קיבולת: {member.capacity_hours}h
          </div>
        </div>

        {overdue.length > 0 && (
          <>
            <div className="px-5 pt-2.5 pb-1 text-[10px] font-extrabold text-pf-red uppercase tracking-widest">
              ⚠ עבר המועד — {overdue.length} משימות
            </div>
            {overdue.map(t => (
              <div key={t.id} className="border-r-[3px] border-r-pf-red">
                <TaskRow task={t} />
              </div>
            ))}
          </>
        )}

        {todayTasks.length > 0 && (
          <>
            <div className="px-5 pt-2.5 pb-1 text-[10px] font-extrabold text-pf-accent uppercase tracking-widest">
              היום — {formatDisplayDate(today)}
            </div>
            {todayTasks.map(t => (
              <TaskRow key={t.id} task={t} />
            ))}
          </>
        )}

        {upcoming.length > 0 && (
          <>
            <div className="px-5 pt-2.5 pb-1 text-[10px] font-extrabold text-pf-text3 uppercase tracking-widest">
              הבא
            </div>
            {upcoming.map(t => (
              <TaskRow key={t.id} task={t} />
            ))}
          </>
        )}

        {myTasks.length === 0 && (
          <div className="py-7 px-5 text-center text-pf-text3 text-[13px]">
            אין משימות פתוחות 🎉
          </div>
        )}
      </div>
    </AppShell>
  );
}

function TaskRow({ task }: { task: Task }) {
  const [expanded, setExpanded] = useState(false);
  const [status, setStatus] = useState<'לא התחיל' | 'בביצוע' | 'חסום'>(
    task.status === 'הושלם' ? 'לא התחיל' : task.status as 'לא התחיל' | 'בביצוע' | 'חסום'
  );
  const [actualHours, setActualHours] = useState(task.actual_hours);
  const [notes, setNotes] = useState(task.notes);
  const updateTask = useUpdateTaskStatus();

  const td = TASK_TYPES[task.type];
  const allNull = td && td.worst == null && td.avg == null && td.fast == null;
  const fmtEst = (v: number | null) => v != null ? v + 'h' : 'משתנה';

  const handleSave = () => {
    updateTask.mutate(
      { id: task.id, status, actual_hours: actualHours, notes },
      {
        onSuccess: () => {
          toast('✓ עדכון נשמר', 'ok');
          setExpanded(false);
        },
        onError: () => toast('⚠ שגיאה בשמירה', 'warn'),
      }
    );
  };

  const handleMarkDone = () => {
    updateTask.mutate(
      { id: task.id, status: 'הושלם', actual_hours: actualHours > 0 ? actualHours : task.hours },
      {
        onSuccess: () => toast('✓ משימה הושלמה', 'ok'),
        onError: () => toast('⚠ שגיאה בשמירה', 'warn'),
      }
    );
  };

  return (
    <div className="px-5 py-3 border-b border-pf-border last:border-b-0 hover:bg-white/[.012] transition-colors">
      <div className="flex items-center gap-2.5 mb-1.5">
        <div className="text-sm font-extrabold flex-1">{task.type}</div>
        <span className="text-[11px] text-pf-text3">{task.episode_id}</span>
        {td && <StageTag stage={td.stage} />}
        <StatusTag status={task.status} />
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <span className="text-[11px] text-pf-text3">📅 {formatDisplayDate(task.date)}</span>
        <span className="text-[11px] text-pf-text3">⏱ {task.hours}h מתוכנן</span>
        {task.actual_hours > 0 && (
          <span className="text-[11px] text-pf-green">✓ {task.actual_hours}h בוצע</span>
        )}
        {task.notes && (
          <span className="text-[11px] text-pf-yellow">💬 {task.notes}</span>
        )}
        {td && (
          allNull
            ? <span className="text-[11px] text-pf-text3">⏱ זמן משתנה לפי היקף</span>
            : <span className="text-[11px] text-pf-text3">Worst: {fmtEst(td.worst)} · Avg: {fmtEst(td.avg)} · Fast: {fmtEst(td.fast)}</span>
        )}
      </div>

      {td?.note && (
        <div className="text-[10px] text-pf-text3 mt-1">📝 {td.note}</div>
      )}

      <div className="flex gap-[7px] mt-2.5">
        <button
          onClick={() => setExpanded(!expanded)}
          className="px-2.5 py-1 rounded-pf-sm border border-pf-border bg-transparent text-pf-text3 text-[11px] font-bold hover:bg-pf-surface2 hover:text-pf-text transition-colors"
        >
          ✏ עדכון
        </button>
        <button
          onClick={handleMarkDone}
          className="px-2.5 py-1 rounded-pf-sm border border-[rgba(61,220,151,.2)] bg-[rgba(61,220,151,.1)] text-pf-green text-[11px] font-bold hover:bg-[rgba(61,220,151,.18)] transition-colors"
        >
          ✓ סיים
        </button>
      </div>

      {expanded && (
        <div className="mt-3 pt-3 border-t border-pf-border">
          <div className="grid grid-cols-2 gap-2.5 mb-3">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider">סטטוס</label>
              <select
                value={status}
                onChange={e => setStatus(e.target.value as 'לא התחיל' | 'בביצוע' | 'חסום')}
                className="bg-pf-surface2 border border-pf-border rounded-pf-sm px-2.5 py-2 text-pf-text text-[12.5px] outline-none focus:border-pf-accent transition-colors"
              >
                <option value="לא התחיל">לא התחיל</option>
                <option value="בביצוע">בביצוע</option>
                <option value="חסום">חסום</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider">שעות בפועל</label>
              <input
                type="number"
                value={actualHours}
                onChange={e => setActualHours(Math.min(24, Math.max(0, parseFloat(e.target.value) || 0)))}
                min="0"
                max="24"
                step="0.5"
                className="bg-pf-surface2 border border-pf-border rounded-pf-sm px-2.5 py-2 text-pf-text text-[12.5px] outline-none focus:border-pf-accent transition-colors"
              />
            </div>
          </div>
          <div className="mb-3">
            <label className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider block mb-1">הערות</label>
            <textarea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              rows={2}
              placeholder="עדכונים, בעיות..."
              className="w-full bg-pf-surface2 border border-pf-border rounded-pf-sm px-2.5 py-2 text-pf-text text-[12.5px] outline-none focus:border-pf-accent transition-colors resize-vertical min-h-[60px]"
            />
          </div>
          <div className="flex gap-[7px]">
            <button
              onClick={handleSave}
              className="px-3 py-1.5 rounded-pf-sm bg-pf-accent text-[#0d0e13] text-[11px] font-bold hover:bg-[#b8e02e] transition-colors"
            >
              שמור עדכון
            </button>
            <button
              onClick={() => setExpanded(false)}
              className="px-3 py-1.5 rounded-pf-sm border border-pf-border bg-transparent text-pf-text2 text-[11px] font-bold hover:bg-pf-surface2 transition-colors"
            >
              ביטול
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
