'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase, isSupabaseConfigured } from '@/lib/supabase/client';
import type { Episode } from '@/types';
import { DEMO_EPISODES } from '@/lib/constants/demoData';

async function fetchEpisodes(): Promise<Episode[]> {
  if (!isSupabaseConfigured()) return DEMO_EPISODES;

  const { data, error } = await supabase
    .from('episodes')
    .select('*');

  if (error) throw error;
  return (data ?? []) as Episode[];
}

export function useEpisodesQuery() {
  return useQuery({
    queryKey: ['episodes'],
    queryFn: fetchEpisodes,
    staleTime: 30_000,
  });
}

export function useAddEpisode() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (episode: { id: string; deadline: string }) => {
      const newEp: Episode = {
        id: episode.id,
        stage: 'Ingest & Prep',
        deadline: episode.deadline,
        materials_ready: false,
        blocked: false,
        notes: '',
      };

      if (!isSupabaseConfigured()) {
        queryClient.setQueryData<Episode[]>(['episodes'], (old = []) => [...old, newEp]);
        return newEp;
      }

      const { error } = await supabase.from('episodes').insert({
        id: newEp.id,
        stage: newEp.stage,
        deadline: newEp.deadline,
        materials_ready: newEp.materials_ready,
        blocked: newEp.blocked,
      });
      if (error) throw error;
      return newEp;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['episodes'] });
    },
  });
}
