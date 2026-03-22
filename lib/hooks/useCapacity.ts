'use client';

import { useMemo } from 'react';
import type { Task } from '@/types';
import { TEAM } from '@/lib/constants/team';
import { getScheduledHours, getCapacityState } from '@/lib/utils/capacity';

export function useCapacityForDate(tasks: Task[], date: string) {
  return useMemo(() => {
    return TEAM.map(member => {
      const used = getScheduledHours(tasks, member.id, date);
      const state = getCapacityState(used, member.capacity_hours);
      return { member, ...state };
    });
  }, [tasks, date]);
}

export type MemberCapacity = ReturnType<typeof useCapacityForDate>[number];
