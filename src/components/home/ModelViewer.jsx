'use client';

/* eslint-disable react/no-unknown-property */
import { Suspense, forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, useFBX, useGLTF } from '@react-three/drei';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import * as THREE from 'three';

const FOV = 30;
const INTRO_SECONDS = 1.3;
const DRAG_SPEED = 0.0065;
const PITCH_LIMIT = (65 * Math.PI) / 180;
const rad = d => (d * Math.PI) / 180;
const damp = (from, to, rate, dt) => from + (to - from) * (1 - Math.exp(-dt * rate));

/* ---------- Built-in T-slot aluminium profile (no model file needed) ---------- */
const OUTLINE = [
  [10,10],[78,10],[78,28],[60,28],[60,38],[85,63],[115,63],[140,38],[140,28],[122,28],[122,10],[190,10],
  [190,78],[172,78],[172,60],[162,60],[137,85],[137,115],[162,140],[172,140],[172,122],[190,122],[190,190],
  [122,190],[122,172],[140,172],[140,162],[115,137],[85,137],[60,162],[60,172],[78,172],[78,190],[10,190],
  [10,122],[28,122],[28,140],[38,140],[63,115],[63,85],[38,60],[28,60],[28,78],[10,78]
];

const ProfileModel = ({ length, color, children }) => {
  const object = useMemo(() => {
    const shape = new THREE.Shape(OUTLINE.map(([x, y]) => new THREE.Vector2((x - 100) / 100, (100 - y) / 100)));
    const bore = new THREE.Path();
    bore.absarc(0, 0, 0.12, 0, Math.PI * 2, true);
    shape.holes.push(bore);
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: length, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2, curveSegments: 32
    });
    geometry.center();
    geometry.rotateY(Math.PI / 2);
    return new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color, metalness: 0.85, roughness: 0.35 }));
  }, [length, color]);

  useEffect(() => () => {
    object.geometry.dispose();
    object.material.dispose();
  }, [object]);

  return children(object);
};

/* ---------- File models ---------- */
const GltfModel = ({ url, children }) => {
  const { scene } = useGLTF(url, true, true);
  return children(useMemo(() => scene.clone(true), [scene]));
};
const FbxModel = ({ url, children }) => {
  const fbx = useFBX(url);
  return children(useMemo(() => fbx.clone(true), [fbx]));
};
const ObjModel = ({ url, children }) => {
  const obj = useLoader(OBJLoader, url);
  return children(useMemo(() => obj.clone(true), [obj]));
};

const Exposure = ({ value }) => {
  const { gl, invalidate } = useThree();
  useEffect(() => {
    gl.toneMapping = THREE.NeutralToneMapping;
    gl.toneMappingExposure = value;
    invalidate();
  }, [gl, value, invalidate]);
  return null;
};

const Refresh = () => {
  const invalidate = useThree(s => s.invalidate);
  useEffect(() => { invalidate(); });
  return null;
};

const Lighting = ({ environment, intensity }) => {
  const previous = useRef(environment);
  useEffect(() => { previous.current = environment; });
  const fallback =
    previous.current !== environment && previous.current !== 'none'
      ? <Environment preset={previous.current} environmentIntensity={intensity} />
      : null;
  return (
    <Suspense fallback={fallback}>
      {environment !== 'none' && <Environment preset={environment} environmentIntensity={intensity} />}
      <Refresh />
    </Suspense>
  );
};

const Stage = ({ object, settingsRef, visibleRef, onReady }) => {
  const { camera, gl, size, invalidate } = useThree();
  const placeRef = useRef(null);
  const floatRef = useRef(null);
  const tiltRef = useRef(null);
  const spinRef = useRef(null);

  const bounds = useMemo(() => {
    const box = new THREE.Box3().setFromObject(object);
    const extent = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const scale = 2 / Math.max(extent.x, extent.y, extent.z, 0.0001);
    return { scale, center, radius: (extent.length() / 2) * scale, floor: (extent.y / 2) * scale };
  }, [object]);

  const [motion] = useState(() => {
    const s = settingsRef.current;
    return {
      yaw: rad(s.startAngle), pitch: rad(s.tilt), yawV: 0, pitchV: 0, zoom: 1, zoomGoal: 1,
      tiltX: 0, tiltY: 0, goalX: 0, goalY: 0, spin: 0, idle: 0, dragging: false,
      intro: s.intro === 'none' ? 1 : 0, clock: 0, reset: null
    };
  });

  useEffect(() => { onReady(); }, [object, onReady]);

  useEffect(() => {
    const el = gl.domElement;
    const m = motion;
    const pointers = new Map();
    let pinch = 0;
    let zoomStart = 1;
    const gap = () => {
      const [a, b] = [...pointers.values()];
      return Math.hypot(a.x - b.x, a.y - b.y);
    };
    const setZoom = value => {
      const s = settingsRef.current;
      m.zoomGoal = THREE.MathUtils.clamp(value, s.minZoom, s.maxZoom);
    };

    const onDown = e => {
      const s = settingsRef.current;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, t: e.timeStamp });
      if (pointers.size === 2 && s.zoom) {
        pinch = gap();
        zoomStart = m.zoomGoal;
        m.dragging = false;
      } else if (pointers.size === 1 && s.dragRotate && (e.pointerType !== 'mouse' || e.button === 0)) {
        m.dragging = true;
        m.reset = null;
        m.yawV = m.pitchV = 0;
        el.setPointerCapture?.(e.pointerId);
        el.style.cursor = 'grabbing';
      }
      m.idle = 0;
      invalidate();
    };

    const onMove = e => {
      const s = settingsRef.current;
      if (e.pointerType !== 'touch') {
        const r = el.getBoundingClientRect();
        m.goalX = (((e.clientY - r.top) / r.height) * 2 - 1) * s.hoverTilt * 0.6;
        m.goalY = (((e.clientX - r.left) / r.width) * 2 - 1) * s.hoverTilt;
      }
      const last = pointers.get(e.pointerId);
      if (last) {
        const dx = e.clientX - last.x;
        const dy = e.clientY - last.y;
        const dt = Math.max((e.timeStamp - last.t) / 1000, 1 / 240);
        Object.assign(last, { x: e.clientX, y: e.clientY, t: e.timeStamp });
        if (pointers.size === 2 && s.zoom && pinch > 0) {
          setZoom((zoomStart * gap()) / pinch);
        } else if (m.dragging) {
          m.yaw += dx * DRAG_SPEED;
          m.yawV = m.yawV * 0.4 + ((dx * DRAG_SPEED) / dt) * 0.6;
          if (!s.turntable) {
            m.pitch = THREE.MathUtils.clamp(m.pitch + dy * DRAG_SPEED, -PITCH_LIMIT, PITCH_LIMIT);
            m.pitchV = m.pitchV * 0.4 + ((dy * DRAG_SPEED) / dt) * 0.6;
          }
          m.idle = 0;
        }
      }
      invalidate();
    };

    const onUp = e => {
      const last = pointers.get(e.pointerId);
      if (last && e.timeStamp - last.t > 80) m.yawV = m.pitchV = 0;
      pointers.delete(e.pointerId);
      if (pointers.size < 2) pinch = 0;
      if (pointers.size === 0) {
        m.dragging = false;
        el.style.cursor = settingsRef.current.dragRotate ? 'grab' : '';
      }
      invalidate();
    };

    const onLeave = () => {
      m.goalX = m.goalY = 0;
      invalidate();
    };

    const onWheel = e => {
      if (!settingsRef.current.zoom || !(e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      setZoom(m.zoomGoal * Math.exp(-e.deltaY * 0.01));
      m.idle = 0;
      invalidate();
    };

    const onDouble = () => {
      const s = settingsRef.current;
      if (!s.resetOnDoubleClick) return;
      const turns = Math.round((m.yaw - rad(s.startAngle)) / (Math.PI * 2));
      m.reset = { yaw: rad(s.startAngle) + turns * Math.PI * 2, pitch: rad(s.tilt) };
      m.zoomGoal = 1;
      m.yawV = m.pitchV = m.idle = 0;
      invalidate();
    };

    const events = {
      pointerdown: onDown, pointermove: onMove, pointerup: onUp, pointercancel: onUp,
      pointerleave: onLeave, wheel: onWheel, dblclick: onDouble
    };
    Object.entries(events).forEach(([name, fn]) => el.addEventListener(name, fn, { passive: false }));
    return () => Object.entries(events).forEach(([name, fn]) => el.removeEventListener(name, fn));
  }, [gl, invalidate, settingsRef, motion]);

  useFrame((_, delta) => {
    if (!placeRef.current || !spinRef.current) return;
    const s = settingsRef.current;
    const m = motion;
    const dt = Math.min(delta, 0.05);
    const reduce = s.reducedMotion;
    m.clock += dt;
    m.idle += dt;
    if (m.intro < 1) m.intro = reduce ? 1 : Math.min(1, m.intro + dt / INTRO_SECONDS);
    const eased = 1 - Math.pow(1 - m.intro, 3);

    if (m.reset) {
      m.yaw = damp(m.yaw, m.reset.yaw, 7, dt);
      m.pitch = damp(m.pitch, m.reset.pitch, 7, dt);
      if (Math.abs(m.reset.yaw - m.yaw) < 0.001 && Math.abs(m.reset.pitch - m.pitch) < 0.001) m.reset = null;
    } else if (!m.dragging) {
      const decay = Math.exp(-dt * 4.5);
      m.yaw += m.yawV * dt;
      m.pitch = THREE.MathUtils.clamp(m.pitch + m.pitchV * dt, -PITCH_LIMIT, PITCH_LIMIT);
      m.yawV *= decay;
      m.pitchV *= decay;
      if (s.turntable) m.pitch = damp(m.pitch, rad(s.tilt), 4, dt);
    }

    const spinning = s.autoRotate && !reduce && !m.dragging && m.idle > s.autoRotateDelay;
    m.spin = damp(m.spin, spinning ? s.autoRotateSpeed : 0, 2, dt);
    m.yaw += m.spin * dt;
    m.zoom = damp(m.zoom, m.zoomGoal, 8, dt);
    m.tiltX = damp(m.tiltX, m.goalX, 6, dt);
    m.tiltY = damp(m.tiltY, m.goalY, 6, dt);

    const aspect = size.width / Math.max(size.height, 1);
    const halfView = Math.tan(rad(FOV) / 2);
    const fitDistance = bounds.radius / (Math.max(s.fit, 0.05) * halfView * Math.min(1, aspect));
    const distance = fitDistance / m.zoom;
    camera.position.set(0, 0, distance);
    camera.near = distance / 50;
    camera.far = distance * 50;
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();

    const half = fitDistance * halfView;
    placeRef.current.position.set(s.offsetX * half * aspect, s.offsetY * half, 0);

    const rise = s.intro === 'rise' ? (1 - eased) * -0.45 : 0;
    const twist = s.intro === 'spin' ? (1 - eased) * -Math.PI * 1.2 : s.intro === 'rise' ? (1 - eased) * -0.5 : 0;
    floatRef.current.position.y = rise + (reduce ? 0 : Math.sin(m.clock * 1.3) * s.float * 0.06);
    floatRef.current.scale.setScalar(s.intro === 'rise' ? 0.9 + 0.1 * eased : 1);
    tiltRef.current.rotation.set(m.tiltX, m.tiltY, 0);
    spinRef.current.rotation.set(m.pitch, m.yaw + twist, 0, 'YXZ');

    const moving =
      m.intro < 1 || m.dragging || m.reset || m.spin > 0.0005 ||
      Math.abs(m.yawV) + Math.abs(m.pitchV) > 0.0005 ||
      Math.abs(m.zoomGoal - m.zoom) > 0.0005 ||
      Math.abs(m.goalX - m.tiltX) + Math.abs(m.goalY - m.tiltY) > 0.0005 ||
      (!reduce && (s.autoRotate || s.float > 0));
    if (moving && visibleRef.current) invalidate();
  });

  const s = settingsRef.current;
  return (
    <group ref={placeRef}>
      <group ref={floatRef}>
        <group ref={tiltRef}>
          <group ref={spinRef}>
            <group scale={bounds.scale} position={bounds.center.toArray().map(v => -v * bounds.scale)}>
              <primitive object={object} />
            </group>
          </group>
        </group>
      </group>
      {s.shadow && (
        <ContactShadows position={[0, -bounds.floor - 0.08, 0]} opacity={s.shadowOpacity}
          scale={bounds.radius * 4} blur={2.6} far={bounds.floor * 2 + 0.5} resolution={512} color="#000000" />
      )}
    </group>
  );
};

const ModelViewer = forwardRef(({
  url, profileLength = 3, profileColor = '#c9ced6',
  width = '100%', height = 400, environment = 'studio', environmentIntensity = 1, exposure = 1,
  autoRotate = true, autoRotateSpeed = 0.4, autoRotateDelay = 2, dragRotate = true, turntable = false,
  zoom = true, minZoom = 0.7, maxZoom = 2, hoverTilt = 0.15, float = 0.3, shadow = true,
  shadowOpacity = 0.45, intro = 'rise', startAngle = -30, tilt = 18, offsetX = 0, offsetY = 0,
  fit = 0.9, resetOnDoubleClick = true, className = '', style, onModelLoaded
}, ref) => {
  const glRef = useRef(null);
  const invalidateRef = useRef(null);
  const containerRef = useRef(null);
  const visibleRef = useRef(true);
  const source = url || 'built-in-profile';
  const [loaded, setLoaded] = useState(null);
  const ready = loaded === source;

  const settingsRef = useRef(null);
  settingsRef.current = {
    autoRotate, autoRotateSpeed, dragRotate, turntable, zoom, shadow, shadowOpacity, intro,
    startAngle, tilt, offsetX, offsetY, fit, resetOnDoubleClick,
    autoRotateDelay: Math.max(0, autoRotateDelay),
    minZoom: Math.min(minZoom, maxZoom),
    maxZoom: Math.max(minZoom, maxZoom),
    hoverTilt: Math.max(0, hoverTilt),
    float: Math.max(0, float),
    reducedMotion: typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  };

  useImperativeHandle(ref, () => ({
    capture: (type = 'image/png') => glRef.current?.domElement.toDataURL(type) ?? null
  }), []);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      visibleRef.current = entries.some(e => e.isIntersecting);
      if (visibleRef.current) invalidateRef.current?.();
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const handleReady = useCallback(() => {
    setLoaded(source);
    onModelLoaded?.();
  }, [source]); // eslint-disable-line react-hooks/exhaustive-deps

  const stage = object => (
    <Stage object={object} settingsRef={settingsRef} visibleRef={visibleRef} onReady={handleReady} />
  );

  const extension = url?.split('?')[0].split('.').pop().toLowerCase();
  const FileModel = extension === 'fbx' ? FbxModel : extension === 'obj' ? ObjModel : GltfModel;

  return (
    <div ref={containerRef} className={`relative ${className}`.trim()} style={{ width, height, ...style }}>
      <Canvas
        frameloop="demand"
        dpr={[1, 2]}
        camera={{ fov: FOV, position: [0, 0, 6], near: 0.01, far: 100 }}
        gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
        onCreated={state => {
          glRef.current = state.gl;
          invalidateRef.current = state.invalidate;
        }}
        style={{
          touchAction: 'pan-y',
          cursor: dragRotate ? 'grab' : 'default',
          opacity: ready || intro === 'none' ? 1 : 0,
          transition: intro === 'none' ? 'none' : 'opacity 0.6s ease'
        }}
      >
        <Exposure value={exposure} />
        <directionalLight position={[3, 5, 4]} intensity={1.2} />
        <Lighting environment={environment} intensity={environmentIntensity} />
        <Suspense fallback={null}>
          {url
            ? <FileModel url={url}>{stage}</FileModel>
            : <ProfileModel length={profileLength} color={profileColor}>{stage}</ProfileModel>}
        </Suspense>
      </Canvas>
    </div>
  );
});

ModelViewer.displayName = 'ModelViewer';

export default ModelViewer;