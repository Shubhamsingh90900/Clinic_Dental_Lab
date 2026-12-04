import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import type { Group } from "three";
import { ToothModel } from "./ToothModel";
import { FloatingInstruments } from "./FloatingInstruments";
function Scene({ colors, onReady }: { colors: string[]; onReady: () => void }) {
  const group = useRef<Group>(null);
  const ready = useRef(false);
  useFrame((state, delta) => {
    if (!ready.current) {
      ready.current = true;
      onReady();
    }
    if (group.current) {
      group.current.rotation.y += Math.min(delta, 0.05) * 0.14;
      const target = state.pointer.y * 0.08;
      group.current.rotation.x += (target - group.current.rotation.x) * 0.025;
    }
  });
  const [white, blue, metal, lime] = colors;
  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight position={[4, 6, 5]} intensity={3} />
      <directionalLight position={[-4, 2, -2]} intensity={1.5} />
      <Environment resolution={128}>
        <Lightformer intensity={3} position={[0, 4, 2]} scale={[6, 6, 1]} />
        <Lightformer
          intensity={2}
          position={[-4, 1, 1]}
          rotation-y={Math.PI / 2}
          scale={[4, 6, 1]}
        />
      </Environment>
      <Float speed={1.25} rotationIntensity={0.12} floatIntensity={0.3}>
        <group ref={group} position={[0, 0.15, 0]}>
          <ToothModel color={white ?? ""} />
        </group>
      </Float>
      <FloatingInstruments
        white={white ?? ""}
        blue={blue ?? ""}
        metal={metal ?? ""}
        lime={lime ?? ""}
      />
      <ContactShadows position={[0, -1.85, 0]} opacity={0.18} scale={6} blur={2.8} far={3} />
    </>
  );
}
export default function HeroScene() {
  const wrapper = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [colors, setColors] = useState<string[]>([]);
  useEffect(() => {
    const style = getComputedStyle(document.documentElement);
    const context = document.createElement("canvas").getContext("2d");
    setColors(
      ["--tooth", "--primary", "--metal", "--lime"].map((c) => {
        if (!context) return "";
        context.fillStyle = style.getPropertyValue(c).trim();
        context.fillRect(0, 0, 1, 1);
        const pixel = context.getImageData(0, 0, 1, 1).data;
        return `rgb(${pixel[0]},${pixel[1]},${pixel[2]})`;
      }),
    );
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry?.isIntersecting ?? false),
      { rootMargin: "80px" },
    );
    if (wrapper.current) observer.observe(wrapper.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={wrapper}
      className="hero-scene"
      {...(ready ? { "data-scene-ready": "true" } : {})}
      aria-hidden="true"
    >
      {colors.length > 0 && (
        <Canvas
          camera={{ position: [0, 0.2, 6.4], fov: 38 }}
          dpr={[1, 2]}
          frameloop={visible ? "always" : "never"}
          gl={{ alpha: true, antialias: true }}
        >
          <Scene colors={colors} onReady={() => setReady(true)} />
        </Canvas>
      )}
    </div>
  );
}
