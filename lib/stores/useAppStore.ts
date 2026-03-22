'use client';

import { create } from 'zustand';
import type { RoleId, EstimateMode } from '@/types';

interface AppState {
  currentRole: RoleId | null;
  estimateMode: EstimateMode;
  stageFilter: string;
  calendarView: 'month' | 'week';
  calMonth: number;
  calYear: number;

  setRole: (role: RoleId | null) => void;
  setEstimateMode: (mode: EstimateMode) => void;
  setStageFilter: (filter: string) => void;
  setCalendarView: (view: 'month' | 'week') => void;
  setCalMonth: (month: number) => void;
  setCalYear: (year: number) => void;
  navigateCalendar: (direction: 1 | -1) => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentRole: null,
  estimateMode: 'avg',
  stageFilter: 'all',
  calendarView: 'month',
  calMonth: new Date().getMonth(),
  calYear: new Date().getFullYear(),

  setRole: (role) => set({ currentRole: role }),
  setEstimateMode: (mode) => set({ estimateMode: mode }),
  setStageFilter: (filter) => set({ stageFilter: filter }),
  setCalendarView: (view) => set({ calendarView: view }),
  setCalMonth: (month) => set({ calMonth: month }),
  setCalYear: (year) => set({ calYear: year }),
  navigateCalendar: (direction) =>
    set((state) => {
      let month = state.calMonth + direction;
      let year = state.calYear;
      if (month < 0) { month = 11; year--; }
      if (month > 11) { month = 0; year++; }
      return { calMonth: month, calYear: year };
    }),
}));
