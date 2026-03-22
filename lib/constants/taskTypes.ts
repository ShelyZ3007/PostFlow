import type { TaskTypeDefinition } from '@/types';

export const TASK_TYPES: Record<string, TaskTypeDefinition> = {
  // Ingest & Prep
  'Media Download':          { stage: 'Ingest & Prep',   owner: 'cavan',    worst: null, avg: null, fast: null, note: 'זמן משתנה לפי כמות/פורמט' },
  'Media Backup':            { stage: 'Ingest & Prep',   owner: 'cavan',    worst: null, avg: null, fast: null, note: 'זמן משתנה לפי כמות/פורמט' },
  'Quality/Script Check':    { stage: 'Ingest & Prep',   owner: 'cavan',    worst: 0.5,  avg: 0.25, fast: 0.1 },
  'Project Setup':           { stage: 'Ingest & Prep',   owner: 'cavan',    worst: 0.5,  avg: 0.25, fast: 0.1 },
  // Offline Editing
  'Episode Logging (Rachel)':   { stage: 'Offline Editing', owner: 'rachel',   worst: 6,   avg: 4,   fast: 3 },
  'Episode Logging (Coraline)': { stage: 'Offline Editing', owner: 'coraline', worst: 7,   avg: 5,   fast: 4 },
  'Poster Frame (Rachel)':      { stage: 'Offline Editing', owner: 'rachel',   worst: 0.5, avg: 0.5, fast: 0.5 },
  'Poster Frame (Coraline)':    { stage: 'Offline Editing', owner: 'coraline', worst: 0.5, avg: 0.5, fast: 0.5 },
  'Content QA Review':          { stage: 'Offline Editing', owner: 'michal',   worst: 3,   avg: 2,   fast: 2, note: 'גם Rachel מבצעת' },
  'QA Fix (Rachel)':            { stage: 'Offline Editing', owner: 'rachel',   worst: 1,   avg: 1,   fast: 1 },
  'QA Fix (Coraline)':          { stage: 'Offline Editing', owner: 'coraline', worst: 3,   avg: 2,   fast: 1 },
  // Graphics
  'Graphics - Hen':    { stage: 'Graphics', owner: 'hen',   worst: 3, avg: 2,   fast: 1 },
  'Graphics - Noa':    { stage: 'Graphics', owner: 'noa',   worst: 3, avg: 2,   fast: 1 },
  'Graphics - Tomer':  { stage: 'Graphics', owner: 'tomer', worst: 3, avg: 2,   fast: 1 },
  'Reframe - Hen':     { stage: 'Graphics', owner: 'hen',   worst: 3, avg: 2,   fast: 1 },
  'Reframe - Noa':     { stage: 'Graphics', owner: 'noa',   worst: 4, avg: 2.5, fast: 2 },
  'Reframe - Tomer':   { stage: 'Graphics', owner: 'tomer', worst: 4, avg: 2.5, fast: 2 },
  // Trailer
  'Trailer File Transfer': { stage: 'Trailer', owner: 'cavan', worst: 1,   avg: 1, fast: 0.5 },
  'Editing Trailer':       { stage: 'Trailer', owner: 'oren',  worst: 5.5, avg: 4, fast: 3.5, note: 'כולל עיצוב ~0.5h ומיקס/אקספורט ~0.5h' },
  'Trailer Review':        { stage: 'Trailer', owner: 'asaf',  worst: null, avg: null, fast: null },
  'Trailer Export':        { stage: 'Trailer', owner: 'cavan', worst: 1,   avg: 1, fast: 0.5 },
  // Music
  'Music Source Transfer': { stage: 'Music', owner: 'cavan',  worst: null, avg: null, fast: null },
  'Drama Music':           { stage: 'Music', owner: 'daniel', worst: 12,  avg: 10, fast: 8 },
  'Reality Music':         { stage: 'Music', owner: 'daniel', worst: 5,   avg: 4,  fast: 3 },
  'True Crime Music':      { stage: 'Music', owner: 'daniel', worst: 8,   avg: 6,  fast: 5 },
  'Music to Sound Edit':   { stage: 'Music', owner: 'daniel', worst: 1,   avg: 1,  fast: 1 },
  // Sound Editing
  'Mix Review':  { stage: 'Sound Editing', owner: 'asaf', worst: null, avg: null, fast: null },
  'Mix Fix':     { stage: 'Sound Editing', owner: 'nir',  worst: 2,    avg: 1.5, fast: 1 },
  'Export Mix':  { stage: 'Sound Editing', owner: 'nir',  worst: null, avg: null, fast: null },
  // Online & Finals
  'Mix Integration':     { stage: 'Online & Finals', owner: 'cavan',  worst: 0.5, avg: 0.25, fast: 0.1, note: 'זמן קצר מאוד' },
  'Picture Integration': { stage: 'Online & Finals', owner: 'cavan',  worst: 2.5, avg: 2,    fast: 1.5 },
  'Content Review Fix':  { stage: 'Online & Finals', owner: 'rachel', worst: 2.5, avg: 2,    fast: 1.5 },
  'Content QA Final':    { stage: 'Online & Finals', owner: 'asaf',   worst: null, avg: null, fast: null },
  'Divide Episodes':     { stage: 'Online & Finals', owner: 'cavan',  worst: 2.5, avg: 2,    fast: 1.5 },
  'Final Export':        { stage: 'Online & Finals', owner: 'cavan',  worst: 2.5, avg: 2,    fast: 1.5 },
  'Upload to Drive':     { stage: 'Online & Finals', owner: 'cavan',  worst: 1.5, avg: 1,    fast: 0.5 },
  // Subtitles
  'Subtitle Generation':   { stage: 'Subtitles', owner: 'cavan', worst: null, avg: 2,    fast: 1.5, note: 'תלוי כמויות' },
  'Subtitle Proofreading': { stage: 'Subtitles', owner: 'cavan', worst: null, avg: null, fast: null, note: '4x / 3x / 2x real-time' },
  'Upload to CMS':         { stage: 'Subtitles', owner: 'omri',  worst: null, avg: null, fast: null },
};
