import * as THREE from 'three'

const BG_HEX = 0x101114
const TEAL_HEX = 0x2dd4bf
const SILVER_HEX = 0xe5e7eb
const CHASSIS_BODY = 0x242834
const CHASSIS_TRIM = 0x353b4a
const KEY_DARK = 0x14171f

// 5-chapter camera/rig choreography aligned to each section's open viewport zone
const DESKTOP_KEYFRAMES = [
  { p: 0.0, pos: [2.04, 0.06, -0.15], rot: [0.16, -0.44, 0.02], explode: 0.08, scale: 0.82 },
  { p: 0.24, pos: [-1.86, 0.36, -0.2], rot: [0.2, 0.44, -0.02], explode: 0.42, scale: 0.78 },
  { p: 0.5, pos: [0.0, -1.62, -2.7], rot: [0.36, 0.16, 0.0], explode: 0.24, scale: 0.76 },
  { p: 0.76, pos: [2.2, 0.08, -0.28], rot: [0.24, -0.48, 0.02], explode: 0.22, scale: 0.74 },
  { p: 1.0, pos: [2.32, -0.04, -0.52], rot: [0.18, -0.46, 0.02], explode: 0.1, scale: 0.72 },
]

const MOBILE_KEYFRAMES = [
  { p: 0.0, pos: [0.0, -0.96, -3.85], rot: [0.18, -0.32, 0.02], explode: 0.06, scale: 0.52 },
  { p: 0.24, pos: [0.0, 0.05, -3.6], rot: [0.18, 0.36, -0.02], explode: 0.32, scale: 0.55 },
  { p: 0.5, pos: [0.0, -1.28, -3.7], rot: [0.34, 0.18, 0.0], explode: 0.22, scale: 0.55 },
  { p: 0.76, pos: [0.0, 0.08, -3.6], rot: [0.24, -0.42, 0.02], explode: 0.24, scale: 0.55 },
  { p: 1.0, pos: [0.0, -0.52, -3.65], rot: [0.18, -0.4, 0.02], explode: 0.08, scale: 0.54 },
]

const CODE_LINES = [
  [['import ', '#9CA3AF'], ['{ authorizePayment } ', '#FFFFFF'], ['from ', '#9CA3AF'], ["'@/api/adyen'", '#2DD4BF']],
  [['import ', '#9CA3AF'], ['{ createSocket } ', '#FFFFFF'], ['from ', '#9CA3AF'], ["'@/lib/realtime'", '#2DD4BF']],
  [['', '#FFFFFF']],
  [['export async function ', '#D1D5DB'], ['shipOrder', '#FFFFFF'], ['(id: ', '#D1D5DB'], ['string', '#2DD4BF'], [') {', '#D1D5DB']],
  [['  const ', '#9CA3AF'], ['tx = ', '#FFFFFF'], ['await ', '#9CA3AF'], ['authorizePayment', '#2DD4BF'], ['(id)', '#FFFFFF']],
  [['  await ', '#9CA3AF'], ['db.orders.upsert', '#2DD4BF'], ['({ id, status: ', '#FFFFFF'], ["'PAID'", '#2DD4BF'], [' })', '#FFFFFF']],
  [['  createSocket().emit(', '#D1D5DB'], ["'order:live'", '#2DD4BF'], [', tx)', '#FFFFFF']],
  [['  return ', '#9CA3AF'], ['{ ok: ', '#FFFFFF'], ['true', '#2DD4BF'], [', ms: ', '#FFFFFF'], ['14', '#2DD4BF'], [' }', '#FFFFFF']],
  [['}', '#D1D5DB']],
]

const TERMINAL_LOGS = [
  '$ npm run dev --turbo',
  '▸ [UI]  Next.js App Router ready (14ms)',
  '▸ [API] GraphQL + Adyen 3DS2 verified',
  '▸ [WS]  Socket.io stream synced · 60fps',
  '▸ [DB]  MongoDB cluster connected',
  '✓ Build healthy · Ready to ship',
]

const CHAPTER_LABELS = [
  '01 · CODE → BUILD',
  '02 · ARCHITECTURE EXPAND',
  '03 · PRODUCTION PIPELINE',
  '04 · FULL-STACK MATRIX',
  '05 · READY TO COLLABORATE',
]

const EXPLORER_FILES = [
  { label: 'src/', indent: 0, color: '#FFFFFF' },
  { label: 'Checkout.tsx', indent: 1, color: '#2DD4BF' },
  { label: 'LiveCourt.tsx', indent: 1, color: '#D1D5DB' },
  { label: 'api/adyen.ts', indent: 1, color: '#D1D5DB' },
  { label: 'api/socket.ts', indent: 1, color: '#D1D5DB' },
  { label: 'db/schema.ts', indent: 1, color: '#2DD4BF' },
]

function lerp(a, b, t) {
  return a + (b - a) * t
}

function smoothstep(t) {
  return t * t * (3 - 2 * t)
}

function sampleKeyframes(keyframes, progress) {
  const clamped = Math.max(0, Math.min(1, progress))
  for (let i = 0; i < keyframes.length - 1; i++) {
    const k0 = keyframes[i]
    const k1 = keyframes[i + 1]
    if (clamped >= k0.p && clamped <= k1.p) {
      const span = k1.p - k0.p || 1
      const t = smoothstep((clamped - k0.p) / span)
      return {
        pos: [
          lerp(k0.pos[0], k1.pos[0], t),
          lerp(k0.pos[1], k1.pos[1], t),
          lerp(k0.pos[2], k1.pos[2], t),
        ],
        rot: [
          lerp(k0.rot[0], k1.rot[0], t),
          lerp(k0.rot[1], k1.rot[1], t),
          lerp(k0.rot[2], k1.rot[2], t),
        ],
        explode: lerp(k0.explode, k1.explode, t),
        scale: lerp(k0.scale, k1.scale, t),
      }
    }
  }
  const last = keyframes[keyframes.length - 1]
  return { pos: [...last.pos], rot: [...last.rot], explode: last.explode, scale: last.scale }
}

function createCurvedDisplayGeometry(width, height, curveDepth, segX = 20) {
  const geo = new THREE.PlaneGeometry(width, height, segX, 1)
  const pos = geo.attributes.position
  const halfW = width * 0.5
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const norm = x / halfW
    // Concave wrap: center at z=0, edges curve smoothly toward viewer at +z
    pos.setZ(i, norm * norm * curveDepth)
  }
  geo.computeVertexNormals()
  return geo
}

function createLiveIdeController() {
  const W = 512
  const H = 320

  const staticCanvas = document.createElement('canvas')
  staticCanvas.width = W
  staticCanvas.height = H
  const sctx = staticCanvas.getContext('2d')

  sctx.fillStyle = '#0A0B0E'
  sctx.fillRect(0, 0, W, H)

  // Window header bar
  sctx.fillStyle = '#151820'
  sctx.fillRect(0, 0, W, 26)
  sctx.strokeStyle = 'rgba(255,255,255,0.12)'
  sctx.beginPath()
  sctx.moveTo(0, 26)
  sctx.lineTo(W, 26)
  sctx.stroke()

  const dots = ['#6B7280', '#9CA3AF', '#2DD4BF']
  dots.forEach((c, idx) => {
    sctx.fillStyle = c
    sctx.beginPath()
    sctx.arc(14 + idx * 12, 13, 3.2, 0, Math.PI * 2)
    sctx.fill()
  })

  sctx.fillStyle = '#FFFFFF'
  sctx.font = '600 9px monospace'
  sctx.fillText('rajesh.dev — fullstack-pipeline', 58, 16)

  // File explorer sidebar
  sctx.fillStyle = '#101218'
  sctx.fillRect(0, 26, 108, H - 26)
  sctx.strokeStyle = 'rgba(255,255,255,0.1)'
  sctx.beginPath()
  sctx.moveTo(108, 26)
  sctx.lineTo(108, H)
  sctx.stroke()

  sctx.fillStyle = '#9CA3AF'
  sctx.font = '600 7px monospace'
  sctx.fillText('LIVE PACKETS / SEC', 10, 254)

  // Editor line numbers
  sctx.font = '400 8px monospace'
  sctx.fillStyle = '#4B5563'
  for (let i = 0; i < CODE_LINES.length; i++) {
    sctx.fillText(String(i + 1).padStart(2, ' '), 118, 52 + i * 17)
  }

  // Bottom Terminal container
  sctx.fillStyle = '#07080B'
  sctx.fillRect(109, 212, W - 109, H - 212)
  sctx.strokeStyle = 'rgba(45, 212, 191, 0.42)'
  sctx.beginPath()
  sctx.moveTo(109, 212)
  sctx.lineTo(W, 212)
  sctx.stroke()

  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.generateMipmaps = false
  tex.minFilter = THREE.LinearFilter
  tex.magFilter = THREE.LinearFilter

  const draw = (timeSec, scrollProgress) => {
    const chapterIdx = Math.min(4, Math.floor(scrollProgress * 4.99))
    const cycleChars = Math.floor((timeSec * 24) % 300) + 55
    const blinkOn = Math.floor(timeSec * 2) % 2 === 0

    ctx.drawImage(staticCanvas, 0, 0)

    // Active scroll chapter tag
    ctx.fillStyle = '#2DD4BF'
    ctx.font = '600 8px monospace'
    const tag = CHAPTER_LABELS[chapterIdx]
    ctx.fillText(tag, W - 14 - ctx.measureText(tag).width, 16)

    // Explorer selection & file tree
    const activeFile = 1 + (Math.floor(timeSec / 2.2) % 5)
    ctx.font = '400 8px monospace'
    EXPLORER_FILES.forEach((f, idx) => {
      if (idx === activeFile) {
        ctx.fillStyle = 'rgba(45, 212, 191, 0.18)'
        ctx.fillRect(5, 38 + idx * 17, 98, 14)
      }
      ctx.fillStyle = f.color
      ctx.fillText(f.label, 11 + f.indent * 8, 48 + idx * 17)
    })

    // Telemetry spectrum bars
    for (let b = 0; b < 12; b++) {
      const h = 5 + Math.abs(Math.sin(timeSec * 3.5 + b * 0.65)) * 22
      ctx.fillStyle = b % 3 === 0 ? '#2DD4BF' : 'rgba(255,255,255,0.32)'
      ctx.fillRect(10 + b * 7.5, 296 - h, 4.5, h)
    }

    // Syntax-highlighted typing animation
    ctx.font = '400 9px monospace'
    let charBudget = cycleChars
    let cursorX = 140
    let cursorY = 52

    CODE_LINES.forEach((tokens, rowIdx) => {
      const y = 52 + rowIdx * 17
      let x = 140
      for (const [text, color] of tokens) {
        if (charBudget <= 0) break
        const slice = text.slice(0, charBudget)
        ctx.fillStyle = color
        ctx.fillText(slice, x, y)
        x += ctx.measureText(slice).width
        charBudget -= slice.length
        cursorX = x
        cursorY = y
      }
    })

    if (blinkOn) {
      ctx.fillStyle = '#2DD4BF'
      ctx.fillRect(cursorX + 2, cursorY - 8, 5, 10)
    }

    // Streaming Terminal output
    const visibleLogs = 1 + (Math.floor(timeSec * 1.4) % TERMINAL_LOGS.length)
    ctx.font = '400 8px monospace'
    for (let i = 0; i < visibleLogs; i++) {
      const line = TERMINAL_LOGS[i]
      ctx.fillStyle = line.startsWith('✓') || line.startsWith('▸') ? '#2DD4BF' : '#FFFFFF'
      ctx.fillText(line, 122, 232 + i * 14)
    }

    tex.needsUpdate = true
  }

  draw(1.5, 0)
  return { tex, draw }
}

function createUiCardTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 340
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#0C0E13'
  ctx.fillRect(0, 0, 512, 340)

  ctx.fillStyle = '#171A23'
  ctx.fillRect(0, 0, 512, 46)
  ctx.fillStyle = '#2DD4BF'
  ctx.beginPath()
  ctx.arc(24, 23, 6, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#FFFFFF'
  ctx.font = '600 16px sans-serif'
  ctx.fillText('Browser UI · React / Next.js', 44, 29)

  ctx.fillStyle = '#1F2430'
  ctx.fillRect(28, 66, 456, 56)
  ctx.fillStyle = '#FFFFFF'
  ctx.font = '600 15px monospace'
  ctx.fillText('SSR + Client Hydration · 14ms', 46, 100)
  ctx.fillStyle = '#2DD4BF'
  ctx.fillRect(390, 84, 74, 20)
  ctx.fillStyle = '#101114'
  ctx.font = '700 11px monospace'
  ctx.fillText('READY', 409, 98)

  ctx.fillStyle = '#171A23'
  ctx.fillRect(28, 140, 218, 170)
  ctx.fillRect(266, 140, 218, 170)

  ctx.fillStyle = '#2DD4BF'
  ctx.font = '600 13px monospace'
  ctx.fillText('RH Checkout', 44, 172)
  ctx.fillStyle = '#D1D5DB'
  ctx.fillRect(44, 194, 166, 10)
  ctx.fillStyle = '#6B7280'
  ctx.fillRect(44, 216, 140, 10)
  ctx.fillRect(44, 238, 118, 10)

  ctx.fillStyle = '#FFFFFF'
  ctx.font = '600 13px monospace'
  ctx.fillText('Husker Live', 282, 172)
  ctx.fillStyle = '#2DD4BF'
  ctx.fillRect(282, 194, 152, 10)
  ctx.fillStyle = '#6B7280'
  ctx.fillRect(282, 216, 170, 10)
  ctx.fillRect(282, 238, 126, 10)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.generateMipmaps = false
  tex.minFilter = THREE.LinearFilter
  tex.magFilter = THREE.LinearFilter
  return tex
}

export async function buildDeveloperScene(canvas) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
  })
  let currentDpr = Math.min(window.devicePixelRatio || 1, 1.25)
  renderer.setPixelRatio(currentDpr)
  renderer.setSize(window.innerWidth, window.innerHeight, false)
  renderer.setClearColor(BG_HEX, 1)
  renderer.toneMapping = THREE.NoToneMapping

  const scene = new THREE.Scene()
  scene.background = new THREE.Color(BG_HEX)

  const camera = new THREE.PerspectiveCamera(35, window.innerWidth / window.innerHeight, 0.1, 45)
  camera.position.set(0, 0.56, 6.8)
  camera.lookAt(0, 0.06, 0)

  const disposables = []
  const track = (item) => {
    disposables.push(item)
    return item
  }

  // Lightweight 3-light studio rig (cuts Phong fragment cost without losing metal bevel contrast)
  const hemi = new THREE.HemisphereLight(0xf3f4f6, 0x0b0c10, 1.05)
  scene.add(hemi)

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.85)
  keyLight.position.set(4.5, 6.5, 5.5)
  scene.add(keyLight)

  const rimLight = new THREE.DirectionalLight(0x9eead9, 1.35)
  rimLight.position.set(-5.5, 3.2, -3.5)
  scene.add(rimLight)

  // Fast, high-contrast brushed hardware shaders + zero-glare self-lit OLED screen materials
  const matChassis = track(
    new THREE.MeshPhongMaterial({ color: CHASSIS_BODY, specular: 0x4b5563, shininess: 48 }),
  )
  const matChassisTrim = track(
    new THREE.MeshPhongMaterial({ color: CHASSIS_TRIM, specular: 0x9ca3af, shininess: 72 }),
  )
  const matKeyCap = track(
    new THREE.MeshPhongMaterial({ color: KEY_DARK, specular: 0x374151, shininess: 28 }),
  )
  const matSilver = track(
    new THREE.MeshPhongMaterial({ color: SILVER_HEX, specular: 0xffffff, shininess: 95 }),
  )
  const matTeal = track(
    new THREE.MeshPhongMaterial({
      color: TEAL_HEX,
      emissive: TEAL_HEX,
      emissiveIntensity: 0.65,
      specular: 0xffffff,
      shininess: 80,
    }),
  )
  const matPacketHalo = track(
    new THREE.MeshBasicMaterial({
      color: TEAL_HEX,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  )
  const matPacketCore = track(new THREE.MeshBasicMaterial({ color: 0xffffff }))
  const matEdge = track(new THREE.LineBasicMaterial({ color: 0x9ca3af, transparent: true, opacity: 0.28 }))
  const matPipe = track(new THREE.MeshBasicMaterial({ color: TEAL_HEX, transparent: true, opacity: 0.32 }))

  const ide = createLiveIdeController()
  track(ide.tex)
  // Glare-free crisp OLED panel (toneMapped false so white/teal code never muddies or blooms glare)
  const matScreen = track(
    new THREE.MeshBasicMaterial({
      map: ide.tex,
      toneMapped: false,
    }),
  )

  const uiTex = track(createUiCardTexture())
  const matUiScreen = track(
    new THREE.MeshBasicMaterial({
      map: uiTex,
      toneMapped: false,
    }),
  )

  const addEdges = (parent, geo) => {
    const edgeGeo = track(new THREE.EdgesGeometry(geo, 32))
    parent.add(new THREE.LineSegments(edgeGeo, matEdge))
  }

  // Root Assembly
  const rig = new THREE.Group()
  scene.add(rig)

  const floatGroup = new THREE.Group()
  rig.add(floatGroup)

  // ── 1. Precision Aluminum Control Deck + Elevated 55-Key QWERTY Matrix ──
  const deck = new THREE.Group()
  deck.position.set(0, -0.44, 0.34)
  floatGroup.add(deck)

  const DECK_H = 0.068
  const DECK_TOP_Y = DECK_H * 0.5 // Top plane exact at +0.034

  const baseGeo = track(new THREE.BoxGeometry(2.18, DECK_H, 1.18))
  deck.add(new THREE.Mesh(baseGeo, matChassisTrim))
  addEdges(deck, baseGeo)

  // Hairline silver perimeter deck inlay + recessed obsidian Force Touch trackpad
  const padRimGeo = track(new THREE.BoxGeometry(0.76, 0.008, 0.34))
  const padRim = new THREE.Mesh(padRimGeo, matSilver)
  padRim.position.set(0, DECK_TOP_Y + 0.004, 0.36)
  deck.add(padRim)

  const padGeo = track(new THREE.BoxGeometry(0.73, 0.01, 0.31))
  const pad = new THREE.Mesh(padGeo, matKeyCap)
  pad.position.set(0, DECK_TOP_Y + 0.006, 0.36)
  deck.add(pad)

  // Front Type-C status bar
  const notchGeo = track(new THREE.BoxGeometry(0.42, 0.014, 0.018))
  const notch = new THREE.Mesh(notchGeo, matTeal)
  notch.position.set(0, 0.0, 0.596)
  deck.add(notch)

  // Recessed keywell basin + Instanced 55 physical beveled keycaps (1 GPU draw call)
  const wellGeo = track(new THREE.BoxGeometry(1.88, 0.006, 0.62))
  const keyWell = new THREE.Mesh(wellGeo, matChassis)
  keyWell.position.set(0, DECK_TOP_Y + 0.003, -0.15)
  deck.add(keyWell)

  const keyCapGeo = track(new THREE.BoxGeometry(0.112, 0.018, 0.09))
  const keyPositions = []
  const rowCounts = [13, 13, 12, 11]
  for (let r = 0; r < rowCounts.length; r++) {
    const cols = rowCounts[r]
    const span = (cols - 1) * 0.135
    const xStart = -span * 0.5
    const zPos = -0.36 + r * 0.118
    for (let c = 0; c < cols; c++) {
      keyPositions.push({ x: xStart + c * 0.135, z: zPos })
    }
  }
  const keyMesh = new THREE.InstancedMesh(keyCapGeo, matKeyCap, keyPositions.length)
  const dummy = new THREE.Object3D()
  keyPositions.forEach((k, idx) => {
    dummy.position.set(k.x, DECK_TOP_Y + 0.014, k.z)
    dummy.rotation.set(0, 0, 0)
    dummy.scale.set(1, 1, 1)
    dummy.updateMatrix()
    keyMesh.setMatrixAt(idx, dummy.matrix)
  })
  keyMesh.instanceMatrix.needsUpdate = true
  deck.add(keyMesh)

  // Spacebar + glowing Electric Teal Esc & Enter key accents
  const spaceGeo = track(new THREE.BoxGeometry(0.7, 0.018, 0.09))
  const spaceKey = new THREE.Mesh(spaceGeo, matKeyCap)
  spaceKey.position.set(-0.04, DECK_TOP_Y + 0.014, 0.11)
  deck.add(spaceKey)

  const escKeyGeo = track(new THREE.BoxGeometry(0.115, 0.02, 0.09))
  const escKey = new THREE.Mesh(escKeyGeo, matTeal)
  escKey.position.set(-0.81, DECK_TOP_Y + 0.015, -0.36)
  deck.add(escKey)

  const enterKeyGeo = track(new THREE.BoxGeometry(0.16, 0.02, 0.09))
  const enterKey = new THREE.Mesh(enterKeyGeo, matTeal)
  enterKey.position.set(0.76, DECK_TOP_Y + 0.015, -0.124)
  deck.add(enterKey)

  // Articulated Twin CNC Hinge Struts behind the keyboard rows connecting deck -> display
  const hingeGeo = track(new THREE.CylinderGeometry(0.024, 0.03, 0.36, 12))
  for (const hx of [-0.56, 0.56]) {
    const strut = new THREE.Mesh(hingeGeo, matSilver)
    strut.position.set(hx, 0.16, -0.56)
    strut.rotation.x = -0.22
    deck.add(strut)
  }

  // ── 2. Sculpted Curved Pro Display (Clear Screen + Spine Safely Behind Display) ──
  const screenGroup = new THREE.Group()
  screenGroup.position.set(0, 0.58, -0.36)
  screenGroup.rotation.x = 0.08
  floatGroup.add(screenGroup)

  const curvedScreenGeo = track(createCurvedDisplayGeometry(2.26, 1.34, 0.14, 20))
  screenGroup.add(new THREE.Mesh(curvedScreenGeo, matScreen))

  // Concave aluminum shell placed cleanly BEHIND the OLED screen (z = -0.028)
  const curvedShellGeo = track(createCurvedDisplayGeometry(2.38, 1.46, 0.145, 20))
  const screenBackMat = track(
    new THREE.MeshPhongMaterial({
      color: CHASSIS_BODY,
      specular: 0x6b7280,
      shininess: 60,
      side: THREE.DoubleSide,
    }),
  )
  const screenBack = new THREE.Mesh(curvedShellGeo, screenBackMat)
  screenBack.position.z = -0.028
  screenGroup.add(screenBack)

  // Subtle curved outer frame outline around the monitor bezel
  addEdges(screenGroup, curvedShellGeo)

  // Rear cooling spine strictly BEHIND screenBack (negative Z, never crossing the OLED!)
  const spineGeo = track(new THREE.BoxGeometry(0.32, 1.16, 0.04))
  const rearSpine = new THREE.Mesh(spineGeo, matChassisTrim)
  rearSpine.position.set(0, 0, -0.068)
  screenGroup.add(rearSpine)

  // Top center sensor notch + active camera LED dot
  const sensorBarGeo = track(new THREE.BoxGeometry(0.26, 0.024, 0.022))
  const sensorBar = new THREE.Mesh(sensorBarGeo, matKeyCap)
  sensorBar.position.set(0, 0.695, 0.008)
  screenGroup.add(sensorBar)

  const camDotGeo = track(new THREE.SphereGeometry(0.011, 8, 8))
  const camDot = new THREE.Mesh(camDotGeo, matTeal)
  camDot.position.set(0, 0.695, 0.02)
  screenGroup.add(camDot)

  // ── 3. Orbiting Full-Stack Architecture Satellites (Zero Overlap on Code Screen) ──
  // Frontend UI Module (Retina Telemetry Tablet positioned cleanly upper-left)
  const uiMod = new THREE.Group()
  const uiFrameGeo = track(new THREE.BoxGeometry(1.02, 0.68, 0.042))
  uiMod.add(new THREE.Mesh(uiFrameGeo, matChassisTrim))
  addEdges(uiMod, uiFrameGeo)
  const uiFaceGeo = track(new THREE.PlaneGeometry(0.94, 0.6))
  const uiFace = new THREE.Mesh(uiFaceGeo, matUiScreen)
  uiFace.position.z = 0.022
  uiMod.add(uiFace)
  floatGroup.add(uiMod)

  // Node / GraphQL Edge Server Blade (with Instanced CNC Cooling Fins)
  const apiMod = new THREE.Group()
  const apiGeo = track(new THREE.BoxGeometry(0.94, 0.24, 0.62))
  apiMod.add(new THREE.Mesh(apiGeo, matChassisTrim))
  addEdges(apiMod, apiGeo)

  const finGeo = track(new THREE.BoxGeometry(0.028, 0.048, 0.54))
  const finCount = 10
  const fins = new THREE.InstancedMesh(finGeo, matChassis, finCount)
  for (let i = 0; i < finCount; i++) {
    dummy.position.set(-0.36 + i * 0.08, 0.144, 0)
    dummy.rotation.set(0, 0, 0)
    dummy.scale.set(1, 1, 1)
    dummy.updateMatrix()
    fins.setMatrixAt(i, dummy.matrix)
  }
  fins.instanceMatrix.needsUpdate = true
  apiMod.add(fins)

  const ledGeo = track(new THREE.SphereGeometry(0.024, 8, 8))
  for (let i = 0; i < 3; i++) {
    const led = new THREE.Mesh(ledGeo, i === 0 ? matTeal : matSilver)
    led.position.set(-0.31 + i * 0.1, 0.01, 0.316)
    apiMod.add(led)
  }
  const apiBarGeo = track(new THREE.BoxGeometry(0.42, 0.026, 0.018))
  const apiBar = new THREE.Mesh(apiBarGeo, matTeal)
  apiBar.position.set(0.16, 0.01, 0.314)
  apiMod.add(apiBar)
  floatGroup.add(apiMod)

  // Clustered 3-Tier Database Engine with Glowing Coaxial Core Spine
  const dbMod = new THREE.Group()
  const diskGeo = track(new THREE.CylinderGeometry(0.34, 0.34, 0.1, 20))
  const ringGeo = track(new THREE.CylinderGeometry(0.35, 0.35, 0.02, 20))
  for (let i = 0; i < 3; i++) {
    const disk = new THREE.Mesh(diskGeo, matChassisTrim)
    disk.position.y = (i - 1) * 0.17
    dbMod.add(disk)
    if (i < 2) {
      const band = new THREE.Mesh(ringGeo, i === 0 ? matTeal : matSilver)
      band.position.y = (i - 1) * 0.17 + 0.085
      dbMod.add(band)
    }
  }
  const coreSpineGeo = track(new THREE.CylinderGeometry(0.085, 0.085, 0.54, 14))
  dbMod.add(new THREE.Mesh(coreSpineGeo, matTeal))
  const capGeo = track(new THREE.CylinderGeometry(0.17, 0.21, 0.028, 16))
  const topCap = new THREE.Mesh(capGeo, matSilver)
  topCap.position.y = 0.23
  dbMod.add(topCap)
  floatGroup.add(dbMod)

  // ── 4. Kinetic Fiber Pipelines & Additive Data Packets ──
  const pipeDefinitions = [
    { start: new THREE.Vector3(0.42, 0.16, -0.08), mid: new THREE.Vector3(0.95, 0.3, 0.18), end: new THREE.Vector3(1.12, 0.06, 0.3) },
    { start: new THREE.Vector3(1.12, 0.06, 0.3), mid: new THREE.Vector3(0.08, -0.34, 0.72), end: new THREE.Vector3(-1.06, -0.28, 0.44) },
    { start: new THREE.Vector3(-1.06, -0.28, 0.44), mid: new THREE.Vector3(-1.42, 0.38, 0.12), end: new THREE.Vector3(-1.42, 1.0, -0.08) },
  ]

  const packets = []
  const packetHaloGeo = track(new THREE.SphereGeometry(0.056, 8, 8))
  const packetCoreGeo = track(new THREE.SphereGeometry(0.024, 8, 8))

  pipeDefinitions.forEach((def, idx) => {
    const curve = new THREE.CatmullRomCurve3([def.start, def.mid, def.end])
    const tubeGeo = track(new THREE.TubeGeometry(curve, 20, 0.008, 6, false))
    floatGroup.add(new THREE.Mesh(tubeGeo, matPipe))

    for (let p = 0; p < 2; p++) {
      const packetGroup = new THREE.Group()
      packetGroup.add(new THREE.Mesh(packetHaloGeo, matPacketHalo))
      packetGroup.add(new THREE.Mesh(packetCoreGeo, matPacketCore))
      floatGroup.add(packetGroup)
      packets.push({
        curve,
        mesh: packetGroup,
        speed: 0.38 + idx * 0.05,
        offset: p * 0.5 + idx * 0.22,
      })
    }
  })

  // ── 5. Gyroscope Orbit Rings, Instanced Radial Compass Ticks & Particle Field ──
  const ring1Geo = track(new THREE.TorusGeometry(1.78, 0.005, 6, 64))
  const ring1Mat = track(new THREE.MeshBasicMaterial({ color: TEAL_HEX, transparent: true, opacity: 0.28 }))
  const orbitRing1 = new THREE.Mesh(ring1Geo, ring1Mat)
  orbitRing1.rotation.set(Math.PI / 2.25, 0.18, 0)
  orbitRing1.position.y = -0.28
  floatGroup.add(orbitRing1)

  const ring2Geo = track(new THREE.TorusGeometry(2.02, 0.004, 6, 64))
  const ring2Mat = track(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.1 }))
  const orbitRing2 = new THREE.Mesh(ring2Geo, ring2Mat)
  orbitRing2.rotation.set(Math.PI / 2.6, -0.24, 0)
  orbitRing2.position.y = -0.24
  floatGroup.add(orbitRing2)

  const tickCount = 24
  const tickGeo = track(new THREE.BoxGeometry(0.012, 0.006, 0.055))
  const ticks = new THREE.InstancedMesh(tickGeo, ring1Mat, tickCount)
  for (let i = 0; i < tickCount; i++) {
    const a = (i / tickCount) * Math.PI * 2
    dummy.position.set(Math.cos(a) * 1.78, Math.sin(a) * 1.78, 0)
    dummy.rotation.set(0, 0, a)
    dummy.scale.set(1, 1, 1)
    dummy.updateMatrix()
    ticks.setMatrixAt(i, dummy.matrix)
  }
  ticks.instanceMatrix.needsUpdate = true
  orbitRing1.add(ticks)

  const particleCount = 72
  const particlePositions = new Float32Array(particleCount * 3)
  for (let i = 0; i < particleCount; i++) {
    const angle = (i / particleCount) * Math.PI * 2
    const rad = 1.28 + ((i * 37) % 100) * 0.014
    particlePositions[i * 3] = Math.cos(angle) * rad
    particlePositions[i * 3 + 1] = (((i * 53) % 100) / 100 - 0.5) * 2.1
    particlePositions[i * 3 + 2] = Math.sin(angle) * rad
  }
  const particleGeo = track(new THREE.BufferGeometry())
  particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3))
  const particleMat = track(
    new THREE.PointsMaterial({
      color: TEAL_HEX,
      size: 0.025,
      transparent: true,
      opacity: 0.42,
    }),
  )
  const particles = new THREE.Points(particleGeo, particleMat)
  floatGroup.add(particles)

  // Bottom "depth runway": a restrained spatial navigation layer that makes scrolling
  // feel continuous instead of like separate 3D chapter snapshots.
  const runway = new THREE.Group()
  runway.position.set(0, -2.18, -1.2)
  runway.rotation.x = -0.08
  scene.add(runway)

  const runwayGrid = track(new THREE.GridHelper(7.2, 18, TEAL_HEX, 0x343945))
  runwayGrid.position.y = 0
  runwayGrid.material.transparent = true
  runwayGrid.material.opacity = 0.16
  runway.add(runwayGrid)

  const runwayCurveMat = track(
    new THREE.MeshBasicMaterial({
      color: TEAL_HEX,
      transparent: true,
      opacity: 0.38,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  )
  const runwayNodes = []
  for (let i = 0; i < 5; i++) {
    const nodeGeo = track(new THREE.SphereGeometry(i === 0 ? 0.055 : 0.038, 10, 10))
    const node = new THREE.Mesh(nodeGeo, i === 0 ? matTeal : runwayCurveMat)
    node.position.set((i - 2) * 0.72, 0.028, 0.24)
    runway.add(node)
    runwayNodes.push(node)
  }

  const runwayPacketGeo = track(new THREE.BoxGeometry(0.07, 0.018, 0.07))
  const runwayPackets = []
  for (let i = 0; i < 11; i++) {
    const packet = new THREE.Mesh(runwayPacketGeo, i % 3 === 0 ? matTeal : matSilver)
    packet.position.set(((i * 1.77) % 5.4) - 2.7, 0.035, -2.2 + (i % 4) * 0.42)
    runway.add(packet)
    runwayPackets.push(packet)
  }

  const runwayStartGeo = track(new THREE.CapsuleGeometry(0.018, 0.48, 4, 8))
  const runwayStart = new THREE.Mesh(runwayStartGeo, runwayCurveMat)
  runwayStart.rotation.z = Math.PI / 2
  runwayStart.position.set(-2.9, 0.04, 0.24)
  runway.add(runwayStart)

  // Async shader compilation so startup never stalls main UI paint
  if (typeof renderer.compileAsync === 'function') {
    try {
      await renderer.compileAsync(scene, camera)
    } catch {
      renderer.compile(scene, camera)
    }
  } else {
    renderer.compile(scene, camera)
  }

  let currentScroll = 0
  let targetScrollRef = 0
  let currentPointerX = 0
  let currentPointerY = 0
  let elapsed = 0
  let lastTexDraw = -1
  let lastChapterDrawn = -1
  let isMobileCached = window.innerWidth < 768
  let slowFrameStreak = 0

  const renderFrame = (scroll, px, py, timeSec, reducedMotion) => {
    const keyframes = isMobileCached ? MOBILE_KEYFRAMES : DESKTOP_KEYFRAMES
    const target = sampleKeyframes(keyframes, scroll)

    rig.position.set(target.pos[0], target.pos[1], target.pos[2])
    rig.scale.setScalar(target.scale)

    const swayX = reducedMotion ? 0 : py * 0.06
    const swayY = reducedMotion ? 0 : px * 0.08
    rig.rotation.set(target.rot[0] + swayX, target.rot[1] + swayY, target.rot[2])

    if (!reducedMotion) {
      floatGroup.position.y = Math.sin(timeSec * 1.1) * 0.05
      floatGroup.rotation.y = Math.sin(timeSec * 0.45) * 0.055
      particles.rotation.y = timeSec * 0.08
      orbitRing1.rotation.z = timeSec * 0.18
      orbitRing2.rotation.z = -timeSec * 0.12

      runway.position.y = -2.18 + Math.sin(timeSec * 0.7) * 0.025
      runwayGrid.position.z = ((timeSec * 0.16) % 0.4)
      runwayNodes.forEach((node, i) => {
        const active = i <= Math.round(scroll * 4)
        node.scale.setScalar(active ? 1.12 : 0.72)
        node.material.opacity = active ? 0.95 : 0.28
      })
      runwayPackets.forEach((packet, i) => {
        packet.position.z = -2.2 + ((timeSec * (0.42 + i * 0.018) + i * 0.83) % 4.2)
        packet.position.x += Math.sin(timeSec * 0.8 + i) * 0.0008
      })
      runwayStart.scale.x = 0.75 + scroll * 3.8
    } else {
      runwayNodes.forEach((node, i) => {
        const active = i <= Math.round(scroll * 4)
        node.scale.setScalar(active ? 1.12 : 0.72)
        node.material.opacity = active ? 0.95 : 0.28
      })
      runwayStart.scale.x = 0.75 + scroll * 3.8
    }

    // Offset satellites clearly outside the central IDE code area without clipping viewport edges
    const ex = target.explode
    uiMod.position.set(-1.3 - ex * 0.24, 1.0 + ex * 0.26, -0.06)
    uiMod.rotation.set(0.06, 0.36 + scroll * 0.3 + (reducedMotion ? 0 : Math.sin(timeSec * 0.8) * 0.04), -0.02)

    apiMod.position.set(1.12 + ex * 0.32, 0.06 + ex * 0.14, 0.3)
    apiMod.rotation.set(0.1, -0.38 - scroll * 0.3, 0.02)

    dbMod.position.set(-1.06 - ex * 0.26, -0.28 - ex * 0.1, 0.44)
    dbMod.rotation.y = scroll * Math.PI * 1.2 + (reducedMotion ? 0 : timeSec * 0.35)

    for (const pkt of packets) {
      const raw = (reducedMotion ? pkt.offset : timeSec * pkt.speed + pkt.offset) % 1
      const t = Math.max(0, Math.min(1, raw < 0 ? raw + 1 : raw))
      pkt.curve.getPointAt(t, pkt.mesh.position)
    }

    // Redraw immediately on chapter change or throttled idle ticks; pause mid-scroll to eliminate texImage2D stalls
    const chapterNow = Math.min(4, Math.floor(scroll * 4.99))
    const isScrolling = Math.abs(scroll - targetScrollRef) > 0.008
    if (!reducedMotion && ((chapterNow !== lastChapterDrawn && !isScrolling) || (!isScrolling && timeSec - lastTexDraw > 0.3))) {
      lastTexDraw = timeSec
      lastChapterDrawn = chapterNow
      ide.draw(timeSec, scroll)
    }

    renderer.render(scene, camera)
  }

  renderFrame(0, 0, 0, 1.5, true)

  return {
    update(targetScroll, targetPointerX, targetPointerY, delta, reducedMotion) {
      if (reducedMotion) {
        renderFrame(0, 0, 0, 1.5, true)
        return
      }
      targetScrollRef = targetScroll
      if (delta > 0.045 && currentDpr > 1.0) {
        slowFrameStreak++
        if (slowFrameStreak > 10) {
          currentDpr = 1.0
          renderer.setPixelRatio(1.0)
        }
      } else {
        slowFrameStreak = 0
      }

      const clampedDelta = Math.max(0, Math.min(delta, 0.05))
      elapsed += clampedDelta
      const damp = 1 - Math.exp(-7.5 * clampedDelta)
      currentScroll = lerp(currentScroll, targetScroll, damp)
      currentPointerX = lerp(currentPointerX, targetPointerX, damp)
      currentPointerY = lerp(currentPointerY, targetPointerY, damp)
      renderFrame(currentScroll, currentPointerX, currentPointerY, elapsed, false)
    },
    resize(width, height) {
      if (!width || !height) return
      isMobileCached = width < 768
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      currentDpr = Math.min(window.devicePixelRatio || 1, slowFrameStreak > 10 ? 1.0 : 1.25)
      renderer.setPixelRatio(currentDpr)
      renderer.setSize(width, height, false)
    },
    dispose() {
      for (const item of disposables) {
        if (item && typeof item.dispose === 'function') {
          item.dispose()
        }
      }
      renderer.dispose()
    },
  }
}
