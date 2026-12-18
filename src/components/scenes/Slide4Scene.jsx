import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { SceneCanvas, SceneFallback } from './SceneCanvas.jsx';
import { updateLabelPositions } from './labelUtils.js';

const clamp01 = (value) => Math.min(1, Math.max(0, value));
const damp = (current, target, lambda, dt) => THREE.MathUtils.damp(current, target, lambda, dt);

const STAGE_FOCUS = ['anode', 'anode', 'membrane', 'circuit', 'circuit', 'cathode', 'cathode'];

const LABEL_POSITIONS = {
  anode: new THREE.Vector3(-1.62, 2.72, 0.2),
  membrane: new THREE.Vector3(0, 2.86, 0.2),
  cathode: new THREE.Vector3(1.62, 2.72, 0.2),
  circuit: new THREE.Vector3(0, 4.02, 0.16),
  h2tag: new THREE.Vector3(-2.35, 2.25, 0.2),
  o2tag: new THREE.Vector3(2.72, 2.05, 0.2),
  watertag: new THREE.Vector3(2.28, 0.42, 0.4),
};

function H2Molecule({ materials }) {
  return (
    <group>
      <mesh material={materials.h} position={[-0.075, 0, 0]}>
        <sphereGeometry args={[0.085, 24, 18]} />
      </mesh>
      <mesh material={materials.h} position={[0.075, 0, 0]}>
        <sphereGeometry args={[0.085, 24, 18]} />
      </mesh>
      <mesh material={materials.bond} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.018, 0.018, 0.13, 12]} />
      </mesh>
    </group>
  );
}

function O2Molecule({ materials }) {
  return (
    <group>
      <mesh material={materials.o} position={[-0.115, 0, 0]}>
        <sphereGeometry args={[0.13, 26, 20]} />
      </mesh>
      <mesh material={materials.o} position={[0.115, 0, 0]}>
        <sphereGeometry args={[0.13, 26, 20]} />
      </mesh>
      <mesh material={materials.bond} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.022, 0.022, 0.18, 12]} />
      </mesh>
    </group>
  );
}

function WaterMolecule({ materials }) {
  const halfAngle = THREE.MathUtils.degToRad(104.5 / 2);
  const bond = 0.15;
  const hx = Math.sin(halfAngle) * bond;
  const hy = Math.cos(halfAngle) * bond;
  const angle = Math.atan2(hx, hy);
  return (
    <group>
      <mesh material={materials.o}>
        <sphereGeometry args={[0.125, 26, 20]} />
      </mesh>
      {[1, -1].map((side) => (
        <group key={side}>
          <mesh material={materials.h} position={[side * hx, hy, 0]}>
            <sphereGeometry args={[0.068, 22, 16]} />
          </mesh>
          <mesh
            material={materials.bond}
            position={[(side * hx) / 2, hy / 2, 0]}
            rotation={[0, 0, -side * angle]}
          >
            <cylinderGeometry args={[0.016, 0.016, bond, 10]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function SceneContent({ stage, activePart, reducedMotion, labelsRef }) {
  const { camera, invalidate } = useThree();
  const h2Refs = useRef([]);
  const o2Ref = useRef(null);
  const protonRefs = useRef([]);
  const electronRefs = useRef([]);
  const waterRefs = useRef([]);
  const heatRefs = useRef([]);
  const wireRef = useRef(null);

  const state = useRef({
    h2Pos: [new THREE.Vector3(-3.0, 2.1, 0.16), new THREE.Vector3(-3.0, 1.28, -0.12)],
    h2Scale: [1, 1],
    o2Pos: new THREE.Vector3(3.0, 1.46, 0.2),
    o2Scale: 0,
    protonPos: [
      new THREE.Vector3(-0.7, 2.12, -0.14),
      new THREE.Vector3(-0.7, 2.0, 0.14),
      new THREE.Vector3(-0.7, 1.38, -0.12),
      new THREE.Vector3(-0.7, 1.24, 0.12),
    ],
    protonScale: [0, 0, 0, 0],
    electronU: [0.015, 0.03, 0.045, 0.06],
    electronScale: [0, 0, 0, 0],
    waterP: 0,
    waterScale: [0, 0],
    camPos: new THREE.Vector3(0.1, 1.86, 8.0),
    camLook: new THREE.Vector3(0.1, 1.9, 0),
  }).current;

  const materials = useMemo(() => {
    const h = new THREE.MeshStandardMaterial({
      color: '#f4f1eb',
      emissive: '#f4f1eb',
      emissiveIntensity: 0.18,
      roughness: 0.3,
      metalness: 0.12,
    });
    const o = new THREE.MeshStandardMaterial({
      color: '#ef1b2c',
      emissive: '#ef1b2c',
      emissiveIntensity: 0.28,
      roughness: 0.34,
      metalness: 0.14,
    });
    const bond = new THREE.MeshStandardMaterial({ color: '#bfc3c8', roughness: 0.45, metalness: 0.3 });
    const anode = new THREE.MeshStandardMaterial({
      color: '#2a2e34',
      emissive: '#ef1b2c',
      emissiveIntensity: 0.06,
      roughness: 0.3,
      metalness: 0.72,
    });
    const cathode = new THREE.MeshStandardMaterial({
      color: '#31292b',
      emissive: '#ef1b2c',
      emissiveIntensity: 0.06,
      roughness: 0.3,
      metalness: 0.72,
    });
    const membrane = new THREE.MeshPhysicalMaterial({
      color: '#b4bcc5',
      emissive: '#f4f1eb',
      emissiveIntensity: 0.04,
      roughness: 0.14,
      metalness: 0.05,
      transparent: true,
      opacity: 0.28,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const wire = new THREE.MeshStandardMaterial({
      color: '#6e7379',
      emissive: '#ef1b2c',
      emissiveIntensity: 0.16,
      roughness: 0.3,
      metalness: 0.74,
    });
    const electron = new THREE.MeshBasicMaterial({ color: '#ffffff' });
    const proton = new THREE.MeshStandardMaterial({
      color: '#f4f1eb',
      emissive: '#f4f1eb',
      emissiveIntensity: 0.65,
      roughness: 0.25,
      metalness: 0.1,
    });
    const heat = new THREE.MeshBasicMaterial({ color: '#ef1b2c', transparent: true, opacity: 0.75 });
    const plateEdge = new THREE.LineBasicMaterial({ color: '#d9d5cd', transparent: true, opacity: 0.42 });
    return { h, o, bond, anode, cathode, membrane, wire, electron, proton, heat, plateEdge };
  }, []);

  const geometry = useMemo(() => {
    const wireCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.85, 2.6, 0.16),
      new THREE.Vector3(-0.85, 3.26, 0.16),
      new THREE.Vector3(-0.56, 3.62, 0.16),
      new THREE.Vector3(0.56, 3.62, 0.16),
      new THREE.Vector3(0.85, 3.26, 0.16),
      new THREE.Vector3(0.85, 2.6, 0.16),
    ]);
    const anodeBox = new THREE.BoxGeometry(0.16, 2.0, 1.05);
    const cathodeBox = new THREE.BoxGeometry(0.16, 2.0, 1.05);
    const membraneBox = new THREE.BoxGeometry(0.14, 2.0, 1.0);
    return {
      wireCurve,
      wire: new THREE.TubeGeometry(wireCurve, 96, 0.036, 8, false),
      anodeBox,
      cathodeBox,
      membraneBox,
      anodeEdges: new THREE.EdgesGeometry(anodeBox),
      cathodeEdges: new THREE.EdgesGeometry(cathodeBox),
      membraneEdges: new THREE.EdgesGeometry(membraneBox),
    };
  }, []);

  useEffect(
    () => () => {
      Object.values(materials).forEach((material) => material.dispose());
      geometry.wire.dispose();
      geometry.anodeBox.dispose();
      geometry.cathodeBox.dispose();
      geometry.membraneBox.dispose();
      geometry.anodeEdges.dispose();
      geometry.cathodeEdges.dispose();
      geometry.membraneEdges.dispose();
    },
    [materials, geometry],
  );

  useEffect(() => {
    invalidate();
  }, [stage, activePart, reducedMotion, invalidate]);

  const h2Starts = [
    { y: 2.1, z: 0.16 },
    { y: 1.28, z: -0.12 },
  ];
  const protonBases = [
    { y: 2.12, z: -0.14 },
    { y: 2.0, z: 0.14 },
    { y: 1.38, z: -0.12 },
    { y: 1.24, z: 0.12 },
  ];
  const electronTargets = useMemo(
    () => ({
      1: [0.015, 0.03, 0.045, 0.06],
      2: [0.02, 0.035, 0.05, 0.065],
      3: [0.1, 0.2, 0.3, 0.4],
      4: [0.34, 0.47, 0.6, 0.73],
      5: [0.7, 0.8, 0.9, 0.97],
    }),
    [],
  );
  const cameraTargets = useMemo(
    () => ({
      anode: { pos: [-0.2, 1.86, 8.0], look: [-0.2, 1.88, 0] },
      membrane: { pos: [0.1, 1.86, 7.85], look: [0.1, 1.9, 0] },
      cathode: { pos: [0.4, 1.86, 8.0], look: [0.4, 1.88, 0] },
      circuit: { pos: [0.1, 2.0, 7.95], look: [0.1, 2.05, 0] },
    }),
    [],
  );
  const temp = useMemo(
    () => ({
      vec: new THREE.Vector3(),
      pos: new THREE.Vector3(),
      look: new THREE.Vector3(),
    }),
    [],
  );

  useFrame(({ clock, size }, delta) => {
    const dt = Math.min(delta || 0.016, 0.05);
    const time = reducedMotion ? 0 : clock.getElapsedTime();
    const k = reducedMotion ? 1 : 1 - Math.exp(-4.6 * dt);
    const D = (current, target, lambda) => (reducedMotion ? target : damp(current, target, lambda, dt));

    // H2 molecules: wait at inlet on step 01, enter anode, consumed on step 03+.
    const h2ToAnode = stage >= 1;
    const h2Visible = stage <= 1;
    state.h2Scale.forEach((_, index) => {
      const start = h2Starts[index];
      temp.vec.set(h2ToAnode ? -1.28 : -3.0, start.y, start.z);
      state.h2Pos[index].lerp(temp.vec, k);
      state.h2Scale[index] = D(state.h2Scale[index], h2Visible ? 1 : 0, 5);
      const group = h2Refs.current[index];
      if (group) {
        group.position.copy(state.h2Pos[index]);
        group.position.y += Math.sin(time * 0.9 + index * 1.7) * 0.025;
        group.scale.setScalar(Math.max(0.001, state.h2Scale[index] * (reducedMotion ? 1 : 1)));
        group.rotation.y = time * 0.28 + index * 0.9;
        group.rotation.z = Math.sin(time * 0.5 + index) * 0.16;
      }
    });

    // Protons: appear at anode on oxidation, cross membrane on step 03, consumed at step 07.
    const protonX = stage >= 2 ? 0.72 : -0.72;
    const protonVisible = stage >= 1 && stage <= 5;
    protonBases.forEach((base, index) => {
      const group = protonRefs.current[index];
      if (!group) return;
      temp.vec.set(protonX, base.y, base.z);
      state.protonPos[index].lerp(temp.vec, k);
      state.protonScale[index] = D(state.protonScale[index], protonVisible ? 1 : 0, 6);
      group.position.copy(state.protonPos[index]);
      group.position.y += Math.sin(time * 1.3 + index * 1.2) * 0.02;
      group.scale.setScalar(Math.max(0.001, state.protonScale[index]));
    });

    // O2 molecule: enters cathode side on step 06 (index 5), consumed on step 07.
    if (o2Ref.current) {
      const o2TargetX = stage >= 5 ? 1.38 : 3.0;
      temp.vec.set(o2TargetX, 1.46, 0.2);
      state.o2Pos.lerp(temp.vec, k);
      state.o2Scale = D(state.o2Scale, stage === 5 ? 1 : 0, 5);
      o2Ref.current.position.copy(state.o2Pos);
      o2Ref.current.position.y += Math.sin(time * 0.85 + 1) * 0.025;
      o2Ref.current.scale.setScalar(Math.max(0.001, state.o2Scale));
      o2Ref.current.rotation.y = -time * 0.25;
    }

    // Electrons: appear at anode top, travel along external wire, consumed at step 07.
    const eTarget = electronTargets[stage];
    electronRefs.current.forEach((mesh, index) => {
      if (!mesh) return;
      const visible = stage >= 1 && stage <= 5;
      let targetU = eTarget ? eTarget[index] : 0.02;
      if (stage === 4 && !reducedMotion) {
        targetU += Math.sin(time * 1.7 + index * 1.3) * 0.013;
      }
      state.electronU[index] = D(state.electronU[index], targetU, 3.6);
      state.electronScale[index] = D(state.electronScale[index], visible ? 1 : 0, 5.5);
      const u = clamp01(state.electronU[index]);
      geometry.wireCurve.getPointAt(u, temp.vec);
      mesh.position.copy(temp.vec);
      mesh.scale.setScalar(Math.max(0.001, state.electronScale[index]));
    });

    // Water: forms at cathode on step 07 and drifts away as vapor/product.
    const waterVisible = stage >= 6;
    state.waterP = waterVisible ? D(state.waterP, 1, 1.1) : 0;
    const wp = state.waterP;
    waterRefs.current.forEach((group, index) => {
      if (!group) return;
      state.waterScale[index] = D(state.waterScale[index], waterVisible ? 1 : 0, 3.6);
      const startX = 1.2 + index * 0.06;
      const startY = index === 0 ? 2.04 : 1.12;
      const endX = index === 0 ? 2.25 : 2.45;
      const endY = index === 0 ? 1.62 : 0.76;
      group.position.set(
        startX + (endX - startX) * wp,
        startY + (endY - startY) * wp + Math.sin(time * 0.9 + index * 2) * 0.025,
        0.22 + wp * (0.25 + index * 0.1),
      );
      group.scale.setScalar(Math.max(0.001, state.waterScale[index]));
      group.rotation.y = time * 0.35 + index * 1.4;
      group.rotation.z = Math.sin(time * 0.55 + index) * 0.2;
    });

    // Heat particles rising from the cathode after water formation.
    heatRefs.current.forEach((mesh, index) => {
      if (!mesh) return;
      const loop = reducedMotion ? 0.28 + index * 0.1 : (time * 0.22 + index / 6) % 1;
      mesh.position.set(1.05 + (index % 3) * 0.22, 2.12 + loop * 0.72, 0.36);
      const s = waterVisible ? Math.sin(loop * Math.PI) * 0.75 : 0;
      mesh.scale.setScalar(Math.max(0.001, s));
    });

    // Materials react to active part.
    materials.anode.emissiveIntensity = D(
      materials.anode.emissiveIntensity,
      activePart === 'anode' ? 0.72 : 0.05,
      4.2,
    );
    materials.cathode.emissiveIntensity = D(
      materials.cathode.emissiveIntensity,
      activePart === 'cathode' ? 0.72 : 0.05,
      4.2,
    );
    materials.membrane.emissiveIntensity = D(
      materials.membrane.emissiveIntensity,
      activePart === 'membrane' ? 0.55 : 0.04,
      4.2,
    );
    materials.membrane.opacity = D(
      materials.membrane.opacity,
      activePart === 'membrane' ? 0.42 : 0.28,
      4.2,
    );
    if (wireRef.current) {
      const target =
        activePart === 'circuit'
          ? 1.15 + Math.sin(time * 5) * 0.25
          : stage >= 3
            ? 0.52 + Math.sin(time * 5) * 0.12
            : 0.15;
      wireRef.current.emissiveIntensity = reducedMotion
        ? activePart === 'circuit'
          ? 1.0
          : 0.45
        : damp(wireRef.current.emissiveIntensity, target, 4, dt);
    }

    // Camera moves toward the active part.
    const camTarget = cameraTargets[activePart] || cameraTargets.anode;
    temp.pos.set(...camTarget.pos);
    temp.look.set(...camTarget.look);
    if (reducedMotion) {
      state.camPos.copy(temp.pos);
      state.camLook.copy(temp.look);
    } else {
      state.camPos.lerp(temp.pos, 1 - Math.exp(-2.2 * dt));
      state.camLook.lerp(temp.look, 1 - Math.exp(-2.2 * dt));
    }
    camera.position.copy(state.camPos);
    camera.lookAt(state.camLook);

    updateLabelPositions(labelsRef, LABEL_POSITIONS, camera, size);
  });

  return (
    <>
      <color attach="background" args={['#060708']} />
      <fog attach="fog" args={['#060708', 15, 32]} />

      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 7]} intensity={2.3} color="#fff7ee" />
      <directionalLight position={[-5, 2, -3]} intensity={2.0} color="#ef1b2c" />
      <pointLight position={[0, 2.2, 3.2]} intensity={24} distance={9} decay={2} color="#ffffff" />

      {/* Electrodes */}
      <mesh geometry={geometry.anodeBox} material={materials.anode} position={[-0.85, 1.56, 0]} />
      <lineSegments geometry={geometry.anodeEdges} material={materials.plateEdge} position={[-0.85, 1.56, 0]} />
      <mesh geometry={geometry.cathodeBox} material={materials.cathode} position={[0.85, 1.56, 0]} />
      <lineSegments geometry={geometry.cathodeEdges} material={materials.plateEdge} position={[0.85, 1.56, 0]} />
      <mesh geometry={geometry.membraneBox} material={materials.membrane} position={[0, 1.56, 0]} renderOrder={2} />
      <lineSegments geometry={geometry.membraneEdges} material={materials.plateEdge} position={[0, 1.56, 0]} />

      {/* Cell base */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[2.15, 0.08, 1.15]} />
        <meshStandardMaterial color="#1a1d21" metalness={0.72} roughness={0.38} />
      </mesh>

      {/* External circuit */}
      <mesh geometry={geometry.wire}>
        <meshStandardMaterial
          ref={wireRef}
          color="#777b81"
          emissive="#ef1b2c"
          emissiveIntensity={0.16}
          roughness={0.3}
          metalness={0.76}
        />
      </mesh>

      {/* H2 molecules */}
      {h2Starts.map((_, index) => (
        <group
          key={index}
          ref={(element) => {
            h2Refs.current[index] = element;
          }}
        >
          <H2Molecule materials={materials} />
        </group>
      ))}

      {/* O2 molecule */}
      <group ref={o2Ref}>
        <O2Molecule materials={materials} />
      </group>

      {/* Protons H+ */}
      {protonBases.map((_, index) => (
        <mesh
          key={index}
          ref={(element) => {
            protonRefs.current[index] = element;
          }}
          material={materials.proton}
        >
          <sphereGeometry args={[0.056, 20, 14]} />
        </mesh>
      ))}

      {/* Electrons e- */}
      {Array.from({ length: 4 }).map((_, index) => (
        <mesh
          key={index}
          ref={(element) => {
            electronRefs.current[index] = element;
          }}
          material={materials.electron}
        >
          <sphereGeometry args={[0.036, 16, 12]} />
        </mesh>
      ))}

      {/* Water molecules */}
      {Array.from({ length: 2 }).map((_, index) => (
        <group
          key={index}
          ref={(element) => {
            waterRefs.current[index] = element;
          }}
        >
          <WaterMolecule materials={materials} />
        </group>
      ))}

      {/* Heat markers */}
      {Array.from({ length: 6 }).map((_, index) => (
        <mesh
          key={index}
          ref={(element) => {
            heatRefs.current[index] = element;
          }}
          material={materials.heat}
        >
          <sphereGeometry args={[0.032, 12, 10]} />
        </mesh>
      ))}

    </>
  );
}

const INTERACTIVE_LABELS = [
  {
    key: 'anode',
    main: 'ANODA (−)',
    sub: 'Oksidasi: H₂ → 2H⁺ + 2e⁻',
  },
  {
    key: 'membrane',
    main: 'MEMBRAN PEM',
    sub: 'Hanya H⁺ yang melewati',
  },
  {
    key: 'cathode',
    main: 'KATODA (+)',
    sub: 'Reduksi: ½O₂ + 2H⁺ + 2e⁻ → H₂O',
  },
  {
    key: 'circuit',
    main: 'RANGKAIAN EKSTERNAL',
    sub: 'e⁻ mengalir dari anoda ke katoda',
  },
];

const STREAM_LABELS = [
  { key: 'h2tag', text: 'H₂ · gas hidrogen', red: false },
  { key: 'o2tag', text: 'O₂ · gas oksigen', red: true },
  { key: 'watertag', text: 'H₂O + panas', red: false },
];

export function Slide4Scene({ stage, focus, reducedMotion, onSelectPart }) {
  const activePart = focus || STAGE_FOCUS[stage] || 'anode';
  const labelsRef = useRef({});

  const overlay = (
    <>
      {INTERACTIVE_LABELS.map((item) => (
        <div
          key={item.key}
          className="scene-label-anchor"
          ref={(element) => {
            labelsRef.current[item.key] = element;
          }}
        >
          <div className="scene-label-inner">
            <button
              type="button"
              className={`fc-label ${activePart === item.key ? 'is-active' : ''}`}
              onClick={() => onSelectPart(item.key)}
              aria-pressed={activePart === item.key}
              aria-label={`${item.main}: ${item.sub}`}
            >
              <span className="fc-label-main">{item.main}</span>
              <span className="fc-label-sub">{item.sub}</span>
            </button>
          </div>
        </div>
      ))}

      {STREAM_LABELS.map((item) => (
        <div
          key={item.key}
          className="scene-label-anchor"
          ref={(element) => {
            labelsRef.current[item.key] = element;
          }}
        >
          <div className="scene-label-inner">
            <span className={`fc-stream-tag ${item.red ? 'fc-stream-tag--red' : ''}`}>{item.text}</span>
          </div>
        </div>
      ))}
    </>
  );

  return (
    <SceneCanvas
      label="Diagram 3D interaktif potongan melintang PEM fuel cell: anoda di kiri, membran di tengah, katoda di kanan, rangkaian listrik eksternal di atas."
      camera={{ position: [0.1, 1.86, 8.0], fov: 34, near: 0.1, far: 60 }}
      reducedMotion={reducedMotion}
      interactive
      overlay={overlay}
      fallback={
        <SceneFallback code="04 / PEM FUEL CELL" title="Anoda · Membran · Katoda">
          Anoda (−): H₂ → 2H⁺ + 2e⁻. Membran PEM melewatkan H⁺. Katoda (+): ½O₂ + 2H⁺ + 2e⁻ → H₂O. Elektron mengalir melalui rangkaian eksternal dari anoda ke katoda.
        </SceneFallback>
      }
    >
      <SceneContent
        stage={stage}
        activePart={activePart}
        reducedMotion={reducedMotion}
        labelsRef={labelsRef}
      />
    </SceneCanvas>
  );
}
