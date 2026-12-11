import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import * as THREE from "three";

// ============================================
// PREMIUM METABALL SCULPTURE
// ============================================

const CENTERS = [
  [0.55, 0.30, 0.15],
  [-0.40, 0.55, 0.15],
  [-0.65, -0.30, 0.10],
  [0.20, -0.65, 0.20],
  [0.45, 0.55, -0.45],
  [-0.35, 0.05, -0.65],
];

const BOUNDS = 1.65;
const RESOLUTION = 38;
const ISO = 0.78;

// Smooth organic field
function field(x, y, z) {
  let value = 0;

  CENTERS.forEach(([cx, cy, cz], i) => {
    const dx = x - cx;
    const dy = y - cy;
    const dz = z - cz;

    const distance = dx * dx + dy * dy + dz * dz;

    const strength = [1.1, 1.15, 1.05, 1.1, 1.0, 1.05][i];

    value += strength * Math.exp(-distance / 0.72);
  });

  // Subtle organic surface variation
  value +=
    0.025 *
    Math.sin(x * 3.2 + z * 2.1) *
    Math.sin(y * 3.5 - x * 1.8);

  return value;
}

// ============================================
// MARCHING TETRAHEDRA
// ============================================

function createMetaballGeometry() {
  const n = RESOLUTION;
  const size = (BOUNDS * 2) / n;

  const grid = new Float32Array((n + 1) ** 3);

  const index = (x, y, z) =>
    x + (n + 1) * (y + (n + 1) * z);

  // Sample the implicit surface
  for (let z = 0; z <= n; z++) {
    for (let y = 0; y <= n; y++) {
      for (let x = 0; x <= n; x++) {
        const px = -BOUNDS + x * size;
        const py = -BOUNDS + y * size;
        const pz = -BOUNDS + z * size;

        grid[index(x, y, z)] = field(px, py, pz);
      }
    }
  }

  const positions = [];
  const colors = [];

  const corners = [
    [0, 0, 0],
    [1, 0, 0],
    [1, 1, 0],
    [0, 1, 0],
    [0, 0, 1],
    [1, 0, 1],
    [1, 1, 1],
    [0, 1, 1],
  ];

  const tetrahedra = [
    [0, 5, 1, 6],
    [0, 1, 2, 6],
    [0, 2, 3, 6],
    [0, 3, 7, 6],
    [0, 7, 4, 6],
    [0, 4, 5, 6],
  ];

  const edges = [
    [0, 1], [0, 2], [0, 3],
    [1, 2], [1, 3], [2, 3],
  ];

  // Burgundy / Champagne palette
  const burgundy = new THREE.Color("#650D29");
  const wine = new THREE.Color("#941C3D");
  const crimson = new THREE.Color("#B44350");
  const champagne = new THREE.Color("#E8C58E");
  const gold = new THREE.Color("#C99A52");
  const roseGold = new THREE.Color("#B76E79");

  function interpolate(a, b, va, vb) {
    const t = THREE.MathUtils.clamp(
      (ISO - va) / (vb - va),
      0,
      1
    );

    return [
      a[0] + (b[0] - a[0]) * t,
      a[1] + (b[1] - a[1]) * t,
      a[2] + (b[2] - a[2]) * t,
    ];
  }

  function addVertex(p) {
    const [x, y, z] = p;

    positions.push(x, y, z);

    // Smooth luxury colour gradient
    const color = burgundy.clone();

    color.lerp(
      wine,
      THREE.MathUtils.smoothstep(y, -1.1, 0.8) * 0.75
    );

    color.lerp(
      crimson,
      THREE.MathUtils.smoothstep(x + z * 0.4, -0.5, 0.9) * 0.3
    );

    const goldAmount =
      THREE.MathUtils.smoothstep(
        x * 0.55 + y * 0.65 - z * 0.15,
        0.35,
        1.1
      ) * 0.65;

    color.lerp(champagne, goldAmount);

    color.lerp(
      gold,
      Math.max(0, Math.sin(x * 2 + y * 3 + z) * 0.12)
    );

    color.lerp(
      roseGold,
      Math.max(0, Math.sin(y * 3 + z * 2) * 0.16)
    );

    colors.push(color.r, color.g, color.b);
  }

  function addTriangle(a, b, c) {
    addVertex(a);
    addVertex(b);
    addVertex(c);
  }

  function polygonize(points, values) {
    const inside = [];
    const outside = [];

    for (let i = 0; i < 4; i++) {
      if (values[i] >= ISO) {
        inside.push(i);
      } else {
        outside.push(i);
      }
    }

    if (inside.length === 0 || inside.length === 4) {
      return;
    }

    const intersections = {};

    edges.forEach(([a, b]) => {
      if (
        (values[a] >= ISO) !==
        (values[b] >= ISO)
      ) {
        intersections[`${a}-${b}`] =
          interpolate(points[a], points[b], values[a], values[b]);
      }
    });

    function get(a, b) {
      return (
        intersections[`${a}-${b}`] ||
        intersections[`${b}-${a}`]
      );
    }

    if (inside.length === 1) {
      const a = inside[0];

      addTriangle(
        get(a, outside[0]),
        get(a, outside[1]),
        get(a, outside[2])
      );
    }

    else if (inside.length === 3) {
      const a = outside[0];

      addTriangle(
        get(a, inside[0]),
        get(a, inside[1]),
        get(a, inside[2])
      );
    }

    else {
      const a = get(inside[0], outside[0]);
      const b = get(inside[0], outside[1]);
      const c = get(inside[1], outside[0]);
      const d = get(inside[1], outside[1]);

      addTriangle(a, b, c);
      addTriangle(b, d, c);
    }
  }

  // Process the volume
  for (let z = 0; z < n; z++) {
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {

        const cubePoints = [];
        const cubeValues = [];

        corners.forEach(([cx, cy, cz]) => {
          const gx = x + cx;
          const gy = y + cy;
          const gz = z + cz;

          cubePoints.push([
            -BOUNDS + gx * size,
            -BOUNDS + gy * size,
            -BOUNDS + gz * size,
          ]);

          cubeValues.push(grid[index(gx, gy, gz)]);
        });

        tetrahedra.forEach((tetra) => {
          polygonize(
            tetra.map(i => cubePoints[i]),
            tetra.map(i => cubeValues[i])
          );
        });
      }
    }
  }

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );

  geometry.setAttribute(
    "color",
    new THREE.Float32BufferAttribute(colors, 3)
  );

  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();

  return geometry;
}

// ============================================
// SCULPTURE
// ============================================

function Sculpture() {
  const group = useRef(null);

  const geometry = useMemo(
    () => createMetaballGeometry(),
    []
  );

  useFrame((state, delta) => {
    if (!group.current) return;

    const pointer = state.pointer;

    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      -pointer.y * 0.32,
      2,
      delta
    );

    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      pointer.x * 0.42,
      2,
      delta
    );

    group.current.rotation.z += delta * 0.035;
  });

  return (
    <Float
      speed={0.65}
      rotationIntensity={0.04}
      floatIntensity={0.08}
    >
      <group
        ref={group}
        position={[1.25, 0, 0]}
        scale={0.95}
      >
        <mesh geometry={geometry}>
          <meshPhysicalMaterial
            vertexColors
            metalness={0.58}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.035}
            envMapIntensity={1.8}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </Float>
  );
}

// ============================================
// MAIN SCENE
// ============================================

export default function AbstractScene() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-auto">

      <Canvas
        camera={{
          position: [0, 0, 6],
          fov: 42,
        }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >

        <ambientLight intensity={0.5} />

        {/* Champagne key light */}
        <directionalLight
          position={[3, 4, 5]}
          intensity={3}
          color="#FFF0D5"
        />

        {/* Burgundy reflection */}
        <pointLight
          position={[-3, 2, 3]}
          intensity={25}
          color="#8A1239"
        />

        {/* Gold reflection */}
        <pointLight
          position={[3, -2, 2]}
          intensity={30}
          color="#E8C58E"
        />

        {/* Warm highlight */}
        <pointLight
          position={[0, 3, -2]}
          intensity={12}
          color="#FFE4C1"
        />

        <Environment preset="studio" />

        <Sculpture />

      </Canvas>
    </div>
  );
}
