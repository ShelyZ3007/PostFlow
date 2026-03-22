'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase, isSupabaseConfigured } from '@/lib/supabase/client';
import type { Task } from '@/types';
import { DEMO_TASKS } from '@/lib/constants/demoData';

async function fetchTasks(): Promise<Task[]> {
  if (!isSupabaseConfigured()) return DEMO_TASKS;

  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .order('date');

  if (error) throw error;
  return (data ?? []) as Task[];
}

export function useTasksQuery() {
  return useQuery({
    queryKey: ['tasks'],
    queryFn: fetchTasks,
    staleTime: 30_000,
  });
}

export function useUpsertTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (task: Partial<Task> & { id: string }) => {
      if (!isSupabaseConfigured()) {
        queryClient.setQueryData<Task[]>(['tasks'], (old = []) => {
          const idx = old.findIndex(t => t.id === task.id);
          if (idx >= 0) {
            const updated = [...old];
            updated[idx] = { ...updated[idx], ...task };
            return updated;
          }
          return [...old, task as Task];
        });
        return task;
      }

      const { error } = await supabase.from('tasks').upsert(task);
      if (error) throw error;
      return task;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });
}

export function useUpdateTaskStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: string; status?: string; actual_hours?: number; notes?: string }) => {
      if (!isSupabaseConfigured()) {
        queryClient.setQueryData<Task[]>(['tasks'], (old = []) => {
          return old.map(t => t.id === id ? ({ ...t, ...updates } as Task) : t);
        });
        return;
      }

      const { error } = await supabase.from('tasks').update(updates).eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });
}
