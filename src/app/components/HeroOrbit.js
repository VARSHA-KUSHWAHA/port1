'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const makeGlowTexture = () => {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.25, 'rgba(255,255,255,0.85)');
  g.addColorStop(0.6, 'rgba(255,255,255,0.25)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
};

const RADIUS = 3.2;       // fixed circle ka radius
const BAND = 0.3;         // fixed circle ki motai (dots ki band)
const SPREAD = 0.7;       // moving dots ka andar/bahar phailav
const HALF_H = Math.tan((50 / 2) * (Math.PI / 180)) * 10;

// Cursor / burst settings
const INFLUENCE = 2.0;
const PUSH = 0.35;
const SPRING = 0.02;
const DAMP = 0.92;
const STRETCH = 6;        // burst line ki lambai

const PALETTE = [0xffd166, 0xff9f43, 0xff4d8d, 0x8a5cff, 0x00e5ff].map(
  (h) => new THREE.Color(h)
);

// palette ka smooth gradient (t: 0 se 1)
const paletteAt = (t, out) => {
  const s = t * (PALETTE.length - 1);
  const i0 = Math.floor(s);
  return out
    .copy(PALETTE[i0])
    .lerp(PALETTE[Math.min(i0 + 1, PALETTE.length - 1)], s - i0);
};

const HeroOrbit = ({ children }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const w = mount.clientWidth;
    const h = mount.clientHeight;
    let aspect = w / h;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, aspect, 0.1, 100);
    camera.position.z = 10;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    mount.appendChild(renderer.domElement);

    const texture = makeGlowTexture();
    const tmp = new THREE.Color();
    const disposables = [];

    // 1) FIXED CIRCLE: bahut saare dots ki band (hilta nahi)
    [
      { count: 350, size: 0.07, opacity: 0.6 },
      { count: 250, size: 0.12, opacity: 0.75 },
      { count: 120, size: 0.2, opacity: 0.9 },
    ].forEach(({ count, size, opacity }) => {
      const pos = new Float32Array(count * 3);
      const col = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const r = RADIUS + (Math.random() - 0.5) * BAND;
        pos[i * 3] = Math.cos(a) * r;
        pos[i * 3 + 1] = Math.sin(a) * r;
        paletteAt(a / (Math.PI * 2), tmp);
        col.set([tmp.r, tmp.g, tmp.b], i * 3);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      const mat = new THREE.PointsMaterial({
        size,
        map: texture,
        vertexColors: true,
        transparent: true,
        opacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      scene.add(new THREE.Points(geo, mat));
      disposables.push(geo, mat);
    });

    // 2) MOVING DOTS
    const all = [];
    const groups = [
      { count: 250, size: 0.12 },
      { count: 200, size: 0.2 },
      { count: 120, size: 0.3 },
      { count: 40, size: 0.45 },
    ].map(({ count, size }) => {
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const geo = new THREE.BufferGeometry();

      for (let i = 0; i < count; i++) {
        const c = PALETTE[Math.floor(Math.random() * PALETTE.length)]
          .clone()
          .multiplyScalar(0.7 + Math.random() * 0.5);
        colors.set([c.r, c.g, c.b], i * 3);

        const dir = Math.random() < 0.5 ? 1 : -1;
        all.push({
          geo,
          gi: i,
          col: c,
          angle: Math.random() * Math.PI * 2,
          offset: (Math.random() * 2 - 1) * SPREAD,
          speed: dir * (0.003 + Math.random() * 0.012),
          wobble: Math.random() * Math.PI * 2,
          bx: 0, by: 0,
          vx: 0, vy: 0,
        });
      }

      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      const mat = new THREE.PointsMaterial({
        size,
        map: texture,
        vertexColors: true,
        transparent: true,
        opacity: 0.95,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      scene.add(new THREE.Points(geo, mat));
      disposables.push(geo, mat);
      return geo;
    });

    // 3) BURST LINES (sirf burst ki direction mein, seedhi line)
    const linePos = new Float32Array(all.length * 6);
    const lineCol = new Float32Array(all.length * 6);
    all.forEach((d, i) => {
      lineCol.set([d.col.r, d.col.g, d.col.b], i * 6);
      lineCol.set([0, 0, 0], i * 6 + 3); // tail fade
    });
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
    lineGeo.setAttribute('color', new THREE.BufferAttribute(lineCol, 3));
    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    scene.add(new THREE.LineSegments(lineGeo, lineMat));
    disposables.push(lineGeo, lineMat);

    // 4) CURSOR
    const mouse = { x: 0, y: 0, active: false };
    const onMove = (e) => {
      const rect = mount.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouse.x = nx * HALF_H * aspect;
      mouse.y = ny * HALF_H;
      mouse.active = Math.abs(nx) < 1.3 && Math.abs(ny) < 1.3;
    };
    const onResize = () => {
  const nw = mount.clientWidth;
  const nh = mount.clientHeight;
  if (!nw || !nh) return;
  aspect = nw / nh;
  camera.aspect = aspect;
  camera.updateProjectionMatrix();
  renderer.setSize(nw, nh, false);   // false: CSS size ko na chhede
};
const ro = new ResizeObserver(onResize);
ro.observe(mount);
    const onLeave = () => (mouse.active = false);
    window.addEventListener('pointermove', onMove);
    document.addEventListener('pointerleave', onLeave);

    let frameId;
    const animate = () => {
      all.forEach((d, i) => {
        d.angle += d.speed;
        d.wobble += 0.02;
        const r = RADIUS + d.offset + Math.sin(d.wobble) * 0.08;
        const ox = Math.cos(d.angle) * r;
        const oy = Math.sin(d.angle) * r;

        if (mouse.active) {
          const dx = ox + d.bx - mouse.x;
          const dy = oy + d.by - mouse.y;
          const dist = Math.hypot(dx, dy) || 0.0001;
          if (dist < INFLUENCE) {
            const f = Math.pow(1 - dist / INFLUENCE, 2) * PUSH;
            d.vx += (dx / dist) * f;
            d.vy += (dy / dist) * f;
          }
        }

        d.vx = (d.vx - d.bx * SPRING) * DAMP;
        d.vy = (d.vy - d.by * SPRING) * DAMP;
        d.bx += d.vx;
        d.by += d.vy;

        const x = ox + d.bx;
        const y = oy + d.by;
        d.geo.attributes.position.setXYZ(d.gi, x, y, 0);

        // line sirf burst velocity se: seedhi, orbit se gol nahi banti
        linePos.set(
          [x, y, 0, x - d.vx * STRETCH, y - d.vy * STRETCH, 0],
          i * 6
        );
      });

      groups.forEach((g) => (g.attributes.position.needsUpdate = true));
      lineGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      disposables.forEach((d) => d.dispose());
      texture.dispose();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="orbit-wrapper">
      <div className="orbit-canvas" ref={mountRef} />
      {children}
    </div>
  );
};

export default HeroOrbit;