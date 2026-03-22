'use client';

import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { useTasksQuery } from '@/lib/hooks/useTasksQuery';
import { useEpisodesQuery } from '@/lib/hooks/useEpisodesQuery';
import { EpisodeDetailModal } from '@/components/shared/EpisodeDetailModal';
import { STAGES, STAGE_COLORS } from '@/lib/constants/stages';
import { getTeamMember } from '@/lib/constants/team';
import { formatDisplayDate } from '@/lib/utils/dates';
import type { Episode } from '@/types';

export default function PipelinePage() {
  const { data: tasks = [] } = useTasksQuery();
  const { data: episodes = [] } = useEpisodesQuery();
  const [modalEp, setModalEp] = useState<Episode | null>(null);

  const allStages = [...STAGES, 'הושלם'];

  return (
    <AppShell>
      <div className="flex gap-2.5 overflow-x-auto pb-1.5">
        {allStages.map(stage => {
          const stageEps = episodes.filter(e => e.stage === stage);
          const c = STAGE_COLORS[stage] ?? { fg: '#888' };

          return (
            <div key={stage} className="min-w-[155px] shrink-0">
              <div className="text-[10px] font-extrabold uppercase tracking-widest mb-2 flex items-center justify-between" style={{ color: c.fg }}>
                {stage}
                <span className="text-pf-text3">{stageEps.length}</span>
              </div>

              {stageEps.map(ep => {
                const epTasks = tasks.filter(t => t.episode_id === ep.id && t.status !== 'הושלם');
                const ownerSet = new Set(epTasks.map(t => getTeamMember(t.owner_id)?.name ?? t.owner_id));
                const owners = Array.from(ownerSet).slice(0, 3).join(', ') || (ep.stage === 'הושלם' ? '—' : 'לא שובץ');

                return (
                  <div
                    key={ep.id}
                    onClick={() => setModalEp(ep)}
                    className="bg-pf-surface2 border border-pf-border rounded-pf-sm p-2.5 mb-[7px] cursor-pointer hover:-translate-y-px transition-transform"
                    style={{ borderColor: `${c.fg}28` }}
                  >
                    <div className="text-xs font-extrabold mb-1">{ep.id}</div>
                    <div className="text-[10px] text-pf-text3 leading-relaxed">
                      צוות: {owners}<br />
                      דדליין: {formatDisplayDate(ep.deadline)}<br />
                      משימות פתוחות: {epTasks.length}
                    </div>
                    <div className="flex gap-0.5 mt-[7px] flex-wrap">
                      {ep.blocked && <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[rgba(255,77,109,.1)] text-pf-red">חסום</span>}
                      {!ep.materials_ready && <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[rgba(255,77,109,.1)] text-pf-red">חומרים</span>}
                      {!ep.blocked && ep.materials_ready && <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[rgba(61,220,151,.1)] text-pf-green">תקין</span>}
                    </div>
                  </div>
                );
              })}

              {stageEps.length === 0 && (
                <div className="text-[11px] text-pf-text3 py-2 px-0.5">אין</div>
              )}
            </div>
          );
        })}
      </div>

      <EpisodeDetailModal episode={modalEp} tasks={tasks} open={!!modalEp} onClose={() => setModalEp(null)} />
    </AppShell>
  );
}
