import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { SceneCanvas, SceneFallback } from './SceneCanvas.jsx';
import { StudioEnvironment } from './StudioEnvironment.jsx';
import { updateLabelPositions } from './labelUtils.js';

const smooth = (value) => {
  const x = Math.min(1, Math.max(0, value));
  return x * x * (3 - 2 * x);
};
const lerp = (a, b, t) => a + (b - a) * t;
const wrap01 = (value) => ((value % 1) + 1) % 1;

const LABEL_POSITIONS = {
  neg: new THREE.Vector3(-1.55, 2.36, 0.35),
  pos: new THREE.Vector3(1.55, 2.36, 0.35),
  sep: new THREE.Vector3(0, 2.56, 0.35),
  wire: new THREE.Vector3(0, 3.38, 0.2),
};

const ION_BASE = [
  { y: 1.08, z: 0.28, phase: 0.0 },
  { y: 1.42, z: -0.22, phase: 0.13 },
  { y: 1.78, z: 0.18, phase: 0.26 },
  { y: 1.24, z: 0.05, phase: 0.39 },
  { y: 1.92, z: -0.3, phase: 0.52 },
  { y: 1.58, z: 0.34, phase: 0.65 },
  { y: 1.16, z: -0.34, phase: 0.78 },
  { y: 1.86, z: 0.08, phase: 0.91 },
];

function SceneContent({ flowRef, mode, reducedMotion, labelsRef }) {
  const { camera, invalidate } = useThree();
  const ionRefs = useRef([]);
  const electronRefs = useRef([]);
  const wireMatRef = useRef(null);

  const state = useRef({
    ionU: ION_BASE.map((item) => item.phase),
    electronU: Array.from({ length: 9 }, (_, index) => index / 9),
  }).current;

  const materials = useMemo(() => {
    const graphite = new THREE.MeshStandardMaterial({ color: '#22262b', metalness: 0.55, roughness: 0.36 });
    const graphiteEdge = new THREE.MeshStandardMaterial({ color: '#6f757d', metalness: 0.8, roughness: 0.3 });
    const oxide = new THREE.MeshStandardMaterial({ color: '#6d747d', metalness: 0.86, roughness: 0.26 });
    const oxideEdge = new THREE.MeshStandardMaterial({
      color: '#ef1b2c',
      emissive: '#ef1b2c',
      emissiveIntensity: 0.3,
      metalness: 0.5,
      roughness: 0.32,
    });
    const membrane = new THREE.MeshPhysicalMaterial({
      color: '#aeb6bf',
      roughness: 0.15,
      metalness: 0.05,
      transparent: true,
      opacity: 0.2,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const ionStored = new THREE.MeshStandardMaterial({
      color: '#ef1b2c',
      emissive: '#ef1b2c',
      emissiveIntensity: 0.55,
      roughness: 0.3,
      metalness: 0.2,
    });
    const ionMoving = new THREE.MeshStandardMaterial({
      color: '#ef1b2c',
      emissive: '#ef1b2c',
      emissiveIntensity: 1.3,
      roughness: 0.26,
      metalness: 0.2,
    });
    const electron = new THREE.MeshBasicMaterial({ color: '#f4f1eb' });
    const wire = new THREE.MeshStandardMaterial({
      color: '#70757c',
      emissive: '#ef1b2c',
      emissiveIntensity: 0.35,
      metalness: 0.75,
      roughness: 0.3,
    });
    const base = new THREE.MeshStandardMaterial({ color: '#14171b', metalness: 0.7, roughness: 0.4 });
    const edgeLine = new THREE.LineBasicMaterial({ color: '#d9d5cd', transparent: true, opacity: 0.36 });
    return { graphite, graphiteEdge, oxide, oxideEdge, membrane, ionStored, ionMoving, electron, wire, base, edgeLine };
  }, []);

  const geometry = useMemo(() => {
    const wireCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.55, 2.03, 0.2),
      new THREE.Vector3(-1.55, 2.72, 0.2),
      new THREE.Vector3(-1.12, 3.05, 0.2),
      new THREE.Vector3(0, 3.16, 0.2),
      new THREE.Vector3(1.12, 3.05, 0.2),
      new THREE.Vector3(1.55, 2.72, 0.2),
      new THREE.Vector3(1.55, 2.03, 0.2),
    ]);
    const membraneBox = new THREE.BoxGeometry(0.06, 1.64, 1.16);
    const leftElectrodeBox = new THREE.BoxGeometry(1.0, 0.06, 1.12);
    const rightElectrodeBox = new THREE.BoxGeometry(1.0, 0.075, 1.12);
    return {
      wireCurve,
      wire: new THREE.TubeGeometry(wireCurve, 90, 0.028, 8, false),
      membraneBox,
      membraneEdges: new THREE.EdgesGeometry(membraneBox),
      leftElectrodeBox,
      leftElectrodeEdges: new THREE.EdgesGeometry(leftElectrodeBox),
      rightElectrodeBox,
      rightElectrodeEdges: new THREE.EdgesGeometry(rightElectrodeBox),
    };
  }, []);

  useEffect(
    () => () => {
      Object.values(materials).forEach((material) => material.dispose());
      Object.values(geometry).forEach((item) => item?.dispose?.());
    },
    [materials, geometry],
  );

  useEffect(() => {
    invalidate();
  }, [mode, reducedMotion, invalidate]);

  const temp = useMemo(() => ({ vec: new THREE.Vector3() }), []);

  useFrame(({ clock, size }, delta) => {
    const dt = Math.min(delta || 0.016, 0.05);
    const time = reducedMotion ? 0 : clock.getElapsedTime();
    const flowValue = flowRef?.current?.flow ?? 0;
    const direction = 1 - 2 * smooth(flowValue);

    // Moving Li+ ions travel between the electrodes.
    state.ionU.forEach((u, index) => {
      const base = ION_BASE[index];
      const baseU = base.phase;
      let currentU;
      if (reducedMotion) {
        const staticU = 0.16 + (index / ION_BASE.length) * 0.68;
        currentU = mode === 'charge' ? 1 - staticU : staticU;
      } else {
        state.ionU[index] = wrap01(u + dt * 0.145 * direction);
        currentU = state.ionU[index];
      }
      const mesh = ionRefs.current[index];
      if (!mesh) return;
      const edge = smooth(currentU / 0.12) * smooth((1 - currentU) / 0.12);
      const x = lerp(-0.96, 0.96, currentU) + (currentU - 0.5) * 0.1;
      const y = base.y + Math.sin(currentU * Math.PI * 2 + index * 1.3) * 0.14 + Math.sin(time * 1.1 + index) * 0.025;
      const z = base.z + Math.sin(currentU * Math.PI * 2 + index * 0.9) * 0.2;
      mesh.position.set(x, y, z);
      mesh.scale.setScalar(Math.max(0.001, edge * (0.9 + 0.1 * Math.sin(time * 2.2 + index))));
    });

    // Electrons travel through the external wire in the same direction as the ions.
    state.electronU.forEach((u, index) => {
      const mesh = electronRefs.current[index];
      if (!mesh) return;
      let currentU;
      if (reducedMotion) {
        const staticU = 0.12 + (index / state.electronU.length) * 0.76;
        currentU = mode === 'charge' ? 1 - staticU : staticU;
      } else {
        state.electronU[index] = wrap01(u + dt * 0.24 * direction);
        currentU = state.electronU[index];
      }
      const edge = smooth(currentU / 0.07) * smooth((1 - currentU) / 0.07);
      geometry.wireCurve.getPointAt(Math.min(0.999, Math.max(0.001, currentU)), temp.vec);
      mesh.position.copy(temp.vec);
      mesh.scale.setScalar(Math.max(0.001, edge));
    });

    if (wireMatRef.current) {
      wireMatRef.current.emissiveIntensity = reducedMotion ? 0.5 : 0.38 + smooth(Math.abs(direction)) * 0.25 + Math.sin(time * 4) * 0.06;
    }

    camera.position.set(0, 1.58, 8.0);
    camera.lookAt(0, 1.56, 0);
    updateLabelPositions(labelsRef, LABEL_POSITIONS, camera, size);
  });

  const layerYLeft = [0.98, 1.22, 1.46, 1.7, 1.94];
  const layerYRight = [1.08, 1.34, 1.6, 1.86];

  return (
    <>
      <color attach="background" args={['#060708']} />
      <fog attach="fog" args={['#060708', 14, 30]} />
      <StudioEnvironment variant="studio" />

      <ambientLight intensity={0.58} />
      <directionalLight position={[3.5, 6, 7]} intensity={2.3} color="#fff7ee" />
      <directionalLight position={[-4.5, 2, -3]} intensity={2.1} color="#ef1b2c" />
      <pointLight position={[0, 2.4, 3]} intensity={22} distance={9} decay={2} color="#ffffff" />

      {/* Base */}
      <mesh position={[0, 0.7, 0]} material={materials.base}>
        <boxGeometry args={[4.75, 0.08, 1.45]} />
      </mesh>

      {/* Negative electrode (graphite layers) */}
      {layerYLeft.map((y) => (
        <group key={y} position={[-1.55, y, 0]}>
          <mesh geometry={geometry.leftElectrodeBox} material={materials.graphite} />
          <lineSegments geometry={geometry.leftElectrodeEdges} material={materials.edgeLine} />
        </group>
      ))}
      {[-0.5, 0.5].map((dx) => (
        <mesh key={dx} position={[-1.55 + dx, 1.46, 0.58]} material={materials.graphiteEdge}>
          <boxGeometry args={[0.035, 1.16, 0.03]} />
        </mesh>
      ))}

      {/* Positive electrode (metal oxide layers) */}
      {layerYRight.map((y) => (
        <group key={y} position={[1.55, y, 0]}>
          <mesh geometry={geometry.rightElectrodeBox} material={materials.oxide} />
          <lineSegments geometry={geometry.rightElectrodeEdges} material={materials.edgeLine} />
        </group>
      ))}
      {[-0.5, 0.5].map((dx) => (
        <mesh key={dx} position={[1.55 + dx, 1.46, 0.58]} material={materials.oxideEdge}>
          <boxGeometry args={[0.035, 1.22, 0.03]} />
        </mesh>
      ))}

      {/* Separator */}
      <mesh geometry={geometry.membraneBox} material={materials.membrane} position={[0, 1.58, 0]} renderOrder={2} />
      <lineSegments geometry={geometry.membraneEdges} material={materials.edgeLine} position={[0, 1.58, 0]} />

      {/* External circuit */}
      <mesh geometry={geometry.wire}>
        <meshStandardMaterial
          ref={wireMatRef}
          color="#747980"
          emissive="#ef1b2c"
          emissiveIntensity={0.4}
          roughness={0.3}
          metalness={0.75}
        />
      </mesh>

      {/* Stored Li+ in the negative electrode (visible in the gaps between layers) */}
      {[
        [-1.78, 1.1, 0.42],
        [-1.34, 1.1, 0.48],
        [-1.68, 1.34, 0.5],
        [-1.28, 1.58, 0.44],
        [-1.76, 1.82, 0.5],
        [-1.42, 1.58, 0.52],
      ].map((pos, index) => (
        <mesh key={`left-${index}`} position={pos} material={materials.ionStored}>
          <sphereGeometry args={[0.075, 18, 14]} />
        </mesh>
      ))}

      {/* Stored Li+ in the positive electrode */}
      {[
        [1.36, 1.21, 0.46],
        [1.72, 1.21, 0.5],
        [1.3, 1.47, 0.44],
        [1.68, 1.73, 0.5],
      ].map((pos, index) => (
        <mesh key={`right-${index}`} position={pos} material={materials.ionStored}>
          <sphereGeometry args={[0.075, 18, 14]} />
        </mesh>
      ))}

      {/* Moving Li+ */}
      {ION_BASE.map((_, index) => (
        <mesh
          key={`ion-${index}`}
          ref={(element) => {
            ionRefs.current[index] = element;
          }}
          material={materials.ionMoving}
        >
          <sphereGeometry args={[0.072, 18, 14]} />
        </mesh>
      ))}

      {/* Wire electrons */}
      {Array.from({ length: 9 }).map((_, index) => (
        <mesh
          key={`electron-${index}`}
          ref={(element) => {
            electronRefs.current[index] = element;
          }}
          material={materials.electron}
        >
          <sphereGeometry args={[0.034, 14, 10]} />
        </mesh>
      ))}
    </>
  );
}

export function Slide7Scene({ flowRef, mode, reducedMotion }) {
  const labelsRef = useRef({});

  const overlay = (
    <>
      <div
        className="scene-label-anchor"
        ref={(element) => {
          labelsRef.current.neg = element;
        }}
      >
        <div className="scene-label-inner">
          <div className="scene-tag scene-tag--compact">
            <span className="scene-tag-index">−</span>
            <div>
              <strong>ELEKTRODA NEGATIF</strong>
              <span>grafit · host Li⁺</span>
            </div>
          </div>
        </div>
      </div>
      <div
        className="scene-label-anchor"
        ref={(element) => {
          labelsRef.current.pos = element;
        }}
      >
        <div className="scene-label-inner">
          <div className="scene-tag scene-tag--compact scene-tag--focus">
            <span className="scene-tag-index">+</span>
            <div>
              <strong>ELEKTRODA POSITIF</strong>
              <span>oksida logam · host Li⁺</span>
            </div>
          </div>
        </div>
      </div>
      <div
        className="scene-label-anchor"
        ref={(element) => {
          labelsRef.current.sep = element;
        }}
      >
        <div className="scene-label-inner">
          <div className="scene-tag scene-tag--compact">
            <span className="scene-tag-index">|</span>
            <div>
              <strong>ELEKTROLIT + SEPARATOR</strong>
              <span>Li⁺ lewat · e⁻ tidak</span>
            </div>
          </div>
        </div>
      </div>
      <div
        className="scene-label-anchor"
        ref={(element) => {
          labelsRef.current.wire = element;
        }}
      >
        <div className="scene-label-inner">
          <div className="scene-tag scene-tag--compact">
            <span className="scene-tag-index">e⁻</span>
            <div>
              <strong>RANGKAIAN LUAR</strong>
              <span>{mode === 'charge' ? 'elektron: positif → negatif' : 'elektron: negatif → positif'}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <SceneCanvas
      label="Diagram 3D baterai lithium-ion: lapisan grafit di kiri, lapisan oksida logam di kanan, separator di tengah. Ion litium bergerak di antara elektroda; elektron mengalir melalui rangkaian luar."
      camera={{ position: [0, 1.58, 8.0], fov: 34, near: 0.1, far: 60 }}
      reducedMotion={reducedMotion}
      overlay={overlay}
      fallback={
        <SceneFallback code="07 / BATERAI LI-ION" title="Li⁺ berpindah, e⁻ lewat rangkaian luar">
          Saat discharge, Li⁺ bergerak dari grafit (elektroda negatif) menuju oksida logam (elektroda positif); elektron mengalir melalui rangkaian luar. Saat charge, arahnya dibalik.
        </SceneFallback>
      }
    >
      <SceneContent flowRef={flowRef} mode={mode} reducedMotion={reducedMotion} labelsRef={labelsRef} />
    </SceneCanvas>
  );
}
