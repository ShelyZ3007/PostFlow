import type { UserRole, NavDef } from '@/types';

export const ROLES: UserRole[] = [
  {
    id: 'sarit',
    label: 'שרית',
    sub: 'מנהלת — גישה מלאה',
    dot: '#c8f135',
    views: ['dashboard', 'calendar', 'pipeline', 'assign', 'capacity', 'episodes', 'worklog'],
    canAssign: true,
    canViewAll: true,
    icon: '👑',
  },
  {
    id: 'management',
    label: 'הנהלה',
    sub: 'צפייה בלבד',
    dot: '#a78bfa',
    views: ['dashboard', 'calendar', 'pipeline'],
    canAssign: false,
    canViewAll: true,
    icon: '📊',
  },
  {
    id: 'cavan',    label: 'Cavan',    sub: 'Ingest & Tech',    dot: '#5b9cf6', views: ['my-board'], canAssign: false, canViewAll: false, icon: '⚙️',
  },
  {
    id: 'rachel',   label: 'Rachel',   sub: 'Offline Editor',   dot: '#a78bfa', views: ['my-board'], canAssign: false, canViewAll: false, icon: '✂️',
  },
  {
    id: 'coraline', label: 'Coraline', sub: 'Offline Editor',   dot: '#a78bfa', views: ['my-board'], canAssign: false, canViewAll: false, icon: '✂️',
  },
  {
    id: 'hen',      label: 'Hen',      sub: 'Graphics',         dot: '#3ddc97', views: ['my-board'], canAssign: false, canViewAll: false, icon: '✂️',
  },
  {
    id: 'noa',      label: 'Noa',      sub: 'Graphics/Trailer', dot: '#3ddc97', views: ['my-board'], canAssign: false, canViewAll: false, icon: '✂️',
  },
  {
    id: 'tomer',    label: 'Tomer',    sub: 'Graphics',         dot: '#3ddc97', views: ['my-board'], canAssign: false, canViewAll: false, icon: '✂️',
  },
  {
    id: 'oren',     label: 'Oren',     sub: 'Trailer Editor',   dot: '#fb8b3c', views: ['my-board'], canAssign: false, canViewAll: false, icon: '🎬',
  },
  {
    id: 'daniel',   label: 'Daniel',   sub: 'Music',            dot: '#ffd166', views: ['my-board'], canAssign: false, canViewAll: false, icon: '🎵',
  },
  {
    id: 'nir',      label: 'Nir',      sub: 'Sound Editing',    dot: '#ff4d6d', views: ['my-board'], canAssign: false, canViewAll: false, icon: '🎚️',
  },
  {
    id: 'asaf',     label: 'Asaf',     sub: 'QA / Review',      dot: '#ff4d6d', views: ['my-board'], canAssign: false, canViewAll: false, icon: '🔍',
  },
  {
    id: 'michal',   label: 'Michal',   sub: 'Content QA',       dot: '#fb8b3c', views: ['my-board'], canAssign: false, canViewAll: false, icon: '🔍',
  },
  {
    id: 'omri',     label: 'Omri',     sub: 'CMS Upload',       dot: '#5b9cf6', views: ['my-board'], canAssign: false, canViewAll: false, icon: '📤',
  },
];

export const NAV_DEFS: NavDef[] = [
  { id: 'dashboard', label: 'דשבורד',     icon: '⬛' },
  { id: 'calendar',  label: 'לוח שנה',    icon: '📅' },
  { id: 'pipeline',  label: 'פייפליין',   icon: '▶' },
  { id: 'assign',    label: 'שיבוץ',      icon: '✦' },
  { id: 'capacity',  label: 'עומס צוות',  icon: '◉' },
  { id: 'episodes',  label: 'אפיזודות',   icon: '◱' },
  { id: 'worklog',   label: 'שעות עבודה', icon: '◷' },
  { id: 'my-board',  label: 'הלוח שלי',   icon: '◈' },
];

export function getRole(id: string): UserRole | undefined {
  return ROLES.find(r => r.id === id);
}

export function getNavDefsForRole(roleId: string): NavDef[] {
  const role = getRole(roleId);
  if (!role) return [];
  return NAV_DEFS.filter(nav => role.views.includes(nav.id));
}
