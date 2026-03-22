import { z } from 'zod';

export const assignTaskSchema = z.object({
  episode_id: z.string().min(1, 'בחר אפיזודה'),
  type: z.string().min(1, 'בחר סוג משימה'),
  owner_id: z.string().min(1, 'בחר מבצע'),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'תאריך לא תקין'),
  hours: z.number()
    .min(0.5, 'מינימום 0.5 שעות')
    .max(16, 'מקסימום 16 שעות'),
  priority: z.enum(['נמוך', 'רגיל', 'דחוף']).default('רגיל'),
  notes: z.string().max(500).default(''),
});

export const updateTaskSchema = z.object({
  status: z.enum(['לא התחיל', 'בביצוע', 'חסום']),
  actual_hours: z.number().min(0).max(24),
  notes: z.string().max(500),
});

export type AssignTaskInput = z.infer<typeof assignTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
