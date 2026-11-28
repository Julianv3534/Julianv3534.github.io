import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

export function createWireframeScene(host: HTMLElement, onFailure: () => void) {
  const mobile = host.clientWidth < 700;
  const css = getComputedStyle(document.documentElement);
  // Three.js cannot parse OKLCH; let the browser resolve design tokens to sRGB.
  const tokenColor = (name: string) => {
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Color conversion unavailable');
    context.fillStyle = css.getPropertyValue(name).trim();
    context.fillRect(0, 0, 1, 1);
    const pixel = context.getImageData(0, 0, 1, 1).data;
    return new THREE.Color().setRGB((pixel[0] ?? 0) / 255, (pixel[1] ?? 0) / 255, (pixel[2] ?? 0) / 255, THREE.SRGBColorSpace);
  };
  const color = tokenColor('--scene-line');
  const background = tokenColor('--scene-background');
  const scene = new THREE.Scene();
  scene.background = background;
  scene.fog = new THREE.FogExp2(background, 0.008);
  const camera = new THREE.PerspectiveCamera(58, 1, 0.1, 500);
  camera.position.set(0, 8, 34);
  camera.lookAt(0, 7, -100);
  const renderer = new THREE.WebGLRenderer({ antialias: !mobile, alpha: false, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1 : 1.5));
  host.appendChild(renderer.domElement);
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(1, 1), mobile ? 0.6 : 1.05, 0.5, 0.18));
  const material = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.62 });
  const grid = new THREE.GridHelper(480, mobile ? 80 : 120, color, color);
  grid.position.z = -140;
  grid.material.transparent = true;
  grid.material.opacity = 0.35;
  scene.add(grid);
  function mountain(side: number) {
    const rows = mobile ? 38 : 65;
    const columns = mobile ? 9 : 15;
    const geometry = new THREE.PlaneGeometry(100, 380, columns, rows);
    const positions = geometry.getAttribute('position');
    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i) + 50;
      const z = positions.getY(i);
      const taper = Math.min(1, x / 30);
      const peak = (Math.sin(z * 0.115 + x * 0.1) * 0.5 + Math.cos(z * 0.19 - x * 0.17) * 0.35 + 0.9);
      positions.setXYZ(i, side * (x + 19), taper * (peak * 25 + Math.sin(x * 0.4 + z * 0.23) * 5), z - 145);
    }
    const edges = new THREE.WireframeGeometry(geometry);
    geometry.dispose();
    const mesh = new THREE.LineSegments(edges, material);
    scene.add(mesh);
    return mesh;
  }
  const mountains = [mountain(-1), mountain(1)];
  const starPoints: number[] = [];
  let seed = 42;
  const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let i = 0; i < (mobile ? 180 : 480); i++) starPoints.push((random() - 0.5) * 350, 25 + random() * 110, -random() * 350);
  const starsGeometry = new THREE.BufferGeometry();
  starsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starPoints, 3));
  scene.add(new THREE.Points(starsGeometry, new THREE.PointsMaterial({ color, size: mobile ? 0.38 : 0.5, transparent: true, opacity: 0.85 })));
  const lightGeometry = new THREE.BufferGeometry();
  lightGeometry.setAttribute('position', new THREE.Float32BufferAttribute([-18, 0.5, -180, 18, 0.5, -180], 3));
  scene.add(new THREE.Line(lightGeometry, new THREE.LineBasicMaterial({ color, linewidth: 2 })));
  const resize = () => {
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
    composer.setSize(width, height);
  };
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();
  let frame = 0;
  let disposed = false;
  const start = performance.now();
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const render = () => {
    if (disposed) return;
    const elapsed = (performance.now() - start) / 1000;
    const progress = Math.min(1, Math.max(0, window.scrollY / host.clientHeight));
    camera.position.z = 34 - progress * 22;
    camera.position.y = 8 - progress * 2;
    if (!reduced) {
      grid.position.z = -140 + (elapsed * 2) % 6;
      mountains.forEach((mesh) => { mesh.position.z = (elapsed * 0.6) % 6; });
    }
    composer.render();
    frame = requestAnimationFrame(render);
  };
  const lost = (event: Event) => { event.preventDefault(); onFailure(); };
  renderer.domElement.addEventListener('webglcontextlost', lost);
  render();
  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    observer.disconnect();
    renderer.domElement.removeEventListener('webglcontextlost', lost);
    scene.traverse((object) => {
      if (object instanceof THREE.Mesh || object instanceof THREE.Line || object instanceof THREE.Points) {
        object.geometry.dispose();
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach((m) => m.dispose());
      }
    });
    composer.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
