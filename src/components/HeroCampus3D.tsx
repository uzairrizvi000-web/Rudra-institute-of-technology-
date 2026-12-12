import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Compass, Eye, EyeOff, RotateCcw, SunMedium } from 'lucide-react';

type CameraPresetId = 'facade' | 'quad' | 'portico' | 'rotunda';

interface CameraPreset {
  id: CameraPresetId;
  label: string;
  position: [number, number, number];
  target: [number, number, number];
}

const CAMERA_PRESETS: CameraPreset[] = [
  { id: 'facade', label: 'Grand Facade', position: [12, 6.2, 23], target: [0, 3.2, 0] },
  { id: 'quad', label: 'Aerial Quad', position: [18, 12.5, 22], target: [0, 2.5, -1] },
  { id: 'portico', label: 'Portico & Crest', position: [1.5, 4.4, 13.5], target: [0, 4.3, 1.8] },
  { id: 'rotunda', label: 'Brick Wing', position: [-16, 5.4, 15], target: [-4.5, 3.2, 0.5] },
];

type LightingMood = 'golden' | 'midday';

function createBrickTextures(): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = 512;
  colorCanvas.height = 512;
  const ctx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = 512;
  bumpCanvas.height = 512;
  const bCtx = bumpCanvas.getContext('2d')!;

  // Mortar base
  ctx.fillStyle = '#C9BCB0';
  ctx.fillRect(0, 0, 512, 512);
  bCtx.fillStyle = '#3A3A3A';
  bCtx.fillRect(0, 0, 512, 512);

  const rows = 16;
  const cols = 8;
  const rowH = 512 / rows;
  const colW = 512 / cols;
  const gap = 3;

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (colW / 2);
    for (let c = -1; c <= cols; c++) {
      const x = c * colW + offset;
      const y = r * rowH;
      const shade = ((r * 13 + c * 7) % 5) - 2;
      const red = 132 + shade * 6;
      const green = 52 + shade * 3;
      const blue = 44 + shade * 2;
      ctx.fillStyle = `rgb(${red},${green},${blue})`;
      ctx.fillRect(x + gap, y + gap, colW - gap * 2, rowH - gap * 2);

      bCtx.fillStyle = `rgb(${195 + shade * 8},${195 + shade * 8},${195 + shade * 8})`;
      bCtx.fillRect(x + gap, y + gap, colW - gap * 2, rowH - gap * 2);
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(3.5, 2.5);

  const bump = new THREE.CanvasTexture(bumpCanvas);
  bump.wrapS = THREE.RepeatWrapping;
  bump.wrapT = THREE.RepeatWrapping;
  bump.repeat.set(3.5, 2.5);

  return { map, bump };
}

function createFasciaSignTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 160;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#F3EFE4';
  ctx.fillRect(0, 0, 1024, 160);

  ctx.fillStyle = '#0F1F38';
  ctx.fillRect(14, 14, 996, 132);

  ctx.strokeStyle = '#C8A45D';
  ctx.lineWidth = 4;
  ctx.strokeRect(22, 22, 980, 116);

  ctx.fillStyle = '#FAF8F3';
  ctx.font = 'bold 48px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('RUDRA INSTITUTE OF TECHNOLOGY', 512, 72);

  ctx.fillStyle = '#E9D8A6';
  ctx.font = '600 20px sans-serif';
  ctx.fillText('MAWANA KHURD · MEERUT · EST. 2010', 512, 114);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCrestTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#FAF8F3';
  ctx.fillRect(0, 0, 256, 256);

  ctx.beginPath();
  ctx.arc(128, 128, 106, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#A62626';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(128, 128, 92, 0, Math.PI * 2);
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#C8A45D';
  ctx.stroke();

  ctx.fillStyle = '#A62626';
  ctx.font = 'italic bold 78px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('RIT', 128, 126);

  ctx.fillStyle = '#0F1F38';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText('ATMANAM VIDHI', 128, 196);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createLawnTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#2A5934';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(63,115,61,0.22)' : 'rgba(28,69,36,0.2)';
    ctx.fillRect(0, i * 12.8, 512, 6.4);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  return tex;
}

export const HeroCampus3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [activePreset, setActivePreset] = useState<CameraPresetId>('facade');
  const [lightingMood, setLightingMood] = useState<LightingMood>('golden');
  const [controlsCollapsed, setControlsCollapsed] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  const presetHandlerRef = useRef<(preset: CameraPresetId) => void>(() => {});
  const moodHandlerRef = useRef<(mood: LightingMood) => void>(() => {});

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Probe WebGL availability & software renderer via WEBGL_debug_renderer_info
    let isSoftwareGl = false;
    try {
      const probe = document.createElement('canvas');
      const gl = probe.getContext('webgl2') || probe.getContext('webgl');
      if (!gl) {
        setWebglUnavailable(true);
        return;
      }
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 720;
    const initialAspect = width / height;

    const scene = new THREE.Scene();
    const skyColor = new THREE.Color(0x0d1b30);
    scene.background = skyColor;
    scene.fog = new THREE.FogExp2(0x0d1b30, 0.0135);

    const camera = new THREE.PerspectiveCamera(initialAspect < 1 ? 52 : 40, initialAspect, 0.1, 200);
    if (initialAspect < 1) {
      camera.position.set(4.5, 5.6, 25);
    } else {
      camera.position.set(12, 6.2, 23);
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    // Studio & architectural PBR reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    // Lighting Rig (Warm golden key + Cool sky/ground hemisphere + Rim light + Portico accent)
    const hemiLight = new THREE.HemisphereLight(0x9bc4f2, 0x263826, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffe7bd, 2.6);
    keyLight.position.set(18, 22, 16);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 70;
    keyLight.shadow.camera.left = -22;
    keyLight.shadow.camera.right = 22;
    keyLight.shadow.camera.top = 18;
    keyLight.shadow.camera.bottom = -18;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x7db3f5, 0.9);
    rimLight.position.set(-16, 12, -18);
    scene.add(rimLight);

    const porticoWarmLight = new THREE.PointLight(0xffdfb0, 5.5, 16, 1.5);
    porticoWarmLight.position.set(0, 3.6, 4.1);
    scene.add(porticoWarmLight);

    // OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, initialAspect < 1 ? 1.5 : 3.2, 0);
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minPolarAngle = Math.PI / 4.8;
    controls.maxPolarAngle = Math.PI / 2.08;
    controls.minAzimuthAngle = -Math.PI / 2.6;
    controls.maxAzimuthAngle = Math.PI / 2.6;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.update();

    // Procedural Textures
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const { map: brickMap, bump: brickBump } = createBrickTextures();
    brickMap.anisotropy = maxAniso;
    brickBump.anisotropy = maxAniso;

    const signTex = createFasciaSignTexture();
    signTex.anisotropy = maxAniso;

    const crestTex = createCrestTexture();
    crestTex.anisotropy = maxAniso;

    const lawnTex = createLawnTexture();
    lawnTex.anisotropy = maxAniso;

    // Materials (varied roughness & metalness)
    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0xf6f2e6,
      roughness: 0.68,
      metalness: 0.04,
    });
    const trimMat = new THREE.MeshStandardMaterial({
      color: 0xd9cfb8,
      roughness: 0.55,
      metalness: 0.08,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xc8a45d,
      roughness: 0.25,
      metalness: 0.86,
    });
    const brickMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: brickMap,
      bumpMap: brickBump,
      bumpScale: 0.04,
      roughness: 0.85,
      metalness: 0.02,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x165e47,
      roughness: 0.12,
      metalness: 0.15,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      emissive: new THREE.Color(0x13382c),
      emissiveIntensity: 0.35,
    });
    const darkGraniteMat = new THREE.MeshStandardMaterial({
      color: 0x1e2530,
      roughness: 0.38,
      metalness: 0.18,
    });
    const lawnMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: lawnTex,
      roughness: 0.92,
      metalness: 0.0,
    });
    const walkwayMat = new THREE.MeshStandardMaterial({
      color: 0xd6cfc2,
      roughness: 0.78,
      metalness: 0.02,
    });

    const disposables: Array<{ dispose: () => void }> = [
      brickMap,
      brickBump,
      signTex,
      crestTex,
      lawnTex,
      stoneMat,
      trimMat,
      goldMat,
      brickMat,
      glassMat,
      darkGraniteMat,
      lawnMat,
      walkwayMat,
    ];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      disposables.push(g);
      return g;
    };

    // Ground & Quad Campus Plaza
    const groundGroup = new THREE.Group();
    const groundMesh = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(65, 48)), lawnMat);
    groundMesh.rotation.x = -Math.PI / 2;
    groundMesh.receiveShadow = true;
    groundGroup.add(groundMesh);

    const plazaBase = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(30, 0.14, 14)), walkwayMat);
    plazaBase.position.set(0, 0.07, 3.2);
    plazaBase.receiveShadow = true;
    groundGroup.add(plazaBase);

    const centralWalk = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(4.4, 0.05, 16)), walkwayMat);
    centralWalk.position.set(0, 0.04, 14.5);
    centralWalk.receiveShadow = true;
    groundGroup.add(centralWalk);

    scene.add(groundGroup);

    // Main RIT Architectural Complex (Multi-Part Composite Group)
    const campusBuilding = new THREE.Group();
    const baseY = 0.14;

    // 1. Central Ivory Portico Block (Primary Silhouette)
    const centralBlock = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(8.2, 6.8, 5.4)), stoneMat);
    centralBlock.position.set(0, baseY + 3.4, 0);
    centralBlock.castShadow = true;
    centralBlock.receiveShadow = true;
    campusBuilding.add(centralBlock);

    // Parapet & Arched Crown Pediment (ExtrudeGeometry)
    const archShape = new THREE.Shape();
    archShape.moveTo(-4.2, 0);
    archShape.lineTo(4.2, 0);
    archShape.lineTo(4.2, 0.45);
    archShape.quadraticCurveTo(0, 1.95, -4.2, 0.45);
    archShape.closePath();

    const pedimentGeo = trackGeo(
      new THREE.ExtrudeGeometry(archShape, {
        depth: 0.45,
        bevelEnabled: true,
        bevelSize: 0.06,
        bevelThickness: 0.06,
        bevelSegments: 2,
      })
    );
    const pediment = new THREE.Mesh(pedimentGeo, stoneMat);
    pediment.position.set(0, baseY + 6.8, 2.35);
    pediment.castShadow = true;
    campusBuilding.add(pediment);

    // Gold Roof Trim Cornice
    const cornice = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(8.5, 0.14, 5.7)), goldMat);
    cornice.position.set(0, baseY + 6.82, 0);
    campusBuilding.add(cornice);

    // RIT Circular Crest on Pediment
    const crestDiscMat = new THREE.MeshStandardMaterial({
      map: crestTex,
      roughness: 0.35,
      metalness: 0.15,
    });
    disposables.push(crestDiscMat);
    const crestRing = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.56, 0.56, 0.12, 32)), goldMat);
    crestRing.rotation.x = Math.PI / 2;
    crestRing.position.set(0, baseY + 7.52, 2.86);
    campusBuilding.add(crestRing);

    const crestFace = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(0.49, 32)), crestDiscMat);
    crestFace.position.set(0, baseY + 7.52, 2.93);
    campusBuilding.add(crestFace);

    // Institutional Fascia Signboard
    const fasciaMat = new THREE.MeshStandardMaterial({
      map: signTex,
      roughness: 0.4,
      metalness: 0.1,
    });
    disposables.push(fasciaMat);
    const fascia = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(7.7, 0.95, 0.18)), fasciaMat);
    fascia.position.set(0, baseY + 6.22, 2.74);
    campusBuilding.add(fascia);

    // Cantilevered Portico Canopy & Classical Columns
    const canopy = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(4.6, 0.28, 2.2)), stoneMat);
    canopy.position.set(0, baseY + 4.25, 3.65);
    canopy.castShadow = true;
    campusBuilding.add(canopy);

    const canopyRim = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(4.7, 0.08, 2.28)), goldMat);
    canopyRim.position.set(0, baseY + 4.4, 3.65);
    campusBuilding.add(canopyRim);

    const colGeo = trackGeo(new THREE.CylinderGeometry(0.16, 0.2, 4.15, 20));
    [-1.85, 1.85].forEach((cx) => {
      const col = new THREE.Mesh(colGeo, stoneMat);
      col.position.set(cx, baseY + 2.08, 4.4);
      col.castShadow = true;
      campusBuilding.add(col);
    });

    // Stepped Granite Entrance & Double Glass Doors
    for (let s = 0; s < 3; s++) {
      const step = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(4.4 - s * 0.25, 0.12, 1.8 - s * 0.25)),
        darkGraniteMat
      );
      step.position.set(0, baseY + 0.06 + s * 0.12, 3.2 - s * 0.15);
      step.receiveShadow = true;
      campusBuilding.add(step);
    }

    const portalFrame = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(3.1, 2.3, 0.25)), darkGraniteMat);
    portalFrame.position.set(0, baseY + 1.4, 2.7);
    campusBuilding.add(portalFrame);

    const portalGlass = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(2.4, 1.9)), glassMat);
    portalGlass.position.set(0, baseY + 1.35, 2.84);
    campusBuilding.add(portalGlass);

    // Central Windows (3 stories)
    const winGeo = trackGeo(new THREE.BoxGeometry(0.95, 1.25, 0.12));
    const frameGeo = trackGeo(new THREE.BoxGeometry(1.07, 1.37, 0.08));
    // Ground & Mid side windows
    [-2.85, 2.85].forEach((wx) => {
      [1.3, 3.4, 5.15].forEach((wy) => {
        const fr = new THREE.Mesh(frameGeo, trimMat);
        fr.position.set(wx, baseY + wy, 2.7);
        campusBuilding.add(fr);
        const gl = new THREE.Mesh(winGeo, glassMat);
        gl.position.set(wx, baseY + wy, 2.72);
        campusBuilding.add(gl);
      });
    });
    // Mid-level central pair & 3rd floor wide window
    [-0.85, 0.85].forEach((wx) => {
      const gl = new THREE.Mesh(winGeo, glassMat);
      gl.position.set(wx, baseY + 3.4, 2.72);
      campusBuilding.add(gl);
    });
    const topWideGlass = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.6, 1.05, 0.12)), glassMat);
    topWideGlass.position.set(0, baseY + 5.1, 2.72);
    campusBuilding.add(topWideGlass);

    // 2. Twin Curved Terracotta Brick Rotunda Wings (Left & Right)
    const rotundaGeo = trackGeo(new THREE.CylinderGeometry(3.2, 3.2, 6.4, 28));
    const rotundaCapGeo = trackGeo(new THREE.CylinderGeometry(3.35, 3.35, 0.2, 28));
    const curvedWinGeo = trackGeo(new THREE.BoxGeometry(0.76, 1.18, 0.14));

    [-6.6, 6.6].forEach((rx) => {
      const rotunda = new THREE.Mesh(rotundaGeo, brickMat);
      rotunda.position.set(rx, baseY + 3.2, -0.35);
      rotunda.castShadow = true;
      rotunda.receiveShadow = true;
      campusBuilding.add(rotunda);

      const cap = new THREE.Mesh(rotundaCapGeo, stoneMat);
      cap.position.set(rx, baseY + 6.45, -0.35);
      campusBuilding.add(cap);

      // Curved facade emerald windows across 3 levels
      [-0.55, 0, 0.55].forEach((angOffset) => {
        const angle = Math.PI / 2 + angOffset;
        const wx = rx + Math.cos(angle) * 3.18;
        const wz = -0.35 + Math.sin(angle) * 3.18;
        [1.3, 3.35, 5.15].forEach((wy) => {
          const wMesh = new THREE.Mesh(curvedWinGeo, glassMat);
          wMesh.position.set(wx, baseY + wy, wz);
          wMesh.lookAt(rx + Math.cos(angle) * 5, baseY + wy, -0.35 + Math.sin(angle) * 5);
          campusBuilding.add(wMesh);
        });
      });
    });

    // 3. Outer Ivory & Brick Classroom Wings (Left & Right)
    const sideWingGeo = trackGeo(new THREE.BoxGeometry(5.2, 6.1, 4.6));
    [-11.8, 11.8].forEach((sx) => {
      const wing = new THREE.Mesh(sideWingGeo, stoneMat);
      wing.position.set(sx, baseY + 3.05, -0.6);
      wing.castShadow = true;
      wing.receiveShadow = true;
      campusBuilding.add(wing);

      const wingCornice = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(5.35, 0.18, 4.75)), trimMat);
      wingCornice.position.set(sx, baseY + 6.15, -0.6);
      campusBuilding.add(wingCornice);

      // Brick pilasters
      [-1.9, 0, 1.9].forEach((px) => {
        const pilaster = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.45, 6.1, 0.25)), brickMat);
        pilaster.position.set(sx + px, baseY + 3.05, 1.72);
        campusBuilding.add(pilaster);
      });

      // Side wing windows
      [-0.95, 0.95].forEach((wx) => {
        [1.3, 3.3, 5.05].forEach((wy) => {
          const gl = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.95, 1.15, 0.12)), glassMat);
          gl.position.set(sx + wx, baseY + wy, 1.72);
          campusBuilding.add(gl);
        });
      });
    });

    scene.add(campusBuilding);

    // 4. Composite Palm Trees & Formal Hedges (InstancedMesh + Multi-Part Groups)
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x7c7468, roughness: 0.9 });
    const bandWhiteMat = new THREE.MeshStandardMaterial({ color: 0xfaf8f3, roughness: 0.8 });
    const bandSaffronMat = new THREE.MeshStandardMaterial({ color: 0xd96b27, roughness: 0.8 });
    const bandGreenMat = new THREE.MeshStandardMaterial({ color: 0x1d6b3c, roughness: 0.8 });
    const frondMat = new THREE.MeshStandardMaterial({ color: 0x2f6e39, roughness: 0.65, side: THREE.DoubleSide });
    disposables.push(trunkMat, bandWhiteMat, bandSaffronMat, bandGreenMat, frondMat);

    const createPalmTree = (x: number, z: number, heightScale: number) => {
      const palm = new THREE.Group();
      const h = 4.6 * heightScale;
      const trunk = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.14, 0.24, h, 12)), trunkMat);
      trunk.position.y = h / 2;
      trunk.castShadow = true;
      palm.add(trunk);

      // Heritage painted trunk bands (matching the real RIT campus palms)
      const bands: Array<[number, THREE.Material]> = [
        [0.95, bandGreenMat],
        [1.2, bandWhiteMat],
        [1.45, bandSaffronMat],
      ];
      bands.forEach(([by, mat]) => {
        const ring = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.21, 0.22, 0.22, 12)), mat);
        ring.position.y = by;
        palm.add(ring);
      });

      const crown = new THREE.Group();
      crown.position.y = h;
      const crownHeart = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.24, 10, 8)), frondMat);
      crown.add(crownHeart);

      const bladeSeg1Geo = trackGeo(new THREE.BoxGeometry(1.15 * heightScale, 0.05, 0.28 * heightScale));
      const bladeSeg2Geo = trackGeo(new THREE.BoxGeometry(1.05 * heightScale, 0.04, 0.2 * heightScale));

      for (let i = 0; i < 10; i++) {
        const frondGroup = new THREE.Group();
        const angle = (i / 10) * Math.PI * 2 + (i % 2) * 0.14;
        frondGroup.rotation.y = angle;
        frondGroup.rotation.z = i % 2 === 0 ? 0.28 : 0.08;

        const innerBlade = new THREE.Mesh(bladeSeg1Geo, frondMat);
        innerBlade.position.set(0.58 * heightScale, 0.05, 0);
        innerBlade.rotation.z = -0.18;
        innerBlade.castShadow = true;
        frondGroup.add(innerBlade);

        const outerBlade = new THREE.Mesh(bladeSeg2Geo, frondMat);
        outerBlade.position.set(1.48 * heightScale, -0.32 * heightScale, 0);
        outerBlade.rotation.z = -0.68;
        outerBlade.castShadow = true;
        frondGroup.add(outerBlade);

        crown.add(frondGroup);
      }
      palm.add(crown);
      palm.position.set(x, 0, z);
      return palm;
    };

    scene.add(createPalmTree(-12.2, 5.8, 1.15));
    scene.add(createPalmTree(12.2, 5.8, 1.15));
    scene.add(createPalmTree(3.2, 5.6, 0.82));
    scene.add(createPalmTree(-3.4, 5.6, 0.72));

    // Formal Hedges (InstancedMesh)
    const hedgeGeo = trackGeo(new THREE.BoxGeometry(1.15, 0.65, 0.85));
    const hedgeMat = new THREE.MeshStandardMaterial({ color: 0x2d5e31, roughness: 0.88 });
    disposables.push(hedgeMat);
    const hedgePositions: Array<[number, number, number]> = [];
    for (let hx = -13; hx <= -3.2; hx += 1.2) hedgePositions.push([hx, 0.32, 5.2]);
    for (let hx = 3.2; hx <= 13; hx += 1.2) hedgePositions.push([hx, 0.32, 5.2]);

    const hedgeInst = new THREE.InstancedMesh(hedgeGeo, hedgeMat, hedgePositions.length);
    const dummy = new THREE.Object3D();
    const colorTmp = new THREE.Color();
    hedgePositions.forEach(([x, y, z], idx) => {
      dummy.position.set(x, y, z);
      dummy.scale.set(1, 0.92 + (idx % 3) * 0.08, 1);
      dummy.updateMatrix();
      hedgeInst.setMatrixAt(idx, dummy.matrix);
      colorTmp.setHSL(0.33, 0.38, 0.24 + (idx % 3) * 0.03);
      hedgeInst.setColorAt(idx, colorTmp);
    });
    hedgeInst.computeBoundingSphere();
    hedgeInst.receiveShadow = true;
    scene.add(hedgeInst);

    // Subtle Golden Ambient Particles
    const particleCount = 48;
    const posArr = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      posArr[i * 3] = (Math.random() - 0.5) * 32;
      posArr[i * 3 + 1] = 1.5 + Math.random() * 10;
      posArr[i * 3 + 2] = (Math.random() - 0.5) * 20 + 4;
    }
    const particleGeo = trackGeo(new THREE.BufferGeometry());
    particleGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xe9d8a6,
      size: 0.14,
      transparent: true,
      opacity: 0.55,
    });
    disposables.push(particleMat);
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Smooth camera preset transition state + pointer parallax
    let targetCamPos = new THREE.Vector3(12, 6.2, 23);
    let targetLookAt = new THREE.Vector3(0, 3.2, 0);
    let transitioning = false;
    let pointerX = 0;
    let pointerY = 0;
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let disposed = false;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        const now = performance.now();
        const dt = Math.min((now - lastTime) / 1000, 0.1);
        lastTime = now;

        if (transitioning) {
          const alpha = 1 - Math.exp(-4.5 * dt);
          camera.position.lerp(targetCamPos, alpha);
          controls.target.lerp(targetLookAt, alpha);
          if (camera.position.distanceTo(targetCamPos) < 0.04) {
            camera.position.copy(targetCamPos);
            controls.target.copy(targetLookAt);
            transitioning = false;
          }
        } else if (!prefersReducedMotion && !isSoftwareGl) {
          camera.position.x += (targetCamPos.x + pointerX * 0.9 - camera.position.x) * 0.03;
          camera.position.y += (targetCamPos.y + pointerY * 0.45 - camera.position.y) * 0.03;
        }

        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (transitioning || renderDirty) {
            requestRender();
          }
        };

        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    const onControlStart = () => {
      transitioning = false;
    };
    const onControlChange = () => requestRender();
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('change', onControlChange);

    const onPointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion || isSoftwareGl) return;
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * -1;
      requestRender();
    };
    container.addEventListener('pointermove', onPointerMove);

    const onResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 720;
      const aspect = w / h;
      camera.fov = aspect < 1 ? 52 : 40;
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (aspect < 1 && !transitioning) {
        camera.position.set(4.5, 5.6, 25);
        controls.target.set(0, 1.5, 0);
        controls.update();
      } else if (aspect >= 1 && !transitioning) {
        camera.position.set(12, 6.2, 23);
        controls.target.set(0, 3.2, 0);
        controls.update();
      }
      requestRender();
    };
    window.addEventListener('resize', onResize);

    presetHandlerRef.current = (presetId: CameraPresetId) => {
      const p = CAMERA_PRESETS.find((item) => item.id === presetId);
      if (!p) return;
      setActivePreset(presetId);
      targetCamPos.set(...p.position);
      targetLookAt.set(...p.target);
      if (prefersReducedMotion || isSoftwareGl) {
        camera.position.copy(targetCamPos);
        controls.target.copy(targetLookAt);
        transitioning = false;
      } else {
        transitioning = true;
      }
      requestRender();
    };

    moodHandlerRef.current = (mood: LightingMood) => {
      setLightingMood(mood);
      if (mood === 'golden') {
        scene.background = new THREE.Color(0x0d1b30);
        (scene.fog as THREE.FogExp2).color.setHex(0x0d1b30);
        keyLight.color.setHex(0xffe1b0);
        keyLight.intensity = 2.35;
        hemiLight.intensity = 0.85;
        glassMat.emissiveIntensity = 0.35;
      } else {
        scene.background = new THREE.Color(0x162b49);
        (scene.fog as THREE.FogExp2).color.setHex(0x162b49);
        keyLight.color.setHex(0xfff7ea);
        keyLight.intensity = 2.65;
        hemiLight.intensity = 1.1;
        glassMat.emissiveIntensity = 0.15;
      }
      requestRender();
    };

    // Initial render
    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      container.removeEventListener('pointermove', onPointerMove);
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('change', onControlChange);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      envTexture.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0D1B30]" data-testid="hero-3d-stage">
      {/* Static Fallback Background (Always beneath or shown when WebGL unavailable) */}
      <img
        src="/images/official/s-20.jpg"
        alt="Rudra Institute of Technology Main Academic Complex"
        referrerPolicy="no-referrer"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
          webglUnavailable ? 'opacity-45' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Dedicated Three.js Mount Container (never mixes with React HUD siblings) */}
      {!webglUnavailable && (
        <div
          ref={mountRef}
          className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
          aria-label="Interactive 3D architectural model of Rudra Institute of Technology Main Academic Complex"
        />
      )}

      {/* Measured Contrast Scrim: bottom-up on portrait mobile so portico shows above, left-to-right on desktop */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091424]/95 via-[#091424]/70 to-[#091424]/20 md:bg-gradient-to-r md:from-[#091424]/90 md:via-[#0D1B30]/60 md:to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#091424]/85 to-transparent"
        aria-hidden="true"
      />

      {/* Collapsible 3D Architectural Controls Dock (Bottom-Right, zero center occlusion) */}
      {!webglUnavailable && (
        <div className="absolute bottom-4 right-4 sm:bottom-5 sm:right-5 z-20 flex flex-col items-end gap-2">
          <button
            type="button"
            onClick={() => setControlsCollapsed((v) => !v)}
            className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-[#EFE2BF] bg-[#091424]/85 border border-[#C8A45D]/40 rounded-md hover:bg-[#0F1F38] transition-colors whitespace-nowrap"
            aria-expanded={!controlsCollapsed}
          >
            {controlsCollapsed ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>{controlsCollapsed ? 'Show 3D Controls' : 'Hide 3D Controls'}</span>
          </button>

          {!controlsCollapsed && (
            <div
              className="flex flex-wrap items-center gap-1.5 p-2 bg-[#091424]/88 border border-white/15 rounded-lg shadow-lg max-w-[92vw]"
              role="region"
              aria-label="3D Campus Camera and Lighting Controls"
            >
              <span className="inline-flex items-center gap-1.5 px-2 text-[11px] font-medium text-[#C8A45D] whitespace-nowrap">
                <Compass className="w-3.5 h-3.5" />
                View
              </span>
              {CAMERA_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => presetHandlerRef.current(preset.id)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                    activePreset === preset.id
                      ? 'bg-[#C8A45D] text-[#091424]'
                      : 'text-[#FAF8F3]/85 hover:bg-white/10'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
              <span className="h-4 w-px bg-white/15 mx-1 hidden sm:inline-block" aria-hidden="true" />
              <button
                type="button"
                onClick={() =>
                  moodHandlerRef.current(lightingMood === 'golden' ? 'midday' : 'golden')
                }
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#FAF8F3]/90 hover:bg-white/10 rounded transition-colors whitespace-nowrap shrink-0"
                title="Toggle architectural lighting mood"
              >
                <SunMedium className="w-3.5 h-3.5 text-[#C8A45D]" />
                <span>{lightingMood === 'golden' ? 'Golden Hour' : 'Daylight'}</span>
              </button>
              <button
                type="button"
                onClick={() => presetHandlerRef.current('facade')}
                className="p-1.5 text-[#FAF8F3]/80 hover:text-white hover:bg-white/10 rounded transition-colors"
                aria-label="Reset 3D camera"
                title="Reset 3D camera"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
