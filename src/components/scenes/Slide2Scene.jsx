import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, MeshReflectorMaterial } from '@react-three/drei';
import { ConceptCar } from './ConceptCar.jsx';
import { StudioEnvironment } from './StudioEnvironment.jsx';
import { SceneCanvas, SceneFallback } from './SceneCanvas.jsx';
import { updateLabelPositions } from './labelUtils.js';

const clamp01 = (value) => Math.min(1, Math.max(0, value));
const smooth = (value) => {
  const x = clamp01(value);
  return x * x * (3 - 2 * x);
};
const lerp = (a, b, t) => a + (b - a) * t;

const LABEL_POSITIONS = {
  tanks: new THREE.Vector3(-0.02, 1.16, 0.44),
  stack: new THREE.Vector3(2.12, 1.2, 0.34),
};

function SceneContent({ animRef, cutawayRef, stage, reducedMotion, labelsRef }) {
  const { camera } = useThree();
  const carRef = useRef(null);
  const keyLight = useRef(null);
  const redLight = useRef(null);
  const whiteRim = useRef(null);
  const innerLight = useRef(null);
  const stripMat = useRef(null);

  const temp = useMemo(
    () => ({
      basePos: new THREE.Vector3(),
      focusPos: new THREE.Vector3(4.9, 1.72, 8.9),
      baseLook: new THREE.Vector3(),
      focusLook: new THREE.Vector3(-1.45, 0.76, 0),
      look: new THREE.Vector3(),
    }),
    [],
  );

  useFrame(({ clock, size }) => {
    const time = reducedMotion ? 0 : clock.getElapsedTime();
    const intro = reducedMotion ? 1 : smooth(animRef.current.intro ?? 0);
    const foc = reducedMotion ? 1 : smooth(animRef.current.focus ?? 0);

    if (cutawayRef) cutawayRef.current = foc;

    temp.basePos.set(
      lerp(7.5, 6.0, intro) + Math.sin(time * 0.16) * 0.05 * intro,
      lerp(1.25, 1.55, intro),
      lerp(9.3, 7.6, intro),
    );
    temp.baseLook.set(lerp(-0.42, -0.35, intro), 0.94, 0);
    camera.position.lerpVectors(temp.basePos, temp.focusPos, foc);
    temp.look.lerpVectors(temp.baseLook, temp.focusLook, foc);
    camera.lookAt(temp.look);

    if (carRef.current) {
      carRef.current.rotation.y = -0.045 + Math.sin(time * 0.22) * 0.012 * (1 - foc);
    }

    if (keyLight.current) keyLight.current.intensity = 0.25 + intro * 2.6;
    if (redLight.current) redLight.current.intensity = 0.2 + intro * 4.0;
    if (whiteRim.current) whiteRim.current.intensity = 0.15 + intro * 2.4;
    if (innerLight.current) innerLight.current.intensity = 0.2 + intro * 1.2 + foc * 9;
    if (stripMat.current) stripMat.current.emissiveIntensity = 0.4 + intro * 1.8;

    updateLabelPositions(labelsRef, LABEL_POSITIONS, camera, size);
  });

  return (
    <>
      <color attach="background" args={['#050506']} />
      <fog attach="fog" args={['#050506', 13, 28]} />
      <StudioEnvironment variant="studio" />

      <ambientLight intensity={0.14} />
      <directionalLight ref={keyLight} position={[5, 8, 6]} intensity={2.6} color="#fff7ed" />
      <directionalLight ref={redLight} position={[-5.5, 2.1, -4.5]} intensity={4} color="#ef1b2c" />
      <directionalLight ref={whiteRim} position={[2.5, 4.2, -6]} intensity={2.4} color="#edf2f7" />
      <pointLight ref={innerLight} position={[1.0, 1.0, 0.9]} intensity={1} distance={5} decay={2} color="#ffe2dd" />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[70, 70]} />
        <MeshReflectorMaterial
          resolution={512}
          blur={[300, 90]}
          mixBlur={1}
          mixStrength={26}
          roughness={1}
          depthScale={1.2}
          minDepthThreshold={0.35}
          maxDepthThreshold={1.35}
          color="#060607"
          metalness={0.68}
          mirror={0.62}
        />
      </mesh>

      {/* Studio light bars */}
      <mesh position={[5.9, 2.7, -4.9]}>
        <boxGeometry args={[0.055, 5.4, 0.055]} />
        <meshBasicMaterial color="#f4f1eb" />
      </mesh>
      <mesh position={[2.55, 2.2, -5.35]}>
        <boxGeometry args={[0.038, 4.4, 0.038]} />
        <meshBasicMaterial color="#ef1b2c" />
      </mesh>
      <mesh position={[0.95, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.42, 0.012, 8, 120]} />
        <meshStandardMaterial
          ref={stripMat}
          color="#ef1b2c"
          emissive="#ef1b2c"
          emissiveIntensity={1.4}
          roughness={0.35}
          metalness={0.4}
        />
      </mesh>
      <mesh position={[0.95, 0.018, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.95, 0.008, 8, 120]} />
        <meshBasicMaterial color="#8f949a" transparent opacity={0.34} />
      </mesh>

      <group ref={carRef} position={[0.95, 0, 0]} rotation={[0, -0.045, 0]}>
        <ConceptCar variant="fcev" bodyColor="#d3d1cb" cutawayRef={cutawayRef} />
      </group>

      <ContactShadows position={[0.95, 0.012, 0]} scale={9.5} opacity={0.74} blur={2.5} far={4.4} color="#000000" />

    </>
  );
}

export function Slide2Scene({ animRef, cutawayRef, stage, reducedMotion }) {
  const labelsRef = useRef({});
  const showFocus = stage >= 3 || reducedMotion;

  const overlay = showFocus ? (
    <>
      <div
        className="scene-label-anchor"
        ref={(element) => {
          labelsRef.current.tanks = element;
        }}
      >
        <div className="scene-label-inner">
          <div className="scene-tag scene-tag--focus scene-tag--compact">
            <span className="scene-tag-index">A</span>
            <div>
              <strong>TANGKI H₂</strong>
              <span>Hidrogen bertekanan tinggi</span>
            </div>
          </div>
        </div>
      </div>
      <div
        className="scene-label-anchor"
        ref={(element) => {
          labelsRef.current.stack = element;
        }}
      >
        <div className="scene-label-inner">
          <div className="scene-tag scene-tag--focus scene-tag--compact">
            <span className="scene-tag-index">B</span>
            <div>
              <strong>FUEL CELL STACK</strong>
              <span>H₂ + O₂ → listrik, air, panas</span>
            </div>
          </div>
        </div>
      </div>
    </>
  ) : null;

  return (
    <SceneCanvas
      label="Toyota Mirai dalam studio gelap. Kamera mendekat dan memperlihatkan potongan bodi: tiga tangki hidrogen dan fuel cell stack."
      camera={{ position: [7.5, 1.25, 9.3], fov: 31, near: 0.1, far: 60 }}
      reducedMotion={reducedMotion}
      overlay={overlay}
      fallback={
        <SceneFallback code="02 / TOYOTA MIRAI" title="FCEV: tangki H₂ + fuel cell stack">
          Tiga tangki hidrogen menyimpan H₂. Fuel cell stack mengubah H₂ dan O₂ menjadi listrik, air, dan panas. Motor listrik menggerakkan roda.
        </SceneFallback>
      }
    >
      <SceneContent
        animRef={animRef}
        cutawayRef={cutawayRef}
        stage={stage}
        reducedMotion={reducedMotion}
        labelsRef={labelsRef}
      />
    </SceneCanvas>
  );
}
