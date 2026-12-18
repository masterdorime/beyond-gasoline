import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';

function makeBodyGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(-2.2, 0.33);
  shape.lineTo(-2.29, 0.6);
  shape.quadraticCurveTo(-2.22, 0.9, -1.82, 0.97);
  shape.lineTo(-1.28, 1.03);
  shape.lineTo(0.88, 1.02);
  shape.quadraticCurveTo(1.5, 0.96, 1.92, 0.84);
  shape.quadraticCurveTo(2.22, 0.75, 2.28, 0.55);
  shape.lineTo(2.22, 0.33);
  shape.lineTo(1.9, 0.33);
  shape.absarc(1.43, 0.33, 0.47, 0, Math.PI, false);
  shape.lineTo(-0.95, 0.33);
  shape.absarc(-1.42, 0.33, 0.47, 0, Math.PI, false);
  shape.lineTo(-2.2, 0.33);

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 1.66,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.08,
    bevelSegments: 4,
    curveSegments: 28,
  });
  geometry.translate(0, 0, -0.83);
  geometry.computeVertexNormals();
  return geometry;
}

function makeCanopyGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(-1.62, 0.97);
  shape.quadraticCurveTo(-1.22, 1.43, -0.5, 1.5);
  shape.lineTo(0.32, 1.51);
  shape.quadraticCurveTo(0.92, 1.44, 1.35, 1.0);
  shape.lineTo(-1.62, 0.97);

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 1.4,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.06,
    bevelSegments: 3,
    curveSegments: 24,
  });
  geometry.translate(0, 0, -0.7);
  geometry.computeVertexNormals();
  return geometry;
}

function makeFlowTube(points, radius = 0.018) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  return new THREE.TubeGeometry(curve, 40, radius, 8, false);
}

function Wheel({ x, z, side, materials }) {
  const spokeAngles = [0, Math.PI / 3, (2 * Math.PI) / 3];
  return (
    <group position={[x, 0.385, z]}>
      <mesh material={materials.tire} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.385, 0.385, 0.28, 48]} />
      </mesh>
      <mesh material={materials.rimDark} position={[0, 0, side * 0.142]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.265, 0.265, 0.024, 36]} />
      </mesh>
      <mesh material={materials.rim} position={[0, 0, side * 0.158]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.055, 0.055, 0.03, 24]} />
      </mesh>
      {spokeAngles.map((angle) => (
        <mesh
          key={angle}
          material={materials.rim}
          position={[0, 0, side * 0.16]}
          rotation={[0, 0, angle]}
        >
          <boxGeometry args={[0.045, 0.44, 0.018]} />
        </mesh>
      ))}
      <mesh material={materials.caliper} position={[0.15, 0.05, side * 0.12]}>
        <boxGeometry args={[0.075, 0.16, 0.055]} />
      </mesh>
    </group>
  );
}

export function ConceptCar({
  variant = 'ev',
  bodyColor = '#9da3aa',
  cutawayRef = null,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
}) {
  const internalRef = useRef(null);

  const materials = useMemo(() => {
    const body = new THREE.MeshPhysicalMaterial({
      color: bodyColor,
      metalness: 0.86,
      roughness: 0.22,
      clearcoat: 1,
      clearcoatRoughness: 0.07,
      envMapIntensity: 1.45,
      transparent: true,
      opacity: 1,
    });
    const glass = new THREE.MeshPhysicalMaterial({
      color: '#04070a',
      metalness: 0.35,
      roughness: 0.08,
      clearcoat: 1,
      clearcoatRoughness: 0.03,
      envMapIntensity: 2.1,
      transparent: true,
      opacity: 0.93,
    });
    const tire = new THREE.MeshStandardMaterial({ color: '#090a0b', roughness: 0.9, metalness: 0.02 });
    const rim = new THREE.MeshStandardMaterial({
      color: '#c6c9ce',
      metalness: 0.96,
      roughness: 0.2,
      envMapIntensity: 1.6,
    });
    const rimDark = new THREE.MeshStandardMaterial({ color: '#0f1113', metalness: 0.6, roughness: 0.4 });
    const trim = new THREE.MeshStandardMaterial({ color: '#0a0b0d', metalness: 0.55, roughness: 0.42 });
    const red = new THREE.MeshStandardMaterial({
      color: '#ef1b2c',
      emissive: '#ef1b2c',
      emissiveIntensity: 1.6,
      metalness: 0.35,
      roughness: 0.3,
    });
    const whiteLight = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      emissive: '#ffffff',
      emissiveIntensity: 2.4,
      roughness: 0.2,
    });
    const caliper = new THREE.MeshStandardMaterial({ color: '#ef1b2c', metalness: 0.4, roughness: 0.38 });
    const tank = new THREE.MeshPhysicalMaterial({
      color: '#202327',
      metalness: 0.82,
      roughness: 0.27,
      clearcoat: 0.7,
      clearcoatRoughness: 0.2,
      envMapIntensity: 1.3,
    });
    const tankBand = new THREE.MeshStandardMaterial({
      color: '#d6d8dc',
      metalness: 0.96,
      roughness: 0.22,
      envMapIntensity: 1.4,
    });
    const stackPlate = new THREE.MeshStandardMaterial({
      color: '#b6bac1',
      metalness: 0.92,
      roughness: 0.25,
      envMapIntensity: 1.4,
    });
    const stackEnd = new THREE.MeshStandardMaterial({
      color: '#ef1b2c',
      metalness: 0.55,
      roughness: 0.32,
      emissive: '#ef1b2c',
      emissiveIntensity: 0.3,
    });
    const flow = new THREE.MeshStandardMaterial({
      color: '#ef1b2c',
      emissive: '#ef1b2c',
      emissiveIntensity: 1.5,
      metalness: 0.3,
      roughness: 0.3,
    });
    return {
      body,
      glass,
      tire,
      rim,
      rimDark,
      trim,
      red,
      whiteLight,
      caliper,
      tank,
      tankBand,
      stackPlate,
      stackEnd,
      flow,
    };
  }, [bodyColor]);

  const geometries = useMemo(() => {
    const bodyGeometry = makeBodyGeometry();
    const canopyGeometry = makeCanopyGeometry();
    const flowTubes = [
      makeFlowTube([
        [-0.28, 0.68, 0.3],
        [0.12, 0.74, 0.25],
        [0.48, 0.48, 0.18],
        [0.8, 0.6, 0.12],
      ]),
      makeFlowTube([
        [-0.28, 0.64, 0],
        [0.14, 0.82, 0],
        [0.52, 0.5, 0],
        [0.8, 0.6, 0],
      ]),
      makeFlowTube([
        [-0.28, 0.68, -0.3],
        [0.12, 0.74, -0.25],
        [0.48, 0.48, -0.18],
        [0.8, 0.6, -0.12],
      ]),
    ];
    return { bodyGeometry, canopyGeometry, flowTubes };
  }, []);

  useEffect(
    () => () => {
      geometries.bodyGeometry.dispose();
      geometries.canopyGeometry.dispose();
      geometries.flowTubes.forEach((tube) => tube.dispose());
      Object.values(materials).forEach((material) => material.dispose());
    },
    [geometries, materials],
  );

  useFrame(() => {
    const cutaway = cutawayRef ? THREE.MathUtils.clamp(cutawayRef.current ?? 0, 0, 1) : 0;
    const fade = cutaway * cutaway * (3 - 2 * cutaway);

    materials.body.transparent = true;
    materials.body.opacity = 1 - fade * 0.84;
    materials.body.depthWrite = fade < 0.06;

    materials.glass.transparent = true;
    materials.glass.opacity = 0.93 - fade * 0.58;
    materials.glass.depthWrite = fade < 0.25;

    if (internalRef.current) {
      internalRef.current.visible = fade > 0.015;
    }
  });

  const tankZ = [-0.31, 0, 0.31];

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Lower body */}
      <mesh geometry={geometries.bodyGeometry} material={materials.body} />

      {/* Glass canopy */}
      <mesh geometry={geometries.canopyGeometry} material={materials.glass} />

      {/* Roof spine, pillars, mirrors */}
      <RoundedBox
        args={[0.84, 0.045, 1.16]}
        radius={0.02}
        smoothness={4}
        position={[-0.11, 1.54, 0]}
        material={materials.body}
      />
      <RoundedBox
        args={[0.055, 0.44, 0.018]}
        radius={0.006}
        smoothness={2}
        position={[-0.14, 1.25, 0.79]}
        material={materials.body}
      />
      <RoundedBox
        args={[0.055, 0.44, 0.018]}
        radius={0.006}
        smoothness={2}
        position={[-0.14, 1.25, -0.79]}
        material={materials.body}
      />
      {[1, -1].map((side) => (
        <group key={side}>
          <RoundedBox
            args={[0.14, 0.06, 0.21]}
            radius={0.028}
            smoothness={4}
            position={[0.72, 1.065, side * 0.99]}
            material={materials.body}
          />
          <mesh material={materials.trim} position={[0.74, 1.035, side * 0.9]}>
            <boxGeometry args={[0.05, 0.035, 0.13]} />
          </mesh>
          <mesh material={materials.trim} position={[0.02, 0.84, side * 0.928]}>
            <boxGeometry args={[0.16, 0.018, 0.012]} />
          </mesh>
          <mesh material={materials.trim} position={[-0.74, 0.86, side * 0.918]}>
            <boxGeometry args={[0.16, 0.018, 0.012]} />
          </mesh>
        </group>
      ))}

      {/* Front / rear lighting and intake details */}
      <mesh material={materials.whiteLight} position={[2.318, 0.675, 0]}>
        <boxGeometry args={[0.035, 0.03, 1.38]} />
      </mesh>
      <mesh material={materials.red} position={[-2.31, 0.84, 0]}>
        <boxGeometry args={[0.03, 0.032, 1.36]} />
      </mesh>
      <mesh material={materials.trim} position={[2.335, 0.41, 0]}>
        <boxGeometry args={[0.03, 0.13, 1.22]} />
      </mesh>
      <mesh material={materials.trim} position={[-2.33, 0.42, 0]}>
        <boxGeometry args={[0.03, 0.14, 1.26]} />
      </mesh>
      {[1, -1].map((side) => (
        <mesh key={side} material={materials.red} position={[-0.05, 0.44, side * 0.918]}>
          <boxGeometry args={[2.55, 0.012, 0.014]} />
        </mesh>
      ))}

      {/* Side skirts and undertray */}
      {[1, -1].map((side) => (
        <RoundedBox
          key={side}
          args={[2.36, 0.09, 0.08]}
          radius={0.03}
          smoothness={3}
          position={[-0.03, 0.3, side * 0.89]}
          material={materials.trim}
        />
      ))}
      <mesh material={materials.trim} position={[0, 0.28, 0]}>
        <boxGeometry args={[3.8, 0.12, 1.52]} />
      </mesh>

      {/* Roof fin */}
      <RoundedBox
        args={[0.18, 0.045, 0.045]}
        radius={0.018}
        smoothness={3}
        position={[-0.62, 1.565, 0]}
        material={materials.body}
      />

      {/* Wheels + arch trims */}
      {[
        [1.43, 0.86, 1],
        [1.43, -0.86, -1],
        [-1.42, 0.86, 1],
        [-1.42, -0.86, -1],
      ].map(([x, z, side]) => (
        <Wheel key={`${x}-${z}`} x={x} z={z} side={side} materials={materials} />
      ))}
      {[
        [1.43, 1],
        [1.43, -1],
        [-1.42, 1],
        [-1.42, -1],
      ].map(([x, side]) => (
        <mesh
          key={`arch-${x}-${side}`}
          material={materials.trim}
          position={[x, 0.335, side * 0.9]}
        >
          <torusGeometry args={[0.46, 0.036, 10, 36, Math.PI]} />
        </mesh>
      ))}

      {/* FCEV internals: three H2 tanks + fuel cell stack + H2 lines */}
      {variant === 'fcev' && (
        <group ref={internalRef} visible={false}>
          <group position={[-0.95, 0.6, 0]}>
            {tankZ.map((z) => (
              <group key={z} position={[0, 0, z]}>
                <mesh material={materials.tank} rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[0.175, 0.175, 1.14, 28]} />
                </mesh>
                {[-0.57, 0.57].map((x) => (
                  <mesh key={x} material={materials.tank} position={[x, 0, 0]} scale={[0.52, 1, 1]}>
                    <sphereGeometry args={[0.175, 24, 16]} />
                  </mesh>
                ))}
                {[-0.32, 0, 0.32].map((x) => (
                  <mesh key={x} material={materials.tankBand} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                    <cylinderGeometry args={[0.182, 0.182, 0.045, 28]} />
                  </mesh>
                ))}
              </group>
            ))}
          </group>

          <group position={[1.13, 0.61, 0]}>
            {Array.from({ length: 13 }).map((_, index) => (
              <mesh
                key={index}
                material={materials.stackPlate}
                position={[-0.3 + index * 0.05, 0, 0]}
              >
                <boxGeometry args={[0.03, 0.34, 0.64]} />
              </mesh>
            ))}
            <mesh material={materials.stackEnd} position={[-0.36, 0, 0]}>
              <boxGeometry args={[0.045, 0.4, 0.72]} />
            </mesh>
            <mesh material={materials.stackEnd} position={[0.36, 0, 0]}>
              <boxGeometry args={[0.045, 0.4, 0.72]} />
            </mesh>
          </group>

          {geometries.flowTubes.map((tube, index) => (
            <mesh key={index} geometry={tube} material={materials.flow} />
          ))}
        </group>
      )}
    </group>
  );
}
