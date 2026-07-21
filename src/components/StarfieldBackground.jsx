import { Suspense, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import StarParticles from './three/StarParticles'
import ShootingStars from './three/ShootingStars'
import CosmicPlanet from './three/CosmicPlanet'
import NebulaDust from './three/NebulaDust'

export default function StarfieldBackground() {
  const mouse = useRef({ x: 0, y: 0 })

  return (
    <div className="starfield-canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 18], fov: 60 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: false }}
        onCreated={({ gl }) => {
          gl.setClearColor('#020510')
        }}
        onPointerMove={(e) => {
          mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2
          mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 2
        }}
      >
        <color attach="background" args={['#020510']} />
        <fog attach="fog" args={['#020510', 35, 140]} />
        <ambientLight intensity={0.15} />
        <Suspense fallback={null}>
          <StarParticles mouse={mouse} />
          <NebulaDust />
          <ShootingStars />
          <CosmicPlanet mouse={mouse} />
        </Suspense>
        <EffectComposer multisampling={0}>
          <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} intensity={0.85} />
          <Vignette eskil offset={0.15} darkness={0.85} />
        </EffectComposer>
      </Canvas>
      <div className="starfield-overlay" />
    </div>
  )
}
