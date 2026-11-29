import { describe, expect, it } from 'vitest';
import { portfolio, sections, scrollProgress } from '@/content/portfolio';

describe('Portfolio navigation and content rules', () => {
  it('includes home and all seven required portfolio destinations', () => {
    expect(sections.map((s) => s.id)).toEqual(['home', 'experience', 'education', 'certificates', 'achievements', 'opensource', 'projects', 'contact']);
  });
  it('uses the real experience from Julian’s CV', () => {
    expect(portfolio.experience).toHaveLength(1);
    expect(portfolio.experience[0]).toMatchObject({ company: 'Bitfinding', role: 'Blockchain Sotware Engineer Internship', period: 'JAN 2026 — JUN 2026' });
  });
  it('links the Bitfinding experience entry to its website', () => {
    expect(portfolio.experience[0]?.url).toBe('https://bitfinding.com/');
  });
  it('uses the real education and certificates from Julian’s CV', () => {
    expect(portfolio.education[0]).toMatchObject({ institution: 'Universidad Argentina de la Empresa (UADE)', period: 'MAR 2023 — DEC 2028' });
    expect(portfolio.certificates.map((certificate) => certificate.name)).toEqual(['Cambridge First Certificate', 'CCNA1: Introduction to Networks']);
  });
  it('links every open-source contribution and project to its real repository', () => {
    expect(portfolio.opensource.map((entry) => entry.url)).toEqual(['https://github.com/SunWeb3Sec/DeFiHackLabs', 'https://github.com/BitFinding/multiplexer']);
    expect(portfolio.projects.map((project) => project.url)).toEqual(['https://github.com/Julianv3534/rust-state-machine', 'https://github.com/Julianv3534/LC3-VM-Rust']);
  });
  it('links contact rows to the real email, GitHub and X accounts', () => {
    expect(portfolio.profile.email).toBe('julianv3534@gmail.com');
    expect(portfolio.profile.github).toBe('https://github.com/Julianv3534');
    expect(portfolio.profile.twitter).toBe('https://x.com/Julo_vazquez');
  });
  it('keeps technical skills category-based, without percentage scores', () => {
    expect(portfolio.skills.map((s) => s.category)).toEqual(['Languages', 'Development', 'AI', 'Monitoring']);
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
