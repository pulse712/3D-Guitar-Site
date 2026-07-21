import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const MAX = 12

export default function ShootingStars() {
  const ref = useRef()
  const data = useMemo(
    () =>
      Array.from({ length: MAX }, () => ({
        active: false,
        life: 0,
        speed: 0,
        origin: new THREE.Vector3(),
        direction: new THREE.Vector3(),
      })),
    [],
  )

  const geometry = useMemo(() => {
    const positions = new Float32Array(MAX * 6)
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geo
  }, [])

  useFrame((_, delta) => {
    if (!ref.current) return
    const positions = ref.current.geometry.attributes.position.array

    for (let i = 0; i < MAX; i++) {
      const star = data[i]

      if (!star.active && Math.random() < 0.025) {
        star.active = true
        star.life = 1
        star.speed = 35 + Math.random() * 45
        star.origin.set(
          (Math.random() - 0.5) * 80,
          20 + Math.random() * 40,
          -20 - Math.random() * 60,
        )
        star.direction.set(-0.6 - Math.random() * 0.3, -0.4 - Math.random() * 0.2, 0.1).normalize()
      }

      const base = i * 6
      if (star.active) {
        star.life -= delta * 0.9
        if (star.life <= 0) {
          star.active = false
          positions[base] = positions[base + 1] = positions[base + 2] = 0
          positions[base + 3] = positions[base + 4] = positions[base + 5] = 0
        } else {
          const head = star.origin.clone().addScaledVector(star.direction, star.speed * (1 - star.life))
          const tail = star.origin.clone().addScaledVector(star.direction, star.speed * (1 - star.life) - 8)
          positions[base] = tail.x
          positions[base + 1] = tail.y
          positions[base + 2] = tail.z
          positions[base + 3] = head.x
          positions[base + 4] = head.y
          positions[base + 5] = head.z
        }
      }
    }

    ref.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <lineSegments ref={ref} geometry={geometry}>
      <lineBasicMaterial color="#dff6ff" transparent opacity={0.85} blending={THREE.AdditiveBlending} />
    </lineSegments>
  )
}
