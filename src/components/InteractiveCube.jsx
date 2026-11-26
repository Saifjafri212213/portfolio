import { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createYellowCubeDoorTexture } from '../utils/textures';

const CUBE_SIZE = 1.72;
const HALF = CUBE_SIZE / 2;
const WALL_T = 0.11;

export default function InteractiveCube({
  id,
  label,
  indexCode,
  cubeRef,
  initialPosition,
  isOpen,
  canInteract,
  onSelect,
  reducedMotion,
}) {
  const hingeRef = useRef();
  const bodyRef = useRef();
  const [hovered, setHovered] = useState(false);

  const doorTexture = useMemo(
    () => createYellowCubeDoorTexture(label, indexCode),
    [label, indexCode]
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    if (hingeRef.current) {
      const targetAngle = isOpen ? -Math.PI * 0.68 : 0;
      if (reducedMotion) {
        hingeRef.current.rotation.y = targetAngle;
      } else {
        hingeRef.current.rotation.y = THREE.MathUtils.damp(
          hingeRef.current.rotation.y,
          targetAngle,
          8.5,
          dt
        );
      }
    }

    if (bodyRef.current) {
      const targetScale = hovered && canInteract && !isOpen ? 1.03 : 1;
      if (reducedMotion) {
        bodyRef.current.scale.setScalar(targetScale);
      } else {
        const s = THREE.MathUtils.damp(bodyRef.current.scale.x, targetScale, 10, dt);
        bodyRef.current.scale.setScalar(s);
      }
    }
  });

  const handleClick = (e) => {
    e.stopPropagation();
    if (!canInteract) return;
    onSelect(id);
  };

  const handlePointerOver = (e) => {
    e.stopPropagation();
    if (!canInteract) return;
    setHovered(true);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = () => {
    setHovered(false);
    document.body.style.cursor = 'auto';
  };

  const yellowMaterialProps = {
    color: hovered && canInteract ? '#ffd426' : '#f5c400',
    emissive: '#f5c400',
    emissiveIntensity: isOpen ? 0.14 : hovered && canInteract ? 0.16 : 0.04,
    roughness: 0.4,
    metalness: 0.12,
  };

  return (
    /* Outer transform group oriented +90deg on Z so front door reads upright after 90deg gravity switch */
    <group ref={cubeRef} position={initialPosition} rotation={[0, 0, Math.PI / 2]}>
      <group
        ref={bodyRef}
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        {/* HOLLOW CUBE CHASSIS (5 thick 3D structural walls) */}
        {/* Back wall */}
        <mesh position={[0, 0, -HALF + WALL_T / 2]} castShadow receiveShadow>
          <boxGeometry args={[CUBE_SIZE, CUBE_SIZE, WALL_T]} />
          <meshStandardMaterial {...yellowMaterialProps} />
        </mesh>

        {/* Top wall */}
        <mesh position={[0, HALF - WALL_T / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[CUBE_SIZE, WALL_T, CUBE_SIZE]} />
          <meshStandardMaterial {...yellowMaterialProps} />
        </mesh>

        {/* Bottom wall */}
        <mesh position={[0, -HALF + WALL_T / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[CUBE_SIZE, WALL_T, CUBE_SIZE]} />
          <meshStandardMaterial {...yellowMaterialProps} />
        </mesh>

        {/* Left wall */}
        <mesh position={[-HALF + WALL_T / 2, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[WALL_T, CUBE_SIZE - WALL_T * 2, CUBE_SIZE]} />
          <meshStandardMaterial {...yellowMaterialProps} />
        </mesh>

        {/* Right wall */}
        <mesh position={[HALF - WALL_T / 2, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[WALL_T, CUBE_SIZE - WALL_T * 2, CUBE_SIZE]} />
          <meshStandardMaterial {...yellowMaterialProps} />
        </mesh>

        {/* Dark charcoal interior cavity & mechanical core */}
        <mesh position={[0, 0, -0.62]}>
          <boxGeometry
            args={[
              CUBE_SIZE - WALL_T * 2 - 0.02,
              CUBE_SIZE - WALL_T * 2 - 0.02,
              0.24,
            ]}
          />
          <meshStandardMaterial color="#14171c" roughness={0.82} metalness={0.25} />
        </mesh>

        {/* Inner glowing geometric core visible when door swings open */}
        <group position={[0, 0, -0.18]}>
          <mesh>
            <boxGeometry args={[0.92, 0.92, 0.48]} />
            <meshStandardMaterial
              color="#1b1f27"
              roughness={0.45}
              metalness={0.55}
            />
          </mesh>
          <mesh position={[0, 0, 0.26]}>
            <boxGeometry args={[0.56, 0.14, 0.06]} />
            <meshStandardMaterial
              color="#ffd426"
              emissive="#f5c400"
              emissiveIntensity={isOpen ? 1.25 : 0.25}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[0, 0.24, 0.26]}>
            <boxGeometry args={[0.34, 0.06, 0.06]} />
            <meshStandardMaterial
              color="#ffd426"
              emissive="#f5c400"
              emissiveIntensity={isOpen ? 0.85 : 0.15}
            />
          </mesh>
          <mesh position={[0, -0.24, 0.26]}>
            <boxGeometry args={[0.34, 0.06, 0.06]} />
            <meshStandardMaterial
              color="#ffd426"
              emissive="#f5c400"
              emissiveIntensity={isOpen ? 0.85 : 0.15}
            />
          </mesh>
        </group>

        {/* ACTUAL 3D HINGE HARDWARE (top & bottom knuckles along left front edge) */}
        {[0.52, -0.52].map((hy) => (
          <group key={hy} position={[-HALF + 0.01, hy, HALF - 0.05]}>
            {/* Hinge barrel */}
            <mesh castShadow>
              <cylinderGeometry args={[0.048, 0.048, 0.24, 14]} />
              <meshStandardMaterial color="#1b1f26" roughness={0.35} metalness={0.8} />
            </mesh>
            {/* Hinge pin cap */}
            <mesh position={[0, 0.13, 0]}>
              <cylinderGeometry args={[0.03, 0.03, 0.04, 12]} />
              <meshStandardMaterial color="#9ca3af" roughness={0.3} metalness={0.85} />
            </mesh>
            {/* Mounting bracket plate */}
            <mesh position={[0.05, 0, -0.05]}>
              <boxGeometry args={[0.1, 0.2, 0.08]} />
              <meshStandardMaterial color="#15181d" roughness={0.45} metalness={0.7} />
            </mesh>
          </group>
        ))}

        {/* HINGED FRONT DOOR — pivots around left edge [-HALF, 0, HALF - WALL_T/2] */}
        <group ref={hingeRef} position={[-HALF, 0, HALF - WALL_T / 2]}>
          {/* Solid door slab */}
          <mesh position={[HALF, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[CUBE_SIZE, CUBE_SIZE, WALL_T]} />
            <meshStandardMaterial {...yellowMaterialProps} />
          </mesh>

          {/* Crisp front face typography */}
          <mesh position={[HALF, 0, WALL_T / 2 + 0.004]}>
            <planeGeometry args={[CUBE_SIZE - 0.04, CUBE_SIZE - 0.04]} />
            <meshStandardMaterial
              map={doorTexture}
              roughness={0.46}
              metalness={0.08}
            />
          </mesh>

          {/* Interior door reinforcement plate (seen when door swings open!) */}
          <mesh position={[HALF, 0, -WALL_T / 2 - 0.005]}>
            <boxGeometry args={[CUBE_SIZE - 0.22, CUBE_SIZE - 0.22, 0.02]} />
            <meshStandardMaterial color="#181b21" roughness={0.7} metalness={0.3} />
          </mesh>

          {/* 3D corner hex bolts on front door */}
          {[
            [0.14, HALF - 0.14],
            [CUBE_SIZE - 0.14, HALF - 0.14],
            [0.14, -HALF + 0.14],
            [CUBE_SIZE - 0.14, -HALF + 0.14],
          ].map(([bx, by], idx) => (
            <mesh
              key={idx}
              position={[bx, by, WALL_T / 2 + 0.015]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry args={[0.032, 0.032, 0.025, 6]} />
              <meshStandardMaterial color="#16191e" roughness={0.4} metalness={0.75} />
            </mesh>
          ))}

          {/* Recessed industrial handle pull on right edge of door */}
          <mesh position={[CUBE_SIZE - 0.12, 0, WALL_T / 2 + 0.025]}>
            <boxGeometry args={[0.045, 0.34, 0.04]} />
            <meshStandardMaterial color="#141619" roughness={0.4} metalness={0.75} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
