import { Environment, Lightformer } from '@react-three/drei';

export function StudioEnvironment({ variant = 'studio' }) {
  const factory = variant === 'factory';
  return (
    <Environment resolution={256} frames={1} background={false}>
      <Lightformer
        form="rect"
        intensity={factory ? 5.5 : 8}
        color="#fff8ef"
        position={[0, 6, 1]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[11, 2.6, 1]}
      />
      <Lightformer
        form="rect"
        intensity={factory ? 7 : 10}
        color="#ffffff"
        position={[6.5, 3.2, 3.5]}
        rotation={[0, -Math.PI / 2, 0]}
        scale={[2.2, 6.5, 1]}
      />
      <Lightformer
        form="rect"
        intensity={factory ? 3 : 4.5}
        color="#dfe5ec"
        position={[-6, 2.6, 2]}
        rotation={[0, Math.PI / 2, 0]}
        scale={[1.4, 5.5, 1]}
      />
      <Lightformer
        form="rect"
        intensity={factory ? 8.5 : 10}
        color="#ef1b2c"
        position={[-3.6, 2.0, -7]}
        rotation={[0, 0.25, 0]}
        scale={[8, 0.42, 1]}
      />
      <Lightformer
        form="rect"
        intensity={factory ? 4.5 : 5.5}
        color="#ffffff"
        position={[0, 1.5, -8]}
        rotation={[0, 0, 0]}
        scale={[10, 0.22, 1]}
      />
      <Lightformer
        form="ring"
        intensity={factory ? 1.3 : 2}
        color="#5f656d"
        position={[0, 1.2, 5]}
        scale={4.2}
      />
    </Environment>
  );
}
