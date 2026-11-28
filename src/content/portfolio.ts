import raw from './portfolio.json';
export type Experience = { company: string; url?: string; role: string; period: string; summary: string; details: string[]; technologies: string[] };
export type Portfolio = {
  profile: { name: string; identity: string; email: string; github: string; twitter: string };
  experience: Experience[];
  education: { institution: string; degree: string; period: string; status: string; areas: string[] }[];
  certificates: { name: string; issuer: string; date: string; code: string; url?: string }[];
  achievements: { title: string; event: string; year: string; description: string; url: string }[];
  skills: { category: string; items: string[] }[];
  opensource: { name: string; period: string; description: string; languages: string[]; url: string }[];
  projects: { name: string; type: string; description: string; technologies: string[]; url: string; visual: string }[];
};
export const portfolio: Portfolio = raw;
export const sections = [
  { id: 'home', label: 'HOME' }, { id: 'experience', label: 'EXP' },
  { id: 'education', label: 'EDU' }, { id: 'certificates', label: 'CERT' },
  { id: 'achievements', label: 'ACH' },
  { id: 'opensource', label: 'OSS' }, { id: 'projects', label: 'PROJECTS' },
  { id: 'contact', label: 'CONTACT' },
];
export function scrollProgress(scroll: number, height: number, viewport: number) {
  return Math.max(0, Math.min(1, scroll / Math.max(1, height - viewport)));
}
