import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'

export default function NebulaDust() {
  const ref = useRef()

  const positions = useMemo(() => {
    const count = 1200
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 160
      arr[i * 3 + 1] = (Math.random() - 0.5) * 80
      arr[i * 3 + 2] = -40 - Math.random() * 80
    }
    return arr
  }, [])

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.elapsedTime * 0.003
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.35} color="#ec4899" transparent opacity={0.08} sizeAttenuation depthWrite={false} />
    </points>
  )
}
