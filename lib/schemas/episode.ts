import { z } from 'zod';

export const addEpisodeSchema = z.object({
  id: z.string()
    .min(1, 'שם נדרש')
    .regex(/^[A-Za-z0-9]+$/, 'שם אפיזודה לא תקין'),
  deadline: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'תאריך לא תקין'),
});

export type AddEpisodeInput = z.infer<typeof addEpisodeSchema>;
