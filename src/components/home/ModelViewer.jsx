
import React, {
  Suspense,
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from "react";

import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";

import {
  ContactShadows,
  Environment,
  useFBX,
  useGLTF,
} from "@react-three/drei";

import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";

import * as THREE from "three";

// =====================================================
// CONSTANTS
// =====================================================

const FOV = 30;
const INTRO_SECONDS = 1.3;
const DRAG_SPEED = 0.0065;
const PITCH_LIMIT = (65 * Math.PI) / 180;

const rad = (d) => (d * Math.PI) / 180;

const damp = (from, to, rate, dt) =>
  from + (to - from) * (1 - Math.exp(-dt * rate));

// =====================================================
// ALUMINIUM PROFILE GEOMETRY
// =====================================================

const SIDE = [
  [-3.1, 10],
  [-3.1, 8.2],
  [-5.7, 8.2],
  [-5.7, 7],
  [-2.7, 4],
  [2.7, 4],
  [5.7, 7],
  [5.7, 8.2],
  [3.1, 8.2],
  [3.1, 10],
  [8.8, 10],
];

const createProfileShape = () => {
  const shape = new THREE.Shape();

  const turn = ([x, y], times) => {
    for (let i = 0; i < times; i++) {
      [x, y] = [y, -x];
    }

    return [x / 10, y / 10];
  };

  shape.moveTo(...turn([-8.8, 10], 0));

  for (let side = 0; side < 4; side++) {
    SIDE.forEach((point) => {
      shape.lineTo(...turn(point, side));
    });

    shape.quadraticCurveTo(
      ...turn([10, 10], side),
      ...turn([10, 8.8], side)
    );
  }

  const bore = new THREE.Path();

  bore.absarc(0, 0, 0.25, 0, Math.PI * 2, true);

  shape.holes.push(bore);

  return shape;
};

// =====================================================
// BUILT-IN PROFILE MODEL
// =====================================================

const ProfileModel = ({ length, color, children }) => {
  const object = useMemo(() => {
    const geometry = new THREE.ExtrudeGeometry(
      createProfileShape(),
      {
        depth: length,
        bevelEnabled: true,
        bevelSize: 0.02,
        bevelOffset: -0.02,
        bevelThickness: 0.02,
        bevelSegments: 3,
        curveSegments: 32,
      }
    );

    geometry.center();

    const material = new THREE.MeshStandardMaterial({
      color,
      metalness: 0.5,
      roughness: 0.4,
    });

    return new THREE.Mesh(geometry, material);
  }, [length, color]);

  useEffect(() => {
    return () => {
      object.geometry.dispose();
      object.material.dispose();
    };
  }, [object]);

  return children(object);
};

// =====================================================
// EXTERNAL 3D MODELS
// =====================================================

const GltfModel = ({ url, children }) => {
  const { scene } = useGLTF(url);

  const object = useMemo(() => scene.clone(true), [scene]);

  return children(object);
};

const FbxModel = ({ url, children }) => {
  const fbx = useFBX(url);

  const object = useMemo(() => fbx.clone(true), [fbx]);

  return children(object);
};

const ObjModel = ({ url, children }) => {
  const obj = useLoader(OBJLoader, url);

  const object = useMemo(() => obj.clone(true), [obj]);

  return children(object);
};

// =====================================================
// LIGHTING
// =====================================================

const Exposure = ({ value }) => {
  const { gl, invalidate } = useThree();

  useEffect(() => {
    gl.toneMapping = THREE.NeutralToneMapping;
    gl.toneMappingExposure = value;

    invalidate();
  }, [gl, value, invalidate]);

  return null;
};

const Lighting = ({ environment, intensity }) => {
  return (
    <Suspense fallback={null}>
      {environment !== "none" && (
        <Environment
          preset={environment}
          environmentIntensity={intensity}
        />
      )}
    </Suspense>
  );
};

// =====================================================
// 3D STAGE
// =====================================================

const Stage = ({
  object,
  settingsRef,
  visibleRef,
  onReady,
}) => {
  const { camera, gl, size, invalidate } = useThree();

  const placeRef = useRef(null);
  const floatRef = useRef(null);
  const tiltRef = useRef(null);
  const spinRef = useRef(null);

  const bounds = useMemo(() => {
    const box = new THREE.Box3().setFromObject(object);

    const extent = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());

    const scale =
      2 /
      Math.max(
        extent.x,
        extent.y,
        extent.z,
        0.0001
      );

    return {
      scale,
      center,
      radius: (extent.length() / 2) * scale,
      floor: (extent.y / 2) * scale,
    };
  }, [object]);

  const [motion] = useState(() => {
    const s = settingsRef.current;

    return {
      yaw: rad(s.startAngle),
      pitch: rad(s.tilt),
      yawV: 0,
      pitchV: 0,
      zoom: 1,
      zoomGoal: 1,
      tiltX: 0,
      tiltY: 0,
      goalX: 0,
      goalY: 0,
      spin: 0,
      idle: 0,
      dragging: false,
      intro: s.intro === "none" ? 1 : 0,
      clock: 0,
      reset: null,
    };
  });

  useEffect(() => {
    onReady();
  }, [object, onReady]);

  // POINTER CONTROLS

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

    const setZoom = (value) => {
      const s = settingsRef.current;

      m.zoomGoal = THREE.MathUtils.clamp(
        value,
        s.minZoom,
        s.maxZoom
      );
    };

    const onDown = (e) => {
      const s = settingsRef.current;

      pointers.set(e.pointerId, {
        x: e.clientX,
        y: e.clientY,
        t: e.timeStamp,
      });

      if (pointers.size === 2 && s.zoom) {
        pinch = gap();
        zoomStart = m.zoomGoal;
        m.dragging = false;
      } else if (
        pointers.size === 1 &&
        s.dragRotate &&
        (e.pointerType !== "mouse" || e.button === 0)
      ) {
        m.dragging = true;
        m.reset = null;
        m.yawV = 0;
        m.pitchV = 0;

        el.setPointerCapture?.(e.pointerId);
        el.style.cursor = "grabbing";
      }

      m.idle = 0;
      invalidate();
    };

    const onMove = (e) => {
      const s = settingsRef.current;

      const last = pointers.get(e.pointerId);

      if (last) {
        const dx = e.clientX - last.x;
        const dy = e.clientY - last.y;

        const dt = Math.max(
          (e.timeStamp - last.t) / 1000,
          1 / 240
        );

        Object.assign(last, {
          x: e.clientX,
          y: e.clientY,
          t: e.timeStamp,
        });

        if (pointers.size === 2 && s.zoom && pinch > 0) {
          setZoom((zoomStart * gap()) / pinch);
        } else if (m.dragging) {
          m.yaw += dx * DRAG_SPEED;

          m.yawV =
            m.yawV * 0.4 +
            ((dx * DRAG_SPEED) / dt) * 0.6;

          if (!s.turntable) {
            m.pitch = THREE.MathUtils.clamp(
              m.pitch + dy * DRAG_SPEED,
              -PITCH_LIMIT,
              PITCH_LIMIT
            );

            m.pitchV =
              m.pitchV * 0.4 +
              ((dy * DRAG_SPEED) / dt) * 0.6;
          }

          m.idle = 0;
        }
      }

      invalidate();
    };

    const onUp = (e) => {
      const last = pointers.get(e.pointerId);

      if (last && e.timeStamp - last.t > 80) {
        m.yawV = 0;
        m.pitchV = 0;
      }

      pointers.delete(e.pointerId);

      if (pointers.size < 2) pinch = 0;

      if (pointers.size === 0) {
        m.dragging = false;

        el.style.cursor = sCursor();
      }

      invalidate();
    };

    const sCursor = () =>
      settingsRef.current.dragRotate ? "grab" : "";

    const onLeave = () => {
      m.goalX = 0;
      m.goalY = 0;
      invalidate();
    };

    const onWheel = (e) => {
      if (
        !settingsRef.current.zoom ||
        !(e.ctrlKey || e.metaKey)
      ) {
        return;
      }

      e.preventDefault();

      setZoom(
        m.zoomGoal * Math.exp(-e.deltaY * 0.01)
      );

      m.idle = 0;
      invalidate();
    };

    const onDouble = () => {
      const s = settingsRef.current;

      if (!s.resetOnDoubleClick) return;

      const turns = Math.round(
        (m.yaw - rad(s.startAngle)) /
        (Math.PI * 2)
      );

      m.reset = {
        yaw: rad(s.startAngle) + turns * Math.PI * 2,
        pitch: rad(s.tilt),
      };

      m.zoomGoal = 1;
      m.yawV = 0;
      m.pitchV = 0;
      m.idle = 0;

      invalidate();
    };

    const events = {
      pointerdown: onDown,
      pointermove: onMove,
      pointerup: onUp,
      pointercancel: onUp,
      pointerleave: onLeave,
      wheel: onWheel,
      dblclick: onDouble,
    };

    Object.entries(events).forEach(([name, fn]) => {
      el.addEventListener(name, fn, { passive: false });
    });

    return () => {
      Object.entries(events).forEach(([name, fn]) => {
        el.removeEventListener(name, fn);
      });

      pointers.clear();
    };
  }, [gl, invalidate, settingsRef, motion]);

  // ANIMATION

  useFrame((_, delta) => {
    if (!placeRef.current || !spinRef.current) return;

    const s = settingsRef.current;
    const m = motion;

    const dt = Math.min(delta, 0.05);
    const reduce = s.reducedMotion;

    m.clock += dt;
    m.idle += dt;

    if (m.intro < 1) {
      m.intro = reduce
        ? 1
        : Math.min(1, m.intro + dt / INTRO_SECONDS);
    }

    const eased = 1 - Math.pow(1 - m.intro, 3);

    if (m.reset) {
      m.yaw = damp(m.yaw, m.reset.yaw, 7, dt);
      m.pitch = damp(m.pitch, m.reset.pitch, 7, dt);

      if (
        Math.abs(m.reset.yaw - m.yaw) < 0.001 &&
        Math.abs(m.reset.pitch - m.pitch) < 0.001
      ) {
        m.reset = null;
      }
    } else if (!m.dragging) {
      const decay = Math.exp(-dt * 4.5);

      m.yaw += m.yawV * dt;

      m.pitch = THREE.MathUtils.clamp(
        m.pitch + m.pitchV * dt,
        -PITCH_LIMIT,
        PITCH_LIMIT
      );

      m.yawV *= decay;
      m.pitchV *= decay;

      if (s.turntable) {
        m.pitch = damp(m.pitch, rad(s.tilt), 4, dt);
      }
    }

    const spinning =
      s.autoRotate &&
      !reduce &&
      !m.dragging &&
      m.idle > s.autoRotateDelay;

    m.spin = damp(
      m.spin,
      spinning ? s.autoRotateSpeed : 0,
      2,
      dt
    );

    m.yaw += m.spin * dt;

    m.zoom = damp(m.zoom, m.zoomGoal, 8, dt);

    m.tiltX = damp(m.tiltX, m.goalX, 6, dt);
    m.tiltY = damp(m.tiltY, m.goalY, 6, dt);

    const aspect = size.width / Math.max(size.height, 1);

    const halfView = Math.tan(rad(FOV) / 2);

    const fitDistance =
      bounds.radius /
      (
        Math.max(s.fit, 0.05) *
        halfView *
        Math.min(1, aspect)
      );

    const distance = fitDistance / m.zoom;

    camera.position.set(0, 0, distance);

    camera.near = distance / 50;
    camera.far = distance * 50;

    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();

    const half = fitDistance * halfView;

    placeRef.current.position.set(
      s.offsetX * half * aspect,
      s.offsetY * half,
      0
    );

    const rise =
      s.intro === "rise"
        ? (1 - eased) * -0.45
        : 0;

    const twist =
      s.intro === "spin"
        ? (1 - eased) * -Math.PI * 1.2
        : s.intro === "rise"
          ? (1 - eased) * -0.5
          : 0;

    floatRef.current.position.y =
      rise +
      (reduce ? 0 : Math.sin(m.clock * 1.3) * s.float * 0.06);

    floatRef.current.scale.setScalar(
      s.intro === "rise" ? 0.9 + 0.1 * eased : 1
    );

    tiltRef.current.rotation.set(m.tiltX, m.tiltY, 0);

    spinRef.current.rotation.set(
      m.pitch,
      m.yaw + twist,
      0,
      "YXZ"
    );

    const moving =
      m.intro < 1 ||
      m.dragging ||
      m.reset ||
      m.spin > 0.0005 ||
      Math.abs(m.yawV) + Math.abs(m.pitchV) > 0.0005 ||
      Math.abs(m.zoomGoal - m.zoom) > 0.0005 ||
      Math.abs(m.goalX - m.tiltX) +
        Math.abs(m.goalY - m.tiltY) > 0.0005 ||
      (!reduce && (s.autoRotate || s.float > 0));

    if (moving && visibleRef.current) {
      invalidate();
    }
  });

  const s = settingsRef.current;

  return (
    <group ref={placeRef}>
      <group ref={floatRef}>
        <group ref={tiltRef}>
          <group ref={spinRef}>
            <group
              scale={bounds.scale}
              position={bounds.center
                .toArray()
                .map((v) => -v * bounds.scale)}
            >
              <primitive object={object} />
            </group>
          </group>
        </group>
      </group>

      {s.shadow && (
        <ContactShadows
          position={[0, -bounds.floor - 0.08, 0]}
          opacity={s.shadowOpacity}
          scale={bounds.radius * 4}
          blur={2.6}
          far={bounds.floor * 2 + 0.5}
          resolution={512}
          color="#000000"
        />
      )}
    </group>
  );
};

// =====================================================
// COMPLETE 3D MODEL VIEWER
// =====================================================

const ModelViewer = forwardRef(
  (
    {
      url,
      profileLength = 40,
      profileColor = "#b9bcc0",

      width = "100%",
      height = "100%",

      environment = "studio",
      environmentIntensity = 0.8,
      exposure = 1,

      autoRotate = true,
      autoRotateSpeed = 0.4,
      autoRotateDelay = 2,

      dragRotate = true,
      turntable = false,

      zoom = true,
      minZoom = 0.4,
      maxZoom = 2.5,

      float = 0,

      shadow = true,
      shadowOpacity = 0.35,

      intro = "rise",
      startAngle = -28,
      tilt = 24,

      offsetX = 0,
      offsetY = 0,

      fit = 1.7,
      resetOnDoubleClick = true,

      className = "",
      style,

      onModelLoaded,
      onModelError,
    },
    ref
  ) => {
    const glRef = useRef(null);
    const invalidateRef = useRef(null);
    const containerRef = useRef(null);
    const visibleRef = useRef(true);

    const source = url || "built-in-profile";

    const [loaded, setLoaded] = useState(null);

    const ready = loaded === source;

    const settingsRef = useRef(null);

    settingsRef.current = {
      autoRotate,
      autoRotateSpeed,
      dragRotate,
      turntable,
      zoom,
      shadow,
      shadowOpacity,
      intro,
      startAngle,
      tilt,
      offsetX,
      offsetY,
      fit,
      resetOnDoubleClick,

      autoRotateDelay: Math.max(0, autoRotateDelay),

      minZoom: Math.min(minZoom, maxZoom),
      maxZoom: Math.max(minZoom, maxZoom),

      float: Math.max(0, float),

      reducedMotion:
        typeof window !== "undefined" &&
        window.matchMedia?.(
          "(prefers-reduced-motion: reduce)"
        ).matches,
    };

    useImperativeHandle(ref, () => ({
      capture: (type = "image/png") =>
        glRef.current?.domElement.toDataURL(type) ?? null,
    }), []);

    useEffect(() => {
      const container = containerRef.current;

      if (!container || typeof IntersectionObserver === "undefined") {
        return;
      }

      const observer = new IntersectionObserver((entries) => {
        visibleRef.current = entries.some(
          (e) => e.isIntersecting
        );

        if (visibleRef.current) {
          invalidateRef.current?.();
        }
      });

      observer.observe(container);

      return () => observer.disconnect();
    }, []);

    const handleReady = useCallback(() => {
      setLoaded(source);
      onModelLoaded?.();
    }, [source, onModelLoaded]);

    const stage = (object) => (
      <Stage
        object={object}
        settingsRef={settingsRef}
        visibleRef={visibleRef}
        onReady={handleReady}
      />
    );

    const extension = url
      ?.split("?")[0]
      .split(".")
      .pop()
      .toLowerCase();

    const FileModel =
      extension === "fbx"
        ? FbxModel
        : extension === "obj"
          ? ObjModel
          : GltfModel;

    return (
      <div
        ref={containerRef}
        className={`relative w-full min-w-0 overflow-hidden ${className}`}
        style={{
          width,
          height,
          minHeight: 260,
          aspectRatio: "1 / 1",
          ...style,
        }}
      >
        <Canvas
          frameloop="demand"
          dpr={[1, 1.75]}
          camera={{
            fov: FOV,
            position: [0, 0, 6],
            near: 0.01,
            far: 100,
          }}
          gl={{
            antialias: true,
            alpha: true,
            preserveDrawingBuffer: true,
            powerPreference: "high-performance",
          }}
          onCreated={(state) => {
            glRef.current = state.gl;
            invalidateRef.current = state.invalidate;
          }}
          onError={onModelError}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            touchAction: "pan-y",
            cursor: dragRotate ? "grab" : "default",
            opacity: ready || intro === "none" ? 1 : 0,
            transition:
              intro === "none"
                ? "none"
                : "opacity 0.6s ease",
          }}
        >
          <Exposure value={exposure} />

          <ambientLight intensity={0.6} />

          <directionalLight
            position={[3, 5, 4]}
            intensity={1.2}
          />

          <Lighting
            environment={environment}
            intensity={environmentIntensity}
          />

          <Suspense fallback={null}>
            {url ? (
              <FileModel url={url}>{stage}</FileModel>
            ) : (
              <ProfileModel
                length={profileLength}
                color={profileColor}
              >
                {stage}
              </ProfileModel>
            )}
          </Suspense>
        </Canvas>
      </div>
    );
  }
);

ModelViewer.displayName = "ModelViewer";

// =====================================================
// PRODUCT DETAILS PAGE
// =====================================================

const ProductDetails = () => {
  const modelRef = useRef(null);

  const [autoRotate, setAutoRotate] = useState(true);

  const [modelLoaded, setModelLoaded] = useState(false);

  const handleCapture = () => {
    const image = modelRef.current?.capture();

    if (!image) return;

    const link = document.createElement("a");

    link.href = image;
    link.download = "aluminium-profile.png";
    link.click();
  };

  return (
    <main className="min-h-screen w-full bg-white">

      {/* PRODUCT SECTION */}

      <section className="w-full px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">

        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14">

          {/* LEFT - 3D VIEWER */}

          <div className="relative w-full min-w-0 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50">

            <div className="relative aspect-square min-h-[280px] max-h-[600px] w-full">

              <ModelViewer
                ref={modelRef}
                profileLength={40}
                profileColor="#b9bcc0"
                width="100%"
                height="100%"
                environment="studio"
                environmentIntensity={0.8}
                exposure={1}
                autoRotate={autoRotate}
                autoRotateSpeed={0.4}
                dragRotate={true}
                zoom={true}
                minZoom={0.4}
                maxZoom={2.5}
                shadow={true}
                shadowOpacity={0.35}
                intro="rise"
                fit={1.7}
                onModelLoaded={() => setModelLoaded(true)}
              />

              {/* LOADING */}

              {!modelLoaded && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm font-medium text-gray-500">
                  Loading 3D Model...
                </div>
              )}

              {/* VIEWER CONTROLS */}

              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 flex-wrap items-center justify-center gap-2">

                <button
                  onClick={() => setAutoRotate(!autoRotate)}
                  className="rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-semibold text-gray-700 shadow-sm transition hover:bg-gray-100"
                >
                  {autoRotate ? "Stop Rotation" : "Auto Rotate"}
                </button>

                <button
                  onClick={handleCapture}
                  className="rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-semibold text-gray-700 shadow-sm transition hover:bg-gray-100"
                >
                  Capture Image
                </button>

              </div>

            </div>

            <div className="border-t border-gray-200 px-4 py-3 text-center text-xs text-gray-500">
              Drag to rotate · Double-click to reset · Pinch to zoom
            </div>

          </div>

          {/* RIGHT - PRODUCT INFORMATION */}

          <div className="flex w-full flex-col gap-5">

            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              Crystal Technology
            </span>

            <h1 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
              40 × 80 Aluminium Profile
            </h1>

            <p className="text-base leading-7 text-gray-600">
              Premium aluminium extrusion profile designed
              for industrial automation, machine structures,
              modular workstations and manufacturing
              applications.
            </p>

            {/* PRODUCT SPECIFICATIONS */}

            <div className="grid grid-cols-2 gap-5 border-y border-gray-200 py-6">

              <div>
                <p className="text-sm text-gray-500">
                  Material
                </p>
                <p className="mt-1 font-semibold text-gray-900">
                  Aluminium
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Profile Size
                </p>
                <p className="mt-1 font-semibold text-gray-900">
                  40 × 80 mm
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Surface Finish
                </p>
                <p className="mt-1 font-semibold text-gray-900">
                  Silver Anodized
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Application
                </p>
                <p className="mt-1 font-semibold text-gray-900">
                  Industrial
                </p>
              </div>

            </div>

            {/* FEATURES */}

            <div className="space-y-3">

              <h3 className="text-lg font-bold text-gray-900">
                Key Features
              </h3>

              <ul className="space-y-2 text-sm text-gray-600">

                <li>✓ Strong and durable aluminium construction</li>

                <li>✓ Modular assembly compatibility</li>

                <li>✓ Corrosion-resistant surface finish</li>

                <li>✓ Suitable for industrial applications</li>

              </ul>

            </div>

            {/* ENQUIRY BUTTON */}

            <a
              href="mailto:info@crystaltechnology.in?subject=40x80%20Aluminium%20Profile%20Enquiry"
              className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-blue-600 px-7 py-4 text-center font-semibold text-white transition hover:bg-blue-700 sm:w-fit"
            >
              Enquire Now
            </a>

          </div>

        </div>

      </section>

    </main>
  );
};

export default ProductDetails;
