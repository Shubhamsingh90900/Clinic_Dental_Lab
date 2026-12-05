import { useMemo } from "react";
import { BufferGeometry, Float32BufferAttribute } from "three";
function Root({ side, color }) {
  const geometry = useMemo(() => {
    const vertices = [];
    const indices = [];
    const rings = 24,
      segments = 24;
    for (let j = 0; j <= rings; j++) {
      const t = j / rings;
      const radius = 0.36 * Math.pow(1 - t, 0.65) + 0.014;
      const cx = side * (0.36 + 0.22 * Math.sin(t * Math.PI * 0.8));
      for (let i = 0; i <= segments; i++) {
        const a = (i / segments) * Math.PI * 2;
        vertices.push(
          cx + Math.cos(a) * radius,
          -0.12 - t * 1.5,
          Math.sin(a) * radius * 0.8,
        );
      }
    }
    for (let j = 0; j < rings; j++)
      for (let i = 0; i < segments; i++) {
        const a = j * (segments + 1) + i;
        indices.push(
          a,
          a + segments + 1,
          a + 1,
          a + 1,
          a + segments + 1,
          a + segments + 2,
        );
      }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(vertices, 3));
    g.setIndex(indices);
    g.computeVertexNormals();
    return g;
  }, [side]);
  return (
    <mesh geometry={geometry}>
      <meshPhysicalMaterial color={color} roughness={0.16} clearcoat={1} />
    </mesh>
  );
}
export function ToothModel({ color }) {
  return (
    <group rotation={[0.1, 0, -0.12]}>
      <mesh position={[0, 0.36, 0]} scale={[0.87, 0.77, 0.68]}>
        <sphereGeometry args={[1, 48, 32]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.14}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>
      {[
        [-0.4, 0.86, -0.29],
        [0.37, 0.87, -0.29],
        [-0.38, 0.88, 0.31],
        [0.38, 0.84, 0.31],
      ].map((p, i) => (
        <mesh
          key={i}
          position={[p[0] ?? 0, p[1] ?? 0, p[2] ?? 0]}
          scale={[0.46, 0.39, 0.42]}
        >
          <sphereGeometry args={[1, 32, 24]} />
          <meshPhysicalMaterial color={color} roughness={0.14} clearcoat={1} />
        </mesh>
      ))}
      <Root side={-1} color={color} />
      <Root side={1} color={color} />
    </group>
  );
}
