// Central place for the blog's filters.
// Add / rename pillars or post types here — the schema, filters and tags all read from this file.
// (If you change the keys, also update the lists at the top of scripts/new-post.mjs.)

// Pillar colours come from the game: green (pickle), pink (donut), orange (pizza).
export const PILLARS = {
  development: { label: 'Development', color: '#6dbe45' },
  ux: { label: 'UX', color: '#ec7bb2' },
  design: { label: 'Design', color: '#f28a3d' },
} as const;

export const POST_TYPES = {
  experiment: { label: 'Experiment' },
  research: { label: 'Research' },
  feedback: { label: 'Feedback' },
  meeting: { label: 'Meeting' },
  client: { label: 'Client' },
  coaching: { label: 'Coaching' },
  milestone: { label: 'Milestone' },
  reflection: { label: 'Reflection' },
} as const;

export type Pillar = keyof typeof PILLARS;
export type PostType = keyof typeof POST_TYPES;

export const pillarKeys = Object.keys(PILLARS) as [Pillar, ...Pillar[]];
export const postTypeKeys = Object.keys(POST_TYPES) as [PostType, ...PostType[]];
