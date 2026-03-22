'use client';

import { STAGE_COLORS } from '@/lib/constants/stages';

export function StageTag({ stage }: { stage: string }) {
  const color = STAGE_COLORS[stage] ?? { fg: '#888', bg: 'rgba(0,0,0,.2)' };
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap"
      style={{ background: color.bg, color: color.fg }}
    >
      {stage}
    </span>
  );
}
