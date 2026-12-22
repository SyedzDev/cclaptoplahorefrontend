import { ContactShadows, Environment, Float, Lightformer, RoundedBox } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

// A matte silver laptop built from simple shapes (no 3D model file needed).
// The lid starts closed and opens smoothly; the laptop floats and follows the mouse.

const silver = { color: '#E3EBF3', metalness: 0.55, roughness: 0.45 }
const OPEN_ANGLE = 1.95 // radians (about 112 degrees)
const SPIN_START = 6.5 // seconds after load: the lid has opened, now the laptop turns
const SPIN_TIME = 3.6 // one full turn
const SPIN_EVERY = 14 // repeat

function makeScreenTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 660
  const ctx = canvas.getContext('2d')!
  const gradient = ctx.createLinearGradient(0, 0, 1024, 660)
  gradient.addColorStop(0, '#0F2854')
  gradient.addColorStop(1, '#1C4D8D')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 1024, 660)
  ctx.fillStyle = '#FFFFFF'
  ctx.textAlign = 'center'
  ctx.font = '700 92px Inter, Arial, sans-serif'
  ctx.fillText('CC Laptop', 512, 320)
  ctx.fillStyle = '#BDE8F5'
  ctx.font = '500 38px Inter, Arial, sans-serif'
  ctx.fillText('Every laptop tested', 512, 395)
  ctx.fillStyle = '#4988C4'
  ctx.fillRect(432, 425, 160, 5)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function Laptop() {
  const root = useRef<THREE.Group>(null!)
  const lid = useRef<THREE.Group>(null!)
  const mouseTurn = useRef(-0.35) // smoothed mouse rotation
  const screenTexture = useMemo(makeScreenTexture, [])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    // lid opening: wait 0.5s, then ease out over ~2.2s
    const progress = THREE.MathUtils.clamp((t - 0.5) / 2.2, 0, 1)
    lid.current.rotation.x = -OPEN_ANGLE * (1 - Math.pow(1 - progress, 3))

    // follow the mouse a little
    const { x, y } = state.pointer
    mouseTurn.current = THREE.MathUtils.lerp(mouseTurn.current, -0.35 + x * 0.3, 0.05)
    root.current.rotation.x = THREE.MathUtils.lerp(root.current.rotation.x, 0.12 - y * 0.12, 0.05)

    // Second animation: a few seconds after the lid opened the laptop turns a full circle,
    // rests, and does it again (every SPIN_EVERY seconds).
    let spin = 0
    let lift = 0
    if (t > SPIN_START) {
      const cycleTime = (t - SPIN_START) % SPIN_EVERY
      if (cycleTime < SPIN_TIME) {
        const p = cycleTime / SPIN_TIME
        const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2 // smooth in and out
        spin = eased * Math.PI * 2
        lift = Math.sin(p * Math.PI) * 0.28 // rises slightly while turning
      }
    }
    root.current.rotation.y = mouseTurn.current + spin // 2*PI equals 0, so the loop is seamless
    root.current.position.y = -0.4 + lift
  })

  return (
    <Float speed={1.6} rotationIntensity={0.05} floatIntensity={0.6}>
      <group ref={root} position={[0, -0.4, 0]}>
        {/* base */}
        <RoundedBox args={[3.2, 0.12, 2.2]} radius={0.05} smoothness={4}>
          <meshStandardMaterial {...silver} />
        </RoundedBox>
        {/* keyboard + trackpad */}
        <mesh position={[0, 0.062, -0.2]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.7, 1.0]} />
          <meshStandardMaterial color="#0B1B3A" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.062, 0.75]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.0, 0.6]} />
          <meshStandardMaterial color="#9DBFDD" metalness={0.7} roughness={0.5} />
        </mesh>

        {/* lid, hinged at the back edge of the base */}
        <group ref={lid} position={[0, 0.06, -1.1]}>
          <group position={[0, 0.04, 1.05]}>
            <RoundedBox args={[3.2, 0.08, 2.1]} radius={0.04} smoothness={4}>
              <meshStandardMaterial {...silver} />
            </RoundedBox>
            {/* screen on the underside of the lid (faces the viewer once open) */}
            <mesh position={[0, -0.042, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <planeGeometry args={[2.95, 1.9]} />
              <meshStandardMaterial map={screenTexture} emissiveMap={screenTexture} emissive="#FFFFFF" emissiveIntensity={0.55} roughness={0.4} />
            </mesh>
          </group>
        </group>
      </group>
    </Float>
  )
}

export default function Hero3D() {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 2.2, 8.6], fov: 30 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={1.1} />
      <directionalLight position={[3, 5, 4]} intensity={2} />
      {/* soft studio lighting made of light panels (no external files to download) */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={2.2} position={[0, 5, 2]} scale={[10, 4, 1]} />
        <Lightformer form="rect" intensity={1.2} position={[-5, 1, 1]} scale={[3, 6, 1]} />
        <Lightformer form="rect" intensity={1.2} position={[5, 1, 1]} scale={[3, 6, 1]} />
      </Environment>
      <Laptop />
      <ContactShadows color="#0F2854" position={[0, -1.15, 0]} opacity={0.3} scale={12} blur={3} far={2.5} />
    </Canvas>
  )
}
