import type { Task, CapacityState } from '@/types';

export function getScheduledHours(tasks: Task[], ownerId: string, date: string): number {
  const sum = tasks
    .filter(t => t.owner_id === ownerId && t.date === date && t.status !== 'הושלם')
    .reduce((s, t) => s + Number(t.hours), 0);
  return Math.round(sum * 10) / 10;
}

export function getCapacityState(used: number, capacity: number): CapacityState {
  const percent = capacity > 0 ? (used / capacity) * 100 : 0;
  return {
    used: Math.round(used * 10) / 10,
    capacity,
    percent,
    level: percent >= 100 ? 'over' : percent >= 75 ? 'warn' : 'ok',
    remaining: Math.round((capacity - used) * 10) / 10,
  };
}

export function validateAssignment(
  tasks: Task[],
  ownerId: string,
  date: string,
  newHours: number,
  capacityHours: number
): { blocked: boolean; warning: boolean; message: string | null } {
  const used = getScheduledHours(tasks, ownerId, date);
  const total = used + newHours;

  if (total > capacityHours) {
    return {
      blocked: true,
      warning: false,
      message: `חסום: ${ownerId} כבר ב-${used}h ביום זה. הוספת ${newHours}h = ${total}h מתוך ${capacityHours}h.`,
    };
  }
  if (total >= capacityHours * 0.75) {
    return {
      blocked: false,
      warning: true,
      message: `שים לב: ${ownerId} יגיע ל-${total}h (${Math.round((total / capacityHours) * 100)}% קיבולת).`,
    };
  }
  return { blocked: false, warning: false, message: null };
}
