"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/* ─── Simplex-like 3D noise (compact) ─── */
function noise3D(x: number, y: number, z: number): number {
  const p = (n: number) => {
    const s = Math.sin(n) * 43758.5453;
    return s - Math.floor(s);
  };
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
  const fx = x - ix, fy = y - iy, fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const uz = fz * fz * (3 - 2 * fz);

  const r = (a: number, b: number, c: number) => p(a + b * 157.0 + c * 113.0);
  const n000 = r(ix, iy, iz), n100 = r(ix + 1, iy, iz);
  const n010 = r(ix, iy + 1, iz), n110 = r(ix + 1, iy + 1, iz);
  const n001 = r(ix, iy, iz + 1), n101 = r(ix + 1, iy, iz + 1);
  const n011 = r(ix, iy + 1, iz + 1), n111 = r(ix + 1, iy + 1, iz + 1);

  const nx00 = n000 + (n100 - n000) * ux;
  const nx10 = n010 + (n110 - n010) * ux;
  const nx01 = n001 + (n101 - n001) * ux;
  const nx11 = n011 + (n111 - n011) * ux;
  const nxy0 = nx00 + (nx10 - nx00) * uy;
  const nxy1 = nx01 + (nx11 - nx01) * uy;
  return nxy0 + (nxy1 - nxy0) * uz;
}

/* ─── Curl noise for fluid particle motion ─── */
function curlNoise(x: number, y: number, z: number, t: number): [number, number, number] {
  const eps = 0.01;
  const n1 = noise3D(x, y + eps, z + t);
  const n2 = noise3D(x, y - eps, z + t);
  const n3 = noise3D(x, y, z + eps + t);
  const n4 = noise3D(x, y, z - eps + t);
  const n5 = noise3D(x + eps, y, z + t);
  const n6 = noise3D(x - eps, y, z + t);
  const d = 1 / (2 * eps);
  return [
    (n1 - n2) * d - (n3 - n4) * d,
    (n3 - n4) * d - (n5 - n6) * d,
    (n5 - n6) * d - (n1 - n2) * d,
  ];
}


/* ═══════════════════════════════════════════════════════════════
   INTERACTIVE MORPHING SPHERE with MatCap Shader + Raycaster
   ═══════════════════════════════════════════════════════════════ */

function MorphingSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const mouse = useRef(new THREE.Vector2(0, 0));
  const { viewport } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector3(0, 0, 0) },
      uNoiseScale: { value: 1.2 },
      uNoiseStrength: { value: 0.25 },
      uColor1: { value: new THREE.Color("#60a5fa") },
      uColor2: { value: new THREE.Color("#a78bfa") },
      uColor3: { value: new THREE.Color("#0a0e1a") },
    }),
    []
  );

  const vertexShader = `
    uniform float uTime;
    uniform vec3 uMouse;
    uniform float uNoiseScale;
    uniform float uNoiseStrength;
    
    varying vec3 vNormal;
    varying vec3 vViewPosition;
    varying float vDisplacement;
    
    // Simplex noise approximation
    vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
    vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
    
    float snoise(vec3 v) {
      const vec2 C = vec2(1.0/6.0, 1.0/3.0);
      const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
      vec3 i = floor(v + dot(v, C.yyy));
      vec3 x0 = v - i + dot(i, C.xxx);
      vec3 g = step(x0.yzx, x0.xyz);
      vec3 l = 1.0 - g;
      vec3 i1 = min(g.xyz, l.zxy);
      vec3 i2 = max(g.xyz, l.zxy);
      vec3 x1 = x0 - i1 + C.xxx;
      vec3 x2 = x0 - i2 + C.yyy;
      vec3 x3 = x0 - D.yyy;
      i = mod289(i);
      vec4 p = permute(permute(permute(
        i.z + vec4(0.0, i1.z, i2.z, 1.0))
        + i.y + vec4(0.0, i1.y, i2.y, 1.0))
        + i.x + vec4(0.0, i1.x, i2.x, 1.0));
      float n_ = 0.142857142857;
      vec3 ns = n_ * D.wyz - D.xzx;
      vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
      vec4 x_ = floor(j * ns.z);
      vec4 y_ = floor(j - 7.0 * x_);
      vec4 x = x_ * ns.x + ns.yyyy;
      vec4 y = y_ * ns.x + ns.yyyy;
      vec4 h = 1.0 - abs(x) - abs(y);
      vec4 b0 = vec4(x.xy, y.xy);
      vec4 b1 = vec4(x.zw, y.zw);
      vec4 s0 = floor(b0)*2.0 + 1.0;
      vec4 s1 = floor(b1)*2.0 + 1.0;
      vec4 sh = -step(h, vec4(0.0));
      vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
      vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
      vec3 p0 = vec3(a0.xy,h.x);
      vec3 p1 = vec3(a0.zw,h.y);
      vec3 p2 = vec3(a1.xy,h.z);
      vec3 p3 = vec3(a1.zw,h.w);
      vec4 norm = taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
      p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
      vec4 m = max(0.6 - vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)), 0.0);
      m = m * m;
      return 42.0 * dot(m*m, vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
    }
    
    void main() {
      vec3 pos = position;
      
      // Noise-based displacement
      float n = snoise(pos * uNoiseScale + uTime * 0.3);
      n += 0.5 * snoise(pos * uNoiseScale * 2.0 + uTime * 0.5);
      float displacement = n * uNoiseStrength;
      
      // Mouse interaction — distort toward cursor
      float mouseDist = length(pos.xy - uMouse.xy);
      float mouseInfluence = smoothstep(2.0, 0.0, mouseDist) * 0.15;
      displacement += mouseInfluence;
      
      vDisplacement = displacement;
      pos += normal * displacement;
      
      vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
      vViewPosition = -mvPosition.xyz;
      vNormal = normalMatrix * normal;
      gl_Position = projectionMatrix * mvPosition;
    }
  `;

  const fragmentShader = `
    uniform vec3 uColor1;
    uniform vec3 uColor2;
    uniform vec3 uColor3;
    uniform float uTime;
    
    varying vec3 vNormal;
    varying vec3 vViewPosition;
    varying float vDisplacement;
    
    void main() {
      // MatCap-style lighting
      vec3 viewDir = normalize(vViewPosition);
      vec3 norm = normalize(vNormal);
      
      // Fresnel effect for edge glow
      float fresnel = pow(1.0 - abs(dot(viewDir, norm)), 3.0);
      
      // Color mixing based on displacement and fresnel
      vec3 color = mix(uColor3, uColor1, smoothstep(-0.1, 0.3, vDisplacement));
      color = mix(color, uColor2, fresnel * 0.8);
      
      // MatCap reflection simulation
      vec2 muv = norm.xy * 0.5 + 0.5;
      float matcap = smoothstep(0.3, 0.8, muv.y) * 0.3;
      color += matcap;
      
      // Rim lighting
      float rim = fresnel * 0.6;
      color += uColor1.rgb * rim;
      
      // Alpha fade at edges for glassy feel
      float alpha = 0.7 + fresnel * 0.3;
      
      gl_FragColor = vec4(color, alpha);
    }
  `;

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame((state) => {
    if (!meshRef.current || !materialRef.current) return;

    materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;

    // Map mouse to 3D space for raycaster interaction
    const x = mouse.current.x * viewport.width * 0.4;
    const y = mouse.current.y * viewport.height * 0.4;
    materialRef.current.uniforms.uMouse.value.set(x, y, 0);

    // Gentle rotation
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.1;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.08;
  });

  return (
    <mesh ref={meshRef} position={[1.5, 0, 0]} scale={1.8}>
      <icosahedronGeometry args={[1, 64]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}


/* ═══════════════════════════════════════════════════════════════
   INSTANCED PARTICLES with Curl Noise Fluid Motion
   ═══════════════════════════════════════════════════════════════ */

const PARTICLE_COUNT = 1500;

function FluidParticles() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particleData = useMemo(() => {
    const data = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2 + Math.random() * 4;
      data.push({
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.sin(phi) * Math.sin(theta),
        z: r * Math.cos(phi),
        ox: r * Math.sin(phi) * Math.cos(theta),
        oy: r * Math.sin(phi) * Math.sin(theta),
        oz: r * Math.cos(phi),
        speed: 0.3 + Math.random() * 0.7,
        size: 0.008 + Math.random() * 0.02,
        phase: Math.random() * Math.PI * 2,
      });
    }
    return data;
  }, []);

  // Color attribute
  const colors = useMemo(() => {
    const arr = new Float32Array(PARTICLE_COUNT * 3);
    const c1 = new THREE.Color("#60a5fa");
    const c2 = new THREE.Color("#a78bfa");
    const c3 = new THREE.Color("#34d399");
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const t = Math.random();
      const color = t < 0.5
        ? c1.clone().lerp(c2, t * 2)
        : c2.clone().lerp(c3, (t - 0.5) * 2);
      arr[i * 3] = color.r;
      arr[i * 3 + 1] = color.g;
      arr[i * 3 + 2] = color.b;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime * 0.15;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const p = particleData[i];

      // Curl noise fluid motion
      const [cx, cy, cz] = curlNoise(p.x * 0.2, p.y * 0.2, p.z * 0.2, t);
      p.x += cx * p.speed * 0.015;
      p.y += cy * p.speed * 0.015;
      p.z += cz * p.speed * 0.015;

      // Attract back to origin to prevent drift
      const dx = p.ox - p.x, dy = p.oy - p.y, dz = p.oz - p.z;
      p.x += dx * 0.003;
      p.y += dy * 0.003;
      p.z += dz * 0.003;

      // Pulsing size
      const s = p.size * (1 + 0.3 * Math.sin(state.clock.elapsedTime * 2 + p.phase));

      dummy.position.set(p.x, p.y, p.z);
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, PARTICLE_COUNT]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial
        transparent
        opacity={0.7}
        color="#60a5fa"
        toneMapped={false}
      />
    </instancedMesh>
  );
}


/* ═══════════════════════════════════════════════════════════════
   ORBITING RING PARTICLES
   ═══════════════════════════════════════════════════════════════ */

function OrbitRing() {
  const points = useMemo(() => {
    const pts = [];
    const count = 200;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const r = 3.2 + Math.sin(angle * 5) * 0.3;
      pts.push(new THREE.Vector3(
        Math.cos(angle) * r,
        Math.sin(angle * 3) * 0.2,
        Math.sin(angle) * r
      ));
    }
    return pts;
  }, []);

  const lineRef = useRef<THREE.Line>(null);

  useFrame((state) => {
    if (lineRef.current) {
      lineRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      lineRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <line ref={lineRef as any} position={[1.5, 0, 0]}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={points.length}
          array={new Float32Array(points.flatMap(p => [p.x, p.y, p.z]))}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial color="#60a5fa" transparent opacity={0.15} />
    </line>
  );
}


/* ═══════════════════════════════════════════════════════════════
   MAIN SCENE COMPONENT
   ═══════════════════════════════════════════════════════════════ */

export default function ThreeScene() {
  return (
    <div className="three-scene-container">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        {/* Ambient light for subtle illumination */}
        <ambientLight intensity={0.2} />
        <pointLight position={[5, 5, 5]} intensity={0.3} color="#60a5fa" />

        {/* Interactive morphing sphere with MatCap shader */}
        <MorphingSphere />

        {/* Fluid instanced particles */}
        <FluidParticles />

        {/* Orbiting ring */}
        <OrbitRing />
      </Canvas>
    </div>
  );
}
