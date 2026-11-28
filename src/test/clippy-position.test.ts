import { describe, expect, it } from 'vitest';
import { CLIPPY_FRAME, clippyContactTarget, clippyPeekPosition } from '@/components/portfolio/clippy-position';

describe('Clippy placement', () => {
  it('centers Clippy in the Contact viewport when touched', () => {
    expect(clippyContactTarget(1066, 897)).toEqual({ x: 471, y: 402 });
  });

  it('leaves only a 58px-wide peeking target at the right edge', () => {
    const position = clippyPeekPosition(1066, 897, 120, 800);
    expect(position).toEqual({ x: 1008, y: 400 });
    expect(position.x + CLIPPY_FRAME.width - 1066).toBe(66);
  });
});
