import { describe, expect, it } from 'vitest';
import { portfolio, sections, scrollProgress } from '@/content/portfolio';

describe('Portfolio navigation and content rules', () => {
  it('includes home and all seven required portfolio destinations', () => {
    expect(sections.map((s) => s.id)).toEqual(['home', 'experience', 'education', 'certificates', 'achievements', 'skills', 'opensource', 'projects']);
  });
  it('keeps technical skills category-based, without percentage scores', () => {
    expect(portfolio.skills.map((s) => s.category)).toEqual(['Languages', 'Frontend / Backend', 'Blockchain', 'Cybersecurity', 'Databases', 'Embedded', 'Tools']);
    expect(portfolio.skills.every((s) => s.items.every((item) => typeof item === 'string') && !('percentage' in s))).toBe(true);
  });
  it('normalizes scroll progress to zero through one', () => {
    expect(scrollProgress(0, 2000, 1000)).toBe(0);
    expect(scrollProgress(500, 2000, 1000)).toBe(0.5);
    expect(scrollProgress(1000, 2000, 1000)).toBe(1);
    expect(scrollProgress(3000, 2000, 1000)).toBe(1);
    expect(scrollProgress(0, 1000, 1000)).toBe(0);
  });
});
