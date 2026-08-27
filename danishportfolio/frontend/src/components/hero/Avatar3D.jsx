import React, { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  useGLTF,
  OrbitControls,
  ContactShadows,
  Html,
  Sparkles,
  Float,
} from '@react-three/drei';
import * as THREE from 'three';


// Preload GLB asset
useGLTF.preload('/assets/avatar/avatar.glb');

// ─────────────────────────────────────────────
// Auto-fit camera to bounding sphere of loaded model.
// Polls via useFrame so it fires only after geometry is ready.
// ─────────────────────────────────────────────
function CameraAutoFit({ sceneRef }) {
  const { camera } = useThree();
  const fitted = useRef(false);

  useFrame(() => {
    if (fitted.current || !sceneRef.current) return;

    const box = new THREE.Box3().setFromObject(sceneRef.current);
    if (box.isEmpty()) return; // geometry not yet ready

    fitted.current = true;

    const sphere = new THREE.Sphere();
    box.getBoundingSphere(sphere);

    const fovRad = (camera.fov * Math.PI) / 180;
    // Distance so the cube fits comfortably inside the viewport
    const dist = (sphere.radius / Math.sin(fovRad / 2)) * 1.6;

    camera.position.set(sphere.center.x, sphere.center.y, sphere.center.z + dist);
    camera.lookAt(sphere.center);
    camera.near = dist * 0.01;
    camera.far = dist * 10;
    camera.updateProjectionMatrix();
  });

  return null;
}

// ─────────────────────────────────────────────
// Mouse parallax — tilts the model group toward cursor
// ─────────────────────────────────────────────
function MouseParallax({ targetRef, active }) {
  useFrame((state) => {
    if (!targetRef.current || !active) return;
    targetRef.current.rotation.y = THREE.MathUtils.lerp(
      targetRef.current.rotation.y,
      state.pointer.x * 0.35,
      0.05
    );
    targetRef.current.rotation.x = THREE.MathUtils.lerp(
      targetRef.current.rotation.x,
      -state.pointer.y * 0.18,
      0.05
    );
  });
  return null;
}

// ─────────────────────────────────────────────
// GLTF Model — auto-centers at origin.
// Compatible with baked static mesh (no animations).
// ─────────────────────────────────────────────
function AvatarModel({ sceneGroupRef, isUserDragging }) {
  const innerRef = useRef();
  const { scene } = useGLTF('/assets/avatar/avatar.glb');

  useEffect(() => {
    if (!scene) return;

    scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        if (child.material) {
          // Only set roughness / envMapIntensity when they exist on the material
          // (baked materials may use MeshBasicMaterial which lacks these props)
          if (child.material.roughness !== undefined) {
            child.material.roughness = Math.min(child.material.roughness ?? 0.8, 0.72);
          }
          if (child.material.envMapIntensity !== undefined) {
            child.material.envMapIntensity = 0;
          }
          child.material.needsUpdate = true;
        }
      }
    });

    // Center the scene at world origin; place bottom at y = 0
    const box = new THREE.Box3().setFromObject(scene);
    const center = new THREE.Vector3();
    box.getCenter(center);
    scene.position.sub(center);
    // Lift so the model's bottom rests at y = 0 (above the contact shadow)
    scene.position.y += (box.max.y - box.min.y) * 0.5;
    // Rotate 90° anticlockwise around Y (from the viewer's perspective)
    scene.rotation.y = -Math.PI / 2;
  }, [scene]);

  // Idle breathing bob
  useFrame((state) => {
    if (!innerRef.current || isUserDragging) return;
    innerRef.current.position.y =
      Math.sin(state.clock.getElapsedTime() * 0.85) * 0.018;
  });

  return (
    <group ref={sceneGroupRef}>
      <group ref={innerRef}>
        <primitive object={scene} />
      </group>
    </group>
  );
}

// ─────────────────────────────────────────────
// Studio Lighting Rig
// ─────────────────────────────────────────────
function LightingRig() {
  return (
    <>
      {/* Key — bright white, top-front-left, casts crisp shadow */}
      <directionalLight
        position={[-3, 6, 5]}
        intensity={3.5}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.5}
        shadow-camera-far={30}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={8}
        shadow-camera-bottom={-3}
      />
      {/* Fill — sky blue from right */}
      <directionalLight position={[5, 2, -2]} intensity={1.2} color="#bae6fd" />
      {/* Rim — soft blue from behind */}
      <spotLight
        position={[0, 6, -5]}
        intensity={2.0}
        color="#7dd3fc"
        angle={0.4}
        penumbra={0.9}
        distance={18}
      />
      {/* Ground bounce — warm */}
      <pointLight position={[0, -3, 3]} intensity={0.4} color="#e0f2fe" />
      {/* Strong ambient so baked textures stay bright on white bg */}
      <ambientLight intensity={1.2} />
    </>
  );
}

// ─────────────────────────────────────────────
// Loading fallback
// ─────────────────────────────────────────────
function Loader() {
  return (
    <Html center>
      <div className="flex flex-col items-center gap-3 px-6 py-4 rounded-2xl bg-white/90 border border-sky-200 backdrop-blur-xl text-sky-700 shadow-lg min-w-[180px]">
        <div className="w-8 h-8 rounded-full border-2 border-sky-400 border-t-transparent animate-spin" />
        <span className="text-xs font-bold tracking-widest uppercase text-slate-600">Loading Model…</span>
      </div>
    </Html>
  );
}

// ─────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────
export default function Avatar3D() {
  const [isDragging, setIsDragging] = useState(false);
  const [autoRotate, setAutoRotate] = useState(false);
  const orbitRef = useRef();
  const mouseGroupRef = useRef(); // parallax group
  const sceneGroupRef = useRef(); // for camera auto-fit

  // Start gentle auto-rotation after 4 s of no interaction
  useEffect(() => {
    const t = setTimeout(() => setAutoRotate(true), 4000);
    return () => clearTimeout(t);
  }, []);

  const handleStart = () => {
    setIsDragging(true);
    setAutoRotate(false);
  };

  const handleEnd = () => {
    setIsDragging(false);
    const t = setTimeout(() => setAutoRotate(true), 5000);
    return () => clearTimeout(t);
  };

  return (
    <div className="relative w-full max-w-[420px] sm:max-w-[480px] h-[540px] sm:h-[600px] select-none">

      {/* Canvas shell — transparent, blends with white page */}
      <div className="relative w-full h-full">

        <Canvas
          shadows
          camera={{ fov: 40, near: 0.01, far: 200 }}
          gl={{
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.2,
          }}
          dpr={[1, 2]}
        >
          {/* Studio Lighting */}
          <LightingRig />


          {/* Ambient sparkle particles — soft sky on white */}
          <Sparkles
            count={40}
            scale={[4, 6, 3]}
            size={[1.0, 2.2]}
            speed={0.22}
            opacity={0.30}
            color="#0ea5e9"
          />

          {/* Parallax wrapper */}
          <group ref={mouseGroupRef}>
            <MouseParallax targetRef={mouseGroupRef} active={!isDragging} />

            <Suspense fallback={<Loader />}>
              {/* Camera auto-fit — polls each frame until geometry is ready */}
              <CameraAutoFit sceneRef={sceneGroupRef} />

              <Float
                speed={isDragging ? 0 : 1.2}
                rotationIntensity={isDragging ? 0 : 0.06}
                floatIntensity={isDragging ? 0 : 0.25}
              >
                <AvatarModel
                  sceneGroupRef={sceneGroupRef}
                  isUserDragging={isDragging}
                />
              </Float>
            </Suspense>
          </group>

          {/* Ground contact shadow — darker on white for visibility */}
          <ContactShadows
            position={[0, -0.02, 0]}
            opacity={0.35}
            scale={8}
            blur={3.5}
            far={4}
            color="#0c4a6e"
          />

          {/* Orbit controls — no zoom */}
          <OrbitControls
            ref={orbitRef}
            enableZoom={false}
            enablePan={false}
            autoRotate={autoRotate}
            autoRotateSpeed={0.55}
            rotateSpeed={0.7}
            dampingFactor={0.07}
            enableDamping
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI * 0.70}
            onStart={handleStart}
            onEnd={handleEnd}
          />
        </Canvas>


      </div>
    </div>
  );
}
