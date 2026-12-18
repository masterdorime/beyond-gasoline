import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { SceneCanvas, SceneFallback } from './SceneCanvas.jsx';
import { updateLabelPositions } from './labelUtils.js';

const clamp01 = (value) => Math.min(1, Math.max(0, value));
const smooth = (value) => {
  const x = clamp01(value);
  return x * x * (3 - 2 * x);
};
const lerp = (a, b, t) => a + (b - a) * t;

const LABEL_POSITIONS = {
  cell: new THREE.Vector3(1.2, 3.04, 0.15),
  h2: new THREE.Vector3(1.16, 2.35, 0.15),
  o2: new THREE.Vector3(2.94, 2.42, 0.15),
  motor: new THREE.Vector3(3.56, 2.07, 0.15),
  water: new THREE.Vector3(2.6, 0.5, 0.34),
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

function ElectricMotor({ rotorRef, wheelRef, materials }) {
  return (
    <group position={[3.55, 1.25, 0.15]}>
      {/* housing */}
      <mesh material={materials.motor} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.35, 0.35, 0.62, 36]} />
      </mesh>
      {[-0.31, 0.31].map((x) => (
        <mesh key={x} material={materials.silver} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.365, 0.365, 0.045, 36]} />
        </mesh>
      ))}
      {[-0.2, 0, 0.2].map((x) => (
        <mesh key={x} material={materials.coil} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.357, 0.022, 10, 40]} />
        </mesh>
      ))}
      {/* mounting bracket */}
      <mesh material={materials.motor} position={[0, -0.42, 0]}>
        <boxGeometry args={[0.3, 0.16, 0.55]} />
      </mesh>

      {/* shaft + spinning rotor + wheel */}
      <group ref={rotorRef}>
        <mesh material={materials.silver} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.052, 0.052, 1.45, 20]} />
        </mesh>
        <group position={[0.43, 0, 0]}>
          <mesh material={materials.silver} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.1, 0.1, 0.07, 20]} />
          </mesh>
          {[0, Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4].map((angle) => (
            <mesh key={angle} material={materials.silver} rotation={[angle, 0, 0]}>
              <boxGeometry args={[0.035, 0.62, 0.055]} />
            </mesh>
          ))}
        </group>
        <group ref={wheelRef} position={[0.82, 0, 0]}>
          <mesh material={materials.tire} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.31, 0.31, 0.2, 36]} />
          </mesh>
          <mesh material={materials.silver} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.2, 0.2, 0.215, 28]} />
          </mesh>
          <mesh material={materials.motor} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.09, 0.09, 0.22, 20]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

function SceneContent({ animRef, reducedMotion, stage, labelsRef }) {
  const { camera } = useThree();
  const h2Refs = useRef([]);
  const o2Refs = useRef([]);
  const h2oRefs = useRef([]);
  const energyRefs = useRef([]);
  const rotorRef = useRef(null);
  const wheelRef = useRef(null);
  const wireInRef = useRef(null);
  const wireOutRef = useRef(null);
  const spin = useRef(0);

  const materials = useMemo(() => {
    const h = new THREE.MeshStandardMaterial({
      color: '#f4f1eb',
      emissive: '#f4f1eb',
      emissiveIntensity: 0.16,
      roughness: 0.3,
      metalness: 0.12,
    });
    const o = new THREE.MeshStandardMaterial({
      color: '#ef1b2c',
      emissive: '#ef1b2c',
      emissiveIntensity: 0.25,
      roughness: 0.34,
      metalness: 0.14,
    });
    const bond = new THREE.MeshStandardMaterial({ color: '#bfc3c8', roughness: 0.45, metalness: 0.3 });
    const membrane = new THREE.MeshPhysicalMaterial({
      color: '#aeb6be',
      roughness: 0.16,
      metalness: 0.1,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
    });
    const motor = new THREE.MeshStandardMaterial({ color: '#1d2024', roughness: 0.32, metalness: 0.86 });
    const silver = new THREE.MeshStandardMaterial({ color: '#c5c8cd', roughness: 0.22, metalness: 0.95 });
    const coil = new THREE.MeshStandardMaterial({
      color: '#ef1b2c',
      emissive: '#ef1b2c',
      emissiveIntensity: 0.22,
      roughness: 0.32,
      metalness: 0.6,
    });
    const tire = new THREE.MeshStandardMaterial({ color: '#090a0b', roughness: 0.9, metalness: 0.03 });
    const energy = new THREE.MeshBasicMaterial({ color: '#ffffff' });
    return { h, o, bond, membrane, motor, silver, coil, tire, energy };
  }, []);

  const geometry = useMemo(() => {
    const wireInCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.82, 2.74, 0),
      new THREE.Vector3(1.82, 3.34, 0),
      new THREE.Vector3(2.48, 3.68, 0.02),
      new THREE.Vector3(3.55, 3.34, 0.15),
      new THREE.Vector3(3.55, 1.7, 0.15),
    ]);
    const wireOutCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(3.55, 0.84, 0.15),
      new THREE.Vector3(3.55, 0.55, 0.15),
      new THREE.Vector3(2.92, 0.48, 0.04),
      new THREE.Vector3(2.48, 1.36, 0),
    ]);
    return {
      wireInCurve,
      wireOutCurve,
      wireIn: new THREE.TubeGeometry(wireInCurve, 80, 0.032, 8, false),
      wireOut: new THREE.TubeGeometry(wireOutCurve, 70, 0.024, 8, false),
    };
  }, []);

  useEffect(
    () => () => {
      Object.values(materials).forEach((material) => material.dispose());
      geometry.wireIn.dispose();
      geometry.wireOut.dispose();
    },
    [materials, geometry],
  );

  const h2Base = [
    [-0.12, 0.04],
    [0.08, -0.03],
    [-0.03, 0.06],
  ];
  const o2Base = [
    [0.1, 0.05],
    [-0.08, -0.02],
  ];
  const h2oBase = [
    [0.16, 0.02],
    [-0.1, -0.05],
  ];

  useFrame(({ clock, size }, delta) => {
    const time = reducedMotion ? 0 : clock.getElapsedTime();
    const m = reducedMotion ? 1 : smooth(animRef.current.molecules ?? 0);
    const r = reducedMotion ? 1 : smooth(animRef.current.reaction ?? 0);
    const mo = reducedMotion ? 1 : smooth(animRef.current.motor ?? 0);
    const energy = clamp01((r - 0.15) / 0.35);

    // Camera: starts closer on the fuel cell, pulls out toward the motor.
    camera.position.set(
      lerp(0.25, 0.72, mo),
      lerp(2.38, 2.2, mo),
      lerp(8.0, 9.1, mo),
    );
    camera.lookAt(lerp(1.22, 1.58, mo), lerp(1.95, 1.58, mo), 0);

    // H2 enters from the left and gathers at the anode.
    h2Refs.current.forEach((group, index) => {
      if (!group) return;
      const [z, yOffset] = h2Base[index];
      const shrink = 1 - smooth((r - 0.08) / 0.48);
      const appear = smooth(m / 0.35);
      const scale = Math.max(0.001, appear * shrink);
      group.scale.setScalar(scale);
      group.position.set(
        lerp(0.42, 1.5, smooth(m)) - (1 - m) * 0.015 * index,
        2.02 + yOffset + Math.sin(time * 0.9 + index * 1.7) * 0.04,
        z,
      );
      group.rotation.y = time * 0.32 + index * 0.8;
      group.rotation.z = Math.sin(time * 0.5 + index) * 0.2;
    });

    // O2 enters from the upper right toward the cathode.
    o2Refs.current.forEach((group, index) => {
      if (!group) return;
      const [z, yOffset] = o2Base[index];
      const appear = smooth((m * 0.55 + r * 0.45) / 0.45);
      const shrink = 1 - smooth((r - 0.52) / 0.36);
      group.scale.setScalar(Math.max(0.001, appear * shrink));
      group.position.set(
        lerp(3.3, 2.74, smooth(clamp01(m * 0.7 + r * 0.3))),
        2.1 + yOffset + Math.sin(time * 0.8 + index * 2.1) * 0.035,
        z,
      );
      group.rotation.y = -time * 0.28 + index * 0.6;
      group.rotation.z = Math.cos(time * 0.5 + index) * 0.22;
    });

    // H2O forms at the cathode and drifts down/right.
    h2oRefs.current.forEach((group, index) => {
      if (!group) return;
      const [z, xOffset] = h2oBase[index];
      const form = smooth((r - 0.45) / 0.55);
      const scale = Math.max(0.001, form * (0.86 + mo * 0.22));
      group.scale.setScalar(scale);
      group.position.set(
        lerp(2.64 + xOffset, 2.52 + index * 0.24, form),
        1.74 - form * (0.72 + index * 0.2) + Math.sin(time * 0.9 + index * 2) * 0.03,
        z + form * 0.24,
      );
      group.rotation.y = time * 0.5 + index * 1.4;
      group.rotation.z = Math.sin(time * 0.6 + index) * 0.3;
    });

    // Energy particles along the external wire.
    energyRefs.current.forEach((mesh, index) => {
      if (!mesh) return;
      const count = energyRefs.current.length;
      const u = (time * 0.2 + index / count + r * 0.08) % 1;
      const point = geometry.wireInCurve.getPointAt(u);
      mesh.position.copy(point);
      const visibility = smooth(energy / 0.4) * clamp01(0.45 + mo * 0.55) * (0.55 + 0.45 * Math.sin(u * Math.PI));
      mesh.scale.setScalar(Math.max(0.001, visibility));
    });

    if (wireInRef.current) {
      wireInRef.current.emissiveIntensity = 0.18 + energy * (1.1 + Math.sin(time * 5) * 0.28) + mo * 0.45;
    }
    if (wireOutRef.current) {
      wireOutRef.current.emissiveIntensity = 0.08 + energy * 0.35;
    }

    if (!reducedMotion) {
      spin.current += delta * (0.25 + mo * 5.2);
      if (rotorRef.current) rotorRef.current.rotation.x = spin.current;
      if (wheelRef.current) wheelRef.current.rotation.x = spin.current * 1.15;
    } else {
      spin.current = 0.45;
      if (rotorRef.current) rotorRef.current.rotation.x = 0.45;
      if (wheelRef.current) wheelRef.current.rotation.x = 0.55;
    }

    materials.coil.emissiveIntensity = 0.18 + mo * 0.75;

    updateLabelPositions(labelsRef, LABEL_POSITIONS, camera, size);
  });

  return (
    <>
      <color attach="background" args={['#050607']} />
      <fog attach="fog" args={['#050607', 14, 30]} />

      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 7]} intensity={2.2} color="#fff7ed" />
      <directionalLight position={[-5, 2, -3]} intensity={2.2} color="#ef1b2c" />
      <pointLight position={[2.2, 2.2, 2.4]} intensity={18} distance={7} decay={2} color="#ffffff" />

      {/* Fuel cell core */}
      <group>
        {[
          { x: 1.82, opacity: 0.55, color: '#2b3037' },
          { x: 2.48, opacity: 0.55, color: '#33292b' },
        ].map(({ x, opacity, color }) => (
          <mesh key={x} position={[x, 2.02, 0]}>
            <boxGeometry args={[0.07, 1.28, 0.9]} />
            <meshStandardMaterial
              color={color}
              roughness={0.28}
              metalness={0.72}
              transparent
              opacity={opacity}
            />
          </mesh>
        ))}
        <mesh position={[2.15, 2.02, 0]} material={materials.membrane}>
          <boxGeometry args={[0.035, 1.24, 0.84]} />
        </mesh>
        {/* subtle frame lines for technical read */}
        {[1.79, 2.5].map((x) => (
          <mesh key={x} position={[x, 2.02, 0]}>
            <boxGeometry args={[0.012, 1.32, 0.94]} />
            <meshBasicMaterial color="#e9e6df" transparent opacity={0.38} />
          </mesh>
        ))}
      </group>

      {/* External wire: anode -> motor -> cathode */}
      <mesh geometry={geometry.wireIn}>
        <meshStandardMaterial
          ref={wireInRef}
          color="#777b81"
          emissive="#ef1b2c"
          emissiveIntensity={0.35}
          roughness={0.3}
          metalness={0.75}
        />
      </mesh>
      <mesh geometry={geometry.wireOut}>
        <meshStandardMaterial
          ref={wireOutRef}
          color="#4f5358"
          emissive="#ef1b2c"
          emissiveIntensity={0.15}
          roughness={0.35}
          metalness={0.7}
        />
      </mesh>

      {Array.from({ length: 10 }).map((_, index) => (
        <mesh
          key={index}
          ref={(element) => {
            energyRefs.current[index] = element;
          }}
          material={materials.energy}
        >
          <sphereGeometry args={[0.036, 14, 10]} />
        </mesh>
      ))}

      {/* H2 molecules */}
      {Array.from({ length: 3 }).map((_, index) => (
        <group
          key={index}
          ref={(element) => {
            h2Refs.current[index] = element;
          }}
        >
          <H2Molecule materials={materials} />
        </group>
      ))}

      {/* O2 molecules */}
      {Array.from({ length: 2 }).map((_, index) => (
        <group
          key={index}
          ref={(element) => {
            o2Refs.current[index] = element;
          }}
        >
          <O2Molecule materials={materials} />
        </group>
      ))}

      {/* H2O molecules */}
      {Array.from({ length: 2 }).map((_, index) => (
        <group
          key={index}
          ref={(element) => {
            h2oRefs.current[index] = element;
          }}
        >
          <WaterMolecule materials={materials} />
        </group>
      ))}

      <ElectricMotor rotorRef={rotorRef} wheelRef={wheelRef} materials={materials} />

    </>
  );
}

export function Slide3Scene({ animRef, reducedMotion, stage }) {
  const labelsRef = useRef({});
  const showLabels = stage >= 3 || reducedMotion;
  const showCellLabel = stage >= 2 || reducedMotion;

  const overlay = (
    <>
      {showCellLabel && (
        <div
          className="scene-label-anchor"
          ref={(element) => {
            labelsRef.current.cell = element;
          }}
        >
          <div className="scene-label-inner">
            <div className="scene-tag scene-tag--compact">
              <span className="scene-tag-index">A</span>
              <div>
                <strong>FUEL CELL</strong>
                <span>H₂ + O₂ → listrik</span>
              </div>
            </div>
          </div>
        </div>
      )}
      {showCellLabel && (
        <div
          className="scene-label-anchor"
          ref={(element) => {
            labelsRef.current.h2 = element;
          }}
        >
          <div className="scene-label-inner">
            <span className="fc-stream-tag">H₂ masuk</span>
          </div>
        </div>
      )}
      {showCellLabel && (
        <div
          className="scene-label-anchor"
          ref={(element) => {
            labelsRef.current.o2 = element;
          }}
        >
          <div className="scene-label-inner">
            <span className="fc-stream-tag fc-stream-tag--red">O₂ masuk</span>
          </div>
        </div>
      )}
      {showLabels && (
        <div
          className="scene-label-anchor"
          ref={(element) => {
            labelsRef.current.motor = element;
          }}
        >
          <div className="scene-label-inner">
            <div className="scene-tag scene-tag--compact">
              <span className="scene-tag-index">B</span>
              <div>
                <strong>ELECTRIC MOTOR</strong>
                <span>Listrik → gerakan</span>
              </div>
            </div>
          </div>
        </div>
      )}
      {showLabels && (
        <div
          className="scene-label-anchor"
          ref={(element) => {
            labelsRef.current.water = element;
          }}
        >
          <div className="scene-label-inner">
            <div className="scene-tag scene-tag--compact">
              <span className="scene-tag-index">C</span>
              <div>
                <strong>H₂O + PANAS</strong>
                <span>Produk reaksi</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );

  return (
    <SceneCanvas
      label="Visualisasi 3D: molekul H₂ dan O₂ bereaksi di fuel cell, elektron mengalir ke motor listrik, air dan panas terbentuk."
      camera={{ position: [0.25, 2.38, 8.0], fov: 33, near: 0.1, far: 60 }}
      reducedMotion={reducedMotion}
      overlay={overlay}
      fallback={
        <SceneFallback code="03 / HIDROGEN → LISTRIK" title="Dari molekul ke motor">
          H₂ dan O₂ bereaksi di fuel cell menghasilkan listrik, air, dan panas. Listrik menggerakkan motor listrik yang memutar roda.
        </SceneFallback>
      }
    >
      <SceneContent
        animRef={animRef}
        reducedMotion={reducedMotion}
        stage={stage}
        labelsRef={labelsRef}
      />
    </SceneCanvas>
  );
}
