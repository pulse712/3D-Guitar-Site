import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const COUNT = 8000

export default function StarParticles({ mouse }) {
  const ref = useRef()

  const [positions, sizes, phases] = useMemo(() => {
    const positions = new Float32Array(COUNT * 3)
    const sizes = new Float32Array(COUNT)
    const phases = new Float32Array(COUNT)

    for (let i = 0; i < COUNT; i++) {
      const radius = 40 + Math.random() * 120
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = radius * Math.cos(phi) - 30

      sizes[i] = Math.random() * 2.5 + 0.4
      phases[i] = Math.random() * Math.PI * 2
    }

    return [positions, sizes, phases]
  }, [])

  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime
    ref.current.rotation.y = t * 0.015 + mouse.current.x * 0.08
    ref.current.rotation.x = mouse.current.y * 0.04

    const mat = ref.current.material
    mat.uniforms.uTime.value = t
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={COUNT} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-aSize" count={COUNT} array={sizes} itemSize={1} />
        <bufferAttribute attach="attributes-aPhase" count={COUNT} array={phases} itemSize={1} />
      </bufferGeometry>
      <shaderMaterial
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        uniforms={{
          uTime: { value: 0 },
          uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
        }}
        vertexShader={`
          uniform float uTime;
          uniform float uPixelRatio;
          attribute float aSize;
          attribute float aPhase;
          varying float vAlpha;

          void main() {
            vec3 pos = position;
            pos.y += sin(uTime * 0.4 + aPhase) * 0.08;
            vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
            gl_Position = projectionMatrix * mvPosition;
            gl_PointSize = aSize * uPixelRatio * (280.0 / -mvPosition.z);
            vAlpha = 0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * 1.8 + aPhase));
          }
        `}
        fragmentShader={`
          varying float vAlpha;

          void main() {
            vec2 c = gl_PointCoord - 0.5;
            float d = length(c);
            if (d > 0.5) discard;
            float glow = smoothstep(0.5, 0.0, d);
            vec3 color = mix(vec3(0.55, 0.85, 1.0), vec3(1.0, 1.0, 1.0), glow);
            gl_FragColor = vec4(color, vAlpha * glow);
          }
        `}
      />
    </points>
  )
}
