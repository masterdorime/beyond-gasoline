import * as THREE from 'three';

const projected = new THREE.Vector3();

export function updateLabelPositions(labelsRef, positions, camera, size) {
  const registry = labelsRef?.current;
  if (!registry) return;

  camera.updateMatrixWorld();

  for (const key of Object.keys(positions)) {
    const element = registry[key];
    if (!element) continue;

    const point = positions[key];
    projected.copy(point instanceof THREE.Vector3 ? point : new THREE.Vector3(...point));
    projected.project(camera);

    const x = (projected.x * 0.5 + 0.5) * size.width;
    const y = (-projected.y * 0.5 + 0.5) * size.height;
    element.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  }
}
