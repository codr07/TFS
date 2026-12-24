import { Component, Suspense, useLayoutEffect, useMemo, useRef } from 'react';
import type { ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Center, ContactShadows, Environment, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

export type HeroGuitarPhase =
  | 'init'
  | 'slide-in'
  | 'turn-in'
  | 'ready'
  | 'exit-turn'
  | 'exit-slide';

class WebGLErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

function GuitarModel({ phase }: { phase: HeroGuitarPhase }) {
  const { scene } = useGLTF('/models/hero_guitar.glb');
  const cloned = useMemo(() => scene.clone(), [scene]);
  const groupRef = useRef<THREE.Group>(null);
  const initializedRef = useRef(false);

  const { rotation, scale } = useMemo(() => {
    cloned.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(cloned);
    const size = new THREE.Vector3();
    box.getSize(size);

    const euler = new THREE.Euler(0, 0, 0);
    let maxDim = Math.max(size.x, size.y, size.z) || 1;

    if (size.y >= size.x && size.y >= size.z) {
      euler.set(0, 0, Math.PI / 2);
      maxDim = size.y;
    } else if (size.z >= size.x && size.z >= size.y) {
      euler.set(0, Math.PI / 2, 0);
      maxDim = size.z;
    } else {
      euler.set(0, 0, 0);
      maxDim = size.x;
    }

    const rotMatrix = new THREE.Matrix4().makeRotationFromEuler(euler);
    const transformedBox = new THREE.Box3();
    const minY_neg = { min: Infinity, max: -Infinity };
    const minY_pos = { min: Infinity, max: -Infinity };
    const minZ_neg = { min: Infinity, max: -Infinity };
    const minZ_pos = { min: Infinity, max: -Infinity };

    const v = new THREE.Vector3();
    cloned.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        const pos = mesh.geometry?.attributes?.position;
        if (!pos) return;
        const worldMat = new THREE.Matrix4().multiplyMatrices(rotMatrix, mesh.matrixWorld);
        for (let i = 0; i < pos.count; i++) {
          v.fromBufferAttribute(pos, i).applyMatrix4(worldMat);
          transformedBox.expandByPoint(v);
        }
      }
    });

    const center = new THREE.Vector3();
    transformedBox.getCenter(center);

    cloned.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        const pos = mesh.geometry?.attributes?.position;
        if (!pos) return;
        const worldMat = new THREE.Matrix4().multiplyMatrices(rotMatrix, mesh.matrixWorld);
        for (let i = 0; i < pos.count; i++) {
          v.fromBufferAttribute(pos, i).applyMatrix4(worldMat);
          if (v.x < center.x) {
            minY_neg.min = Math.min(minY_neg.min, v.y);
            minY_neg.max = Math.max(minY_neg.max, v.y);
            minZ_neg.min = Math.min(minZ_neg.min, v.z);
            minZ_neg.max = Math.max(minZ_neg.max, v.z);
          } else {
            minY_pos.min = Math.min(minY_pos.min, v.y);
            minY_pos.max = Math.max(minY_pos.max, v.y);
            minZ_pos.min = Math.min(minZ_pos.min, v.z);
            minZ_pos.max = Math.max(minZ_pos.max, v.z);
          }
        }
      }
    });

    const negSpan = Math.max(minY_neg.max - minY_neg.min, minZ_neg.max - minZ_neg.min);
    const posSpan = Math.max(minY_pos.max - minY_pos.min, minZ_pos.max - minZ_pos.min);

    let flipY = 0;
    if (Number.isFinite(negSpan) && Number.isFinite(posSpan) && negSpan > posSpan) {
      flipY = Math.PI;
    }

    const targetSpan = 6.8;
    const s = targetSpan / maxDim;

    return {
      rotation: [euler.x, euler.y + flipY, euler.z] as [number, number, number],
      scale: s,
    };
  }, [cloned]);

  useLayoutEffect(() => {
    cloned.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });
  }, [cloned]);

  useFrame(({ clock }, delta) => {
    if (!groupRef.current) return;

    if (!initializedRef.current) {
      groupRef.current.position.x = 12;
      groupRef.current.rotation.y = Math.PI / 2;
      initializedRef.current = true;
    }

    const t = clock.getElapsedTime();
    let targetX = 0;
    let targetRotY = 0;
    let floatY = 0;

    if (phase === 'init') {
      targetX = 12;
      targetRotY = Math.PI / 2;
    } else if (phase === 'slide-in') {
      targetX = 0;
      targetRotY = Math.PI / 2;
    } else if (phase === 'turn-in' || phase === 'ready') {
      targetX = 0;
      targetRotY = 0;
      floatY = phase === 'ready' ? Math.sin(t * 0.85) * 0.035 : 0;
    } else if (phase === 'exit-turn') {
      targetX = 0;
      targetRotY = Math.PI / 2;
    } else if (phase === 'exit-slide') {
      targetX = 12;
      targetRotY = Math.PI / 2;
    }

    const dt = Math.min(delta, 0.05);
    groupRef.current.position.x = THREE.MathUtils.damp(groupRef.current.position.x, targetX, 5.2, dt);
    groupRef.current.position.y = THREE.MathUtils.damp(groupRef.current.position.y, floatY, 6, dt);
    groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetRotY, 4.8, dt);
  });

  return (
    <group ref={groupRef} position={[12, 0, 0]} visible={phase !== 'init'}>
      <Center>
        <primitive object={cloned} rotation={rotation} scale={scale} />
      </Center>
    </group>
  );
}

useGLTF.preload('/models/hero_guitar.glb');

const HeroGuitar3D = ({ phase = 'ready' }: { phase?: HeroGuitarPhase }) => {
  return (
    <WebGLErrorBoundary>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 1,
          pointerEvents: 'none',
          opacity: phase === 'init' ? 0 : 1,
          transition: 'opacity 0.2s ease',
        }}
      >
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 0, 5.4], fov: 36 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          style={{ width: '100%', height: '100%', background: 'transparent' }}
        >
          <ambientLight intensity={0.48} />
          <directionalLight
            position={[-4.5, 5, 4]}
            intensity={2.5}
            color="#ffe8b0"
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <pointLight position={[4, -2, 3]} intensity={0.5} color="#ffffff" />

          <Suspense fallback={null}>
            <GuitarModel phase={phase} />
            <Environment preset="studio" environmentIntensity={0.65} />
            <ContactShadows
              position={[0, -1.35, 0]}
              opacity={0.65}
              scale={12}
              blur={2.4}
              far={4}
              color="#000000"
            />
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
};

export default HeroGuitar3D;
