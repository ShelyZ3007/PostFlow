import type { TeamMember } from '@/types';

export const TEAM: TeamMember[] = [
  { id: 'cavan',    name: 'Cavan',    role: 'Ingest/Tech',      capacity_hours: 8, dot_color: '#5b9cf6' },
  { id: 'rachel',   name: 'Rachel',   role: 'Offline Edit',     capacity_hours: 8, dot_color: '#a78bfa' },
  { id: 'coraline', name: 'Coraline', role: 'Offline Edit',     capacity_hours: 8, dot_color: '#a78bfa' },
  { id: 'hen',      name: 'Hen',      role: 'Graphics',         capacity_hours: 8, dot_color: '#3ddc97' },
  { id: 'noa',      name: 'Noa',      role: 'Graphics/Trailer', capacity_hours: 8, dot_color: '#3ddc97' },
  { id: 'tomer',    name: 'Tomer',    role: 'Graphics',         capacity_hours: 8, dot_color: '#3ddc97' },
  { id: 'oren',     name: 'Oren',     role: 'Trailer',          capacity_hours: 8, dot_color: '#fb8b3c' },
  { id: 'daniel',   name: 'Daniel',   role: 'Music',            capacity_hours: 8, dot_color: '#ffd166' },
  { id: 'nir',      name: 'Nir',      role: 'Sound Editing',    capacity_hours: 8, dot_color: '#ff4d6d' },
  { id: 'asaf',     name: 'Asaf',     role: 'QA/Review',        capacity_hours: 8, dot_color: '#ff4d6d' },
  { id: 'michal',   name: 'Michal',   role: 'Content QA',       capacity_hours: 8, dot_color: '#fb8b3c' },
  { id: 'omri',     name: 'Omri',     role: 'CMS Upload',       capacity_hours: 8, dot_color: '#5b9cf6' },
];

export function getTeamMember(id: string): TeamMember | undefined {
  return TEAM.find(t => t.id === id);
}
