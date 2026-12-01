'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { sceneState } from './store'

// ===========================================================================
// 1. LOGO GEOMETRY — 3D rebuild of the BizFlow mark.
//    These numbers were FITTED against logo.png with an offline renderer
//    (silhouette + face colours), so the proportions match the real logo:
//      • N (back), W (left), E (right) pillars are tall; each has its own
//        footprint — W is wide along X, E is long along Z
//      • S (front) pillar is shorter
//      • a flat light-blue V ledge wraps the front corner of the centre
//      • the centre is an open glass plate (the white in the logo is empty)
//        with the blue "B" floating inside it
//    Local frame: the mark is viewed rotated 45° around Y, so +x is
//    right/away and +z is right/toward the viewer.
// ===========================================================================
const LOGO = {
  // cx, cz, sx, sz, height
  N: { cx: 0.763, cz: -0.827, sx: 1.019, sz: 1.029, h: 2.418 },
  W: { cx: -0.89, cz: -0.745, sx: 1.439, sz: 0.95, h: 2.858 },
  E: { cx: 0.711, cz: 0.923, sx: 0.991, sz: 1.209, h: 2.83 },
  S: { cx: -0.971, cz: 0.901, sx: 1.056, sz: 1.079, h: 1.778 },
  plate: { half: 1.085, top: 1.839, thickness: 0.74 },
  ledge: { top: 1.49, thickness: 0.1, width: 0.21, extend: 0.46 },
  bevel: 0.055, // rounded edges catch the light → much more "3D"
  yOffset: -1.07, // centres the whole mark vertically
}

// Brand palette (sampled from logo.png)
const C = {
  top: new THREE.Color('#a4c9ea'),
  left: new THREE.Color('#1260b8'),
  right: new THREE.Color('#0a1c3a'),
  back: new THREE.Color('#0d4a96'),
  bottom: new THREE.Color('#081a36'),
  bracket: new THREE.Color('#a4c9ea'),
  edge: new THREE.Color('#cfe4fb'),
  letter: new THREE.Color('#1b6fd6'),
  accent: new THREE.Color('#2563eb'),
}

// ===========================================================================
// 2. SCROLL CHOREOGRAPHY
//    `s` is the fractional section index (0 = Hero … 5 = Contact).
//    The logo's pose is interpolated between these stops.
// ===========================================================================
type Key = {
  s: number
  pos: [number, number, number]
  rot: [number, number, number]
  sc: number
  spread: number // 0 = assembled, >0 = pillars exploded outward
  slab: number // 1 = B plate present, 0 = dissolved
  dim: number // brightness multiplier (keeps text readable)
  glow: number
  flash: number // light burst when flying through
}

const ISO_X = 0.888 // viewing tilt measured from logo.png (≈51°)
const ISO_Y = Math.PI / 4

const KEYS: Key[] = [
  // HERO — isometric, right of the headline
  {
    s: 0,
    pos: [9, -1.1, 5],
    rot: [ISO_X, ISO_Y, 0],
    sc: 1.55,
    spread: 0,
    slab: 1,
    dim: 1,
    glow: 1,
    flash: 0,
  },
  // SERVICES — spun a quarter turn, pushed back, pillars drift apart
  {
    s: 1,
    pos: [0, -0.4, -7],
    rot: [0.75, ISO_Y + Math.PI / 2, 0.08],
    sc: 1.7,
    spread: 0.45,
    slab: 1,
    dim: 0.5,
    glow: 0.6,
    flash: 0,
  },
  // ABOUT — zoom in, tilting towards a top-down view of the B plate
  {
    s: 2,
    pos: [0, 0, -2],
    rot: [1.05, ISO_Y + Math.PI, 0],
    sc: 2.5,
    spread: 0.2,
    slab: 1,
    dim: 0.5,
    glow: 0.9,
    flash: 0,
  },
  // approaching the centre
  {
    s: 2.5,
    pos: [0, 0, 0],
    rot: [1.4, ISO_Y + Math.PI + 0.7, 0],
    sc: 3.4,
    spread: 0.7,
    slab: 0.85,
    dim: 0.65,
    glow: 1.3,
    flash: 0.1,
  },
  // FLY-THROUGH — plate dissolves, pillars blow past the camera, light flares
  {
    s: 2.8,
    pos: [0, 0, 2],
    rot: [Math.PI / 2, ISO_Y + Math.PI + 2, 0],
    sc: 14,
    spread: 2.2,
    slab: 0,
    dim: 0.7,
    glow: 2,
    flash: 0.55,
  },
  {
    s: 2.95,
    pos: [0, 0, 2],
    rot: [Math.PI / 2, ISO_Y + Math.PI + 3, 0],
    sc: 40,
    spread: 4,
    slab: 0,
    dim: 0,
    glow: 2,
    flash: 0.3,
  },
  // PORTFOLIO — emerge on the other side, logo hidden, then re-assembles
  {
    s: 3.0,
    pos: [0, 0, -12],
    rot: [ISO_X, ISO_Y, 0],
    sc: 0.001,
    spread: 4,
    slab: 1,
    dim: 0,
    glow: 0,
    flash: 0,
  },
  {
    s: 3.3,
    pos: [0, 0, -9],
    rot: [0.9, ISO_Y + 1, 0],
    sc: 1.1,
    spread: 3,
    slab: 1,
    dim: 0.34,
    glow: 0.4,
    flash: 0,
  },
  {
    s: 3.9,
    pos: [0, -0.4, -6.5],
    rot: [ISO_X, ISO_Y + 2.6, 0],
    sc: 1.5,
    spread: 0.1,
    slab: 1,
    dim: 0.4,
    glow: 0.7,
    flash: 0,
  },
  // CLIENTS — zoomed out, orbiting
  {
    s: 4,
    pos: [0, 0.2, -4],
    rot: [ISO_X, ISO_Y + 3.4, 0],
    sc: 1.8,
    spread: 0,
    slab: 1,
    dim: 0.5,
    glow: 0.9,
    flash: 0,
  },
  // CONTACT — close on the B plate, glowing
  {
    s: 5,
    pos: [0, 0, -3],
    rot: [0.95, ISO_Y + 5.2, 0],
    sc: 2.7,
    spread: 0,
    slab: 1,
    dim: 0.36,
    glow: 1.2,
    flash: 0,
  },
]

const smooth = (t: number) => t * t * (3 - 2 * t)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

function sampleKeys(s: number): Key {
  const clamped = Math.min(Math.max(s, 0), KEYS[KEYS.length - 1].s)
  let i = 0
  while (i < KEYS.length - 2 && clamped > KEYS[i + 1].s) i++
  const a = KEYS[i]
  const b = KEYS[i + 1]
  const t = smooth(Math.min(Math.max((clamped - a.s) / (b.s - a.s), 0), 1))
  const L = (x: number, y: number) => lerp(x, y, t)
  return {
    s: clamped,
    pos: [L(a.pos[0], b.pos[0]), L(a.pos[1], b.pos[1]), L(a.pos[2], b.pos[2])],
    rot: [L(a.rot[0], b.rot[0]), L(a.rot[1], b.rot[1]), L(a.rot[2], b.rot[2])],
    sc: Math.exp(L(Math.log(a.sc), Math.log(b.sc))), // log-space = smooth zoom
    spread: L(a.spread, b.spread),
    slab: L(a.slab, b.slab),
    dim: L(a.dim, b.dim),
    glow: L(a.glow, b.glow),
    flash: L(a.flash, b.flash),
  }
}

// ===========================================================================
// 3. HELPERS
// ===========================================================================
function makeGlowTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const g = c.getContext('2d')!
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128)
  grad.addColorStop(0, 'rgba(96,165,250,0.85)')
  grad.addColorStop(0.35, 'rgba(37,99,235,0.35)')
  grad.addColorStop(1, 'rgba(37,99,235,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 256, 256)
  return new THREE.CanvasTexture(c)
}

/** Faint horizontal floor-seams + soft vertical shading for the tall faces */
function makeFaceTexture() {
  const c = document.createElement('canvas')
  c.width = 16
  c.height = 128
  const g = c.getContext('2d')!
  const grad = g.createLinearGradient(0, 0, 0, 128)
  grad.addColorStop(0, '#ffffff')
  grad.addColorStop(1, '#d9e3f2')
  g.fillStyle = grad
  g.fillRect(0, 0, 16, 128)
  g.fillStyle = '#9fb3d1'
  g.fillRect(0, 122, 16, 6) // seam
  g.fillStyle = '#ffffff'
  g.fillRect(0, 116, 16, 2) // highlight just above the seam
  const t = new THREE.CanvasTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}

/** Extruded, bevelled capital "B" (unit height), drawn as a shape */
function makeLetterGeometry() {
  const s = new THREE.Shape()
  s.moveTo(0, 0)
  s.lineTo(0, 1)
  s.lineTo(0.42, 1)
  s.absarc(0.42, 0.76, 0.24, Math.PI / 2, -Math.PI / 2, true)
  s.lineTo(0.4, 0.52)
  s.absarc(0.4, 0.26, 0.26, Math.PI / 2, -Math.PI / 2, true)
  s.lineTo(0, 0)

  const h1 = new THREE.Path()
  h1.moveTo(0.16, 0.88)
  h1.lineTo(0.42, 0.88)
  h1.absarc(0.42, 0.76, 0.12, Math.PI / 2, -Math.PI / 2, true)
  h1.lineTo(0.16, 0.64)
  h1.lineTo(0.16, 0.88)
  const h2 = new THREE.Path()
  h2.moveTo(0.16, 0.38)
  h2.lineTo(0.4, 0.38)
  h2.absarc(0.4, 0.26, 0.12, Math.PI / 2, -Math.PI / 2, true)
  h2.lineTo(0.16, 0.14)
  h2.lineTo(0.16, 0.38)
  s.holes.push(h1, h2)

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.22,
    curveSegments: 14,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.03,
    bevelSegments: 3,
  })
  geo.computeBoundingBox()
  const bb = geo.boundingBox!
  geo.translate(
    -(bb.max.x + bb.min.x) / 2,
    -(bb.max.y + bb.min.y) / 2,
    -(bb.max.z + bb.min.z) / 2
  )
  return geo
}

type Tinted = {
  mat: THREE.MeshStandardMaterial
  base: THREE.Color
  emissive: number
}

// ===========================================================================
// 4. COMPONENT
// ===========================================================================
export default function SceneBackground() {
  const mountRef = useRef<HTMLDivElement>(null)
  const flashRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    const isMobile = window.innerWidth < 768
    const motion = reduceMotion ? 0.2 : 1

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return // no WebGL: the CSS backdrop behind the canvas still looks fine
    }
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2)
    renderer.setPixelRatio(dpr)
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      46,
      window.innerWidth / window.innerHeight,
      0.1,
      300
    )
    camera.position.set(0, 0, 17)

    // ---- Lighting: soft studio reflections + key/rim lights ----
    const pmrem = new THREE.PMREMGenerator(renderer)
    const envScene = new RoomEnvironment()
    const envTarget = pmrem.fromScene(envScene, 0.04)
    scene.environment = envTarget.texture
    scene.environmentIntensity = 0.55
    envScene.dispose()
    pmrem.dispose()

    scene.add(new THREE.AmbientLight(0xffffff, 0.7))
    const key = new THREE.DirectionalLight(0xffffff, 1.5)
    key.position.set(-6, 9, 7)
    scene.add(key)
    const rim = new THREE.PointLight(0x2563eb, 120, 60)
    rim.position.set(7, -3, 6)
    scene.add(rim)
    const rim2 = new THREE.PointLight(0x60a5fa, 70, 60)
    rim2.position.set(-8, 4, -5)
    scene.add(rim2)

    // ---- Logo ----
    const faceTex = makeFaceTexture()
    const tinted: Tinted[] = []
    const mk = (color: THREE.Color, emissive = 0.1, map?: THREE.Texture) => {
      const mat = new THREE.MeshPhysicalMaterial({
        color: color.clone(),
        roughness: 0.36,
        metalness: 0.1,
        clearcoat: 0.55,
        clearcoatRoughness: 0.3,
        emissive: color.clone(),
        emissiveIntensity: emissive,
        map: map ?? null,
      })
      tinted.push({ mat, base: color.clone(), emissive })
      return mat
    }

    const root = new THREE.Group() // pose from scroll keyframes
    const model = new THREE.Group() // vertical centring
    model.position.y = LOGO.yOffset
    root.add(model)
    scene.add(root)

    const edgeMats: THREE.LineBasicMaterial[] = []
    const panelMats: THREE.MeshBasicMaterial[] = []
    const pillarMeshes: {
      group: THREE.Group
      home: THREE.Vector3
      dir: THREE.Vector3
      idx: number
    }[] = []

    // A bevelled box with colour-by-orientation faces (+x,-x,+y,-y,+z,-z)
    const addBox = (
      parent: THREE.Object3D,
      cx: number,
      cz: number,
      sx: number,
      sz: number,
      y0: number,
      y1: number,
      opts: { panel?: boolean; ledge?: boolean } = {}
    ) => {
      const h = y1 - y0
      const r = Math.min(LOGO.bevel, h / 3, sx / 3, sz / 3)
      const geo = new RoundedBoxGeometry(sx, h, sz, 3, r)

      // planar UVs along Y so the floor seams line up across bevels
      const pos = geo.attributes.position
      const nor = geo.attributes.normal
      const uv = geo.attributes.uv
      for (let i = 0; i < pos.count; i++) {
        if (Math.abs(nor.getY(i)) < 0.7)
          uv.setXY(i, 0.5, (pos.getY(i) + h / 2) / 0.55)
      }

      const useMap = opts.ledge ? undefined : faceTex
      const mats = [
        mk(C.back, 0.08, useMap), // +x (hidden in the logo view)
        mk(C.left, 0.12, useMap), // -x → left face
        mk(C.top, 0.3), // +y → top face
        mk(C.bottom, 0.05),
        mk(C.right, 0.08, useMap), // +z → right face
        mk(C.back, 0.08, useMap), // -z
      ]
      const mesh = new THREE.Mesh(geo, mats)
      mesh.position.set(cx, y0 + h / 2, cz)
      parent.add(mesh)

      // crisp light outline
      const edgeMat = new THREE.LineBasicMaterial({
        color: C.edge.clone(),
        transparent: true,
        opacity: 0.45,
      })
      edgeMats.push(edgeMat)
      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(sx, h, sz)),
        edgeMat
      )
      edges.position.copy(mesh.position)
      parent.add(edges)

      // inset "panel" on the top face: border + faint glowing fill
      if (opts.panel) {
        const ix = sx / 2 - 0.14
        const iz = sz / 2 - 0.14
        const pg = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(-ix, 0, -iz),
          new THREE.Vector3(ix, 0, -iz),
          new THREE.Vector3(ix, 0, iz),
          new THREE.Vector3(-ix, 0, iz),
        ])
        const pm = new THREE.LineBasicMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.4,
        })
        edgeMats.push(pm)
        const loop = new THREE.LineLoop(pg, pm)
        loop.position.set(cx, y1 + 0.006, cz)
        parent.add(loop)

        const fillMat = new THREE.MeshBasicMaterial({
          color: 0xe6f1ff,
          transparent: true,
          opacity: 0.16,
          depthWrite: false,
        })
        panelMats.push(fillMat)
        const fill = new THREE.Mesh(
          new THREE.PlaneGeometry(ix * 2, iz * 2),
          fillMat
        )
        fill.rotation.x = -Math.PI / 2
        fill.position.set(cx, y1 + 0.005, cz)
        parent.add(fill)
      }
      return mesh
    }

    // Each part is its own group so they can drift apart during the fly-through
    const addPart = (cx: number, cz: number, idx: number) => {
      const g = new THREE.Group()
      model.add(g)
      pillarMeshes.push({
        group: g,
        home: new THREE.Vector3(0, 0, 0),
        dir: new THREE.Vector3(cx, 0, cz).normalize(),
        idx,
      })
      return g
    }

    ;(['N', 'W', 'E'] as const).forEach((k, idx) => {
      const p = LOGO[k]
      addBox(addPart(p.cx, p.cz, idx), p.cx, p.cz, p.sx, p.sz, 0, p.h, {
        panel: true,
      })
    })

    // S pillar + the V-shaped ledge that wraps the front corner of the centre
    const S = LOGO.S
    const sGroup = addPart(S.cx, S.cz, 3)
    addBox(sGroup, S.cx, S.cz, S.sx, S.sz, 0, S.h, { panel: true })
    const hf = LOGO.plate.half
    const L = LOGO.ledge
    const span = hf * 2 + L.extend
    addBox(
      sGroup,
      0,
      hf + L.width / 2 + 0.02,
      span,
      L.width,
      L.top - L.thickness,
      L.top,
      { ledge: true }
    )
    addBox(
      sGroup,
      -hf - L.width / 2 - 0.02,
      0,
      L.width,
      span,
      L.top - L.thickness,
      L.top,
      { ledge: true }
    )

    // Centre: open glass plate + a solid 3D "B" floating inside it
    const plateGroup = new THREE.Group()
    model.add(plateGroup)
    const ph = LOGO.plate.thickness
    const plateGeo = new THREE.BoxGeometry(hf * 2, ph, hf * 2)
    const glass = new THREE.MeshPhysicalMaterial({
      color: 0x9cc7f5,
      transparent: true,
      opacity: 0.1,
      roughness: 0.05,
      metalness: 0,
      clearcoat: 1,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
    const plate = new THREE.Mesh(plateGeo, [
      mk(C.back, 0.1, faceTex),
      mk(C.left, 0.15, faceTex),
      glass,
      mk(C.bottom, 0.05),
      mk(C.right, 0.1, faceTex),
      mk(C.back, 0.1, faceTex),
    ])
    plate.position.y = LOGO.plate.top - ph / 2
    plate.renderOrder = 2
    plateGroup.add(plate)
    const plateEdgeMat = new THREE.LineBasicMaterial({
      color: C.edge.clone(),
      transparent: true,
      opacity: 0.75,
    })
    edgeMats.push(plateEdgeMat)
    const plateEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(plateGeo),
      plateEdgeMat
    )
    plateEdges.position.copy(plate.position)
    plateGroup.add(plateEdges)

    // The B always faces the camera (like the flat logo) but is a real 3D mesh
    const letterGeo = makeLetterGeometry()
    const letterMat = mk(C.letter, 0.7)
    letterMat.roughness = 0.25
    const letter = new THREE.Mesh(letterGeo, letterMat)
    letter.scale.setScalar(1.05)
    const glowTexLetter = makeGlowTexture()
    const letterGlowMat = new THREE.SpriteMaterial({
      map: glowTexLetter,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.6,
    })
    const letterGlow = new THREE.Sprite(letterGlowMat)
    letterGlow.scale.set(2.4, 2.4, 1)
    letterGlow.position.z = -0.25
    const letterGroup = new THREE.Group()
    letterGroup.position.set(0, 1.2, 0)
    letterGroup.add(letterGlow, letter)
    plateGroup.add(letterGroup)

    // ---- Glow behind the logo ----
    const glowTex = makeGlowTexture()
    const glowMat = new THREE.SpriteMaterial({
      map: glowTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.7,
    })
    const glow = new THREE.Sprite(glowMat)
    scene.add(glow)

    // ---- Depth dust (gives a sense of speed while flying through) ----
    const DUST = isMobile ? 120 : 260
    const dustPos = new Float32Array(DUST * 3)
    for (let i = 0; i < DUST; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 50
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 30
      dustPos[i * 3 + 2] = -50 + Math.random() * 70
    }
    const dustGeo = new THREE.BufferGeometry()
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3))
    const dustMat = new THREE.PointsMaterial({
      map: glowTex,
      size: 0.35,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.5,
      color: 0x93c5fd,
    })
    const dust = new THREE.Points(dustGeo, dustMat)
    dust.frustumCulled = false
    scene.add(dust)

    // ---- Interaction ----
    const onMove = (e: PointerEvent) => {
      sceneState.mouseX = (e.clientX / window.innerWidth) * 2 - 1
      sceneState.mouseY = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    const onDown = () => {
      if (!reduceMotion) sceneState.burst = 1
    }
    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight)
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('resize', onResize)

    // ---- Loop ----
    const clock = new THREE.Clock()
    let raf = 0
    let smoothS = 0
    let intro = 0
    let kick = 0
    let camX = 0
    let camY = 0
    let mx = 0
    let my = 0
    const tmp = new THREE.Vector3()
    const qParent = new THREE.Quaternion()

    const render = () => {
      raf = requestAnimationFrame(render)
      const dt = Math.min(clock.getDelta(), 0.05)
      const time = clock.elapsedTime * motion

      // Scroll position, smoothed so the logo glides instead of snapping
      smoothS += (sceneState.section - smoothS) * (1 - Math.exp(-dt * 4.5))
      const k = sampleKeys(smoothS)

      if (sceneState.ready) intro = Math.min(intro + dt / 2.2, 1)
      const e = 1 - Math.pow(1 - intro, 3)

      // Scroll velocity → extra spin that settles back
      kick +=
        (Math.max(-1.2, Math.min(1.2, sceneState.velocity * 0.012)) - kick) *
        0.08
      sceneState.velocity *= 0.88

      sceneState.burst *= 0.93
      mx += (sceneState.mouseX - mx) * 0.06
      my += (sceneState.mouseY - my) * 0.06

      const narrow = camera.aspect < 1

      // ---- Pose ----
      let px = k.pos[0]
      let py = k.pos[1]
      const pz = k.pos[2]
      let sc = k.sc
      let dim = k.dim
      if (narrow) {
        px = 0
        sc *= 0.62
        py -= 3.2 * Math.max(0, 1 - smoothS) // sit below the hero copy
        dim = Math.min(dim, 0.55)
      }

      const spread = k.spread + (1 - e) * 3 + sceneState.burst * 0.55
      root.position.set(px + mx * 0.35, py + my * 0.25, pz)
      root.rotation.set(
        k.rot[0] + my * -0.12 + Math.sin(time * 0.5) * 0.03,
        k.rot[1] +
          mx * 0.3 +
          Math.sin(time * 0.35) * 0.1 +
          kick +
          (1 - e) * 2.4,
        k.rot[2] + Math.sin(time * 0.4) * 0.02
      )
      root.scale.setScalar(Math.max(sc * (0.25 + 0.75 * e), 0.001))
      root.visible = dim > 0.02 && sc > 0.01

      // ---- Parts: float + explode ----
      pillarMeshes.forEach(({ group, home, dir, idx }) => {
        const bob = Math.sin(time * 0.9 + idx * 1.7) * 0.06
        const orbit = spread * 0.9 * (idx % 2 ? 1 : -1)
        tmp.copy(dir).multiplyScalar(spread * 2.4)
        tmp.applyAxisAngle(THREE.Object3D.DEFAULT_UP, orbit)
        group.position.set(
          home.x + tmp.x + mx * 0.12 * (idx + 1),
          bob + spread * 1.3 * (idx % 2 ? 1 : -0.6),
          home.z + tmp.z
        )
        group.rotation.set(
          spread * 0.35 * (idx % 2 ? 1 : -1),
          spread * 0.7 * (idx % 2 ? -1 : 1),
          0
        )
      })

      // ---- Plate dissolves into the fly-through ----
      const slab = Math.max(k.slab, 0.001) * (0.2 + 0.8 * e)
      plateGroup.scale.setScalar(slab)
      plateGroup.position.y = Math.sin(time * 0.9 + 4) * 0.05 + spread * 1.2
      plateGroup.rotation.y = spread * 0.9
      letter.rotation.z = Math.sin(time * 0.8) * 0.04

      // ---- Brightness / glow ----
      tinted.forEach(({ mat, base, emissive }) => {
        mat.color.copy(base).multiplyScalar(dim)
        mat.emissive.copy(base).multiplyScalar(dim)
        mat.emissiveIntensity = emissive * (0.7 + k.glow * 0.5)
      })
      edgeMats.forEach((m) => {
        m.opacity = 0.45 * Math.min(dim * 1.6, 1)
      })
      panelMats.forEach((m) => {
        m.opacity = 0.16 * dim
      })
      glass.opacity = 0.1 * dim
      letterGlowMat.opacity = Math.min(dim * 0.8, 0.7) * (0.6 + k.glow * 0.2)
      scene.environmentIntensity = 0.55 * Math.max(dim, 0.2)
      rim.intensity = 120 * (0.4 + dim)

      glow.position.set(px, py, pz - 2)
      const glowSize = Math.max(sc, 1) * 7.5
      glow.scale.set(glowSize, glowSize, 1)
      glowMat.opacity =
        Math.min(0.15 + k.glow * 0.28, 0.9) * (root.visible ? 1 : 0.2) * e

      // ---- Dust: drifts toward the camera, rushes during fly-through ----
      const rush = 0.02 + Math.abs(kick) * 0.25 + k.flash * 1.4
      const arr = dustGeo.attributes.position as THREE.BufferAttribute
      for (let i = 0; i < DUST; i++) {
        let z = arr.getZ(i) + rush * motion
        if (z > 20) z = -50
        arr.setZ(i, z)
      }
      arr.needsUpdate = true
      dustMat.size = 0.3 + k.flash * 0.6

      // ---- Camera parallax ----
      camX += (mx * 1.2 - camX) * 0.04
      camY += (my * 0.8 - camY) * 0.04
      camera.position.set(camX, camY, narrow ? 21 : 17)
      camera.lookAt(0, 0, 0)

      // ---- Keep the 3D "B" facing the camera ----
      root.updateMatrixWorld(true)
      plateGroup.getWorldQuaternion(qParent)
      letterGroup.quaternion.copy(qParent.invert()).multiply(camera.quaternion)

      // ---- Flash overlay ----
      if (flashRef.current) flashRef.current.style.opacity = String(k.flash * e)

      renderer.render(scene, camera)
    }

    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf)
      else {
        clock.getDelta()
        raf = requestAnimationFrame(render)
      }
    }
    document.addEventListener('visibilitychange', onVisibility)
    raf = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.Line)
          o.geometry.dispose()
      })
      tinted.forEach(({ mat }) => mat.dispose())
      edgeMats.forEach((m) => m.dispose())
      panelMats.forEach((m) => m.dispose())
      glass.dispose()
      letterGlowMat.dispose()
      glowMat.dispose()
      dustMat.dispose()
      dustGeo.dispose()
      glowTex.dispose()
      glowTexLetter.dispose()
      faceTex.dispose()
      envTarget.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === mount)
        mount.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <>
      <div
        ref={mountRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      />
      {/* Light burst while flying through the logo */}
      <div
        ref={flashRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[2] opacity-0"
        style={{
          mixBlendMode: 'screen',
          background:
            'radial-gradient(circle at 50% 50%, rgba(191,219,254,0.9) 0%, rgba(37,99,235,0.55) 30%, rgba(37,99,235,0) 70%)',
        }}
      />
    </>
  )
}
