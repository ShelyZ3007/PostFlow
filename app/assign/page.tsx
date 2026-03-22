'use client';

import { useState, useEffect } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { useAppStore } from '@/lib/stores/useAppStore';
import { useTasksQuery, useUpsertTask } from '@/lib/hooks/useTasksQuery';
import { useEpisodesQuery } from '@/lib/hooks/useEpisodesQuery';
import { CapacityBars } from '@/components/shared/CapacityBars';
import { TASK_TYPES } from '@/lib/constants/taskTypes';
import { TEAM, getTeamMember } from '@/lib/constants/team';
import { validateAssignment, getScheduledHours } from '@/lib/utils/capacity';
import { formatDisplayDate, getOffsetDateString } from '@/lib/utils/dates';
import { toast } from '@/components/shared/Toast';
import type { EstimateMode } from '@/types';

export default function AssignPage() {
  const { data: tasks = [] } = useTasksQuery();
  const { data: episodes = [] } = useEpisodesQuery();
  const upsertTask = useUpsertTask();
  const estimateMode = useAppStore(s => s.estimateMode);
  const setEstimateMode = useAppStore(s => s.setEstimateMode);

  const availEps = episodes.filter(e => e.stage !== 'הושלם');

  const [episodeId, setEpisodeId] = useState('');
  const [taskType, setTaskType] = useState('');
  const [ownerId, setOwnerId] = useState('');
  const [date, setDate] = useState(getOffsetDateString(1));
  const [hours, setHours] = useState(2);
  const [priority, setPriority] = useState<'נמוך' | 'רגיל' | 'דחוף'>('רגיל');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (availEps.length > 0 && !episodeId) {
      setEpisodeId(availEps[0].id);
    }
  }, [availEps, episodeId]);

  const selectedType = TASK_TYPES[taskType];

  useEffect(() => {
    if (!selectedType) return;
    if (!ownerId) setOwnerId(selectedType.owner);
    const estVal = estimateMode === 'worst' ? selectedType.worst : estimateMode === 'fast' ? selectedType.fast : selectedType.avg;
    if (estVal != null) setHours(estVal);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [taskType, selectedType, estimateMode]);

  const member = getTeamMember(ownerId);
  const validation = ownerId && date && hours > 0 && member
    ? validateAssignment(tasks, ownerId, date, hours, member.capacity_hours)
    : null;

  const handleSubmit = () => {
    if (!episodeId) { toast('⚠ בחר אפיזודה', 'warn'); return; }
    if (!taskType) { toast('⚠ בחר סוג משימה', 'warn'); return; }
    if (!ownerId) { toast('⚠ בחר מבצע', 'warn'); return; }
    if (!date) { toast('⚠ בחר תאריך', 'warn'); return; }
    if (hours <= 0 || hours > 16) { toast('⚠ שעות לא תקינות', 'warn'); return; }
    if (validation?.blocked) { toast(validation.message ?? '⚠ עומס יתר', 'warn'); return; }

    const id = 't' + Date.now();
    upsertTask.mutate(
      {
        id,
        episode_id: episodeId,
        type: taskType,
        owner_id: ownerId,
        date,
        hours,
        status: 'לא התחיל',
        notes,
        actual_hours: 0,
        priority,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        onSuccess: () => {
          const name = getTeamMember(ownerId)?.name ?? ownerId;
          toast(`✓ ${taskType} שובץ ל-${name} ב-${formatDisplayDate(date)}`, 'ok');
          setTaskType('');
          setNotes('');
        },
        onError: () => toast('⚠ שגיאה בשמירה', 'warn'),
      }
    );
  };

  return (
    <AppShell>
      {availEps.length === 0 ? (
        <div className="bg-pf-surface border border-pf-border rounded-pf p-10 text-center text-pf-text3">
          אין אפיזודות פעילות לשיבוץ — כל האפיזודות בסטטוס הושלם
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            {/* Estimate mode selector */}
            <div className="bg-pf-surface border border-pf-border rounded-pf overflow-hidden mb-3">
              <div className="flex items-center justify-between p-3 px-4 border-b border-pf-border">
                <span className="text-xs font-extrabold">⏱ מצב זמן ברירת מחדל לשיבוצים</span>
              </div>
              <div className="p-3 px-4">
                <div className="text-[11px] text-pf-text2 mb-2.5">
                  בחר בסיס לחישוב שעות בשיבוץ. ניתן לשנות לכל משימה בנפרד.
                </div>
                <div className="flex gap-2">
                  {(['worst', 'avg', 'fast'] as EstimateMode[]).map(mode => (
                    <button
                      key={mode}
                      onClick={() => setEstimateMode(mode)}
                      className={`flex-1 rounded-pf-sm border p-2 text-center transition-all ${
                        estimateMode === mode
                          ? 'border-pf-accent bg-[rgba(200,241,53,.1)]'
                          : 'border-pf-border bg-pf-surface hover:border-pf-accent'
                      }`}
                    >
                      <div className="text-[9px] font-bold text-pf-text3 uppercase tracking-wider mb-0.5">
                        {mode === 'worst' ? 'Worst' : mode === 'avg' ? 'Average' : 'Fast'}
                      </div>
                      <div className={`text-base font-black ${
                        mode === 'worst' ? 'text-pf-red' : mode === 'fast' ? 'text-pf-green' : 'text-pf-yellow'
                      }`}>
                        {mode === 'worst' ? '⬆' : mode === 'fast' ? '⬇' : '—'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Assignment form */}
            <div className="bg-pf-surface border border-pf-border rounded-pf overflow-hidden">
              <div className="flex items-center justify-between p-3 px-4 border-b border-pf-border">
                <span className="text-xs font-extrabold">✦ שיבוץ משימה</span>
              </div>
              <div className="p-3 px-4">
                <div className="grid grid-cols-2 gap-2.5 mb-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider">אפיזודה</label>
                    <select value={episodeId} onChange={e => setEpisodeId(e.target.value)} className="bg-pf-surface2 border border-pf-border rounded-pf-sm px-2.5 py-2 text-pf-text text-[12.5px] outline-none focus:border-pf-accent">
                      {availEps.map(ep => <option key={ep.id} value={ep.id}>{ep.id}</option>)}
                    </select>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider">שלב / סוג משימה</label>
                    <select value={taskType} onChange={e => { setTaskType(e.target.value); setOwnerId(''); }} className="bg-pf-surface2 border border-pf-border rounded-pf-sm px-2.5 py-2 text-pf-text text-[12.5px] outline-none focus:border-pf-accent">
                      <option value="">— בחר משימה —</option>
                      {Object.keys(TASK_TYPES).map(k => <option key={k} value={k}>{k}</option>)}
                    </select>
                  </div>
                </div>

                {/* Time estimates */}
                {selectedType && (
                  <div className="bg-pf-surface3 border border-pf-border rounded-pf-sm p-2.5 px-3.5 mb-3">
                    <div className="text-[10px] font-extrabold text-pf-text3 uppercase tracking-wider mb-2">זמן משוער למשימה זו</div>
                    <div className="flex gap-2">
                      {([
                        { key: 'worst' as const, label: 'Worst', val: selectedType.worst, color: 'text-pf-red' },
                        { key: 'avg' as const, label: 'Avg', val: selectedType.avg, color: 'text-pf-yellow' },
                        { key: 'fast' as const, label: 'Fast', val: selectedType.fast, color: 'text-pf-green' },
                      ]).map(est => (
                        <button
                          key={est.key}
                          onClick={() => {
                            setEstimateMode(est.key);
                            if (est.val != null) setHours(est.val);
                          }}
                          className={`flex-1 rounded-pf-sm border p-2 text-center transition-all cursor-pointer ${
                            estimateMode === est.key ? 'border-pf-accent bg-[rgba(200,241,53,.1)]' : 'border-pf-border bg-pf-surface'
                          }`}
                        >
                          <div className="text-[9px] font-bold text-pf-text3 uppercase tracking-wider mb-0.5">{est.label}</div>
                          <div className={`text-lg font-black ${est.color}`}>{est.val != null ? est.val + 'h' : '—'}</div>
                        </button>
                      ))}
                    </div>
                    {selectedType.note && <div className="text-[10px] text-pf-text3 mt-1.5">{selectedType.note}</div>}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-2.5 mb-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider">מבצע</label>
                    <select value={ownerId} onChange={e => setOwnerId(e.target.value)} className="bg-pf-surface2 border border-pf-border rounded-pf-sm px-2.5 py-2 text-pf-text text-[12.5px] outline-none focus:border-pf-accent">
                      <option value="">בחר מבצע...</option>
                      {TEAM.map(t => <option key={t.id} value={t.id}>{t.name} — {t.role}</option>)}
                    </select>
                    {selectedType && ownerId === selectedType.owner && (
                      <div className="text-[10px] text-pf-accent mt-0.5">💡 המבצע המוצע: {getTeamMember(selectedType.owner)?.name}</div>
                    )}
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider">תאריך</label>
                    <input type="date" value={date} onChange={e => setDate(e.target.value)} className="bg-pf-surface2 border border-pf-border rounded-pf-sm px-2.5 py-2 text-pf-text text-[12.5px] outline-none focus:border-pf-accent" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 mb-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider">שעות</label>
                    <input type="number" value={hours} onChange={e => setHours(parseFloat(e.target.value) || 0)} min="0.5" max="16" step="0.5" className="bg-pf-surface2 border border-pf-border rounded-pf-sm px-2.5 py-2 text-pf-text text-[12.5px] outline-none focus:border-pf-accent" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider">עדיפות</label>
                    <select value={priority} onChange={e => setPriority(e.target.value as typeof priority)} className="bg-pf-surface2 border border-pf-border rounded-pf-sm px-2.5 py-2 text-pf-text text-[12.5px] outline-none focus:border-pf-accent">
                      <option value="רגיל">רגיל</option>
                      <option value="דחוף">דחוף</option>
                      <option value="נמוך">נמוך</option>
                    </select>
                  </div>
                </div>

                {/* Capacity warning */}
                {validation?.blocked && (
                  <div className="rounded-pf-sm px-3 py-2 mb-3 text-xs flex items-center gap-2 bg-[rgba(255,77,109,.1)] border border-[rgba(255,77,109,.22)] text-pf-red">
                    <span>⚠</span><span>{validation.message}</span>
                  </div>
                )}
                {validation?.warning && (
                  <div className="rounded-pf-sm px-3 py-2 mb-3 text-xs flex items-center gap-2 bg-[rgba(255,209,102,.1)] border border-[rgba(255,209,102,.2)] text-pf-yellow">
                    <span>⚡</span><span>{validation.message}</span>
                  </div>
                )}
                {validation && !validation.blocked && !validation.warning && ownerId && (
                  <div className="rounded-pf-sm px-3 py-2 mb-3 text-xs flex items-center gap-2 bg-[rgba(61,220,151,.1)] border border-[rgba(61,220,151,.2)] text-pf-green">
                    <span>✓</span>
                    <span>{member?.name} פנוי/ה — יישארו {((member?.capacity_hours ?? 8) - getScheduledHours(tasks, ownerId, date) - hours).toFixed(1)}h</span>
                  </div>
                )}

                <div className="mb-3">
                  <label className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider block mb-1">הערות</label>
                  <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={2} placeholder="הערות נוספות..." className="w-full bg-pf-surface2 border border-pf-border rounded-pf-sm px-2.5 py-2 text-pf-text text-[12.5px] outline-none focus:border-pf-accent resize-vertical min-h-[60px]" />
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={validation?.blocked}
                  className="w-full p-2.5 bg-pf-accent text-[#0d0e13] rounded-pf-sm font-bold text-xs hover:bg-[#b8e02e] transition-colors disabled:opacity-35 disabled:cursor-not-allowed"
                >
                  שבץ משימה
                </button>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-pf-surface border border-pf-border rounded-pf overflow-hidden">
              <div className="flex items-center justify-between p-3 px-4 border-b border-pf-border">
                <span className="text-xs font-extrabold">◉ עומס צוות — {date ? formatDisplayDate(date) : ''}</span>
              </div>
              <div className="p-3 px-4">
                <CapacityBars tasks={tasks} date={date} />
              </div>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
