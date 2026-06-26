import { useRef, useMemo, useState, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Text, Line, Environment } from '@react-three/drei'
import { useVisualizer } from '../context/VisualizerContext'
import * as THREE from 'three'

function AnimatedLine({ points, color, lineWidth = 2 }) {
  const ref = useRef()
  const [progress, setProgress] = useState(0)

  useFrame((_, delta) => {
    if (progress < 1) setProgress(Math.min(1, progress + delta * 2.5))
  })

  const visiblePoints = useMemo(() => {
    const count = Math.max(2, Math.floor(points.length * progress))
    return points.slice(0, count)
  }, [points, progress])

  if (visiblePoints.length < 2) return null
  return <Line points={visiblePoints} color={color} lineWidth={lineWidth} />
}

function CoordinateSystem() {
  const axisLen = 10
  const ticks = []
  for (let i = -axisLen; i <= axisLen; i += 1) {
    if (i !== 0) ticks.push(i)
  }

  return (
    <group>
      <gridHelper args={[20, 20, '#1e3a5f', '#0f1d30']} position={[0, 0, 0]} />

      {/* X axis - Red */}
      <Line points={[[-axisLen, 0, 0], [axisLen, 0, 0]]} color="#ef4444" lineWidth={2.5} />
      <mesh position={[axisLen + 0.3, 0, 0]}>
        <coneGeometry args={[0.12, 0.35, 8]} />
        <meshBasicMaterial color="#ef4444" />
      </mesh>
      <Text position={[axisLen + 0.6, 0.3, 0]} fontSize={0.45} color="#ef4444" fontWeight="bold"
        outlineWidth={0.03} outlineColor="#000">X</Text>

      {/* Y axis - Green */}
      <Line points={[[0, -0.1, 0], [0, axisLen, 0]]} color="#22c55e" lineWidth={2.5} />
      <mesh position={[0, axisLen + 0.3, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.12, 0.35, 8]} />
        <meshBasicMaterial color="#22c55e" />
      </mesh>
      <Text position={[0.3, axisLen + 0.5, 0]} fontSize={0.45} color="#22c55e" fontWeight="bold"
        outlineWidth={0.03} outlineColor="#000">Y</Text>

      {/* Z axis - Blue */}
      <Line points={[[0, 0, -axisLen], [0, 0, axisLen]]} color="#3b82f6" lineWidth={2.5} />
      <mesh position={[0, 0, axisLen + 0.3]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.12, 0.35, 8]} />
        <meshBasicMaterial color="#3b82f6" />
      </mesh>
      <Text position={[0.3, 0.3, axisLen + 0.5]} fontSize={0.45} color="#3b82f6" fontWeight="bold"
        outlineWidth={0.03} outlineColor="#000">Z</Text>

      {/* Tick marks on X */}
      {ticks.filter(t => Math.abs(t) <= axisLen).map((t) => (
        <group key={`x-${t}`}>
          <Line points={[[t, -0.12, 0], [t, 0.12, 0]]} color="#ef4444" lineWidth={1} />
          <Text position={[t, -0.4, 0]} fontSize={0.2} color="#f87171" anchorX="center"
            outlineWidth={0.01} outlineColor="#000">{t}</Text>
        </group>
      ))}

      {/* Tick marks on Y */}
      {ticks.filter(t => t > 0 && t <= axisLen).map((t) => (
        <group key={`y-${t}`}>
          <Line points={[[-0.12, t, 0], [0.12, t, 0]]} color="#22c55e" lineWidth={1} />
          <Text position={[-0.45, t, 0]} fontSize={0.2} color="#4ade80" anchorX="center"
            outlineWidth={0.01} outlineColor="#000">{t}</Text>
        </group>
      ))}

      {/* Tick marks on Z */}
      {ticks.filter(t => Math.abs(t) <= axisLen).map((t) => (
        <group key={`z-${t}`}>
          <Line points={[[0, 0, t - 0.12], [0, 0, t + 0.12]]} color="#3b82f6" lineWidth={1} />
          <Text position={[0, -0.4, t]} fontSize={0.2} color="#60a5fa" anchorX="center"
            outlineWidth={0.01} outlineColor="#000">{t}</Text>
        </group>
      ))}

      {/* Origin */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <Text position={[-0.4, -0.4, -0.4]} fontSize={0.28} color="#94a3b8" fontWeight="bold"
        outlineWidth={0.02} outlineColor="#000">O(0,0,0)</Text>

      {/* XZ plane */}
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshBasicMaterial color="#1e293b" transparent opacity={0.25} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

function PlotPoint({ point, isSelected, onClick }) {
  const meshRef = useRef()
  const glowRef = useRef()
  const [scale, setScale] = useState(0)

  useFrame((_, delta) => {
    if (scale < 1) setScale(Math.min(1, scale + delta * 3))
    if (meshRef.current) meshRef.current.rotation.y += 0.015
    if (glowRef.current) {
      const pulse = Math.sin(Date.now() * 0.003) * 0.05 + 1
      glowRef.current.scale.setScalar(isSelected ? pulse * 1.2 : 1)
    }
  })

  const { x, y, z, letter, color } = point
  const dist = Math.sqrt(x * x + y * y + z * z)

  return (
    <group scale={scale}>
      {/* Main point sphere */}
      <mesh ref={meshRef} position={[x, y, z]} onClick={onClick}>
        <sphereGeometry args={[0.16, 32, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isSelected ? 0.8 : 0.5}
        />
      </mesh>

      {/* Glow ring */}
      <mesh ref={glowRef} position={[x, y, z]}>
        <sphereGeometry args={[0.26, 16, 16]} />
        <meshBasicMaterial color={color} transparent opacity={isSelected ? 0.2 : 0.12} />
      </mesh>

      {/* Outer glow */}
      <mesh position={[x, y, z]}>
        <sphereGeometry args={[0.35, 8, 8]} />
        <meshBasicMaterial color={color} transparent opacity={0.05} />
      </mesh>

      {/* Label */}
      <Text
        position={[x + 0.4, y + 0.5, z]}
        fontSize={0.35}
        color={color}
        fontWeight="bold"
        outlineWidth={0.025}
        outlineColor="#000000"
        anchorX="left"
      >
        {`${letter}(${x}, ${y}, ${z})`}
      </Text>

      {/* Projection lines - always shown for clarity */}
      {/* To XY plane */}
      <AnimatedLine points={[[x, y, z], [x, y, 0]]} color="#ef4444" lineWidth={1} />
      <AnimatedLine points={[[x, y, 0], [x, 0, 0]]} color="#ef4444" lineWidth={0.7} />
      <AnimatedLine points={[[x, y, 0], [0, y, 0]]} color="#ef4444" lineWidth={0.7} />

      {/* To YZ plane */}
      <AnimatedLine points={[[x, y, z], [0, y, z]]} color="#22c55e" lineWidth={1} />
      <AnimatedLine points={[[0, y, z], [0, y, 0]]} color="#22c55e" lineWidth={0.7} />
      <AnimatedLine points={[[0, y, z], [0, 0, z]]} color="#22c55e" lineWidth={0.7} />

      {/* To XZ plane */}
      <AnimatedLine points={[[x, y, z], [x, 0, z]]} color="#3b82f6" lineWidth={1} />
      <AnimatedLine points={[[x, 0, z], [x, 0, 0]]} color="#3b82f6" lineWidth={0.7} />
      <AnimatedLine points={[[x, 0, z], [0, 0, z]]} color="#3b82f6" lineWidth={0.7} />

      {/* Projection dots on planes */}
      <mesh position={[x, y, 0]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshBasicMaterial color="#ef4444" transparent opacity={0.6} />
      </mesh>
      <mesh position={[0, y, z]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshBasicMaterial color="#22c55e" transparent opacity={0.6} />
      </mesh>
      <mesh position={[x, 0, z]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.6} />
      </mesh>

      {/* Distance line from origin */}
      {isSelected && (
        <>
          <AnimatedLine points={[[0, 0, 0], [x, y, z]]} color="#facc15" lineWidth={2} />
          <Text
            position={[x / 2, y / 2 + 0.3, z / 2]}
            fontSize={0.22}
            color="#facc15"
            outlineWidth={0.015}
            outlineColor="#000"
          >
            {`d = ${dist.toFixed(2)}`}
          </Text>
        </>
      )}
    </group>
  )
}

function Cone({ params }) {
  const ref = useRef()
  useFrame(() => { if (ref.current) ref.current.rotation.y += 0.005 })
  return (
    <group>
      <mesh ref={ref} position={[0, (params.height || 4) / 2, 0]}>
        <coneGeometry args={[params.radius || 2, params.height || 4, 64]} />
        <meshStandardMaterial color="#6366f1" transparent opacity={0.7} side={THREE.DoubleSide} />
      </mesh>
      <Text position={[0, (params.height || 4) + 0.5, 0]} fontSize={0.3} color="#818cf8"
        outlineWidth={0.02} outlineColor="#000">{`r=${params.radius}, h=${params.height}`}</Text>
    </group>
  )
}

function SphereShape({ params }) {
  const ref = useRef()
  useFrame(() => { if (ref.current) { ref.current.rotation.y += 0.003; ref.current.rotation.x += 0.001 } })
  return (
    <group>
      <mesh ref={ref}>
        <sphereGeometry args={[params.radius || 3, 64, 64]} />
        <meshStandardMaterial color="#8b5cf6" transparent opacity={0.65} />
      </mesh>
      <Text position={[0, (params.radius || 3) + 0.5, 0]} fontSize={0.3} color="#a78bfa"
        outlineWidth={0.02} outlineColor="#000">{`r = ${params.radius}`}</Text>
    </group>
  )
}

function CylinderShape({ params }) {
  const ref = useRef()
  useFrame(() => { if (ref.current) ref.current.rotation.y += 0.004 })
  return (
    <group>
      <mesh ref={ref} position={[0, (params.height || 5) / 2, 0]}>
        <cylinderGeometry args={[params.radius || 2, params.radius || 2, params.height || 5, 64]} />
        <meshStandardMaterial color="#06b6d4" transparent opacity={0.7} side={THREE.DoubleSide} />
      </mesh>
      <Text position={[0, (params.height || 5) + 0.5, 0]} fontSize={0.3} color="#22d3ee"
        outlineWidth={0.02} outlineColor="#000">{`r=${params.radius}, h=${params.height}`}</Text>
    </group>
  )
}

function CubeShape({ params }) {
  const ref = useRef()
  const s = (params.size || 3) / 2
  useFrame(() => { if (ref.current) { ref.current.rotation.y += 0.005; ref.current.rotation.x += 0.002 } })

  const vertices = useMemo(() => [
    [-s, -s, -s], [s, -s, -s], [s, s, -s], [-s, s, -s],
    [-s, -s, s], [s, -s, s], [s, s, s], [-s, s, s],
  ], [s])

  const edges = useMemo(() => [
    [0,1],[1,2],[2,3],[3,0],
    [4,5],[5,6],[6,7],[7,4],
    [0,4],[1,5],[2,6],[3,7],
  ], [])

  const labels = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']

  return (
    <group ref={ref}>
      <mesh>
        <boxGeometry args={[params.size || 3, params.size || 3, params.size || 3]} />
        <meshStandardMaterial color="#f59e0b" transparent opacity={0.15} side={THREE.DoubleSide} />
      </mesh>

      <mesh>
        <boxGeometry args={[params.size || 3, params.size || 3, params.size || 3]} />
        <meshBasicMaterial wireframe color="#f59e0b" transparent opacity={0.6} />
      </mesh>

      {edges.map(([a, b], i) => (
        <Line key={`e${i}`} points={[vertices[a], vertices[b]]} color="#fbbf24" lineWidth={2} />
      ))}

      {vertices.map((v, i) => (
        <group key={`v${i}`}>
          <mesh position={v}>
            <sphereGeometry args={[0.08, 12, 12]} />
            <meshBasicMaterial color="#fbbf24" />
          </mesh>
          <Text position={[v[0] + (v[0] > 0 ? 0.3 : -0.3), v[1] + (v[1] > 0 ? 0.3 : -0.3), v[2] + (v[2] > 0 ? 0.3 : -0.3)]}
            fontSize={0.25} color="#fde68a" fontWeight="bold" outlineWidth={0.02} outlineColor="#000">
            {labels[i]}
          </Text>
        </group>
      ))}

      <Text position={[0, s + 0.6, 0]} fontSize={0.3} color="#fbbf24"
        outlineWidth={0.02} outlineColor="#000">{`a = ${params.size || 3}`}</Text>
    </group>
  )
}

function TorusShape({ params }) {
  const ref = useRef()
  useFrame(() => { if (ref.current) { ref.current.rotation.y += 0.003; ref.current.rotation.x += 0.002 } })
  return (
    <group>
      <mesh ref={ref}>
        <torusGeometry args={[params.majorRadius || 3, params.minorRadius || 1, 32, 64]} />
        <meshStandardMaterial color="#ec4899" transparent opacity={0.7} />
      </mesh>
      <Text position={[0, (params.majorRadius || 3) + 1, 0]} fontSize={0.3} color="#f472b6"
        outlineWidth={0.02} outlineColor="#000">{`R=${params.majorRadius}, r=${params.minorRadius}`}</Text>
    </group>
  )
}

function PyramidShape({ params }) {
  const ref = useRef()
  useFrame(() => { if (ref.current) ref.current.rotation.y += 0.004 })
  return (
    <group>
      <mesh ref={ref} position={[0, (params.height || 5) / 2, 0]}>
        <coneGeometry args={[(params.baseSize || 4) * 0.707, params.height || 5, 4]} />
        <meshStandardMaterial color="#10b981" transparent opacity={0.7} side={THREE.DoubleSide} />
      </mesh>
      <Text position={[0, (params.height || 5) + 0.5, 0]} fontSize={0.3} color="#34d399"
        outlineWidth={0.02} outlineColor="#000">{`base=${params.baseSize}, h=${params.height}`}</Text>
    </group>
  )
}

function PlaneShape({ params }) {
  const ref = useRef()
  const { a = 1, b = 1, c = 1, d = 5 } = params
  useFrame(() => { if (ref.current) ref.current.rotation.y += 0.002 })
  const normal = new THREE.Vector3(a, b, c).normalize()
  const quaternion = new THREE.Quaternion()
  quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal)
  return (
    <mesh ref={ref} quaternion={quaternion} position={[0, d / Math.sqrt(a*a + b*b + c*c), 0]}>
      <planeGeometry args={[12, 12]} />
      <meshStandardMaterial color="#f97316" transparent opacity={0.35} side={THREE.DoubleSide} />
    </mesh>
  )
}

function Graph2D({ params }) {
  const { expr, range = 5, m = 1, b = 0, a = 3, b: semiB, r = 5 } = params
  const [progress, setProgress] = useState(0)
  useFrame((_, delta) => { if (progress < 1) setProgress(Math.min(1, progress + delta * 1.8)) })

  const curvePoints = useMemo(() => {
    const pts = []
    const steps = 200
    const r = range

    if (expr === 'circle') {
      const radius = r || 5
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * Math.PI * 2
        pts.push([Math.cos(t) * radius, 0, Math.sin(t) * radius])
      }
    } else if (expr === 'ellipse') {
      const ea = a || 3, eb = semiB || 2
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * Math.PI * 2
        pts.push([Math.cos(t) * ea, 0, Math.sin(t) * eb])
      }
    } else {
      for (let i = 0; i <= steps; i++) {
        const t = -r + (2 * r * i) / steps
        let y = 0
        if (expr === 'x2') y = t * t
        else if (expr === '-x2+4') y = -(t * t) + 4
        else if (expr === 'x3') y = t * t * t
        else if (expr === '1/x') { if (Math.abs(t) < 0.15) continue; y = 1 / t }
        else if (expr === 'linear') y = m * t + b
        if (Math.abs(y) > 10) continue
        pts.push([t, y, 0])
      }
    }
    return pts
  }, [expr, range, m, b, a, semiB, r])

  const visibleCount = Math.max(2, Math.floor(curvePoints.length * progress))
  const visiblePoints = curvePoints.slice(0, visibleCount)

  const color = expr === 'circle' || expr === 'ellipse' ? '#f97316' : '#3b82f6'

  return (
    <group>
      <Line points={visiblePoints} color={color} lineWidth={2.5} />
      {progress > 0.95 && visiblePoints.length > 0 && (
        <>
          {visiblePoints.filter((_, i) => i % 30 === 0).map((p, i) => (
            <mesh key={i} position={p}>
              <sphereGeometry args={[0.06, 8, 8]} />
              <meshBasicMaterial color={color} />
            </mesh>
          ))}
        </>
      )}
    </group>
  )
}

function SurfacePlot({ params }) {
  const meshRef = useRef()
  const { fn, range = 3 } = params
  useFrame(() => { if (meshRef.current) meshRef.current.rotation.y += 0.003 })

  const geometry = useMemo(() => {
    const res = 60
    const geo = new THREE.BufferGeometry()
    const vertices = []
    const colors = []
    const indices = []
    const normals = []

    for (let i = 0; i <= res; i++) {
      for (let j = 0; j <= res; j++) {
        const x = -range + (2 * range * i) / res
        const z = -range + (2 * range * j) / res
        let y = 0

        if (fn === 'paraboloid') y = x * x + z * z
        else if (fn === 'saddle') y = x * x - z * z
        else if (fn === 'sinxy') y = Math.sin(x * z)
        else if (fn === 'cone') y = Math.sqrt(x * x + z * z)

        y = Math.max(-5, Math.min(5, y))
        vertices.push(x, y, z)

        const t = (y + 5) / 10
        if (fn === 'paraboloid') {
          colors.push(0.3 + t * 0.5, 0.2 + t * 0.3, 0.8 - t * 0.3)
        } else if (fn === 'saddle') {
          colors.push(0.8, 0.3 + t * 0.4, 0.5 - t * 0.2)
        } else if (fn === 'sinxy') {
          colors.push(0.1 + t * 0.3, 0.6 + t * 0.3, 0.8)
        } else {
          colors.push(0.9, 0.6 - t * 0.3, 0.1)
        }

        normals.push(0, 1, 0)
      }
    }

    for (let i = 0; i < res; i++) {
      for (let j = 0; j < res; j++) {
        const a = i * (res + 1) + j
        const b = a + 1
        const c = (i + 1) * (res + 1) + j
        const d = c + 1
        indices.push(a, c, b, b, c, d)
      }
    }

    geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3))
    geo.setIndex(indices)
    geo.computeVertexNormals()
    return geo
  }, [fn, range])

  return (
    <group ref={meshRef}>
      <mesh geometry={geometry}>
        <meshStandardMaterial vertexColors transparent opacity={0.8} side={THREE.DoubleSide} />
      </mesh>
      <mesh geometry={geometry}>
        <meshBasicMaterial wireframe transparent opacity={0.15} color="#ffffff" />
      </mesh>
    </group>
  )
}

function AnimatedVector({ x, y, z }) {
  const [progress, setProgress] = useState(0)
  useFrame((_, delta) => {
    if (progress < 1) setProgress(Math.min(1, progress + delta * 1.5))
  })

  const currentEnd = [x * progress, y * progress, z * progress]
  const mag = Math.sqrt(x * x + y * y + z * z)

  return (
    <group>
      <AnimatedLine points={[[0, 0, 0], currentEnd]} color="#22d3ee" lineWidth={3} />
      {progress > 0.95 && (
        <mesh position={[x, y, z]} quaternion={new THREE.Quaternion().setFromUnitVectors(
          new THREE.Vector3(0, 1, 0), new THREE.Vector3(x, y, z).normalize()
        )}>
          <coneGeometry args={[0.1, 0.3, 8]} />
          <meshBasicMaterial color="#22d3ee" />
        </mesh>
      )}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh position={[x * progress, y * progress, z * progress]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshBasicMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.5} />
      </mesh>
      <Text position={[x / 2 + 0.3, y / 2 + 0.5, z / 2]} fontSize={0.3} color="#22d3ee"
        fontWeight="bold" outlineWidth={0.02} outlineColor="#000">{`v = (${x}, ${y}, ${z})`}</Text>
      {progress > 0.95 && (
        <Text position={[x + 0.4, y, z]} fontSize={0.22} color="#67e8f9"
          outlineWidth={0.01} outlineColor="#000">{`|v| = ${mag.toFixed(2)}`}</Text>
      )}
      {progress > 0.95 && (
        <>
          <AnimatedLine points={[[0, 0, 0], [x, 0, 0], [x, y, 0], [x, y, z]]} color="#22d3ee" lineWidth={0.8} />
        </>
      )}
    </group>
  )
}

function CameraController({ viewPreset }) {
  const { camera } = useThree()
  useEffect(() => {
    const presets = {
      top: { pos: [0, 18, 0.01], target: [0, 0, 0] },
      front: { pos: [0, 2, 18], target: [0, 0, 0] },
      side: { pos: [18, 2, 0], target: [0, 0, 0] },
      iso: { pos: [10, 8, 10], target: [0, 0, 0] },
    }
    if (presets[viewPreset]) {
      const { pos, target } = presets[viewPreset]
      camera.position.set(...pos)
      camera.lookAt(...target)
      camera.updateProjectionMatrix()
    }
  }, [viewPreset, camera])
  return null
}

function UserLine({ line }) {
  const points = useMemo(() => [
    [line.p1.x, line.p1.y, line.p1.z],
    [line.p2.x, line.p2.y, line.p2.z],
  ], [line])

  const midX = (line.p1.x + line.p2.x) / 2
  const midY = (line.p1.y + line.p2.y) / 2
  const midZ = (line.p1.z + line.p2.z) / 2

  return (
    <group>
      <Line points={points} color={line.color} lineWidth={2.5} />
      <Text position={[midX, midY + 0.3, midZ]} fontSize={0.22} color={line.color}
        outlineWidth={0.015} outlineColor="#000" fontWeight="bold">
        {`d=${line.dist}`}
      </Text>
      <mesh position={[line.p2.x, line.p2.y, line.p2.z]}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshBasicMaterial color={line.color} />
      </mesh>
    </group>
  )
}

function UserVector({ vec }) {
  const [progress, setProgress] = useState(0)
  useFrame((_, delta) => { if (progress < 1) setProgress(Math.min(1, progress + delta * 2)) })

  const end = [vec.to.x * progress, vec.to.y * progress, vec.to.z * progress]
  const mag = Math.sqrt(vec.to.x ** 2 + vec.to.y ** 2 + vec.to.z ** 2)

  return (
    <group>
      <Line points={[[0, 0, 0], end]} color={vec.color} lineWidth={3} />
      {progress > 0.95 && (
        <mesh position={[vec.to.x, vec.to.y, vec.to.z]}
          quaternion={new THREE.Quaternion().setFromUnitVectors(
            new THREE.Vector3(0, 1, 0), new THREE.Vector3(vec.to.x, vec.to.y, vec.to.z).normalize()
          )}>
          <coneGeometry args={[0.08, 0.25, 8]} />
          <meshBasicMaterial color={vec.color} />
        </mesh>
      )}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh position={end}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshBasicMaterial color={vec.color} emissive={vec.color} emissiveIntensity={0.4} />
      </mesh>
      {progress > 0.95 && (
        <Text position={[vec.to.x / 2 + 0.3, vec.to.y / 2 + 0.4, vec.to.z / 2]} fontSize={0.25} color={vec.color}
          fontWeight="bold" outlineWidth={0.02} outlineColor="#000">
          {`|v|=${vec.magnitude}`}
        </Text>
      )}
    </group>
  )
}

function UserPlane({ plane }) {
  const ref = useRef()
  useFrame(() => { if (ref.current) ref.current.rotation.y += 0.001 })

  const { x: nx, y: ny, z: nz } = plane.normal
  const normal = new THREE.Vector3(nx, ny, nz).normalize()
  const quaternion = new THREE.Quaternion()
  quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal)
  const d = nx * plane.points[0].x + ny * plane.points[0].y + nz * plane.points[0].z
  const dist = d / Math.sqrt(nx * nx + ny * ny + nz * nz)

  return (
    <group>
      <mesh ref={ref} quaternion={quaternion} position={[0, dist, 0]}>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color={plane.color} transparent opacity={0.25} side={THREE.DoubleSide} />
      </mesh>
      {plane.points.map((p, i) => (
        <group key={i}>
          <mesh position={[p.x, p.y, p.z]}>
            <sphereGeometry args={[0.08, 8, 8]} />
            <meshBasicMaterial color={plane.color} />
          </mesh>
          <Text position={[p.x + 0.2, p.y + 0.3, p.z]} fontSize={0.2} color={plane.color}
            outlineWidth={0.01} outlineColor="#000">{p.letter}</Text>
        </group>
      ))}
      <Text position={[0, dist + 0.5, 0]} fontSize={0.18} color={plane.color}
        outlineWidth={0.01} outlineColor="#000" fontWeight="bold">
        {plane.equation}
      </Text>
    </group>
  )
}

function Scene() {
  const { visualization, viewPreset, points, selectedPointId, selectPoint, lines, vectors, planes } = useVisualizer()

  const renderShape = () => {
    if (!visualization) return null
    switch (visualization.shape) {
      case 'cone': return <Cone params={visualization.params} />
      case 'sphere': return <SphereShape params={visualization.params} />
      case 'cylinder': return <CylinderShape params={visualization.params} />
      case 'cube': return <CubeShape params={visualization.params} />
      case 'torus': return <TorusShape params={visualization.params} />
      case 'pyramid': return <PyramidShape params={visualization.params} />
      case 'plane': return <PlaneShape params={visualization.params} />
      case 'point': return null
      case 'vector': return <AnimatedVector x={visualization.params.x} y={visualization.params.y} z={visualization.params.z} />
      case 'trig': return <Graph2D params={visualization.params} />
      case 'graph2d': return <Graph2D params={visualization.params} />
      case 'surface': return <SurfacePlot params={visualization.params} />
      default: return <SphereShape params={visualization.params} />
    }
  }

  return (
    <>
      <CoordinateSystem />
      {renderShape()}
      {lines.map((line) => (
        <UserLine key={line.id} line={line} />
      ))}
      {vectors.map((vec) => (
        <UserVector key={vec.id} vec={vec} />
      ))}
      {planes.map((pl) => (
        <UserPlane key={pl.id} plane={pl} />
      ))}
      {points.map((point) => (
        <PlotPoint
          key={point.id}
          point={point}
          isSelected={selectedPointId === point.id}
          onClick={() => selectPoint(point.id)}
        />
      ))}
      <CameraController viewPreset={viewPreset} />
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} />
      <pointLight position={[0, 15, 0]} intensity={0.3} />
    </>
  )
}

export default function VisualizationCanvas() {
  const { visualization, isProcessing, viewPreset, setViewPreset, points, lines, vectors, planes } = useVisualizer()

  const views = [
    { id: 'iso', label: 'ISO', full: 'Isometric' },
    { id: 'top', label: 'TOP', full: 'Top' },
    { id: 'front', label: 'FRONT', full: 'Front' },
    { id: 'side', label: 'SIDE', full: 'Side' },
  ]

  const objectCount = points.length + lines.length + vectors.length + planes.length + (visualization ? 1 : 0)

  return (
    <div className="relative w-full h-[550px] bg-[#080c14] rounded-lg overflow-hidden border border-[#1a2536]">
      {/* Top toolbar */}
      <div className="absolute top-0 left-0 right-0 z-10 h-[32px] bg-[#0a0f1a]/90 backdrop-blur-md border-b border-[#1a2536] flex items-center px-3 gap-1">
        {/* View controls */}
        <div className="flex gap-0.5">
          {views.map((v) => (
            <button key={v.id} onClick={() => setViewPreset(v.id)} title={v.full}
              className={`px-2 py-1 rounded text-[9px] font-bold tracking-wider transition-all ${
                viewPreset === v.id
                  ? 'bg-[#1d4ed8] text-white'
                  : 'text-[#64748b] hover:text-[#c8d1dc] hover:bg-[#1a2536]'
              }`}>
              {v.label}
            </button>
          ))}
        </div>

        <div className="w-px h-4 bg-[#1a2536] mx-2" />

        {/* Object info */}
        <div className="flex items-center gap-3 text-[9px] text-[#475569] font-mono">
          {points.length > 0 && <span><span className="text-[#facc15]">●</span> {points.length} pts</span>}
          {lines.length > 0 && <span><span className="text-[#f97316]">●</span> {lines.length} lines</span>}
          {vectors.length > 0 && <span><span className="text-[#22d3ee]">●</span> {vectors.length} vecs</span>}
          {planes.length > 0 && <span><span className="text-[#8b5cf6]">●</span> {planes.length} planes</span>}
          {visualization && <span><span className="text-[#3b82f6]">●</span> {visualization.title}</span>}
        </div>

        {/* Status */}
        <div className="ml-auto flex items-center gap-2">
          {isProcessing && (
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-[#f59e0b] animate-pulse" />
              <span className="text-[9px] text-[#f59e0b] font-medium">PROCESSING</span>
            </div>
          )}
          {!isProcessing && (
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
              <span className="text-[9px] text-[#22c55e]">READY</span>
            </div>
          )}
        </div>
      </div>

      {/* Loading overlay */}
      {isProcessing && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#080c14]/80 backdrop-blur-sm">
          <div className="text-center">
            <div className="w-10 h-10 border-2 border-[#3b82f6] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-[11px] text-[#60a5fa] font-medium tracking-wide">GENERATING...</p>
          </div>
        </div>
      )}

      {/* Title */}
      {visualization && (
        <div className="absolute top-[40px] left-3 z-10">
          <div className="bg-[#0a0f1a]/90 backdrop-blur-md border border-[#1a2536] rounded px-2.5 py-1">
            <h3 className="text-[11px] font-semibold text-[#e2e8f0]">{visualization.title}</h3>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="absolute bottom-[28px] left-3 z-10">
        <div className="bg-[#0a0f1a]/90 backdrop-blur-md border border-[#1a2536] rounded px-2 py-1.5 space-y-0.5">
          <LegendItem color="#ef4444" label="XY proj." />
          <LegendItem color="#22c55e" label="YZ proj." />
          <LegendItem color="#3b82f6" label="XZ proj." />
        </div>
      </div>

      {/* Bottom status bar */}
      <div className="absolute bottom-0 left-0 right-0 z-10 h-[24px] bg-[#0a0f1a]/90 backdrop-blur-md border-t border-[#1a2536] flex items-center px-3 text-[9px] text-[#475569] font-mono">
        <span>ORIGIN(0,0,0)</span>
        <span className="mx-2">|</span>
        <span>SCALE: 1:1</span>
        <span className="mx-2">|</span>
        <span>AXES: X(R) Y(G) Z(B)</span>
        <span className="ml-auto">ROTATE: DRAG | ZOOM: SCROLL | PAN: RIGHT-DRAG</span>
      </div>

      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [10, 8, 10], fov: 50 }}
        style={{ background: 'transparent' }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <Scene />
        <OrbitControls enablePan enableZoom enableRotate minDistance={3} maxDistance={40}
          enableDamping dampingFactor={0.05} />
      </Canvas>
    </div>
  )
}

function LegendItem({ color, label }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="w-2 h-0.5 rounded-full" style={{ background: color }} />
      <span className="text-[8px] text-[#64748b]">{label}</span>
    </div>
  )
}
