import { describe, expect, it } from 'vitest';
import { normalizeBasePath } from '@/lib/base-path';

describe('Static deployment base path', () => {
  it('uses the retro-portfolio repository subpath on GitHub Pages', () => {
    expect(normalizeBasePath('/retro-portfolio/')).toBe('/retro-portfolio/');
  });

  it('defaults local and custom-domain builds to the root path', () => {
    expect(normalizeBasePath(undefined)).toBe('/');
  });

  it('normalizes a repository name to one leading and trailing slash', () => {
    expect(normalizeBasePath('retro-portfolio')).toBe('/retro-portfolio/');
  });
});
