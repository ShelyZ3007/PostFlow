import type { Task, Episode } from '@/types';

export const DEMO_TASKS: Task[] = [
  { id: 't1',  episode_id: 'S02E07', type: 'Graphics - Hen',              owner_id: 'hen',      date: '2025-03-16', hours: 2,    status: 'הושלם',    notes: '', actual_hours: 2,    priority: 'רגיל', created_at: '', updated_at: '' },
  { id: 't2',  episode_id: 'S02E07', type: 'Reframe - Noa',              owner_id: 'noa',      date: '2025-03-16', hours: 2.5,  status: 'הושלם',    notes: '', actual_hours: 2.5,  priority: 'רגיל', created_at: '', updated_at: '' },
  { id: 't3',  episode_id: 'S02E07', type: 'Episode Logging (Rachel)',    owner_id: 'rachel',   date: '2025-03-15', hours: 4,    status: 'הושלם',    notes: '', actual_hours: 3.5,  priority: 'רגיל', created_at: '', updated_at: '' },
  { id: 't4',  episode_id: 'S02E07', type: 'Editing Trailer',            owner_id: 'oren',     date: '2025-03-17', hours: 4,    status: 'הושלם',    notes: '', actual_hours: 4,    priority: 'רגיל', created_at: '', updated_at: '' },
  { id: 't5',  episode_id: 'S02E07', type: 'Drama Music',                owner_id: 'daniel',   date: '2025-03-14', hours: 10,   status: 'הושלם',    notes: '', actual_hours: 10,   priority: 'רגיל', created_at: '', updated_at: '' },
  { id: 't6',  episode_id: 'S02E07', type: 'Mix Fix',                    owner_id: 'nir',      date: '2025-03-17', hours: 1.5,  status: 'הושלם',    notes: '', actual_hours: 1.5,  priority: 'רגיל', created_at: '', updated_at: '' },
  { id: 't7',  episode_id: 'S02E07', type: 'Subtitle Proofreading',      owner_id: 'cavan',    date: '2025-03-18', hours: 3,    status: 'בביצוע',   notes: '', actual_hours: 1,    priority: 'רגיל', created_at: '', updated_at: '' },
  { id: 't8',  episode_id: 'S02E08', type: 'Episode Logging (Rachel)',    owner_id: 'rachel',   date: '2025-03-18', hours: 4,    status: 'בביצוע',   notes: '', actual_hours: 2,    priority: 'רגיל', created_at: '', updated_at: '' },
  { id: 't9',  episode_id: 'S02E08', type: 'Episode Logging (Coraline)',  owner_id: 'coraline', date: '2025-03-18', hours: 5,    status: 'בביצוע',   notes: '', actual_hours: 1,    priority: 'רגיל', created_at: '', updated_at: '' },
  { id: 't10', episode_id: 'S02E08', type: 'Content QA Review',          owner_id: 'michal',   date: '2025-03-18', hours: 2,    status: 'לא התחיל', notes: '', actual_hours: 0,    priority: 'רגיל', created_at: '', updated_at: '' },
  { id: 't11', episode_id: 'S02E08', type: 'Graphics - Hen',             owner_id: 'hen',      date: '2025-03-19', hours: 2,    status: 'לא התחיל', notes: '', actual_hours: 0,    priority: 'רגיל', created_at: '', updated_at: '' },
  { id: 't12', episode_id: 'S02E08', type: 'Reframe - Noa',              owner_id: 'noa',      date: '2025-03-19', hours: 2.5,  status: 'לא התחיל', notes: '', actual_hours: 0,    priority: 'רגיל', created_at: '', updated_at: '' },
  { id: 't13', episode_id: 'S02E08', type: 'Drama Music',                owner_id: 'daniel',   date: '2025-03-17', hours: 10,   status: 'חסום',     notes: 'ממתין לחומרים', actual_hours: 0, priority: 'רגיל', created_at: '', updated_at: '' },
  { id: 't14', episode_id: 'S02E09', type: 'Episode Logging (Rachel)',    owner_id: 'rachel',   date: '2025-03-20', hours: 4,    status: 'לא התחיל', notes: '', actual_hours: 0,    priority: 'רגיל', created_at: '', updated_at: '' },
  { id: 't15', episode_id: 'S02E09', type: 'Graphics - Noa',             owner_id: 'noa',      date: '2025-03-21', hours: 2,    status: 'לא התחיל', notes: '', actual_hours: 0,    priority: 'רגיל', created_at: '', updated_at: '' },
  { id: 't16', episode_id: 'S02E09', type: 'Reality Music',              owner_id: 'daniel',   date: '2025-03-22', hours: 4,    status: 'לא התחיל', notes: '', actual_hours: 0,    priority: 'רגיל', created_at: '', updated_at: '' },
  { id: 't17', episode_id: 'S02E09', type: 'Mix Fix',                    owner_id: 'nir',      date: '2025-03-22', hours: 1.5,  status: 'לא התחיל', notes: '', actual_hours: 0,    priority: 'רגיל', created_at: '', updated_at: '' },
  { id: 't18', episode_id: 'S02E09', type: 'Subtitle Proofreading',      owner_id: 'cavan',    date: '2025-03-24', hours: 3,    status: 'לא התחיל', notes: '', actual_hours: 0,    priority: 'רגיל', created_at: '', updated_at: '' },
  { id: 't19', episode_id: 'S02E10', type: 'Project Setup',              owner_id: 'cavan',    date: '2025-03-18', hours: 0.25, status: 'הושלם',    notes: '', actual_hours: 0.25, priority: 'רגיל', created_at: '', updated_at: '' },
  { id: 't20', episode_id: 'S02E10', type: 'Episode Logging (Coraline)', owner_id: 'coraline', date: '2025-03-19', hours: 5,    status: 'לא התחיל', notes: '', actual_hours: 0,    priority: 'רגיל', created_at: '', updated_at: '' },
  { id: 't21', episode_id: 'S02E10', type: 'Content QA Review',          owner_id: 'michal',   date: '2025-03-19', hours: 2,    status: 'לא התחיל', notes: '', actual_hours: 0,    priority: 'רגיל', created_at: '', updated_at: '' },
  { id: 't22', episode_id: 'S02E10', type: 'Trailer File Transfer',      owner_id: 'cavan',    date: '2025-03-18', hours: 1,    status: 'הושלם',    notes: '', actual_hours: 1,    priority: 'רגיל', created_at: '', updated_at: '' },
  { id: 't23', episode_id: 'S02E10', type: 'Editing Trailer',            owner_id: 'oren',     date: '2025-03-20', hours: 4,    status: 'לא התחיל', notes: '', actual_hours: 0,    priority: 'רגיל', created_at: '', updated_at: '' },
  { id: 't24', episode_id: 'S02E10', type: 'True Crime Music',           owner_id: 'daniel',   date: '2025-03-21', hours: 6,    status: 'לא התחיל', notes: '', actual_hours: 0,    priority: 'רגיל', created_at: '', updated_at: '' },
  { id: 't25', episode_id: 'S02E10', type: 'Mix Review',                 owner_id: 'asaf',     date: '2025-03-22', hours: 2,    status: 'לא התחיל', notes: '', actual_hours: 0,    priority: 'רגיל', created_at: '', updated_at: '' },
];

export const DEMO_EPISODES: Episode[] = [
  { id: 'S02E06', stage: 'הושלם',           deadline: '2025-03-14', materials_ready: true,  blocked: false, notes: '' },
  { id: 'S02E07', stage: 'Subtitles',       deadline: '2025-03-20', materials_ready: true,  blocked: false, notes: '' },
  { id: 'S02E08', stage: 'Offline Editing', deadline: '2025-03-25', materials_ready: true,  blocked: false, notes: '' },
  { id: 'S02E09', stage: 'Ingest & Prep',   deadline: '2025-03-28', materials_ready: false, blocked: false, notes: '' },
  { id: 'S02E10', stage: 'Trailer',         deadline: '2025-03-30', materials_ready: true,  blocked: false, notes: '' },
  { id: 'S02E11', stage: 'Ingest & Prep',   deadline: '2025-04-04', materials_ready: false, blocked: false, notes: '' },
];
