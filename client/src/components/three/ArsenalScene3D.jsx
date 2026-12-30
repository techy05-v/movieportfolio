import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html, OrbitControls } from '@react-three/drei'
import { resumeData } from '../../data/resumeData'

function Constellation({ activeCategoryId, selectedSkill, onSelectSkill }) {
  const groupRef = useRef(null)

  const { nodes, linePositions } = useMemo(() => {
    const computedNodes = []
    const categories = resumeData.arsenal.categories
    const catCount = categories.length

    categories.forEach((cat, catIdx) => {
      const baseAngle = (catIdx / catCount) * Math.PI * 2
      const ringRadius = 2.6 + (catIdx % 2) * 0.95
      const yBase = (catIdx % 3 - 1) * 0.85

      cat.skills.forEach((skill, skillIdx) => {
        const spread = (skillIdx - (cat.skills.length - 1) / 2) * 0.36
        const angle = baseAngle + spread
        const r = ringRadius + (skillIdx % 2 === 0 ? 0.35 : -0.25)
        const x = Math.cos(angle) * r
        const z = Math.sin(angle) * r
        const y = yBase + Math.sin(skillIdx * 1.4 + catIdx) * 0.52

        computedNodes.push({
          id: `${cat.id}-${skill}`,
          skill,
          categoryId: cat.id,
          categoryName: cat.name,
          accent: cat.accent,
          position: [x, y, z],
        })
      })
    })

    const segments = []
    categories.forEach((cat) => {
      const catNodes = computedNodes.filter((n) => n.categoryId === cat.id)
      catNodes.forEach((node, idx) => {
        if (idx === 0) {
          segments.push(0, 0, 0, ...node.position)
        }
        if (idx < catNodes.length - 1) {
          segments.push(...node.position, ...catNodes[idx + 1].position)
        }
      })
    })

    return {
      nodes: computedNodes,
      linePositions: new Float32Array(segments),
    }
  }, [])

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08
    }
  })

  return (
    <group ref={groupRef}>
      {/* Central Obsidian-Crimson Core */}
      <mesh>
        <octahedronGeometry args={[0.58, 0]} />
        <meshStandardMaterial
          color="#0e090b"
          emissive="#ff2432"
          emissiveIntensity={1.25}
          metalness={0.9}
          roughness={0.18}
        />
      </mesh>
      <mesh scale={1.38}>
        <octahedronGeometry args={[0.58, 0]} />
        <meshBasicMaterial color="#ff4d3d" wireframe transparent opacity={0.42} />
      </mesh>

      {/* Hexagonal Crimson Orbital Rings */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.8, 0.012, 6, 6]} />
        <meshBasicMaterial color="#ff2432" transparent opacity={0.48} />
      </mesh>
      <mesh rotation={[Math.PI / 2.15, 0.25, 0]}>
        <torusGeometry args={[3.7, 0.01, 6, 6]} />
        <meshBasicMaterial color="#f87171" transparent opacity={0.28} />
      </mesh>

      {/* Neural Connection Beams */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linePositions.length / 3}
            array={linePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#ff2432" transparent opacity={0.34} />
      </lineSegments>

      {/* Floating Skill Nodes */}
      {nodes.map((node) => {
        const isHighlighted =
          activeCategoryId === 'all' || activeCategoryId === node.categoryId
        const isSelected = selectedSkill?.id === node.id

        return (
          <group key={node.id} position={node.position}>
            <mesh
              onClick={(e) => {
                e.stopPropagation()
                onSelectSkill(node)
              }}
              onPointerOver={() => {
                document.body.style.cursor = 'pointer'
              }}
              onPointerOut={() => {
                document.body.style.cursor = 'auto'
              }}
              scale={isSelected ? 1.55 : isHighlighted ? 1.08 : 0.7}
            >
              <octahedronGeometry args={[0.14, 0]} />
              <meshStandardMaterial
                color={isHighlighted ? node.accent : '#27272a'}
                emissive={isHighlighted ? node.accent : '#18181b'}
                emissiveIntensity={isSelected ? 2.2 : isHighlighted ? 1.2 : 0.2}
                metalness={0.6}
                roughness={0.2}
              />
            </mesh>

            {/* Sharp Editorial Holographic Tag */}
            <Html
              distanceFactor={9.5}
              position={[0, 0.27, 0]}
              center
              style={{
                pointerEvents: 'auto',
                transition: 'opacity 0.25s ease',
                opacity: isHighlighted ? 1 : 0.22,
              }}
            >
              <button
                type="button"
                onClick={() => onSelectSkill(node)}
                className={`whitespace-nowrap px-2.5 py-1 text-[10px] font-mono-tech uppercase tracking-[0.14em] border backdrop-blur-md transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#ff2432]/30 border-[#ff2432] text-white shadow-[0_0_18px_rgba(255,36,50,0.65)] scale-105'
                    : isHighlighted
                    ? 'bg-[#09080b]/88 border-white/20 text-[#f3f4f6] hover:border-[#ff2432] hover:bg-[#1a0a0d]/90'
                    : 'bg-[#060608]/65 border-white/10 text-[#6b7280]'
                }`}
              >
                {node.skill}
              </button>
            </Html>
          </group>
        )
      })}
    </group>
  )
}

export default function ArsenalScene3D({
  activeCategoryId,
  selectedSkill,
  onSelectSkill,
}) {
  return (
    <div className="relative h-[460px] lg:h-[540px] w-full overflow-hidden border border-white/15 bg-[#060508]/95 holo-scanlines hex-grid-bg">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 2.2, 7.6], fov: 46 }}
        gl={{ antialias: true, alpha: true }}
      >
        <fog attach="fog" args={['#060508', 7.5, 18]} />
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={2.4} color="#ff2432" />
        <pointLight position={[-5, -3, -4]} intensity={1.8} color="#dc2626" />

        <Constellation
          activeCategoryId={activeCategoryId}
          selectedSkill={selectedSkill}
          onSelectSkill={onSelectSkill}
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={false}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={(Math.PI * 3) / 4}
          rotateSpeed={0.55}
        />
      </Canvas>

      {/* Editorial Corner Telemetry */}
      <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 bg-[#070609]/90 px-3 py-1.5 border border-[#ff2432]/40 text-[10px] font-mono-tech uppercase tracking-[0.22em] text-[#ff8b8b]">
        <span className="h-1.5 w-1.5 bg-[#ff2432] animate-pulse" />
        3D Hex Matrix · Drag to Orbit · Select Node
      </div>
    </div>
  )
}
