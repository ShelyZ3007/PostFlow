'use client';

import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { useTasksQuery } from '@/lib/hooks/useTasksQuery';
import { useEpisodesQuery, useAddEpisode } from '@/lib/hooks/useEpisodesQuery';
import { StageTag } from '@/components/shared/StageTag';
import { EpisodeDetailModal } from '@/components/shared/EpisodeDetailModal';
import { Modal } from '@/components/shared/Modal';
import { formatDisplayDate, getOffsetDateString } from '@/lib/utils/dates';
import { toast } from '@/components/shared/Toast';
import type { Episode } from '@/types';

export default function EpisodesPage() {
  const { data: tasks = [] } = useTasksQuery();
  const { data: episodes = [] } = useEpisodesQuery();
  const addEpisode = useAddEpisode();

  const [modalEp, setModalEp] = useState<Episode | null>(null);
  const [showNew, setShowNew] = useState(false);
  const [newId, setNewId] = useState('');
  const [newDeadline, setNewDeadline] = useState(getOffsetDateString(14));

  const handleAdd = () => {
    const id = newId.trim().toUpperCase();
    if (!id) { toast('⚠ שם נדרש', 'warn'); return; }
    if (episodes.find(e => e.id === id)) { toast(`⚠ אפיזודה ${id} כבר קיימת`, 'warn'); return; }

    addEpisode.mutate(
      { id, deadline: newDeadline },
      {
        onSuccess: () => {
          toast(`✓ אפיזודה ${id} נוספה`, 'ok');
          setShowNew(false);
          setNewId('');
        },
        onError: () => toast('⚠ שגיאה בשמירה', 'warn'),
      }
    );
  };

  return (
    <AppShell>
      <div className="bg-pf-surface border border-pf-border rounded-pf overflow-hidden">
        <div className="flex items-center justify-between p-3 px-4 border-b border-pf-border">
          <span className="text-xs font-extrabold">◱ כל האפיזודות</span>
          <button onClick={() => setShowNew(true)} className="px-3 py-1 bg-pf-accent text-[#0d0e13] rounded-pf-sm text-[11px] font-bold hover:bg-[#b8e02e] transition-colors">
            + אפיזודה חדשה
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 px-3 border-b border-pf-border text-right whitespace-nowrap">אפיזודה</th>
                <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 px-3 border-b border-pf-border text-right whitespace-nowrap">שלב</th>
                <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 px-3 border-b border-pf-border text-right whitespace-nowrap">חומרים</th>
                <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 px-3 border-b border-pf-border text-right whitespace-nowrap">דדליין</th>
                <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 px-3 border-b border-pf-border text-right whitespace-nowrap">משימות פתוחות</th>
                <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 px-3 border-b border-pf-border text-right whitespace-nowrap">סטטוס</th>
                <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 px-3 border-b border-pf-border text-right whitespace-nowrap" />
              </tr>
            </thead>
            <tbody>
              {episodes.map(ep => {
                const open = tasks.filter(t => t.episode_id === ep.id && t.status !== 'הושלם' && t.status !== 'חסום').length;
                const blocked = tasks.filter(t => t.episode_id === ep.id && t.status === 'חסום').length;
                return (
                  <tr key={ep.id} className="hover:bg-white/[.013]">
                    <td className="p-2 px-3 border-b border-pf-border/50 text-[12.5px] font-bold">{ep.id}</td>
                    <td className="p-2 px-3 border-b border-pf-border/50 text-[12.5px]"><StageTag stage={ep.stage} /></td>
                    <td className="p-2 px-3 border-b border-pf-border/50 text-[12.5px]">
                      {ep.materials_ready
                        ? <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[rgba(61,220,151,.1)] text-pf-green">✓ מלא</span>
                        : <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[rgba(255,77,109,.1)] text-pf-red">⚠ חסר</span>}
                    </td>
                    <td className="p-2 px-3 border-b border-pf-border/50 text-[12.5px]">{formatDisplayDate(ep.deadline)}</td>
                    <td className={`p-2 px-3 border-b border-pf-border/50 text-[12.5px] ${open + blocked > 0 ? 'text-pf-yellow' : 'text-pf-green'}`}>
                      {open}{blocked > 0 && <span className="text-pf-red text-[10px]"> ({blocked} חסום)</span>}
                    </td>
                    <td className="p-2 px-3 border-b border-pf-border/50 text-[12.5px]">
                      {ep.blocked
                        ? <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[rgba(255,77,109,.1)] text-pf-red">חסום</span>
                        : ep.stage === 'הושלם'
                          ? <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[rgba(61,220,151,.1)] text-pf-green">הושלם</span>
                          : <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[rgba(61,220,151,.1)] text-pf-green">תקין</span>}
                    </td>
                    <td className="p-2 px-3 border-b border-pf-border/50 text-[12.5px]">
                      <button onClick={() => setModalEp(ep)} className="px-2 py-0.5 rounded-pf-sm border border-pf-border bg-transparent text-pf-text2 text-[10px] font-bold hover:bg-pf-surface2 transition-colors">
                        פרטים
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <EpisodeDetailModal episode={modalEp} tasks={tasks} open={!!modalEp} onClose={() => setModalEp(null)} />

      <Modal open={showNew} onClose={() => setShowNew(false)}>
        <div className="text-base font-black mb-4">+ אפיזודה חדשה</div>
        <div className="grid grid-cols-2 gap-2.5 mb-4">
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider">שם</label>
            <input value={newId} onChange={e => setNewId(e.target.value)} placeholder="S02E12" className="bg-pf-surface2 border border-pf-border rounded-pf-sm px-2.5 py-2 text-pf-text text-[12.5px] outline-none focus:border-pf-accent" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider">דדליין</label>
            <input type="date" value={newDeadline} onChange={e => setNewDeadline(e.target.value)} className="bg-pf-surface2 border border-pf-border rounded-pf-sm px-2.5 py-2 text-pf-text text-[12.5px] outline-none focus:border-pf-accent" />
          </div>
        </div>
        <div className="flex gap-2 justify-end">
          <button onClick={() => setShowNew(false)} className="px-3 py-1.5 rounded-pf-sm border border-pf-border bg-transparent text-pf-text2 text-xs font-bold hover:bg-pf-surface2 transition-colors">ביטול</button>
          <button onClick={handleAdd} className="px-3 py-1.5 rounded-pf-sm bg-pf-accent text-[#0d0e13] text-xs font-bold hover:bg-[#b8e02e] transition-colors">שמור</button>
        </div>
      </Modal>
    </AppShell>
  );
}
