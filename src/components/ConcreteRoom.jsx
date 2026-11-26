import { useMemo } from 'react';
import {
  createConcreteTextures,
  createHeroCubeFaceTexture,
} from '../utils/textures';

export default function ConcreteRoom({ name, simplified = false }) {
  const wallConcrete = useMemo(
    () =>
      createConcreteTextures({
        baseColor: '#1f2329',
        repeat: [3, 3],
      }),
    []
  );

  const floorConcrete = useMemo(
    () =>
      createConcreteTextures({
        baseColor: '#252930',
        repeat: [4, 3],
      }),
    []
  );

  const monolithConcrete = useMemo(
    () =>
      createConcreteTextures({
        baseColor: '#323740',
        repeat: [1, 1],
      }),
    []
  );

  const heroFaceTexture = useMemo(
    () => createHeroCubeFaceTexture(name),
    [name]
  );

  return (
    <group>
      {/* Charcoal concrete floor (y = -3.8 top surface) */}
      <mesh position={[-1.2, -4.1, -0.5]} receiveShadow>
        <boxGeometry args={[14.0, 0.6, 13.0]} />
        <meshStandardMaterial
          map={floorConcrete.map}
          bumpMap={floorConcrete.bumpMap}
          bumpScale={0.03}
          roughness={0.92}
          metalness={0.06}
        />
      </mesh>

      {/* Right wall — becomes the NEW FLOOR after 90-degree rotation (inner face at x = +5.0) */}
      <mesh position={[5.3, 2.4, -0.5]} receiveShadow>
        <boxGeometry args={[0.6, 13.6, 13.0]} />
        <meshStandardMaterial
          map={floorConcrete.map}
          bumpMap={floorConcrete.bumpMap}
          bumpScale={0.03}
          roughness={0.9}
          metalness={0.06}
        />
      </mesh>

      {/* Back wall (inner face at z = -5.0) */}
      <mesh position={[-1.2, 2.4, -5.3]} receiveShadow>
        <boxGeometry args={[14.0, 13.6, 0.6]} />
        <meshStandardMaterial
          map={wallConcrete.map}
          bumpMap={wallConcrete.bumpMap}
          bumpScale={0.035}
          roughness={0.95}
          metalness={0.05}
        />
      </mesh>

      {/* Left enclosing wall */}
      <mesh position={[-7.8, 2.4, -0.5]} receiveShadow>
        <boxGeometry args={[0.6, 13.6, 13.0]} />
        <meshStandardMaterial
          map={wallConcrete.map}
          bumpMap={wallConcrete.bumpMap}
          bumpScale={0.03}
          roughness={0.95}
          metalness={0.04}
        />
      </mesh>

      {/* Ceiling beams with skylight gap for sharp sunlight */}
      <mesh position={[-5.0, 8.8, -0.5]} receiveShadow>
        <boxGeometry args={[5.8, 0.6, 13.0]} />
        <meshStandardMaterial
          map={wallConcrete.map}
          roughness={0.95}
          metalness={0.05}
        />
      </mesh>
      <mesh position={[2.2, 8.8, -0.5]} receiveShadow>
        <boxGeometry args={[6.8, 0.6, 13.0]} />
        <meshStandardMaterial
          map={wallConcrete.map}
          roughness={0.95}
          metalness={0.05}
        />
      </mesh>

      {/* Architectural corner seam anchor where old floor meets right wall (x=5.0, y=-3.8) */}
      <mesh position={[4.96, -3.76, -0.5]}>
        <boxGeometry args={[0.14, 0.14, 12.6]} />
        <meshStandardMaterial color="#101216" roughness={0.65} metalness={0.35} />
      </mesh>

      {/* SAFETY YELLOW STRIPE — runs across the floor and up the right wall */}
      {/* Floor leg */}
      <mesh position={[-1.0, -3.785, 0.35]} receiveShadow>
        <boxGeometry args={[12.0, 0.035, 0.42]} />
        <meshStandardMaterial
          color="#f5c400"
          emissive="#f5c400"
          emissiveIntensity={0.08}
          roughness={0.42}
          metalness={0.08}
        />
      </mesh>
      {/* Corner joint piece */}
      <mesh position={[4.96, -3.76, 0.35]}>
        <boxGeometry args={[0.14, 0.14, 0.44]} />
        <meshStandardMaterial
          color="#ffd426"
          emissive="#f5c400"
          emissiveIntensity={0.12}
          roughness={0.38}
          metalness={0.1}
        />
      </mesh>
      {/* Right wall leg (becomes new floor stripe) */}
      <mesh position={[4.985, 2.2, 0.35]} receiveShadow>
        <boxGeometry args={[0.035, 12.0, 0.42]} />
        <meshStandardMaterial
          color="#f5c400"
          emissive="#f5c400"
          emissiveIntensity={0.08}
          roughness={0.42}
          metalness={0.08}
        />
      </mesh>

      {/* Subtle architectural concrete wall ribs on back wall for depth & scale */}
      {[-4.8, -1.6, 1.8].map((rx) => (
        <mesh key={rx} position={[rx, 2.4, -4.92]} receiveShadow>
          <boxGeometry args={[0.14, 12.8, 0.16]} />
          <meshStandardMaterial color="#16191e" roughness={0.9} metalness={0.1} />
        </mesh>
      ))}

      {/* Concrete pedestal on left supporting Skills cube before gravity shifts */}
      <group position={[-2.55, -2.45, 0.25]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.9, 2.7, 1.9]} />
          <meshStandardMaterial
            map={wallConcrete.map}
            roughness={0.92}
            metalness={0.05}
          />
        </mesh>
      </group>

      {/* Concrete cantilever shelf on upper-left where "Projects" cube rests before gravity shifts */}
      <group position={[-3.8, 0.85, 0.25]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2.1, 0.26, 2.0]} />
          <meshStandardMaterial
            map={monolithConcrete.map}
            roughness={0.88}
            metalness={0.08}
          />
        </mesh>
        <mesh position={[-0.9, -0.25, 0]}>
          <boxGeometry args={[0.3, 0.35, 1.8]} />
          <meshStandardMaterial color="#15181d" roughness={0.7} metalness={0.3} />
        </mesh>
      </group>

      {/* LARGE CONCRETE HERO CUBE ("Saif Ullah Jafri") resting on floor y = -3.8 */}
      <group position={[0.45, -2.45, 0.15]}>
        {/* Main concrete body */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2.7, 2.7, 2.7]} />
          <meshStandardMaterial
            map={monolithConcrete.map}
            bumpMap={monolithConcrete.bumpMap}
            bumpScale={0.025}
            roughness={0.86}
            metalness={0.07}
          />
        </mesh>
        {/* Crisp front typography face */}
        <mesh position={[0, 0, 1.355]} receiveShadow>
          <planeGeometry args={[2.64, 2.64]} />
          <meshStandardMaterial
            map={heroFaceTexture}
            roughness={0.78}
            metalness={0.05}
          />
        </mesh>
        {/* Steel chamfer trim framing the hero face */}
        <mesh position={[0, 1.33, 1.36]}>
          <boxGeometry args={[2.72, 0.06, 0.06]} />
          <meshStandardMaterial color="#15181d" roughness={0.5} metalness={0.45} />
        </mesh>
        <mesh position={[0, -1.33, 1.36]}>
          <boxGeometry args={[2.72, 0.06, 0.06]} />
          <meshStandardMaterial color="#15181d" roughness={0.5} metalness={0.45} />
        </mesh>
      </group>

      {/* Sharp diagonal beam of sunlight from ceiling gap */}
      <mesh
        position={[0.1, 2.3, 0.4]}
        rotation={[0.04, 0, -0.34]}
      >
        <cylinderGeometry args={[0.95, 3.0, 14.2, simplified ? 16 : 32, 1, true]} />
        <meshBasicMaterial
          color="#fff3c4"
          transparent
          opacity={simplified ? 0.045 : 0.065}
          depthWrite={false}
          side={2}
        />
      </mesh>

      {/* Floor light-pool accent where the sunlight hits around the hero monolith */}
      <mesh position={[0.8, -3.79, 0.45]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.6, simplified ? 20 : 36]} />
        <meshBasicMaterial
          color="#ffe89c"
          transparent
          opacity={0.055}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
