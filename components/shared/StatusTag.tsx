'use client';

import type { TaskStatus } from '@/types';

const STATUS_STYLES: Record<TaskStatus, string> = {
  'הושלם':    'bg-[rgba(61,220,151,.1)] text-pf-green',
  'בביצוע':   'bg-[rgba(255,209,102,.1)] text-pf-yellow',
  'חסום':     'bg-[rgba(255,77,109,.1)] text-pf-red',
  'לא התחיל': 'bg-[rgba(80,85,107,.15)] text-pf-text2',
};

export function StatusTag({ status }: { status: TaskStatus }) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap ${STATUS_STYLES[status] ?? STATUS_STYLES['לא התחיל']}`}>
      {status}
    </span>
  );
}
