import { useRef } from 'react'
import { useFrame, useLoader } from '@react-three/fiber'
import { Sphere } from '@react-three/drei'
import * as THREE from 'three'

export default function CosmicPlanet({ mouse }) {
  const group = useRef()
  const meshRef = useRef()

  // Load real Mars texture from public folder
  const marsTexture = useLoader(THREE.TextureLoader, '/mars-texture.jpg')

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (group.current) {
      group.current.position.x = 14 + mouse.current.x * 1.5
      group.current.position.y = 6 + mouse.current.y * 0.8
    }
    // Slow axial rotation like a real planet
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.06
    }
  })

  return (
    <group ref={group} position={[14, 6, -35]}>
      {/* Mars sphere with real texture */}
      <Sphere ref={meshRef} args={[3.2, 64, 64]}>
        <meshStandardMaterial
          map={marsTexture}
          roughness={0.85}
          metalness={0.0}
        />
      </Sphere>

      {/* Thin atmospheric glow ring around Mars */}
      <mesh>
        <sphereGeometry args={[3.35, 64, 64]} />
        <meshBasicMaterial
          color="#ff6633"
          transparent
          opacity={0.06}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Soft warm point light simulating sun illumination */}
      <pointLight intensity={1.2} color="#ffaa66" distance={25} />

      {/* Ambient fill so dark side isn't pure black */}
      <ambientLight intensity={0.12} />
    </group>
  )
}
