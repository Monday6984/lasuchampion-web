/** Groups shown on About → Leadership, in this order. Editorial Board and Executives change each session. */
export const LEADERSHIP_GROUPS = [
  { value: 'editorial', label: 'Editorial Board', bySession: true },
  { value: 'executives', label: 'Executives', bySession: true },
  { value: 'advisers', label: 'Staff Advisers', bySession: false },
  { value: 'student-affairs', label: 'LASU Student Affairs Division', bySession: false },
] as const
