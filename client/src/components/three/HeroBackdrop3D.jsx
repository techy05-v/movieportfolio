import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function seededRandom(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}

function CrimsonDust({ count = 750 }) {
  const pointsRef = useRef(null)

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      const r = 4.5 + seededRandom(i * 3 + 1) * 14
      const theta = seededRandom(i * 3 + 2) * Math.PI * 2
      const phi = Math.acos(2 * seededRandom(i * 3 + 3) - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6
      arr[i * 3 + 2] = r * Math.cos(phi) - 3.5
    }
    return arr
  }, [count])

  useFrame((state, delta) => {
    if (!pointsRef.current) return
    pointsRef.current.rotation.y += delta * 0.02
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      state.pointer.y * 0.06,
      0.04
    )
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.048}
        color="#ff3b47"
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function HexPanel({ position, rotation = [0, 0, 0], scale = 1 }) {
  return (
    <Float speed={1.2} rotationIntensity={0.18} floatIntensity={0.35}>
      <group position={position} rotation={rotation} scale={scale}>
        {/* Outer glowing hexagon wireframe */}
        <mesh>
          <ringGeometry args={[0.82, 0.86, 6]} />
          <meshBasicMaterial color="#ff2432" transparent opacity={0.75} side={THREE.DoubleSide} />
        </mesh>
        {/* Inner translucent hexagon fill */}
        <mesh>
          <circleGeometry args={[0.81, 6]} />
          <meshBasicMaterial color="#ff1e2d" transparent opacity={0.08} side={THREE.DoubleSide} />
        </mesh>
        {/* Inner concentric hex */}
        <mesh>
          <ringGeometry args={[0.42, 0.44, 6]} />
          <meshBasicMaterial color="#ff5742" transparent opacity={0.5} side={THREE.DoubleSide} />
        </mesh>
        {/* Core crimson spark */}
        <mesh>
          <circleGeometry args={[0.07, 6]} />
          <meshBasicMaterial color="#ff7a7a" side={THREE.DoubleSide} />
        </mesh>
      </group>
    </Float>
  )
}

function MonolithTower({ position, height = 5.4, width = 1.15 }) {
  const coreRef = useRef(null)

  useFrame((state) => {
    if (!coreRef.current) return
    const pulse = 1.35 + Math.sin(state.clock.elapsedTime * 2.1 + position[0]) * 0.35
    coreRef.current.emissiveIntensity = pulse
  })

  return (
    <group position={position}>
      {/* Main dark obsidian monolith chassis */}
      <mesh>
        <boxGeometry args={[width, height, width * 0.85]} />
        <meshStandardMaterial
          color="#0a0a0e"
          metalness={0.88}
          roughness={0.28}
        />
      </mesh>
      {/* Vertical glowing crimson energy slit */}
      <mesh position={[0, 0, width * 0.43]}>
        <boxGeometry args={[width * 0.14, height * 0.84, 0.04]} />
        <meshStandardMaterial
          ref={coreRef}
          color="#ff2432"
          emissive="#ff1e2d"
          emissiveIntensity={1.6}
        />
      </mesh>
      {/* Thin silver-red structural trim ribs */}
      {[-1.5, -0.5, 0.5, 1.5].map((y) => (
        <mesh key={y} position={[0, y, width * 0.43]}>
          <boxGeometry args={[width * 0.72, 0.025, 0.03]} />
          <meshBasicMaterial color="#ff2432" transparent opacity={0.38} />
        </mesh>
      ))}
    </group>
  )
}

function CrimsonChamber() {
  const floorRingRef = useRef(null)

  useFrame((_, delta) => {
    if (floorRingRef.current) {
      floorRingRef.current.rotation.z += delta * 0.12
    }
  })

  return (
    <group position={[1.7, -0.2, -3.2]}>
      {/* Three Towering Monoliths inspired by Image 2 */}
      <MonolithTower position={[0, 0.5, -1.2]} height={6.2} width={1.45} />
      <MonolithTower position={[-2.15, 0.2, -0.4]} height={5.2} width={1.1} />
      <MonolithTower position={[2.15, 0.2, -0.4]} height={5.2} width={1.1} />

      {/* Command Floor Holographic Ring */}
      <group position={[0, -2.35, 0.8]} rotation={[-Math.PI / 2, 0, 0]}>
        <mesh ref={floorRingRef}>
          <ringGeometry args={[1.55, 1.66, 6]} />
          <meshBasicMaterial color="#ff2432" transparent opacity={0.8} side={THREE.DoubleSide} />
        </mesh>
        <mesh>
          <ringGeometry args={[2.35, 2.4, 64]} />
          <meshBasicMaterial color="#ff2432" transparent opacity={0.45} side={THREE.DoubleSide} />
        </mesh>
        <mesh>
          <circleGeometry args={[1.52, 6]} />
          <meshBasicMaterial color="#ff1e2d" transparent opacity={0.12} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* Overhead Halo Ring */}
      <mesh position={[0, 3.6, -0.5]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.4, 0.025, 12, 96]} />
        <meshBasicMaterial color="#ff3b47" transparent opacity={0.65} />
      </mesh>

      {/* Floating Hexagonal Holograms */}
      <HexPanel position={[-3.3, 1.2, 1.2]} rotation={[0, 0.45, 0]} scale={0.9} />
      <HexPanel position={[-2.5, -0.7, 1.9]} rotation={[0, 0.35, 0]} scale={0.65} />
      <HexPanel position={[3.2, 1.3, 1.0]} rotation={[0, -0.45, 0]} scale={0.95} />
      <HexPanel position={[2.7, -0.5, 1.8]} rotation={[0, -0.3, 0]} scale={0.72} />
    </group>
  )
}

function CinematicCameraRig() {
  useFrame((state) => {
    const targetX = state.pointer.x * 0.75
    const targetY = state.pointer.y * 0.35
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.04)
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.04)
    state.camera.lookAt(0.8, -0.1, -3.2)
  })
  return null
}

export default function HeroBackdrop3D() {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.1, 6.2], fov: 48 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#050507']} />
        <fog attach="fog" args={['#050507', 5.5, 18]} />

        <ambientLight intensity={0.28} />
        <directionalLight position={[4, 6, 4]} intensity={1.3} color="#e5e7eb" />
        <pointLight position={[1.7, -1.5, -1.5]} intensity={4.5} color="#ff2432" distance={14} />
        <pointLight position={[-3.5, 2, 1]} intensity={2.2} color="#dc2626" distance={12} />
        <pointLight position={[4.5, 1.5, 0]} intensity={2.5} color="#ff4d3d" distance={12} />

        <CrimsonDust count={720} />
        <Sparkles
          count={75}
          scale={[12, 6, 8]}
          size={1.9}
          speed={0.35}
          opacity={0.5}
          color="#ff3b47"
        />
        <CrimsonChamber />
        <CinematicCameraRig />
      </Canvas>
    </div>
  )
}
