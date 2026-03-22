'use client';

import type { Episode, Task } from '@/types';
import { Modal } from './Modal';
import { StageTag } from './StageTag';
import { StatusTag } from './StatusTag';
import { formatDisplayDate } from '@/lib/utils/dates';
import { TASK_TYPES } from '@/lib/constants/taskTypes';
import { getTeamMember } from '@/lib/constants/team';

interface Props {
  episode: Episode | null;
  tasks: Task[];
  open: boolean;
  onClose: () => void;
}

export function EpisodeDetailModal({ episode, tasks, open, onClose }: Props) {
  if (!episode) return null;
  const epTasks = tasks.filter(t => t.episode_id === episode.id);

  return (
    <Modal open={open} onClose={onClose}>
      <div className="text-base font-black mb-4">📺 {episode.id}</div>
      <div className="flex gap-2 flex-wrap mb-4">
        <StageTag stage={episode.stage} />
        {episode.blocked && (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[rgba(255,77,109,.1)] text-pf-red">חסום</span>
        )}
        {!episode.materials_ready && (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[rgba(255,77,109,.1)] text-pf-red">חומרים חסרים</span>
        )}
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[rgba(80,85,107,.15)] text-pf-text2">
          דדליין: {formatDisplayDate(episode.deadline)}
        </span>
      </div>

      <div className="text-[10px] font-extrabold text-pf-text uppercase tracking-wider mb-2.5 flex items-center gap-2">
        משימות
        <span className="flex-1 h-px bg-pf-border" />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 border-b border-pf-border text-right">שלב</th>
              <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 border-b border-pf-border text-right">משימה</th>
              <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 border-b border-pf-border text-right">מבצע</th>
              <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 border-b border-pf-border text-right">תאריך</th>
              <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 border-b border-pf-border text-right">Avg</th>
              <th className="text-[10px] font-bold text-pf-text3 uppercase tracking-wider p-2 border-b border-pf-border text-right">סטטוס</th>
            </tr>
          </thead>
          <tbody>
            {epTasks.map(t => {
              const td = TASK_TYPES[t.type];
              return (
                <tr key={t.id} className="hover:bg-white/[.013]">
                  <td className="p-2 border-b border-pf-border/50 text-[12.5px]">
                    <StageTag stage={td?.stage ?? ''} />
                  </td>
                  <td className="p-2 border-b border-pf-border/50 text-[12.5px]">{t.type}</td>
                  <td className="p-2 border-b border-pf-border/50 text-[12.5px]">{getTeamMember(t.owner_id)?.name ?? t.owner_id}</td>
                  <td className="p-2 border-b border-pf-border/50 text-[12.5px]">{formatDisplayDate(t.date)}</td>
                  <td className="p-2 border-b border-pf-border/50 text-[12.5px]">{td?.avg ? td.avg + 'h' : '—'}</td>
                  <td className="p-2 border-b border-pf-border/50 text-[12.5px]">
                    <StatusTag status={t.status} />
                  </td>
                </tr>
              );
            })}
            {epTasks.length === 0 && (
              <tr>
                <td colSpan={6} className="p-4 text-center text-pf-text3">אין משימות</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex gap-2 mt-4 justify-end">
        <button
          onClick={onClose}
          className="px-3 py-1.5 rounded-pf-sm border border-pf-border bg-transparent text-pf-text2 text-xs font-bold hover:bg-pf-surface2 hover:text-pf-text transition-colors"
        >
          סגור
        </button>
      </div>
    </Modal>
  );
}
