"use client";
import { useEffect, useRef } from "react";

/** Evenly spread points on a unit sphere, joined to their near neighbours. */
function network(count: number) {
  const pts: [number, number, number][] = [];
  for (let i = 0; i < count; i++) {
    const y = 1 - (2 * (i + 0.5)) / count, r = Math.sqrt(1 - y * y), a = i * 2.39996;
    pts.push([Math.cos(a) * r, y, Math.sin(a) * r]);
  }
  const edges: [number, number][] = [];
  pts.forEach((p, i) => pts.forEach((q, j) => { if (j > i && Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 0.46) edges.push([i, j]); }));
  return { pts, edges };
}

/** Static SVG for mobile, reduced motion, and while (or if) WebGL is unavailable. */
function StaticSphere() {
  const { pts, edges } = network(90);
  const p = pts.map(([x, y, z]) => [200 + x * 165, 200 + (y * 0.95 - z * 0.3) * 165, y * 0.3 + z * 0.95].map((v) => Math.round(v * 100) / 100));
  return (
    <svg viewBox="0 0 400 400" className="sphere-static" aria-hidden="true">
      {edges.map(([a, b], i) => <line key={i} x1={p[a][0]} y1={p[a][1]} x2={p[b][0]} y2={p[b][1]} stroke="#16D6C2" strokeOpacity={p[a][2] > 0 ? 0.38 : 0.1} />)}
      {p.map(([x, y, z], i) => <circle key={i} cx={x} cy={y} r={z > 0 ? 2.8 : 1.5} fill="#16D6C2" fillOpacity={z > 0 ? 1 : 0.35} />)}
    </svg>
  );
}

export default function NetworkSphere() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current;
    if (!el || !window.matchMedia("(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let dead = false, dispose = () => {};
    import("three").then((THREE) => {
      if (dead) return;
      let renderer: import("three").WebGLRenderer;
      try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }); } catch { return; }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      el.appendChild(renderer.domElement);
      const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(42, 1, 0.1, 20), group = new THREE.Group();
      camera.position.z = 3.4; scene.add(group);
      const { pts, edges } = network(150);
      const geo = (list: number[]) => new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(list, 3));
      const lineGeo = geo(edges.flatMap(([a, b]) => [...pts[a], ...pts[b]]));
      const pointGeo = geo(pts.flat());
      const pulseGeo = geo(new Array(36 * 3).fill(0));
      const lineMat = new THREE.LineBasicMaterial({ color: 0x16d6c2, transparent: true, opacity: 0.24, blending: THREE.AdditiveBlending, depthWrite: false });
      const pointMat = new THREE.PointsMaterial({ color: 0x16d6c2, size: 0.035, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
      const pulseMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.045, transparent: true, depthWrite: false });
      group.add(new THREE.LineSegments(lineGeo, lineMat), new THREE.Points(pointGeo, pointMat), new THREE.Points(pulseGeo, pulseMat));
      const size = () => { const s = el.clientWidth; renderer.setSize(s, s); };
      size();
      const mouse = { x: 0, y: 0 };
      const move = (e: PointerEvent) => { mouse.x = e.clientX / window.innerWidth - 0.5; mouse.y = e.clientY / window.innerHeight - 0.5; };
      window.addEventListener("pointermove", move, { passive: true });
      window.addEventListener("resize", size);
      let visible = true, frame = 0, spin = 0;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(el);
      const pos = pulseGeo.getAttribute("position");
      const loop = (t: number) => {
        frame = requestAnimationFrame(loop);
        if (!visible) return;
        spin += 0.0018;
        group.rotation.y += (spin + mouse.x * 0.7 - group.rotation.y) * 0.05;
        group.rotation.x += (0.25 + mouse.y * 0.45 - group.rotation.x) * 0.05;
        for (let i = 0; i < 36; i++) {
          const [a, b] = edges[(i * 11) % edges.length], k = (t / 2200 + i * 0.137) % 1;
          pos.setXYZ(i, pts[a][0] + (pts[b][0] - pts[a][0]) * k, pts[a][1] + (pts[b][1] - pts[a][1]) * k, pts[a][2] + (pts[b][2] - pts[a][2]) * k);
        }
        pos.needsUpdate = true;
        renderer.render(scene, camera);
      };
      frame = requestAnimationFrame(loop);
      el.classList.add("live");
      dispose = () => {
        cancelAnimationFrame(frame); io.disconnect();
        window.removeEventListener("pointermove", move); window.removeEventListener("resize", size);
        [lineGeo, pointGeo, pulseGeo, lineMat, pointMat, pulseMat].forEach((x) => x.dispose());
        renderer.dispose(); renderer.domElement.remove(); el.classList.remove("live");
      };
    }).catch(() => {});
    return () => { dead = true; dispose(); };
  }, []);
  return <div ref={host} className="sphere"><StaticSphere /></div>;
}
