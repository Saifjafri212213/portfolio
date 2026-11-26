import { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import ConcreteRoom from './ConcreteRoom';
import InteractiveCube from './InteractiveCube';

const SKILLS_START = [-2.55, -0.24, 0.25];
const PROJECTS_START = [-3.8, 1.84, 0.25];
const REST_X = 4.14; // 5.0 (right wall / new floor) - 1.72/2

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Gravity drop with a physical single + micro-settle bounce as cubes hit the new floor.
 * Reverses smoothly when scrolling back up.
 */
function gravityDropBounce(u) {
  if (u <= 0) return 0;
  if (u >= 1) return 1;
  if (u < 0.72) {
    const k = u / 0.72;
    return k * k;
  }
  if (u < 0.9) {
    const k = (u - 0.72) / 0.18;
    return 1 - 0.14 * Math.sin(k * Math.PI);
  }
  const k = (u - 0.9) / 0.1;
  return 1 - 0.035 * Math.sin(k * Math.PI);
}

function SceneRig({
  name,
  scrollProgressRef,
  activeCube,
  canInteract,
  onSelectCube,
  isMobile,
  reducedMotion,
}) {
  const { camera } = useThree();
  const skillsRef = useRef();
  const projectsRef = useRef();

  const currentCamPos = useRef(new THREE.Vector3(-0.35, -0.4, isMobile ? 14.5 : 11.4));
  const currentLookAt = useRef(new THREE.Vector3(-0.2, -1.0, -0.2));
  const currentRoll = useRef(0);

  const desiredCamPos = useRef(new THREE.Vector3());
  const desiredLookAt = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const p = scrollProgressRef.current;

    // 1. Update yellow cubes sliding toward the right wall (x = 4.14) with bounce
    const skillsU = THREE.MathUtils.clamp((p - 0.1) / 0.68, 0, 1);
    const projectsU = THREE.MathUtils.clamp((p - 0.15) / 0.68, 0, 1);

    const skillsSlide = reducedMotion ? (p >= 0.5 ? 1 : 0) : gravityDropBounce(skillsU);
    const projectsSlide = reducedMotion ? (p >= 0.5 ? 1 : 0) : gravityDropBounce(projectsU);

    if (skillsRef.current) {
      skillsRef.current.position.x = THREE.MathUtils.lerp(
        SKILLS_START[0],
        REST_X,
        skillsSlide
      );
      skillsRef.current.position.y = isMobile ? -0.05 : -0.24;
    }

    if (projectsRef.current) {
      projectsRef.current.position.x = THREE.MathUtils.lerp(
        PROJECTS_START[0],
        REST_X,
        projectsSlide
      );
      projectsRef.current.position.y = isMobile ? 1.78 : 1.84;
    }

    // 2. Compute target camera pose based on Stage 1->3 scroll or Stage 4 Explore
    const rotT = easeInOutCubic(THREE.MathUtils.clamp(p / 0.84, 0, 1));
    let targetRoll = rotT * (Math.PI / 2);

    if (activeCube) {
      // Stage 4: Explore — move closer to the selected cube & keep camera locked at 90deg sideways
      targetRoll = Math.PI / 2;
      const cubeY =
        activeCube === 'skills'
          ? isMobile
            ? -0.05
            : -0.24
          : isMobile
            ? 1.78
            : 1.84;

      if (isMobile) {
        // Place cube cleanly in upper viewport above the bottom HTML panel
        desiredCamPos.current.set(5.05, cubeY, 7.5);
        desiredLookAt.current.set(5.45, cubeY, 0.25);
      } else {
        // Place cube on left side alongside the right HTML panel
        desiredCamPos.current.set(3.65, cubeY + 1.15, 5.25);
        desiredLookAt.current.set(4.05, cubeY + 1.15, 0.25);
      }
    } else {
      // Continuous scroll interpolation between Stage 1 (Land) and Stage 3 (Land Sideways)
      const landPosX = isMobile ? -0.35 : -0.4;
      const landPosY = -0.35;
      const landPosZ = isMobile ? 15.2 : 11.8;

      const landLookX = isMobile ? -0.1 : -0.15;
      const landLookY = -1.1;

      const sidePosX = 2.15;
      const sidePosY = 0.82;
      const sidePosZ = isMobile ? 14.2 : 10.6;

      const sideLookX = 3.55;
      const sideLookY = 0.82;

      desiredCamPos.current.set(
        THREE.MathUtils.lerp(landPosX, sidePosX, rotT),
        THREE.MathUtils.lerp(landPosY, sidePosY, rotT),
        THREE.MathUtils.lerp(landPosZ, sidePosZ, rotT)
      );

      desiredLookAt.current.set(
        THREE.MathUtils.lerp(landLookX, sideLookX, rotT),
        THREE.MathUtils.lerp(landLookY, sideLookY, rotT),
        THREE.MathUtils.lerp(-0.2, 0.15, rotT)
      );
    }

    // 3. Smoothly damp camera (or snap cleanly when prefers-reduced-motion is active)
    if (reducedMotion) {
      currentCamPos.current.copy(desiredCamPos.current);
      currentLookAt.current.copy(desiredLookAt.current);
      currentRoll.current = targetRoll;
    } else {
      const speed = activeCube ? 6.5 : 8.5;
      currentCamPos.current.x = THREE.MathUtils.damp(
        currentCamPos.current.x,
        desiredCamPos.current.x,
        speed,
        dt
      );
      currentCamPos.current.y = THREE.MathUtils.damp(
        currentCamPos.current.y,
        desiredCamPos.current.y,
        speed,
        dt
      );
      currentCamPos.current.z = THREE.MathUtils.damp(
        currentCamPos.current.z,
        desiredCamPos.current.z,
        speed,
        dt
      );

      currentLookAt.current.x = THREE.MathUtils.damp(
        currentLookAt.current.x,
        desiredLookAt.current.x,
        speed,
        dt
      );
      currentLookAt.current.y = THREE.MathUtils.damp(
        currentLookAt.current.y,
        desiredLookAt.current.y,
        speed,
        dt
      );
      currentLookAt.current.z = THREE.MathUtils.damp(
        currentLookAt.current.z,
        desiredLookAt.current.z,
        speed,
        dt
      );

      currentRoll.current = THREE.MathUtils.damp(
        currentRoll.current,
        targetRoll,
        speed,
        dt
      );
    }

    camera.position.copy(currentCamPos.current);
    camera.up.set(
      -Math.sin(currentRoll.current),
      Math.cos(currentRoll.current),
      0
    );
    camera.lookAt(currentLookAt.current);
  });

  const canInteractCubes = Boolean(activeCube) || canInteract || reducedMotion;

  return (
    <>
      <color attach="background" args={['#0d0f12']} />
      <fog attach="fog" args={['#0d0f12', 14, 29]} />

      {/* Charcoal room ambient + directional architectural lighting */}
      <ambientLight intensity={0.42} color="#cbd5e1" />
      <hemisphereLight args={['#94a3b8', '#0b0d10', 0.48]} />

      {/* Sharp beam of sunlight casting crisp shadows across monolith and cubes */}
      <spotLight
        position={[-4.4, 8.2, 3.6]}
        angle={0.46}
        penumbra={0.22}
        intensity={185}
        distance={30}
        decay={1.4}
        color="#fff2c2"
        castShadow
        shadow-mapSize-width={isMobile ? 1024 : 2048}
        shadow-mapSize-height={isMobile ? 1024 : 2048}
        shadow-bias={-0.0004}
      />

      {/* Focused fill on the right-wall / new-floor zone so yellow cubes pop cleanly */}
      <pointLight
        position={[1.6, 1.2, 6.2]}
        intensity={38}
        distance={18}
        decay={1.5}
        color="#f8fafc"
      />

      <ConcreteRoom name={name} simplified={isMobile} />

      <InteractiveCube
        id="skills"
        label="Skills"
        indexCode="01 // STACK"
        cubeRef={skillsRef}
        initialPosition={SKILLS_START}
        isOpen={activeCube === 'skills'}
        canInteract={canInteractCubes}
        onSelect={onSelectCube}
        reducedMotion={reducedMotion}
      />

      <InteractiveCube
        id="projects"
        label="Projects"
        indexCode="02 // WORK"
        cubeRef={projectsRef}
        initialPosition={PROJECTS_START}
        isOpen={activeCube === 'projects'}
        canInteract={canInteractCubes}
        onSelect={onSelectCube}
        reducedMotion={reducedMotion}
      />
    </>
  );
}

export default function GravityScene({
  name,
  scrollProgressRef,
  activeCube,
  canInteract,
  onSelectCube,
  isMobile,
  reducedMotion,
}) {
  return (
    <Canvas
      shadows
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      camera={{ fov: isMobile ? 48 : 42, near: 0.1, far: 60 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      onPointerMissed={() => {
        if (activeCube) onSelectCube(null);
      }}
    >
      <SceneRig
        name={name}
        scrollProgressRef={scrollProgressRef}
        activeCube={activeCube}
        canInteract={canInteract}
        onSelectCube={onSelectCube}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
      />
    </Canvas>
  );
}
