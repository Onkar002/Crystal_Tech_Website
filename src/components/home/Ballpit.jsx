'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/* ---------- geometry helpers (every part points up the Y axis) ---------- */
const TAU = Math.PI * 2;
const poly = (pts, S = THREE.Shape) => new S(pts.map(([x, y]) => new THREE.Vector2(x, y)));
const ngon = (r, sides, S) => poly([...Array(sides)].map((_, i) => [r * Math.cos((i / sides) * TAU), r * Math.sin((i / sides) * TAU)]), S);
const circle = (r, S) => ngon(r, 40, S);

const extrude = (shape, depth) =>
  new THREE.ExtrudeGeometry(shape, { depth, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2 }).translate(0, 0, -depth / 2);

const ring = (outer, hole, height, y = 0) => {
  outer.holes.push(hole);
  return extrude(outer, height).rotateX(-Math.PI / 2).translate(0, y, 0);
};

const lathe = pts => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), 36);

const thread = (r, from, to, pitch = 0.11) => {
  const pts = [[0, from]];
  for (let y = from; y < to; y += pitch) pts.push([r * 0.84, y], [r, y + pitch / 2]);
  pts.push([r * 0.84, to], [0, to]);
  const g = lathe(pts).toNonIndexed();
  g.computeVertexNormals();
  return g;
};

const merge = parts => mergeGeometries(parts.map(g => (g.index ? g.toNonIndexed() : g)));

const bracketPlates = () => {
  const plate = () => {
    const s = poly([[0, -0.45], [1.3, -0.45], [1.3, 0.45], [0, 0.45]]);
    s.holes.push(new THREE.Path().absarc(0.8, 0, 0.18, 0, TAU, true));
    return extrude(s, 0.18);
  };
  return [plate().rotateX(-Math.PI / 2), plate().rotateX(-Math.PI / 2).rotateZ(Math.PI / 2)];
};
const rib = z => extrude(poly([[0, 0], [1, 0], [0, 1]]), 0.08).translate(0, 0, z);

const holed = (pts, holes, depth) => {
  const s = poly(pts);
  holes.forEach(([x, y]) => s.holes.push(new THREE.Path().absarc(x, y, 0.16, 0, TAU, true)));
  return extrude(s, depth);
};

/* ---------- product catalogue ---------- */
const PRODUCTS = [
  { name: 'Allen bolt', color: '#c8ccd2', build: () => [thread(0.28, -1.1, 0.4), lathe([[0, 0.3], [0.48, 0.3], [0.5, 0.45], [0, 0.45]]), ring(circle(0.47), ngon(0.25, 6, THREE.Path), 0.4, 0.68)] },
  { name: 'Button head bolt', color: '#4a4f57', build: () => [thread(0.27, -0.9, 0.25), lathe([[0, 0.2], [0.62, 0.2], [0.6, 0.3], [0.48, 0.45], [0.36, 0.5], [0, 0.5]]), ring(circle(0.33), ngon(0.21, 6, THREE.Path), 0.12, 0.56)] },
  { name: 'Allen CSK screw', color: '#b8bec6', build: () => [thread(0.27, -1, 0.2), lathe([[0, 0.15], [0.27, 0.15], [0.6, 0.45], [0, 0.45]]), ring(circle(0.57), ngon(0.22, 6, THREE.Path), 0.14, 0.52)] },
  { name: 'Aluminium connector', color: '#e6e8eb', build: () => [holed([[-0.3, -0.3], [1.1, -0.3], [1.1, 0.3], [0.3, 0.3], [0.3, 1.1], [-0.3, 1.1]], [[0.7, 0], [0, 0.7]], 0.45)] },
  { name: 'T connector', color: '#c3c9d1', build: () => [holed([[-1.1, 0.3], [1.1, 0.3], [1.1, -0.3], [0.3, -0.3], [0.3, -1.1], [-0.3, -1.1], [-0.3, -0.3], [-1.1, -0.3]], [[-0.7, 0], [0.7, 0], [0, -0.7]], 0.2)] },
  { name: 'Hex nut', color: '#d5d8dc', build: () => [ring(ngon(0.7, 6), circle(0.34, THREE.Path), 0.45)] },
  { name: 'Allen nut', color: '#8d949e', build: () => [ring(circle(0.36), ngon(0.2, 6, THREE.Path), 0.9), ring(circle(0.62), ngon(0.2, 6, THREE.Path), 0.18, 0.52)] },
  { name: 'T-nut', color: '#aeb4bc', build: () => [extrude(poly([[-0.65, -0.2], [0.65, -0.2], [0.65, 0.05], [0.35, 0.25], [-0.35, 0.25], [-0.65, 0.05]]), 0.85), ring(circle(0.3), circle(0.16, THREE.Path), 0.18, 0.36)] },
  { name: 'Guide roller', color: '#e1e3e6', build: () => [lathe([[0.22, -0.35], [0.6, -0.35], [0.75, -0.23], [0.5, 0], [0.75, 0.23], [0.6, 0.35], [0.22, 0.35], [0.22, -0.35]])] },
  { name: 'Angle bracket', color: '#bfc5cc', build: () => [...bracketPlates(), rib(-0.4), rib(0.4)] },
  {
    name: 'Ball screw',
    color: '#d9dde2',
    build: () => {
      const helix = new THREE.CatmullRomCurve3([...Array(241)].map((_, i) => {
        const a = (i / 24) * TAU;
        return new THREE.Vector3(0.19 * Math.cos(a), -1.5 + (i / 240) * 3, 0.19 * Math.sin(a));
      }));
      return [lathe([[0, -1.6], [0.18, -1.6], [0.18, 1.6], [0, 1.6]]), new THREE.TubeGeometry(helix, 400, 0.045, 6),
        ring(circle(0.45), circle(0.24, THREE.Path), 0.6), ring(circle(0.68), circle(0.24, THREE.Path), 0.14, 0.36)];
    }
  }
];

export default function HardwarePit({ count = 44, gravity = 7, height = 640, className = '' }) {
  const mountRef = useRef(null);
  const [hovered, setHovered] = useState('');

  useEffect(() => {
    const mount = mountRef.current;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.touchAction = 'pan-y';

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const env = pmrem.fromScene(room, 0.04);
    scene.environment = env.texture;
    const camera = new THREE.OrthographicCamera(-8, 8, 6, -6, 0.1, 100);
    camera.position.z = 20;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const kits = PRODUCTS.map(p => {
      const geometry = merge(p.build()).center();
      geometry.computeBoundingSphere();
      const s = 1 / geometry.boundingSphere.radius;
      geometry.scale(s, s, s);
      return { name: p.name, geometry, material: new THREE.MeshStandardMaterial({ color: p.color, metalness: 1, roughness: 0.28 }) };
    });

    let W = 16;
    const H = 12;
    let items = [];
    const spawn = () => {
      items.forEach(it => scene.remove(it.mesh));
      const size = THREE.MathUtils.clamp(W / 16, 0.55, 1);
      const total = Math.max(kits.length, Math.round(count * Math.min(1, W / 14)));
      items = [...Array(total)].map((_, i) => {
        const kit = kits[i % kits.length];
        const mesh = new THREE.Mesh(kit.geometry, kit.material);
        const radius = size * (kit.name === 'Ball screw' ? 1.35 : 0.9);
        mesh.scale.setScalar(radius);
        mesh.userData.name = kit.name;
        mesh.position.set((Math.random() - 0.5) * (W - 2), -4 + Math.random() * 12, (Math.random() - 0.5) * 2);
        mesh.rotation.set(Math.random() * TAU, Math.random() * TAU, Math.random() * TAU);
        scene.add(mesh);
        return { mesh, r: radius * 0.72, v: new THREE.Vector2(Math.random() - 0.5, 0), spin: new THREE.Vector2(Math.random() - 0.5, Math.random() - 0.5) };
      });
    };

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = mount;
      if (!w || !h) return;
      renderer.setSize(w, h);
      W = (H * w) / h;
      camera.left = -W / 2;
      camera.right = W / 2;
      camera.updateProjectionMatrix();
      spawn();
    };

    const mouse = new THREE.Vector2(99, 99);
    const ndc = new THREE.Vector2();
    const ray = new THREE.Raycaster();
    const aim = e => {
      const rect = mount.getBoundingClientRect();
      ndc.set(((e.clientX - rect.left) / rect.width) * 2 - 1, 1 - ((e.clientY - rect.top) / rect.height) * 2);
      mouse.set((ndc.x * W) / 2, (ndc.y * H) / 2);
      ray.setFromCamera(ndc, camera);
      setHovered(ray.intersectObjects(items.map(i => i.mesh))[0]?.object.userData.name || '');
    };
    const leave = () => {
      mouse.set(99, 99);
      setHovered('');
    };
    const burst = e => {
      aim(e);
      if (reduce) return;
      items.forEach(({ mesh, v }) => {
        const dx = mesh.position.x - mouse.x;
        const dy = mesh.position.y - mouse.y;
        const d = Math.hypot(dx, dy) || 1;
        if (d < 5) v.add(new THREE.Vector2(dx / d, dy / d + 0.4).multiplyScalar((5 - d) * 3));
      });
    };
    mount.addEventListener('pointermove', aim);
    mount.addEventListener('pointerleave', leave);
    mount.addEventListener('pointerdown', burst);

    const step = dt => {
      items.forEach(({ mesh, r, v, spin }) => {
        const p = mesh.position;
        v.y -= gravity * dt;
        const mx = p.x - mouse.x;
        const my = p.y - mouse.y;
        const md = Math.hypot(mx, my);
        if (md < r + 1 && md > 0) v.add(new THREE.Vector2(mx, my).multiplyScalar((30 * dt) / md));
        v.multiplyScalar(0.99);
        p.x += v.x * dt;
        p.y += v.y * dt;
        const bx = W / 2 - r;
        const by = H / 2 - r;
        if (Math.abs(p.x) > bx) {
          p.x = Math.sign(p.x) * bx;
          v.x *= -0.6;
        }
        if (p.y < -by) {
          p.y = -by;
          v.y *= -0.35;
          v.x *= 0.95;
        }
        if (!reduce) {
          const speed = Math.min(v.length(), 4);
          mesh.rotation.x += spin.x * speed * dt;
          mesh.rotation.y += spin.y * speed * dt + 0.1 * dt;
        }
      });
      for (let i = 0; i < items.length; i++) {
        for (let j = i + 1; j < items.length; j++) {
          const a = items[i];
          const b = items[j];
          const dx = b.mesh.position.x - a.mesh.position.x;
          const dy = b.mesh.position.y - a.mesh.position.y;
          const d = Math.hypot(dx, dy) || 0.001;
          const overlap = a.r + b.r - d;
          if (overlap <= 0) continue;
          const nx = dx / d;
          const ny = dy / d;
          a.mesh.position.x -= (nx * overlap) / 2;
          a.mesh.position.y -= (ny * overlap) / 2;
          b.mesh.position.x += (nx * overlap) / 2;
          b.mesh.position.y += (ny * overlap) / 2;
          const along = (b.v.x - a.v.x) * nx + (b.v.y - a.v.y) * ny;
          if (along < 0) {
            const k = along * 0.7;
            a.v.x += k * nx;
            a.v.y += k * ny;
            b.v.x -= k * nx;
            b.v.y -= k * ny;
          }
        }
      }
    };

    const clock = new THREE.Clock();
    renderer.setAnimationLoop(() => {
      const dt = Math.min(clock.getDelta(), 1 / 30) / 3;
      for (let k = 0; k < 3; k++) step(dt);
      renderer.render(scene, camera);
    });
    const observer = new ResizeObserver(resize);
    observer.observe(mount);

    return () => {
      renderer.setAnimationLoop(null);
      observer.disconnect();
      mount.removeEventListener('pointermove', aim);
      mount.removeEventListener('pointerleave', leave);
      mount.removeEventListener('pointerdown', burst);
      kits.forEach(k => {
        k.geometry.dispose();
        k.material.dispose();
      });
      room.dispose();
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      mount.removeChild(renderer.domElement);
    };
  }, [count, gravity]);

  return (
    <section className={`w-full bg-slate-950 text-white px-4 py-14 ${className}`}>
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight">Our Hardware Products</h2>
        <p className="mt-3 text-slate-400 max-w-xl">Hover to see a part’s name. Tap the display to scatter the parts.</p>

        <div className="relative mt-8 rounded-3xl overflow-hidden border border-blue-300/20 bg-slate-900">
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: 'linear-gradient(#60a5fa55 1px, transparent 1px), linear-gradient(90deg, #60a5fa55 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }} />
          <div ref={mountRef} style={{ height }} className="relative w-full cursor-pointer" />
          {hovered && (
            <span className="pointer-events-none absolute top-4 right-4 rounded-lg bg-white px-4 py-2 font-semibold text-slate-900">{hovered}</span>
          )}
          <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 bg-slate-950/80 p-5">
            <p className="text-slate-300">Fasteners, connectors and motion parts for aluminium profile assemblies.</p>
            <a href="/contact" className="shrink-0 rounded-lg bg-blue-600 hover:bg-blue-700 px-6 py-3 text-center font-semibold">Send enquiry</a>
          </div>
        </div>
      </div>
    </section>
  );
}