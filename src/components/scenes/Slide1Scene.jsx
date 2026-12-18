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

const PILLARS = [-0.55, 0.2, 0.95];

const LABEL_POSITIONS = {
  grid: new THREE.Vector3(0.2, 3.08, -3.8),
  battery: new THREE.Vector3(2.8, 1.38, -1.35),
};

function Factory({ glowMaterial }) {
  const beams = [5.6, 6.5, 7.4];
  return (
    <group position={[-2.4, 0, -8.6]}>
      {/* distant shed masses */}
      <mesh position={[-3.5, 2.4, -2.2]}>
        <boxGeometry args={[6.2, 4.8, 3.8]} />
        <meshStandardMaterial color="#0d1013" metalness={0.4} roughness={0.7} />
      </mesh>
      <mesh position={[3.8, 3.2, -2.6]}>
        <boxGeometry args={[7.6, 6.4, 4.2]} />
        <meshStandardMaterial color="#0b0e11" metalness={0.45} roughness={0.65} />
      </mesh>

      {/* structural frame */}
      {[-4.4, -1.2, 2.0, 5.2, 8.4].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh position={[0, 3.3, 0]}>
            <boxGeometry args={[0.2, 6.6, 0.2]} />
            <meshStandardMaterial color="#171b1f" metalness={0.72} roughness={0.42} />
          </mesh>
          <mesh position={[0.07, 3.1, 0.13]}>
            <boxGeometry args={[0.025, 2.6, 0.02]} />
            <meshBasicMaterial color="#f4f1eb" />
          </mesh>
        </group>
      ))}
      {beams.map((y) => (
        <mesh key={y} position={[2.0, y, 0]}>
          <boxGeometry args={[13.6, 0.16, 0.22]} />
          <meshStandardMaterial color="#15191d" metalness={0.75} roughness={0.42} />
        </mesh>
      ))}
      {[-4.4, -1.2, 2.0, 5.2, 8.4].map((x) => (
        <mesh key={`brace-${x}`} position={[x + 0.8, 5.9, 0]} rotation={[0, 0, Math.PI / 5.5]}>
          <boxGeometry args={[2.2, 0.1, 0.1]} />
          <meshStandardMaterial color="#14181c" metalness={0.7} roughness={0.46} />
        </mesh>
      ))}
      <mesh position={[2.0, 5.75, 0.14]} material={glowMaterial}>
        <boxGeometry args={[13.2, 0.035, 0.03]} />
      </mesh>
      <mesh position={[5.2, 4.42, 0.14]}>
        <boxGeometry args={[0.5, 0.06, 0.04]} />
        <meshBasicMaterial color="#ef1b2c" />
      </mesh>
      <mesh position={[-1.2, 4.7, 0.14]}>
        <boxGeometry args={[0.6, 0.04, 0.035]} />
        <meshBasicMaterial color="#ef1b2c" />
      </mesh>
    </group>
  );
}

function ChargingPillars({ stripMaterial, screenMaterial }) {
  return (
    <group>
      {PILLARS.map((x, index) => (
        <group key={x} position={[x, 0, -3.8]}>
          <mesh position={[0, 1.25, 0]}>
            <boxGeometry args={[0.36, 2.5, 0.3]} />
            <meshStandardMaterial color="#1b1e22" metalness={0.82} roughness={0.34} />
          </mesh>
          <mesh position={[0, 2.57, 0]}>
            <boxGeometry args={[0.46, 0.12, 0.4]} />
            <meshStandardMaterial color="#c9ccd1" metalness={0.95} roughness={0.22} />
          </mesh>
          <mesh position={[0, 0.04, 0]}>
            <boxGeometry args={[0.52, 0.08, 0.46]} />
            <meshStandardMaterial color="#0d0f11" metalness={0.5} roughness={0.5} />
          </mesh>
          <mesh position={[0, 1.26, 0.158]} material={stripMaterial}>
            <boxGeometry args={[0.065, 1.9, 0.018]} />
          </mesh>
          <mesh position={[0, 2.02, 0.162]} material={screenMaterial}>
            <boxGeometry args={[0.22, 0.26, 0.018]} />
          </mesh>
          <mesh position={[0, 0.25, 0.16]}>
            <boxGeometry args={[0.22, 0.025, 0.02]} />
            <meshBasicMaterial color="#ef1b2c" />
          </mesh>
          <mesh position={[index === 1 ? 0.19 : -0.19, 1.8, -0.02]} rotation={[0.5, 0, 0]}>
            <cylinderGeometry args={[0.014, 0.014, 1.25, 8]} />
            <meshStandardMaterial color="#0a0b0d" roughness={0.85} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function BatteryModule({ glowMaterial, groupRef }) {
  const cellX = [-0.57, -0.19, 0.19, 0.57];
  return (
    <group ref={groupRef} position={[2.8, 0.025, -1.35]} rotation={[0, 0.6, 0]}>
      <mesh position={[0, 0.07, 0]}>
        <boxGeometry args={[1.74, 0.12, 0.86]} />
        <meshStandardMaterial color="#111417" metalness={0.82} roughness={0.34} />
      </mesh>
      <mesh position={[0, 0.15, 0]}>
        <boxGeometry args={[1.6, 0.035, 0.7]} />
        <meshStandardMaterial color="#24282d" metalness={0.88} roughness={0.28} />
      </mesh>
      {cellX.map((x) => (
        <group key={x} position={[x, 0.55, 0]}>
          <mesh>
            <boxGeometry args={[0.31, 0.76, 0.6]} />
            <meshStandardMaterial color="#20242a" metalness={0.86} roughness={0.26} />
          </mesh>
          <mesh position={[0, 0.4, 0]}>
            <boxGeometry args={[0.33, 0.06, 0.62]} />
            <meshStandardMaterial color="#b9bdc4" metalness={0.96} roughness={0.2} />
          </mesh>
          {[-0.1, 0.1].map((terminalX) => (
            <mesh key={terminalX} position={[terminalX, 0.47, 0]}>
              <cylinderGeometry args={[0.04, 0.04, 0.075, 16]} />
              <meshStandardMaterial color="#ef1b2c" metalness={0.5} roughness={0.35} />
            </mesh>
          ))}
          <mesh position={[0, 0.02, 0.308]} material={glowMaterial}>
            <boxGeometry args={[0.19, 0.5, 0.02]} />
          </mesh>
          <mesh position={[0, 0.0, -0.305]}>
            <boxGeometry args={[0.23, 0.54, 0.02]} />
            <meshStandardMaterial color="#0a0b0d" metalness={0.5} roughness={0.5} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0.9, 0]}>
        <boxGeometry args={[1.35, 0.035, 0.12]} />
        <meshStandardMaterial color="#c4c7cc" metalness={0.95} roughness={0.22} />
      </mesh>
    </group>
  );
}

function SceneContent({ animRef, stage, reducedMotion, labelsRef }) {
  const { camera } = useThree();
  const carRef = useRef(null);
  const batteryRef = useRef(null);
  const keyLight = useRef(null);
  const redLight = useRef(null);
  const whiteRim = useRef(null);
  const pillarLight = useRef(null);

  const shared = useMemo(() => {
    const strip = new THREE.MeshStandardMaterial({
      color: '#f4f1eb',
      emissive: '#f4f1eb',
      emissiveIntensity: 1.8,
      roughness: 0.3,
      metalness: 0.1,
    });
    const screen = new THREE.MeshStandardMaterial({
      color: '#d9dde2',
      emissive: '#f4f1eb',
      emissiveIntensity: 0.45,
      roughness: 0.25,
      metalness: 0.2,
    });
    const batteryGlow = new THREE.MeshStandardMaterial({
      color: '#ef1b2c',
      emissive: '#ef1b2c',
      emissiveIntensity: 0.3,
      roughness: 0.35,
      metalness: 0.25,
    });
    const factoryGlow = new THREE.MeshStandardMaterial({
      color: '#f4f1eb',
      emissive: '#f4f1eb',
      emissiveIntensity: 0.5,
      roughness: 0.4,
    });
    return { strip, screen, batteryGlow, factoryGlow };
  }, []);

  useEffect(
    () => () => {
      Object.values(shared).forEach((material) => material.dispose());
    },
    [shared],
  );

  useFrame(({ clock, size }) => {
    const time = reducedMotion ? 0 : clock.getElapsedTime();
    const intro = reducedMotion ? 1 : smooth(animRef.current.intro ?? 0);
    const grid = reducedMotion ? 1 : smooth(animRef.current.grid ?? 0);
    const battery = reducedMotion ? 1 : smooth(animRef.current.battery ?? 0);

    camera.position.set(
      lerp(8.3, 6.0, intro) + Math.sin(time * 0.14) * 0.05 * intro,
      lerp(1.22, 1.66, intro),
      lerp(9.6, 7.5, intro),
    );
    camera.lookAt(-0.35, 0.94, 0);

    if (carRef.current) {
      carRef.current.rotation.y = -0.04 + Math.sin(time * 0.22) * 0.012;
    }
    if (batteryRef.current) {
      const scale = lerp(0.9, 1, battery);
      batteryRef.current.scale.setScalar(scale);
      batteryRef.current.position.y = 0.025 + Math.sin(time * 0.8) * 0.006 * battery;
    }

    if (keyLight.current) keyLight.current.intensity = 0.25 + intro * 2.6;
    if (redLight.current) redLight.current.intensity = 0.15 + intro * 3.8;
    if (whiteRim.current) whiteRim.current.intensity = 0.1 + intro * 1.9;
    if (pillarLight.current) pillarLight.current.intensity = 0.3 + grid * 26;

    shared.strip.emissiveIntensity = 0.22 + grid * 2.6;
    shared.screen.emissiveIntensity = 0.1 + grid * 0.85;
    shared.batteryGlow.emissiveIntensity = 0.1 + battery * 2.5;
    shared.factoryGlow.emissiveIntensity = 0.15 + grid * 0.9;

    updateLabelPositions(labelsRef, LABEL_POSITIONS, camera, size);
  });

  return (
    <>
      <color attach="background" args={['#050607']} />
      <fog attach="fog" args={['#050607', 12.5, 30]} />
      <StudioEnvironment variant="factory" />

      <ambientLight intensity={0.16} />
      <directionalLight ref={keyLight} position={[5, 8, 6]} intensity={2.6} color="#fff6ea" />
      <directionalLight ref={redLight} position={[-5.5, 2.2, -4.5]} intensity={3.8} color="#ef1b2c" />
      <directionalLight ref={whiteRim} position={[1.5, 4.2, -6]} intensity={1.9} color="#eef2f6" />
      <pointLight ref={pillarLight} position={[0.2, 1.8, -2.9]} intensity={18} distance={8} decay={2} color="#f7f1e8" />

      {/* Reflective ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[70, 70]} />
        <MeshReflectorMaterial
          resolution={512}
          blur={[320, 90]}
          mixBlur={1}
          mixStrength={22}
          roughness={1}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#070809"
          metalness={0.62}
          mirror={0.55}
        />
      </mesh>

      {/* Parking bay markers */}
      <mesh position={[0.2, 0.012, -2.35]}>
        <boxGeometry args={[2.2, 0.008, 0.035]} />
        <meshBasicMaterial color="#e9e6df" />
      </mesh>
      <mesh position={[1.28, 0.012, -2.35]}>
        <boxGeometry args={[0.035, 0.008, 3.0]} />
        <meshBasicMaterial color="#e9e6df" />
      </mesh>
      <mesh position={[-0.88, 0.012, -2.35]}>
        <boxGeometry args={[0.035, 0.008, 3.0]} />
        <meshBasicMaterial color="#e9e6df" />
      </mesh>

      <Factory glowMaterial={shared.factoryGlow} />
      <ChargingPillars stripMaterial={shared.strip} screenMaterial={shared.screen} />
      <BatteryModule glowMaterial={shared.batteryGlow} groupRef={batteryRef} />

      <group ref={carRef} position={[0.9, 0, 0]} rotation={[0, -0.04, 0]}>
        <ConceptCar variant="ev" bodyColor="#8e959d" />
      </group>

      <ContactShadows position={[0.9, 0.012, 0]} scale={9} opacity={0.72} blur={2.4} far={4.2} color="#000000" />

      {/* Subtle ground light strip behind the car */}
      <mesh position={[0.8, 0.014, -3.0]}>
        <boxGeometry args={[6.4, 0.01, 0.025]} />
        <meshBasicMaterial color="#ef1b2c" transparent opacity={0.65} />
      </mesh>

    </>
  );
}

export function Slide1Scene({ animRef, stage, reducedMotion }) {
  const labelsRef = useRef({});
  const showGrid = stage >= 2 || reducedMotion;
  const showBattery = stage >= 3 || reducedMotion;

  const overlay = (
    <>
      {showGrid && (
        <div
          className="scene-label-anchor"
          ref={(element) => {
            labelsRef.current.grid = element;
          }}
        >
          <div className="scene-label-inner">
            <div className="scene-tag">
              <span className="scene-tag-index">01</span>
              <div>
                <strong>CHARGING GRID</strong>
                <span>Stasiun pengisian daya</span>
              </div>
            </div>
          </div>
        </div>
      )}
      {showBattery && (
        <div
          className="scene-label-anchor"
          ref={(element) => {
            labelsRef.current.battery = element;
          }}
        >
          <div className="scene-label-inner">
            <div className="scene-tag">
              <span className="scene-tag-index">02</span>
              <div>
                <strong>CELL ARCHITECTURE</strong>
                <span>Sel baterai sebagai jantung BEV</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );

  return (
    <SceneCanvas
      label="Adegan 3D sinematik: mobil listrik modern di lantai reflektif, stasiun pengisian daya, pabrik otomotif, dan modul baterai."
      camera={{ position: [8.3, 1.22, 9.6], fov: 31, near: 0.1, far: 60 }}
      reducedMotion={reducedMotion}
      overlay={overlay}
      fallback={
        <SceneFallback code="01 / VISUAL 3D" title="Ekosistem mobilitas listrik">
          Mobil listrik, stasiun pengisian daya, pabrik, dan sel baterai adalah empat lapis yang membentuk perlombaan EV global.
        </SceneFallback>
      }
    >
      <SceneContent animRef={animRef} stage={stage} reducedMotion={reducedMotion} labelsRef={labelsRef} />
    </SceneCanvas>
  );
}
