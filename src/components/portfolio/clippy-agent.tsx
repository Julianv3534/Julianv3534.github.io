import { useEffect } from 'react';
import { clippyContactTarget, clippyPeekPosition } from './clippy-position';

type Agent = Awaited<ReturnType<typeof import('clippyjs').initAgent>>;

export function ClippyAgent() {
  useEffect(() => {
    if (window.matchMedia('(max-width: 700px)').matches) return;

    let disposed = false;
    let agent: Agent | undefined;
    let frame = 0;
    let shown = false;
    let centered = false;
    const contact = document.getElementById('contact');
    if (!contact) return;

    const syncPeekPosition = () => {
      if (!agent || disposed || centered) return;
      const mobile = window.matchMedia('(max-width: 700px)').matches;
      const rect = contact.getBoundingClientRect();
      const visible = !mobile && rect.bottom > 80 && rect.top < window.innerHeight - 40;

      if (!visible) {
        if (shown) agent.hide(true, () => {});
        shown = false;
        return;
      }

      if (!shown) {
        agent.show(true);
        shown = true;
      }
      const position = clippyPeekPosition(window.innerWidth, window.innerHeight, rect.top, rect.height);
      agent._el.style.left = `${position.x}px`;
      agent._el.style.top = `${position.y}px`;
    };

    const requestSync = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        syncPeekPosition();
      });
    };

    const moveToContact = () => {
      if (!agent || disposed || centered) return;
      centered = true;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const target = clippyContactTarget(window.innerWidth, window.innerHeight);
      agent._el.dataset['state'] = 'contact';
      agent._el.setAttribute('aria-label', 'Clippy says hello');
      contact.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
      agent.stop();
      agent.show(true);
      agent.moveTo(target.x, target.y, reducedMotion ? 0 : 850);
      agent.speak("It looks like you're building something. Need a hand?", false);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      moveToContact();
    };

    const load = async () => {
      try {
        const [{ initAgent }, { default: clippyDefinition }] = await Promise.all([
          import('clippyjs'),
          import('clippyjs/agents/clippy'),
        ]);
        if (disposed) return;
        agent = await initAgent(clippyDefinition);
        if (disposed) {
          agent.dispose();
          return;
        }
        agent._el.className = 'clippy-agent';
        agent._el.dataset['state'] = 'peeking';
        agent._el.setAttribute('role', 'button');
        agent._el.setAttribute('tabindex', '0');
        agent._el.setAttribute('aria-label', 'Bring Clippy to Contact');
        agent._el.addEventListener('click', moveToContact);
        agent._el.addEventListener('keydown', onKeyDown);
        syncPeekPosition();
      } catch {
        // The portfolio remains fully usable if the optional agent cannot load.
      }
    };

    void load();
    window.addEventListener('scroll', requestSync, { passive: true });
    window.addEventListener('resize', requestSync);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', requestSync);
      window.removeEventListener('resize', requestSync);
      if (agent) {
        agent._el.removeEventListener('click', moveToContact);
        agent._el.removeEventListener('keydown', onKeyDown);
        agent.dispose();
      }
    };
  }, []);

  return null;
}
