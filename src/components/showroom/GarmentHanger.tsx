'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, useLoader, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import type { Product } from '@/data/products'

export const RAIL_Y = 1.62
export const CARD_WIDTH = 1.54
export const CARD_HEIGHT = 2.12
export const ITEM_SPACING = 2.12

interface GarmentHangerProps {
  product: Product
  index: number
  baseX: number
  isSelected: boolean
  selectedIndex: number | null
  hasDraggedRef: React.MutableRefObject<boolean>
  velocityRef: React.MutableRefObject<number>
  reducedMotion: boolean
  onSelect: (index: number) => void
  onHoverChange: (index: number | null) => void
}

/** Génère la texture éditoriale du verso avec marque, description et photo secondaire. */
function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  lineHeight: number,
  maxLines: number,
  startY: number,
) {
  const lines: string[] = []
  let current = ''

  for (const word of text.split(/\s+/)) {
    const candidate = current ? `${current} ${word}` : word
    if (ctx.measureText(candidate).width > maxWidth && current) {
      lines.push(current)
      current = word
    } else {
      current = candidate
    }
  }
  if (current) lines.push(current)

  const visibleLines = lines.slice(0, maxLines)
  if (lines.length > maxLines) {
    let lastLine = visibleLines[maxLines - 1]
    while (lastLine.length > 0 && ctx.measureText(`${lastLine}…`).width > maxWidth) {
      lastLine = lastLine.slice(0, -1)
    }
    visibleLines[maxLines - 1] = `${lastLine.trimEnd()}…`
  }

  visibleLines.forEach((line, index) => {
    ctx.fillText(line, 256, startY + index * lineHeight)
  })
}

function createEditorialBackTexture(
  product: Product,
  logo: HTMLImageElement,
  backPhoto?: CanvasImageSource,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 704
  const ctx = canvas.getContext('2d')!

  // Fond obsidienne nuancé
  const grad = ctx.createLinearGradient(0, 0, 512, 704)
  grad.addColorStop(0, '#141210')
  grad.addColorStop(0.55, '#0d0c0b')
  grad.addColorStop(1, '#181410')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 512, 704)

  // Double filet doré
  ctx.strokeStyle = 'rgba(201, 168, 108, 0.42)'
  ctx.lineWidth = 2
  ctx.strokeRect(24, 24, 464, 656)
  ctx.strokeStyle = 'rgba(201, 168, 108, 0.16)'
  ctx.lineWidth = 1
  ctx.strokeRect(36, 36, 440, 632)

  ctx.drawImage(logo, 199, 39, 114, 103)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  // Catégorie et nom du produit
  ctx.fillStyle = '#c9a86c'
  ctx.font = '500 17px system-ui, sans-serif'
  ctx.fillText(product.category, 256, 171)
  ctx.fillStyle = '#f5f0eb'
  ctx.font = '600 27px Georgia, serif'
  drawWrappedText(ctx, product.name, 428, 32, 2, 210)

  // Description de l'article
  ctx.fillStyle = '#c9a86c'
  ctx.font = '500 14px system-ui, sans-serif'
  ctx.fillText('À PROPOS DE CETTE PIÈCE', 256, 277)
  ctx.fillStyle = '#c5baad'
  ctx.font = '400 17px system-ui, sans-serif'
  drawWrappedText(ctx, product.description, 420, 24, 6, 311)

  if (backPhoto) {
    ctx.drawImage(backPhoto, 210, 472, 92, 126)
    ctx.strokeStyle = 'rgba(201, 168, 108, 0.55)'
    ctx.lineWidth = 2
    ctx.strokeRect(208, 470, 96, 130)
  }

  ctx.fillStyle = 'rgba(160, 149, 133, 0.7)'
  ctx.font = '400 13px system-ui, sans-serif'
  ctx.fillText('Cliquez pour découvrir la pièce', 256, 650)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

function loadGarmentTexture(url: string, onLoad: (tex: THREE.Texture) => void): () => void {
  let cancelled = false
  const img = new window.Image()
  img.crossOrigin = 'anonymous'
  img.decoding = 'async'
  img.onload = () => {
    if (cancelled) return
    const tex = new THREE.CanvasTexture(createCoverCanvas(img, 768, 1056))
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4
    tex.minFilter = THREE.LinearFilter
    tex.magFilter = THREE.LinearFilter
    tex.generateMipmaps = false
    tex.needsUpdate = true
    onLoad(tex)
  }
  img.src = url
  return () => {
    cancelled = true
  }
}

/**
 * Recadre proprement l'image en "cover" (ancré en haut pour les portraits)
 * dans un canvas hors-écran pour un rendu net et garanti dans WebGL/SwiftShader.
 */
function createCoverCanvas(img: HTMLImageElement, targetW: number, targetH: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = targetW
  canvas.height = targetH
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#141210'
  ctx.fillRect(0, 0, targetW, targetH)

  const srcAspect = img.naturalWidth / Math.max(img.naturalHeight, 1)
  const dstAspect = targetW / targetH
  let sx = 0
  let sy = 0
  let sw = img.naturalWidth
  let sh = img.naturalHeight

  if (srcAspect > dstAspect) {
    sw = img.naturalHeight * dstAspect
    sx = (img.naturalWidth - sw) / 2
  } else {
    sh = img.naturalWidth / dstAspect
    // Légèrement ancré vers le haut (18%) pour ne jamais couper le visage
    sy = (img.naturalHeight - sh) * 0.18
  }

  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, targetW, targetH)
  return canvas
}

export function GarmentHanger({
  product,
  index,
  baseX,
  isSelected,
  selectedIndex,
  hasDraggedRef,
  velocityRef,
  reducedMotion,
  onSelect,
  onHoverChange,
}: GarmentHangerProps) {
  const outerRef = useRef<THREE.Group>(null)
  const swingRef = useRef<THREE.Group>(null)
  const flipRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)
  const [frontTex, setFrontTex] = useState<THREE.Texture | null>(null)
  const [backPhotoTex, setBackPhotoTex] = useState<THREE.Texture | null>(null)
  const logoTexture = useLoader(THREE.TextureLoader, '/logo-transparent.png')

  const entryProgress = useRef(reducedMotion ? 1 : 0)
  const phase = useMemo(() => index * 1.17 + 0.4, [index])

  // Géométrie 3D réelle du crochet de cintre s'enroulant sur la barre
  const hookGeometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.22, 0),
      new THREE.Vector3(0, -0.09, 0),
      new THREE.Vector3(0, -0.01, -0.06),
      new THREE.Vector3(0, 0.085, 0),
      new THREE.Vector3(0, 0.01, 0.075),
    ])
    return new THREE.TubeGeometry(curve, 24, 0.017, 10, false)
  }, [])

  useEffect(() => {
    return () => hookGeometry.dispose()
  }, [hookGeometry])

  // Charge la photo principale
  useEffect(() => {
    let mountedTex: THREE.Texture | null = null
    const cancel = loadGarmentTexture(product.image, (tex) => {
      mountedTex = tex
      setFrontTex(tex)
    })
    return () => {
      cancel()
      mountedTex?.dispose()
    }
  }, [product.image])

  // Charge la seconde photo réelle si disponible
  useEffect(() => {
    if (!product.backImage) {
      setBackPhotoTex(null)
      return
    }
    let mountedTex: THREE.Texture | null = null
    const cancel = loadGarmentTexture(product.backImage, (tex) => {
      mountedTex = tex
      setBackPhotoTex(tex)
    })
    return () => {
      cancel()
      mountedTex?.dispose()
    }
  }, [product.backImage])

  // Verso éditorial avec le logo et la description de l'article
  const editorialBackTex = useMemo(() => {
    return createEditorialBackTexture(product, logoTexture.image, backPhotoTex?.image)
  }, [product, logoTexture, backPhotoTex])

  useEffect(() => {
    return () => {
      editorialBackTex?.dispose()
    }
  }, [editorialBackTex])

  const backTexture = editorialBackTex

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const t = state.clock.elapsedTime

    // Animation d'entrée échelonnée (chute douce sur le portant)
    if (entryProgress.current < 1) {
      const delay = index * 0.06
      if (t > delay || reducedMotion) {
        entryProgress.current = Math.min(1, entryProgress.current + dt * 2.2)
      }
    }
    const eased = 1 - Math.pow(1 - entryProgress.current, 3)

    // Décalage latéral des voisins lorsqu'un vêtement est sélectionné
    let spreadOffset = 0
    let targetZ = 0
    let targetScale = 1
    if (selectedIndex !== null) {
      if (isSelected) {
        targetZ = 0.72
        targetScale = 1.1
      } else {
        const dir = index < selectedIndex ? -1 : 1
        const dist = Math.abs(index - selectedIndex)
        spreadOffset = dir * (dist === 1 ? 0.62 : 0.42)
        targetZ = -0.38
        targetScale = 0.92
      }
    } else if (hovered) {
      targetZ = 0.28
      targetScale = 1.035
    }

    if (outerRef.current) {
      const desiredX = baseX + spreadOffset
      outerRef.current.position.x = THREE.MathUtils.lerp(outerRef.current.position.x, desiredX, 1 - Math.exp(-8 * dt))
      outerRef.current.position.y = THREE.MathUtils.lerp(
        outerRef.current.position.y,
        RAIL_Y + (1 - eased) * 0.9,
        1 - Math.exp(-10 * dt),
      )
      outerRef.current.position.z = THREE.MathUtils.lerp(outerRef.current.position.z, targetZ, 1 - Math.exp(-8 * dt))
      const s = THREE.MathUtils.lerp(outerRef.current.scale.x, targetScale, 1 - Math.exp(-8 * dt))
      outerRef.current.scale.setScalar(s)
    }

    // Balancement pendulaire naturel + inclinaison liée à l'inertie de glissement
    if (swingRef.current) {
      const sway = reducedMotion ? 0 : Math.sin(t * 0.85 + phase) * 0.016
      const dragLean = reducedMotion ? 0 : THREE.MathUtils.clamp(-velocityRef.current * 0.022, -0.18, 0.18)
      const targetRotZ = sway + dragLean
      swingRef.current.rotation.z = THREE.MathUtils.lerp(swingRef.current.rotation.z, targetRotZ, 1 - Math.exp(-7 * dt))
      const microRotX = reducedMotion ? 0 : Math.cos(t * 0.55 + phase) * 0.008
      swingRef.current.rotation.x = THREE.MathUtils.lerp(swingRef.current.rotation.x, microRotX, 1 - Math.exp(-6 * dt))
    }

    // Retournement 180° au survol (sur place, cintre fixé à la barre)
    if (flipRef.current) {
      const targetRotY = hovered && !isSelected && !reducedMotion ? Math.PI : 0
      flipRef.current.rotation.y = THREE.MathUtils.lerp(flipRef.current.rotation.y, targetRotY, 1 - Math.exp(-7.5 * dt))
    }
  })

  const handlePointerOver = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation()
    setHovered(true)
    onHoverChange(index)
    document.body.style.cursor = 'pointer'
  }

  const handlePointerOut = () => {
    setHovered(false)
    onHoverChange(null)
    document.body.style.cursor = ''
  }

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation()
    if (hasDraggedRef.current) return
    onSelect(index)
  }

  return (
    <group ref={outerRef} position={[baseX, RAIL_Y, 0]}>
      {/* Le crochet métallique reste physiquement ancré à la barre */}
      <mesh geometry={hookGeometry} castShadow>
        <meshStandardMaterial color="#c9a86c" metalness={0.94} roughness={0.2} />
      </mesh>

      {/* Anneau de pivot doré */}
      <mesh position={[0, -0.22, 0]}>
        <cylinderGeometry args={[0.028, 0.028, 0.04, 16]} />
        <meshStandardMaterial color="#e0c38e" metalness={0.92} roughness={0.24} />
      </mesh>

      {/* Tout ce qui oscille pend sous le point d'ancrage */}
      <group ref={swingRef} position={[0, -0.23, 0]}>
        <group ref={flipRef}>
          {/* Corps du cintre volumétrique en bois noir laqué */}
          <group position={[0, -0.14, 0]}>
            {/* Épaule gauche */}
            <mesh position={[-0.36, -0.02, 0]} rotation={[0, 0, 0.34]} castShadow>
              <boxGeometry args={[0.8, 0.055, 0.068]} />
              <meshStandardMaterial color="#181512" roughness={0.45} metalness={0.12} />
            </mesh>
            {/* Épaule droite */}
            <mesh position={[0.36, -0.02, 0]} rotation={[0, 0, -0.34]} castShadow>
              <boxGeometry args={[0.8, 0.055, 0.068]} />
              <meshStandardMaterial color="#181512" roughness={0.45} metalness={0.12} />
            </mesh>
            {/* Barre horizontale du cintre avec finition laiton */}
            <mesh position={[0, -0.16, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.014, 0.014, 1.38, 12]} />
              <meshStandardMaterial color="#c9a86c" metalness={0.86} roughness={0.28} />
            </mesh>
            {/* Deux pinces laiton maintenant la planche photo */}
            {[-0.46, 0.46].map((clipX) => (
              <group key={clipX} position={[clipX, -0.22, 0]}>
                <mesh castShadow>
                  <boxGeometry args={[0.055, 0.14, 0.05]} />
                  <meshStandardMaterial color="#c9a86c" metalness={0.9} roughness={0.22} />
                </mesh>
              </group>
            ))}
          </group>

          {/* Planche éditoriale double-face avec épaisseur réelle */}
          <group
            position={[0, -0.42 - CARD_HEIGHT / 2, 0]}
            onPointerOver={handlePointerOver}
            onPointerOut={handlePointerOut}
            onClick={handleClick}
          >
            {/* Châssis biseauté fin en obsidienne/bronze */}
            <mesh castShadow>
              <boxGeometry args={[CARD_WIDTH + 0.055, CARD_HEIGHT + 0.055, 0.036]} />
              <meshStandardMaterial
                color={isSelected || hovered ? '#c9a86c' : '#3a3126'}
                metalness={isSelected || hovered ? 0.85 : 0.48}
                roughness={isSelected || hovered ? 0.25 : 0.45}
              />
            </mesh>

            {/* Face avant (photo authentique Empire Lebuu — rendu fidèle lumineux sans assombrissement) */}
            <mesh position={[0, 0, 0.025]}>
              <planeGeometry args={[CARD_WIDTH, CARD_HEIGHT]} />
              {frontTex ? (
                <meshBasicMaterial
                  key={frontTex.uuid}
                  map={frontTex}
                  toneMapped={false}
                />
              ) : (
                <meshBasicMaterial key="front-loading" color="#1c1916" />
              )}
            </mesh>

            {/* Face arrière (2e photo réelle si dispo, sinon fiche éditoriale) */}
            <mesh position={[0, 0, -0.025]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[CARD_WIDTH, CARD_HEIGHT]} />
              {backTexture ? (
                <meshBasicMaterial
                  key={backTexture.uuid}
                  map={backTexture}
                  toneMapped={false}
                />
              ) : (
                <meshBasicMaterial key="back-loading" color="#141210" />
              )}
            </mesh>
          </group>
        </group>
      </group>
    </group>
  )
}
