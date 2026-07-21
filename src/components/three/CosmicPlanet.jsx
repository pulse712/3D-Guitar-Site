import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sphere } from '@react-three/drei'

export default function CosmicPlanet({ mouse }) {
  const group = useRef()
  const ring = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (group.current) {
      group.current.rotation.y = t * 0.08
      group.current.position.x = 14 + mouse.current.x * 1.5
      group.current.position.y = 6 + mouse.current.y * 0.8
    }
    if (ring.current) {
      ring.current.rotation.z = t * 0.12
      ring.current.rotation.x = 1.2
    }
  })

  return (
    <group ref={group} position={[14, 6, -35]}>
      <Sphere args={[3.2, 64, 64]}>
        <meshStandardMaterial
          color="#1e4a8a"
          emissive="#2266cc"
          emissiveIntensity={0.35}
          roughness={0.65}
          metalness={0.2}
        />
      </Sphere>
      <mesh ref={ring} rotation={[1.2, 0, 0]}>
        <torusGeometry args={[5.2, 0.06, 8, 128]} />
        <meshBasicMaterial color="#7dd3fc" transparent opacity={0.45} />
      </mesh>
      <pointLight intensity={2.5} color="#60a5fa" distance={20} />
    </group>
  )
}
