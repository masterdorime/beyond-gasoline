import { Component, useState } from 'react';
import { Canvas } from '@react-three/fiber';

function detectWebGL() {
  if (typeof window === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
          canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false })),
    );
  } catch {
    return false;
  }
}

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    // The DOM content remains complete; the canvas is an enhancement.
  }

  render() {
    if (this.state.failed) return this.props.fallback;
    return this.props.children;
  }
}

export function SceneCanvas({
  children,
  camera,
  fallback,
  reducedMotion = false,
  label,
  interactive = false,
  className = '',
  overlay = null,
}) {
  const [failed, setFailed] = useState(() => !detectWebGL());
  const [contextLost, setContextLost] = useState(false);

  const fallbackNode = (
    <div className={`scene-fallback ${className}`} role="img" aria-label={label}>
      {fallback}
    </div>
  );

  if (failed || contextLost) return fallbackNode;

  return (
    <SceneErrorBoundary fallback={fallbackNode}>
      <div className="scene-shell">
        <div
          className={`scene-canvas ${className}`}
          role={interactive ? 'group' : 'img'}
          aria-label={label}
          onContextMenu={(event) => event.preventDefault()}
        >
          <Canvas
            dpr={[1, 1.75]}
            frameloop="always"
            camera={camera}
            gl={{
              antialias: true,
              alpha: false,
              powerPreference: 'high-performance',
              stencil: false,
            }}
            onCreated={({ gl }) => {
              gl.domElement.addEventListener(
                'webglcontextlost',
                (event) => {
                  event.preventDefault();
                  setContextLost(true);
                },
                { once: true },
              );
            }}
          >
            {children}
          </Canvas>
        </div>
        {overlay ? <div className="scene-overlay">{overlay}</div> : null}
      </div>
    </SceneErrorBoundary>
  );
}

export function SceneFallback({ code, title, children }) {
  return (
    <div className="scene-fallback-inner">
      <span className="scene-fallback-code">{code}</span>
      <strong>{title}</strong>
      <p>{children}</p>
    </div>
  );
}
