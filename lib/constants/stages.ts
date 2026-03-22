export const STAGES = [
  'Ingest & Prep',
  'Offline Editing',
  'Graphics',
  'Trailer',
  'Music',
  'Sound Editing',
  'Online & Finals',
  'Subtitles',
] as const;

export const STAGE_COLORS: Record<string, { bg: string; fg: string }> = {
  'Ingest & Prep':   { bg: 'rgba(91,156,246,.1)',   fg: '#5b9cf6' },
  'Offline Editing': { bg: 'rgba(167,139,250,.1)',  fg: '#a78bfa' },
  'Graphics':        { bg: 'rgba(61,220,151,.1)',   fg: '#3ddc97' },
  'Trailer':         { bg: 'rgba(251,139,60,.1)',   fg: '#fb8b3c' },
  'Music':           { bg: 'rgba(255,209,102,.1)',  fg: '#ffd166' },
  'Sound Editing':   { bg: 'rgba(255,77,109,.1)',   fg: '#ff4d6d' },
  'Online & Finals': { bg: 'rgba(200,241,53,.1)',   fg: '#c8f135' },
  'Subtitles':       { bg: 'rgba(167,139,250,.08)', fg: '#a78bfa' },
  'הושלם':           { bg: 'rgba(80,85,107,.1)',    fg: '#50556b' },
};

export const MATERIAL_TYPES = [
  'Rough Cut מהספק',
  'ערוצי שמע מופרדים',
  'Script',
  'כתוביות מקוריות',
  'מוזיקת רקע',
] as const;
