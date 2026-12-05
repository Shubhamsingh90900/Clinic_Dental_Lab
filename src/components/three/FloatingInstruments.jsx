import { Float } from "@react-three/drei";
export function FloatingInstruments({ blue, white, metal, lime }) {
  return (
    <>
      <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.25}>
        <group position={[1.5, 0.6, -0.25]} rotation={[0.3, 0.1, -0.4]}>
          <mesh>
            <cylinderGeometry args={[0.042, 0.042, 1.65, 16]} />
            <meshStandardMaterial
              color={metal}
              metalness={0.85}
              roughness={0.24}
            />
          </mesh>
          <mesh position={[0, 0.96, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.26, 0.26, 0.065, 32]} />
            <meshStandardMaterial
              color={metal}
              metalness={0.9}
              roughness={0.16}
            />
          </mesh>
          <mesh position={[0, -0.35, 0]}>
            <cylinderGeometry args={[0.056, 0.056, 0.6, 16]} />
            <meshStandardMaterial color={blue} roughness={0.3} />
          </mesh>
        </group>
      </Float>
      <Float speed={1.7} floatIntensity={0.35}>
        <mesh position={[-1.4, -0.52, 0.2]} rotation={[0.4, 0.3, 0.3]}>
          <torusGeometry args={[0.31, 0.07, 16, 40]} />
          <meshPhysicalMaterial color={blue} roughness={0.16} clearcoat={1} />
        </mesh>
        <mesh position={[1.13, -1.1, 0.1]}>
          <sphereGeometry args={[0.13, 24, 16]} />
          <meshPhysicalMaterial color={lime} roughness={0.25} />
        </mesh>
        <mesh position={[-1.1, 1.36, -0.3]}>
          <sphereGeometry args={[0.1, 24, 16]} />
          <meshPhysicalMaterial color={white} roughness={0.15} />
        </mesh>
        <group position={[-1.56, 0.6, -0.4]} rotation={[0, 0, 0.45]}>
          <mesh>
            <cylinderGeometry args={[0.025, 0.025, 0.86, 12]} />
            <meshStandardMaterial
              color={metal}
              metalness={0.8}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[0.08, 0.45, 0]} rotation={[0, 0, -0.7]}>
            <cylinderGeometry args={[0.018, 0.018, 0.25, 12]} />
            <meshStandardMaterial color={metal} metalness={0.8} />
          </mesh>
        </group>
      </Float>
    </>
  );
}
