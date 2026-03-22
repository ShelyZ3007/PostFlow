export type TaskStatus = 'לא התחיל' | 'בביצוע' | 'חסום' | 'הושלם';
export type TaskPriority = 'נמוך' | 'רגיל' | 'דחוף';
export type EstimateMode = 'worst' | 'avg' | 'fast';

export interface Task {
  id: string;
  episode_id: string;
  type: string;
  owner_id: string;
  date: string;
  hours: number;
  status: TaskStatus;
  notes: string;
  actual_hours: number;
  priority: TaskPriority;
  created_at: string;
  updated_at: string;
}

export interface Episode {
  id: string;
  stage: string;
  deadline: string;
  materials_ready: boolean;
  blocked: boolean;
  notes: string;
}

export interface Material {
  episode_id: string;
  material_type: string;
  received: boolean;
  received_date: string | null;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  capacity_hours: number;
  dot_color: string;
}

export interface TaskTypeDefinition {
  stage: string;
  owner: string;
  worst: number | null;
  avg: number | null;
  fast: number | null;
  note?: string;
}

export type RoleId =
  | 'sarit' | 'management'
  | 'cavan' | 'rachel' | 'coraline'
  | 'hen' | 'noa' | 'tomer'
  | 'oren' | 'daniel' | 'nir'
  | 'asaf' | 'michal' | 'omri';

export interface UserRole {
  id: RoleId;
  label: string;
  sub: string;
  dot: string;
  views: string[];
  canAssign: boolean;
  canViewAll: boolean;
  icon: string;
}

export interface CapacityState {
  used: number;
  capacity: number;
  percent: number;
  level: 'ok' | 'warn' | 'over';
  remaining: number;
}

export interface NavDef {
  id: string;
  label: string;
  icon: string;
}
