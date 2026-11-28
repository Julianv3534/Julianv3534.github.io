export const CLIPPY_FRAME = { width: 124, height: 93 } as const;

export function clippyContactTarget(viewportWidth: number, viewportHeight: number) {
  return {
    x: Math.round((viewportWidth - CLIPPY_FRAME.width) / 2),
    y: Math.round((viewportHeight - CLIPPY_FRAME.height) / 2),
  };
}

export function clippyPeekPosition(
  viewportWidth: number,
  viewportHeight: number,
  contactTop: number,
  contactHeight: number,
) {
  return {
    x: viewportWidth - 58,
    y: Math.round(Math.min(
      Math.max(contactTop + Math.min(contactHeight * 0.35, 300), 100),
      viewportHeight - CLIPPY_FRAME.height - 28,
    )),
  };
}
