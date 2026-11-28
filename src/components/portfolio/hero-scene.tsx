import { useEffect, useRef, useState } from 'react';
import fallback from '@/assets/hero-reference-wireframe.png.asset.json';

export function HeroScene() {
  const host = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let cancelled = false;
    let dispose: (() => void) | undefined;
    import('./wireframe-scene').then(({ createWireframeScene }) => {
      if (cancelled || !host.current) return;
      try { dispose = createWireframeScene(host.current, () => setFailed(true)); }
      catch { setFailed(true); }
    }).catch(() => setFailed(true));
    return () => { cancelled = true; dispose?.(); };
  }, []);
  return <div className="hero-world" aria-hidden="true">
    <img className="hero-fallback" src={fallback.url} alt="" />
    <div ref={host} className={`hero-canvas ${failed ? 'scene-failed' : ''}`} />
    <div className="hero-shade" />
  </div>;
}
