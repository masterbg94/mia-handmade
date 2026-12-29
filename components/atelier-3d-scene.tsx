"use client"

import { useMemo, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { ContactShadows, OrbitControls } from "@react-three/drei"
import * as THREE from "three"
import { atelierHotspots } from "@/lib/site"

type SceneProps = {
  active: string
  onSelect: (id: string) => void
}

function DressForm() {
  const geometry = useMemo(() => {
    const profile: [number, number][] = [
      [0.01, -1.35],
      [0.3, -1.32],
      [0.55, -1.18],
      [0.69, -0.92],
      [0.73, -0.62],
      [0.64, -0.3],
      [0.5, -0.05],
      [0.43, 0.18],
      [0.46, 0.42],
      [0.58, 0.68],
      [0.64, 0.86],
      [0.52, 1.03],
      [0.27, 1.16],
      [0.16, 1.28],
      [0.13, 1.4],
      [0.01, 1.43],
    ]
    const points = profile.map(([radius, y]) => new THREE.Vector2(radius, y))
    const geo = new THREE.LatheGeometry(points, 64)
    geo.computeVertexNormals()
    return geo
  }, [])

  return (
    <group position={[0, 0.12, 0]}>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshStandardMaterial color="#d8c5ae" roughness={0.74} metalness={0.02} />
      </mesh>
      <mesh position={[0, 0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.508, 0.008, 8, 64]} />
        <meshStandardMaterial color="#b58b58" roughness={0.3} metalness={0.8} />
      </mesh>
      <mesh position={[0, -1.72, 0]}>
        <cylinderGeometry args={[0.035, 0.045, 1.0, 24]} />
        <meshStandardMaterial color="#8c6a44" roughness={0.35} metalness={0.75} />
      </mesh>
      <mesh position={[0, -2.24, 0]}>
        <cylinderGeometry args={[0.5, 0.56, 0.07, 48]} />
        <meshStandardMaterial color="#2a211b" roughness={0.55} metalness={0.25} />
      </mesh>
    </group>
  )
}

function SilkDrape() {
  const meshRef = useRef<THREE.Mesh>(null)
  const data = useMemo(() => {
    const segU = 64
    const segV = 72
    const count = (segU + 1) * (segV + 1)
    const positions = new Float32Array(count * 3)
    const sinA = new Float32Array(count)
    const cosA = new Float32Array(count)
    const baseR = new Float32Array(count)
    const uArr = new Float32Array(count)
    const vArr = new Float32Array(count)
    let index = 0

    for (let iv = 0; iv <= segV; iv++) {
      const v = iv / segV
      for (let iu = 0; iu <= segU; iu++) {
        const u = iu / segU
        const angle = (u - 0.5) * Math.PI * 1.27
        const y = 1.02 - v * 2.18
        const fold =
          0.03 * Math.sin(u * Math.PI * 7 + v * 2.4) * (0.2 + 0.8 * v) +
          0.01 * Math.sin(u * Math.PI * 14 - v * 4.2) * v
        const radius = 0.31 + v * 0.52 + fold
        const hem = 0.025 * Math.sin(u * Math.PI * 2) * v * v
        positions[index * 3] = Math.sin(angle) * radius
        positions[index * 3 + 1] = y + hem
        positions[index * 3 + 2] = Math.cos(angle) * radius
        sinA[index] = Math.sin(angle)
        cosA[index] = Math.cos(angle)
        baseR[index] = radius
        uArr[index] = u
        vArr[index] = v
        index += 1
      }
    }

    const indices: number[] = []
    for (let iv = 0; iv < segV; iv++) {
      for (let iu = 0; iu < segU; iu++) {
        const a = iv * (segU + 1) + iu
        const b = a + 1
        const c = a + (segU + 1)
        const d = c + 1
        indices.push(a, c, b, b, c, d)
      }
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))
    geometry.setIndex(indices)
    geometry.computeVertexNormals()

    return { geometry, sinA, cosA, baseR, uArr, vArr, count }
  }, [])

  useFrame(({ clock }) => {
    const mesh = meshRef.current
    if (!mesh) return
    const t = clock.getElapsedTime()
    const attr = mesh.geometry.getAttribute("position") as THREE.BufferAttribute
    const arr = attr.array as Float32Array
    for (let i = 0; i < data.count; i++) {
      const wave =
        Math.sin(data.uArr[i] * 15 + data.vArr[i] * 7 + t * 1.05) *
        0.011 *
        (0.2 + data.vArr[i])
      const radius = data.baseR[i] + wave
      arr[i * 3] = data.sinA[i] * radius
      arr[i * 3 + 2] = data.cosA[i] * radius
    }
    attr.needsUpdate = true
  })

  return (
    <mesh ref={meshRef} geometry={data.geometry} castShadow>
      <meshPhysicalMaterial
        color="#7a2030"
        roughness={0.32}
        metalness={0.06}
        clearcoat={0.35}
        clearcoatRoughness={0.45}
        sheen={1}
        sheenColor="#e7b8a2"
        sheenRoughness={0.55}
        side={THREE.DoubleSide}
        transparent
        opacity={0.97}
      />
    </mesh>
  )
}

function MeasuringTape() {
  const geometry = useMemo(() => {
    const points: THREE.Vector3[] = []
    const steps = 120
    for (let i = 0; i <= steps; i++) {
      const t = i / steps
      const y = 0.96 - t * 2.0
      const radius = 0.31 + t * 0.52 + 0.04
      const angle = t * Math.PI * 2 * 1.55 + 0.55
      points.push(new THREE.Vector3(Math.sin(angle) * radius, y, Math.cos(angle) * radius))
    }
    const curve = new THREE.CatmullRomCurve3(points)
    return new THREE.TubeGeometry(curve, 220, 0.009, 6, false)
  }, [])

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial color="#b58b58" roughness={0.28} metalness={0.85} />
    </mesh>
  )
}

function HotspotMarker({
  item,
  active,
  onSelect,
}: {
  item: (typeof atelierHotspots)[number]
  active: string
  onSelect: (id: string) => void
}) {
  const isActive = item.id === active
  const [x, y, z] = item.position
  return (
    <group position={[x, y, z]}>
      <mesh
        onClick={(event) => {
          event.stopPropagation()
          onSelect(item.id)
        }}
        onPointerOver={(event) => {
          event.stopPropagation()
          document.body.style.cursor = "pointer"
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto"
        }}
      >
        <sphereGeometry args={[isActive ? 0.062 : 0.044, 24, 24]} />
        <meshStandardMaterial
          color={isActive ? "#b58b58" : "#f4ebe1"}
          emissive={isActive ? "#b58b58" : "#f4ebe1"}
          emissiveIntensity={isActive ? 0.7 : 0.35}
          roughness={0.3}
          metalness={0.2}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[isActive ? 0.1 : 0.075, isActive ? 0.115 : 0.082, 32]} />
        <meshBasicMaterial
          color="#f4ebe1"
          transparent
          opacity={isActive ? 0.85 : 0.4}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  )
}

export function AtelierScene({ active, onSelect }: SceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0.05, 6.4], fov: 36 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-label="Interaktivni 3D prikaz krojačke lutke sa svilom"
      role="img"
    >
      <ambientLight intensity={0.75} color="#f4ebe1" />
      <directionalLight position={[4.5, 6, 5]} intensity={2.6} color="#fff1df" />
      <directionalLight position={[-4, 2, -2]} intensity={1.4} color="#7a2030" />
      <spotLight position={[0, 4.5, 3]} angle={0.55} penumbra={0.8} intensity={26} color="#b58b58" />

      <group position={[0, -0.18, 0]}>
        <DressForm />
        <SilkDrape />
        <MeasuringTape />
        <ContactShadows position={[0, -2.29, 0]} opacity={0.55} scale={7} blur={2.4} far={4} color="#000000" />
      </group>

      {atelierHotspots.map((item) => (
        <HotspotMarker key={item.id} item={item} active={active} onSelect={onSelect} />
      ))}

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate
        autoRotateSpeed={0.65}
        minPolarAngle={Math.PI / 3.1}
        maxPolarAngle={Math.PI / 1.85}
        target={[0, -0.2, 0]}
      />
    </Canvas>
  )
}
