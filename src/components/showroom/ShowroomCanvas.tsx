'use client'

import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import type { Product } from '@/data/products'
import { GarmentHanger, ITEM_SPACING, RAIL_Y } from './GarmentHanger'

interface ShowroomSceneProps {
  products: Product[]
  selectedIndex: number | null
  targetOffsetRef: React.MutableRefObject<number>
  currentOffsetRef: React.MutableRefObject<number>
  velocityRef: React.MutableRefObject<number>
  hasDraggedRef: React.MutableRefObject<boolean>
  reducedMotion: boolean
  onSelect: (index: number) => void
  onHoverChange: (index: number | null) => void
  onOffsetBounds: (maxOffset: number) => void
}

function ShowroomSceneContent({
  products,
  selectedIndex,
  targetOffsetRef,
  currentOffsetRef,
  velocityRef,
  hasDraggedRef,
  reducedMotion,
  onSelect,
  onHoverChange,
  onOffsetBounds,
}: ShowroomSceneProps) {
  const trackRef = useRef<THREE.Group>(null)
  const { size, camera } = useThree()

  const totalSpan = useMemo(() => Math.max(0, (products.length - 1) * ITEM_SPACING), [products.length])
  const halfSpan = totalSpan / 2
  const railLength = Math.max(12, totalSpan + 9)

  useEffect(() => {
    onOffsetBounds(halfSpan)
  }, [halfSpan, onOffsetBounds])

  // Ajuste la distance caméra selon la largeur d'écran (desktop / tablette / mobile)
  useEffect(() => {
    const persp = camera as THREE.PerspectiveCamera
    const aspect = size.width / Math.max(size.height, 1)
    if (size.width < 640) {
      persp.position.set(0, 0.22, 6.25)
      persp.fov = 46
    } else if (aspect < 1.2) {
      persp.position.set(0, 0.2, 5.95)
      persp.fov = 42
    } else {
      persp.position.set(0, 0.2, 5.55)
      persp.fov = 38
    }
    persp.updateProjectionMatrix()
  }, [size.width, size.height, camera])

  // Inertie et amortissement continu du rail
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)

    // Si un vêtement est sélectionné, centre automatiquement sa position
    if (selectedIndex !== null) {
      const selectedBaseX = selectedIndex * ITEM_SPACING - halfSpan
      targetOffsetRef.current = selectedBaseX
    } else {
      // Friction douce si l'utilisateur n'est pas en train de glisser
      targetOffsetRef.current = THREE.MathUtils.clamp(targetOffsetRef.current, -halfSpan, halfSpan)
    }

    const prev = currentOffsetRef.current
    const smoothing = reducedMotion ? 1 : 1 - Math.exp(-7.5 * dt)
    const next = THREE.MathUtils.lerp(prev, targetOffsetRef.current, smoothing)
    currentOffsetRef.current = next
    velocityRef.current = (next - prev) / Math.max(dt, 0.001)

    if (trackRef.current) {
      trackRef.current.position.x = -next
    }

    // Parallaxe caméra ultra subtile à la souris (desktop uniquement)
    if (!reducedMotion && size.width >= 768) {
      const targetCamX = state.pointer.x * 0.22
      const targetCamY = 0.2 + state.pointer.y * 0.1
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 1 - Math.exp(-3 * dt))
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 1 - Math.exp(-3 * dt))
      camera.lookAt(0, 0.12, 0)
    }
  })

  return (
    <>
      {/* Fond transparent pour laisser apparaître le halo doré et le filigrane EMPIRE LEBUU */}

      {/* Éclairage studio 3 points sans ressource HDRI externe */}
      <ambientLight intensity={0.42} color="#f5ede2" />
      <directionalLight
        position={[3.5, 5.2, 4.5]}
        intensity={1.75}
        color="#fff4e3"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[-4.5, 2.8, 2.2]} intensity={0.75} color="#c9a86c" />
      <pointLight position={[0, 2.4, 3.2]} intensity={0.85} distance={10} color="#f5e6cc" />
      <pointLight position={[0, -0.4, -3.5]} intensity={1.1} distance={9} color="#c9a86c" />

      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2.2} position={[0, 5, 2]} rotation={[Math.PI / 2, 0, 0]} scale={[14, 4, 1]} color="#f6e7cf" />
        <Lightformer form="rect" intensity={1.5} position={[-6, 1, 2]} rotation={[0, Math.PI / 2, 0]} scale={[6, 4, 1]} color="#c9a86c" />
        <Lightformer form="rect" intensity={1.2} position={[6, 1, 2]} rotation={[0, -Math.PI / 2, 0]} scale={[6, 4, 1]} color="#f5f0eb" />
      </Environment>

      {/* Particules dorées ultra subtiles pour l'aura showroom */}
      {!reducedMotion && (
        <Sparkles
          count={size.width < 640 ? 18 : 34}
          scale={[10, 4.5, 4]}
          size={1.2}
          speed={0.18}
          opacity={0.28}
          color="#c9a86c"
        />
      )}

      {/* === Barre horizontale métallique brossée fixe === */}
      <group position={[0, RAIL_Y, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.042, 0.042, railLength, 24]} />
          <meshStandardMaterial color="#c9a86c" metalness={0.94} roughness={0.2} />
        </mesh>
        {/* Finition d'extrémité (embouts or & obsidienne) */}
        {[-railLength / 2, railLength / 2].map((endX) => (
          <mesh key={endX} position={[endX, 0, 0]}>
            <sphereGeometry args={[0.072, 16, 16]} />
            <meshStandardMaterial color="#e0c38e" metalness={0.95} roughness={0.16} />
          </mesh>
        ))}
        {/* Tiges verticales de suspension vers le plafond du showroom */}
        {[-railLength * 0.34, railLength * 0.34].map((rodX) => (
          <group key={rodX} position={[rodX, 0, 0]}>
            <mesh position={[0, 1.15, 0]}>
              <cylinderGeometry args={[0.018, 0.018, 2.3, 12]} />
              <meshStandardMaterial color="#2a2520" metalness={0.85} roughness={0.3} />
            </mesh>
            <mesh>
              <torusGeometry args={[0.068, 0.018, 12, 24]} />
              <meshStandardMaterial color="#c9a86c" metalness={0.92} roughness={0.22} />
            </mesh>
          </group>
        ))}
      </group>

      {/* === Rail mobile portant les vêtements === */}
      <group ref={trackRef}>
        {products.map((product, index) => (
          <GarmentHanger
            key={product.id}
            product={product}
            index={index}
            baseX={index * ITEM_SPACING - halfSpan}
            isSelected={selectedIndex === index}
            selectedIndex={selectedIndex}
            hasDraggedRef={hasDraggedRef}
            velocityRef={velocityRef}
            reducedMotion={reducedMotion}
            onSelect={onSelect}
            onHoverChange={onHoverChange}
          />
        ))}
      </group>

      {/* Sol minimal sombre & ombres douces de contact */}
      <ContactShadows
        position={[0, -1.61, 0]}
        opacity={0.55}
        scale={16}
        blur={2.4}
        far={4.5}
        color="#000000"
      />
    </>
  )
}

interface ShowroomCanvasProps extends ShowroomSceneProps {
  onContextLost: () => void
}

export function ShowroomCanvas({ onContextLost, ...sceneProps }: ShowroomCanvasProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        alpha: true,
        premultipliedAlpha: true,
      }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.06
        gl.setClearColor(0x000000, 0)
        const canvas = gl.domElement
        const handleLost = (e: Event) => {
          e.preventDefault()
          onContextLost()
        }
        canvas.addEventListener('webglcontextlost', handleLost, false)
      }}
      className="h-full w-full touch-pan-y"
    >
      <ShowroomSceneContent {...sceneProps} />
    </Canvas>
  )
}
