import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { CAMERA_VIEWS, STATION_HOTSPOTS } from '../../data/cameraData';
import { createProceduralTextures } from '../../utils/threeTextures';
import { buildPottedPlant, buildHangingVineCluster } from '../../utils/threeBuilders';
import type { CameraGoal, StationHotspot } from '../../types/portfolio';

interface ThreeWorkshopCanvasProps {
  activeSection: string | null;
  onSelectSection: (sectionId: string) => void;
  hoveredStation: string | null;
  setHoveredStation: React.Dispatch<React.SetStateAction<string | null>>;
  hasEntered: boolean;
  cameraGoal: CameraGoal | null;
  onClearCameraGoal: () => void;
}

type ProjectedPin = StationHotspot & {
  x: number;
  y: number;
  visible: boolean;
};

export function ThreeWorkshopCanvas({
  activeSection,
  onSelectSection,
  hoveredStation,
  setHoveredStation,
  hasEntered,
  cameraGoal,
  onClearCameraGoal
}: ThreeWorkshopCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({
    activeSection,
    hoveredStation,
    hasEntered,
    cameraGoal
  });

  stateRef.current = {
    activeSection,
    hoveredStation,
    hasEntered,
    cameraGoal
  };

  const [projectedPins, setProjectedPins] = useState<ProjectedPin[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // Scene & Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 80);
    camera.position.set(...CAMERA_VIEWS.hero.position);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    container.appendChild(renderer.domElement);

    // OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 4.2;
    controls.maxDistance = 15.5;
    controls.minPolarAngle = 0.35;
    controls.maxPolarAngle = Math.PI / 2.15;
    controls.target.set(...CAMERA_VIEWS.hero.target);
    controls.update();

    const handleControlStart = () => {
      onClearCameraGoal();
    };
    controls.addEventListener('start', handleControlStart);

    // Textures & Materials
    const textures = createProceduralTextures();
    const oakMat = new THREE.MeshStandardMaterial({ map: textures.woodTexture, roughness: 0.55 });
    const darkWoodMat = new THREE.MeshStandardMaterial({ color: '#8B5A2B', roughness: 0.6 });
    const floorMat = new THREE.MeshStandardMaterial({ map: textures.floorTexture, roughness: 0.58 });

    // Root Diorama Group
    const root = new THREE.Group();
    root.position.set(0, -0.35, 0);
    scene.add(root);

    // Lighting
    const hemiLight = new THREE.HemisphereLight('#FFF6E8', '#C69C72', 0.85);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight('#FFE6C2', 1.75);
    sunLight.position.set(7.5, 11.5, 6.5);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    sunLight.shadow.camera.near = 1;
    sunLight.shadow.camera.far = 28;
    sunLight.shadow.camera.left = -7;
    sunLight.shadow.camera.right = 7;
    sunLight.shadow.camera.top = 7;
    sunLight.shadow.camera.bottom = -7;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    const windowSpot = new THREE.SpotLight('#FFD89B', 1.8, 0, 0.55, 0.8);
    windowSpot.position.set(-4.5, 5.2, 0.2);
    windowSpot.target.position.set(0.6, 0.6, 0.5);
    scene.add(windowSpot);
    scene.add(windowSpot.target);

    // Floating Golden Dust Particles
    const particleCount = 45;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 4.8;
      particlePositions[i * 3 + 1] = 0.5 + Math.random() * 3.6;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 4.8;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particles = new THREE.Points(
      particleGeo,
      new THREE.PointsMaterial({
        color: '#FFE4B5',
        size: 0.055,
        transparent: true,
        opacity: 0.65
      })
    );
    root.add(particles);

    // ========================================================================
    // ARCHITECTURAL SHELL
    // ========================================================================
    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(6.4, 0.34, 6.4),
      new THREE.MeshStandardMaterial({ color: '#7D4E28', roughness: 0.65 })
    );
    plinth.position.y = -0.17;
    plinth.receiveShadow = true;
    root.add(plinth);

    const floor = new THREE.Mesh(new THREE.BoxGeometry(6.1, 0.04, 6.1), floorMat);
    floor.position.y = 0.01;
    floor.receiveShadow = true;
    root.add(floor);

    const leftWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 4.4, 6.1),
      new THREE.MeshStandardMaterial({ color: '#F7EFE2', roughness: 0.82 })
    );
    leftWall.position.set(-2.92, 2.2, 0);
    leftWall.receiveShadow = true;
    leftWall.castShadow = true;
    root.add(leftWall);

    const rightWall = new THREE.Mesh(
      new THREE.BoxGeometry(6.1, 4.4, 0.24),
      new THREE.MeshStandardMaterial({ color: '#F4EBDD', roughness: 0.82 })
    );
    rightWall.position.set(0, 2.2, -2.92);
    rightWall.receiveShadow = true;
    rightWall.castShadow = true;
    root.add(rightWall);

    const wainscot = new THREE.Mesh(new THREE.BoxGeometry(5.8, 1.4, 0.06), oakMat);
    wainscot.position.set(0.1, 0.72, -2.78);
    wainscot.receiveShadow = true;
    root.add(wainscot);

    // Architectural Oak Framing Beams
    [
      [-2.92, 2.25, 2.92, 0.36, 4.55, 0.36],
      [-2.92, 2.25, -2.92, 0.36, 4.55, 0.36],
      [2.92, 2.25, 2.92, 0.36, 4.55, 0.36],
      [-2.92, 4.45, 0, 0.38, 0.34, 6.2],
      [0, 4.45, -2.92, 6.2, 0.34, 0.38]
    ].forEach(([bx, by, bz, bw, bh, bd]) => {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), oakMat);
      beam.position.set(bx, by, bz);
      beam.castShadow = true;
      beam.receiveShadow = true;
      root.add(beam);
    });

    // Sunlit Multi-Pane Window
    const winGroup = new THREE.Group();
    winGroup.position.set(-2.78, 2.45, -0.35);
    const winFrame = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.85, 1.45), oakMat);
    winFrame.castShadow = true;
    winGroup.add(winFrame);

    const winGlass = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 1.65, 1.25),
      new THREE.MeshStandardMaterial({
        color: '#FFF4D8',
        emissive: '#FFE0A3',
        emissiveIntensity: 0.85,
        roughness: 0.15
      })
    );
    winGlass.position.x = 0.02;
    winGroup.add(winGlass);

    const mullionMat = new THREE.MeshStandardMaterial({ color: '#C8935E' });
    const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.68, 0.05), mullionMat);
    vBar.position.x = 0.04;
    winGroup.add(vBar);
    [0.25, -0.25].forEach((hy) => {
      const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.05, 1.28), mullionMat);
      hBar.position.set(0.04, hy, 0);
      winGroup.add(hBar);
    });
    root.add(winGroup);

    // Wall-Mounted AC Unit
    const acGroup = new THREE.Group();
    acGroup.position.set(1.15, 3.55, -2.62);
    const acBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.65, 0.46, 0.34),
      new THREE.MeshStandardMaterial({ color: '#F5EFE6', roughness: 0.35 })
    );
    acBody.castShadow = true;
    acGroup.add(acBody);
    const acVent = new THREE.Mesh(
      new THREE.BoxGeometry(1.45, 0.04, 0.04),
      new THREE.MeshStandardMaterial({ color: '#C9B9A6' })
    );
    acVent.position.set(0, -0.14, 0.16);
    acGroup.add(acVent);
    const acLed = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.05, 0.01),
      new THREE.MeshStandardMaterial({ color: '#8AB17D', emissive: '#8AB17D', emissiveIntensity: 0.7 })
    );
    acLed.position.set(0.62, 0.02, 0.17);
    acGroup.add(acLed);
    root.add(acGroup);

    // Hanging Pothos Vines
    const vine1 = buildHangingVineCluster(1.15, 11);
    vine1.position.set(-2.82, 4.48, 2.35);
    const vine2 = buildHangingVineCluster(1.0, 9);
    vine2.position.set(-2.75, 4.05, -0.85);
    const vine3 = buildHangingVineCluster(1.1, 10);
    vine3.position.set(2.35, 4.48, -2.82);
    root.add(vine1, vine2, vine3);

    // String Lights
    const bulbMat = new THREE.MeshStandardMaterial({
      color: '#FFF3D1',
      emissive: '#FFB74D',
      emissiveIntensity: 1.6
    });
    [-0.6, -0.3, 0, 0.3, 0.6].forEach((offset) => {
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), bulbMat);
      bulb.position.set(
        -1.65 + offset * 0.7,
        3.35 - Math.cos(offset * 1.4) * 0.14,
        -1.65 - offset * 0.7
      );
      root.add(bulb);
    });

    // Plush Terracotta Rug & Cute Companion
    const rugGroup = new THREE.Group();
    rugGroup.position.set(0.65, 0.03, 1.75);
    const rug = new THREE.Mesh(
      new THREE.CylinderGeometry(0.92, 0.95, 0.04, 32),
      new THREE.MeshStandardMaterial({ color: '#DC7633', roughness: 0.88 })
    );
    rug.receiveShadow = true;
    rugGroup.add(rug);

    const petMat = new THREE.MeshStandardMaterial({ color: '#FAF3E8', roughness: 0.6 });
    const petBody = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 14), petMat);
    petBody.position.y = 0.13;
    petBody.castShadow = true;
    rugGroup.add(petBody);
    [-0.06, 0.06].forEach((ex, i) => {
      const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.1, 6, 8), petMat);
      ear.position.set(ex, 0.29, 0.04);
      ear.rotation.set(0.2, 0, i === 0 ? 0.15 : -0.15);
      rugGroup.add(ear);
    });
    root.add(rugGroup);

    // Rolling Art Supply Cart
    const cartGroup = new THREE.Group();
    cartGroup.position.set(-1.45, 0.02, 1.95);
    const trayMat = new THREE.MeshStandardMaterial({ color: '#F2EAE0', roughness: 0.5 });
    [0.18, 0.52, 0.86].forEach((h) => {
      const tray = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.06, 0.46), trayMat);
      tray.position.y = h;
      tray.castShadow = true;
      tray.receiveShadow = true;
      cartGroup.add(tray);
    });
    const rodMat = new THREE.MeshStandardMaterial({ color: '#D6C7B2', metalness: 0.3, roughness: 0.4 });
    [
      [-0.3, -0.19],
      [0.3, -0.19],
      [-0.3, 0.19],
      [0.3, 0.19]
    ].forEach(([lx, lz]) => {
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.92, 8), rodMat);
      rod.position.set(lx, 0.48, lz);
      cartGroup.add(rod);
    });
    root.add(cartGroup);

    // ========================================================================
    // INTERACTIVE WORKSPACE STATIONS (TAGGED FOR RAYCASTING)
    // ========================================================================
    const stationGroups: Record<string, THREE.Group> = {};
    const clickableMeshes: THREE.Object3D[] = [];

    const registerStation = (id: string, group: THREE.Group) => {
      stationGroups[id] = group;
      group.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          child.userData.stationId = id;
          clickableMeshes.push(child);
        }
      });
      root.add(group);
    };

    // --- STATION A: CREATIVE DESK & EASEL (ABOUT) ---
    const aboutGroup = new THREE.Group();
    aboutGroup.position.set(-0.95, 0.02, 0.55);
    const drafting = new THREE.Group();
    drafting.position.set(-0.35, 0, -0.35);
    drafting.rotation.y = 0.35;
    [
      [-0.65, -0.38],
      [0.65, -0.38],
      [-0.65, 0.38],
      [0.65, 0.38]
    ].forEach(([dx, dz]) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.92, 0.08), oakMat);
      leg.position.set(dx, 0.46, dz);
      leg.castShadow = true;
      drafting.add(leg);
    });
    const tiltedTop = new THREE.Group();
    tiltedTop.position.set(0, 0.96, 0);
    tiltedTop.rotation.x = 0.24;
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.08, 0.98), oakMat);
    board.castShadow = true;
    tiltedTop.add(board);
    const blueprint = new THREE.Mesh(
      new THREE.PlaneGeometry(1.32, 0.78),
      new THREE.MeshStandardMaterial({ map: textures.sketchTexture, roughness: 0.75 })
    );
    blueprint.position.y = 0.045;
    blueprint.rotation.x = -Math.PI / 2;
    tiltedTop.add(blueprint);
    drafting.add(tiltedTop);
    aboutGroup.add(drafting);

    // Wooden Easel
    const easel = new THREE.Group();
    easel.position.set(0.45, 0, 0.65);
    easel.rotation.y = -0.45;
    const eLeg1 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.5, 0.05), darkWoodMat);
    eLeg1.position.set(-0.22, 0.72, 0.08);
    eLeg1.rotation.set(-0.18, 0, -0.12);
    const eLeg2 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.5, 0.05), darkWoodMat);
    eLeg2.position.set(0.22, 0.72, 0.08);
    eLeg2.rotation.set(-0.18, 0, 0.12);
    const eLeg3 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.45, 0.05), darkWoodMat);
    eLeg3.position.set(0, 0.7, -0.22);
    eLeg3.rotation.x = 0.28;
    easel.add(eLeg1, eLeg2, eLeg3);

    const canvasHolder = new THREE.Group();
    canvasHolder.position.set(0, 0.92, 0.08);
    canvasHolder.rotation.x = -0.18;
    const artFrame = new THREE.Mesh(
      new THREE.BoxGeometry(0.66, 0.82, 0.05),
      new THREE.MeshStandardMaterial({ color: '#6D4321' })
    );
    artFrame.castShadow = true;
    const artPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(0.58, 0.74),
      new THREE.MeshStandardMaterial({ map: textures.artTexture, roughness: 0.65 })
    );
    artPlane.position.z = 0.03;
    canvasHolder.add(artFrame, artPlane);
    easel.add(canvasHolder);
    aboutGroup.add(easel);
    registerStation('about', aboutGroup);

    // --- STATION B: COMPUTER WORKSTATION (PROJECTS) ---
    const projectsGroup = new THREE.Group();
    projectsGroup.position.set(1.45, 0.02, -0.65);
    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.1, 1.1), oakMat);
    deskTop.position.y = 0.88;
    deskTop.castShadow = true;
    deskTop.receiveShadow = true;
    projectsGroup.add(deskTop);
    [
      [-0.85, -0.45],
      [0.85, -0.45],
      [-0.85, 0.45],
      [0.85, 0.45]
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.88, 0.09), darkWoodMat);
      leg.position.set(lx, 0.44, lz);
      leg.castShadow = true;
      projectsGroup.add(leg);
    });

    // Desktop Monitor
    const monitor = new THREE.Group();
    monitor.position.set(-0.22, 0.93, -0.22);
    monitor.rotation.y = -0.15;
    const standMat = new THREE.MeshStandardMaterial({ color: '#D8CFC4', metalness: 0.4, roughness: 0.4 });
    const neck = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.28, 0.08), standMat);
    neck.position.y = 0.14;
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.03, 0.24), standMat);
    base.position.set(0, 0.015, 0.04);
    const bezel = new THREE.Mesh(
      new THREE.BoxGeometry(1.05, 0.66, 0.06),
      new THREE.MeshStandardMaterial({ color: '#F2EAE0', roughness: 0.35 })
    );
    bezel.position.set(0, 0.52, 0.02);
    bezel.castShadow = true;
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.96, 0.58),
      new THREE.MeshStandardMaterial({
        map: textures.screenTexture,
        emissiveMap: textures.screenTexture,
        emissive: '#FFFFFF',
        emissiveIntensity: 0.42
      })
    );
    screen.position.set(0, 0.52, 0.055);
    monitor.add(neck, base, bezel, screen);
    projectsGroup.add(monitor);

    // Laptop
    const laptop = new THREE.Group();
    laptop.position.set(0.56, 0.94, 0.05);
    laptop.rotation.y = -0.42;
    const lapMat = new THREE.MeshStandardMaterial({ color: '#E6DDD2', metalness: 0.3, roughness: 0.4 });
    const lapBase = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.025, 0.34), lapMat);
    const lapLid = new THREE.Group();
    lapLid.position.set(0, 0.16, -0.16);
    lapLid.rotation.x = -0.28;
    const lidMesh = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.32, 0.02), lapMat);
    const lapScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.43, 0.27),
      new THREE.MeshStandardMaterial({ color: '#FFF6E8', emissive: '#FFD599', emissiveIntensity: 0.35 })
    );
    lapScreen.position.z = 0.012;
    lapLid.add(lidMesh, lapScreen);
    laptop.add(lapBase, lapLid);
    projectsGroup.add(laptop);

    // Glowing Desk Lamp
    const lampGroup = new THREE.Group();
    lampGroup.position.set(0.76, 0.93, -0.34);
    const lampStem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.08, 0.2, 16),
      new THREE.MeshStandardMaterial({ color: '#D96B27', roughness: 0.4 })
    );
    lampStem.position.y = 0.1;
    const lampShade = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({
        color: '#FFE5B4',
        emissive: '#FFA73B',
        emissiveIntensity: 1.1,
        roughness: 0.3
      })
    );
    lampShade.position.y = 0.24;
    const lampLight = new THREE.PointLight('#FFBE6B', 1.6, 3.5);
    lampLight.position.set(0, 0.2, 0.1);
    lampGroup.add(lampStem, lampShade, lampLight);
    projectsGroup.add(lampGroup);

    // Desk Chair
    const chair = new THREE.Group();
    chair.position.set(-0.1, 0, 0.68);
    chair.rotation.y = 0.25;
    const cushion = new THREE.Mesh(
      new THREE.BoxGeometry(0.52, 0.08, 0.48),
      new THREE.MeshStandardMaterial({ color: '#D96B27', roughness: 0.75 })
    );
    cushion.position.y = 0.52;
    cushion.castShadow = true;
    const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.45, 0.07), oakMat);
    backrest.position.set(0, 0.78, 0.21);
    backrest.castShadow = true;
    chair.add(cushion, backrest);
    [
      [-0.2, -0.18],
      [0.2, -0.18],
      [-0.2, 0.18],
      [0.2, 0.18]
    ].forEach(([cx, cz]) => {
      const cLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.02, 0.52, 8), darkWoodMat);
      cLeg.position.set(cx, 0.26, cz);
      chair.add(cLeg);
    });
    projectsGroup.add(chair);
    registerStation('projects', projectsGroup);

    // --- STATION C: CORNER BOOKSHELF (SKILLS) ---
    const skillsGroup = new THREE.Group();
    skillsGroup.position.set(-2.1, 3.25, -2.1);
    [
      [0.45, 0.45, -0.45, 1.65, 0.1, 0.48],
      [-0.45, 0.45, 0.45, 0.48, 0.1, 1.65],
      [0.35, -0.25, -0.45, 1.45, 0.1, 0.45],
      [-0.45, -0.25, 0.35, 0.45, 0.1, 1.45]
    ].forEach(([sx, sy, sz, sw, sh, sd]) => {
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(sw, sh, sd), oakMat);
      shelf.position.set(sx, sy, sz);
      shelf.castShadow = true;
      shelf.receiveShadow = true;
      skillsGroup.add(shelf);
    });
    const bookshelfBooks: { pos: [number, number, number]; color: string; h: number }[] = [
      { pos: [0.35, 0.06, -0.45], color: '#7EA16B', h: 0.42 },
      { pos: [0.46, 0.08, -0.45], color: '#A3C48C', h: 0.46 },
      { pos: [0.57, 0.05, -0.45], color: '#D96B27', h: 0.4 },
      { pos: [0.68, 0.07, -0.45], color: '#E2B07E', h: 0.44 },
      { pos: [0.79, 0.06, -0.45], color: '#5C7C54', h: 0.42 }
    ];
    bookshelfBooks.forEach((b) => {
      const book = new THREE.Mesh(
        new THREE.BoxGeometry(0.09, b.h, 0.32),
        new THREE.MeshStandardMaterial({ color: b.color, roughness: 0.62 })
      );
      book.position.set(...b.pos);
      book.castShadow = true;
      skillsGroup.add(book);
    });
    const shelfPlant1 = buildPottedPlant('#EFE6DA', 0.85, 'cactus');
    shelfPlant1.position.set(-0.15, 0.5, -0.42);
    const shelfPlant2 = buildPottedPlant('#EFE6DA', 0.95, 'bushy');
    shelfPlant2.position.set(-0.42, 0.5, 0.55);
    skillsGroup.add(shelfPlant1, shelfPlant2);
    registerStation('skills', skillsGroup);

    // --- STATION D: TROPHY & CERT SHELF (ACHIEVEMENTS) ---
    const achievementsGroup = new THREE.Group();
    achievementsGroup.position.set(1.75, 2.15, -2.55);
    const trophyShelf = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.09, 0.38), oakMat);
    trophyShelf.castShadow = true;
    achievementsGroup.add(trophyShelf);

    const cupBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.08, 0.16),
      new THREE.MeshStandardMaterial({ color: '#4A3222', roughness: 0.5 })
    );
    cupBase.position.set(-0.42, 0.09, 0);
    const cupStem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.05, 0.12, 14),
      new THREE.MeshStandardMaterial({ color: '#E5A93B', metalness: 0.75, roughness: 0.25 })
    );
    cupStem.position.set(-0.42, 0.19, 0);
    const cupBowl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.05, 0.18, 18),
      new THREE.MeshStandardMaterial({ color: '#F2BE54', metalness: 0.8, roughness: 0.2 })
    );
    cupBowl.position.set(-0.42, 0.32, 0);
    achievementsGroup.add(cupBase, cupStem, cupBowl);

    [-0.02, 0.36].forEach((cx) => {
      const certGroup = new THREE.Group();
      certGroup.position.set(cx, 0.24, -0.04);
      certGroup.rotation.x = -0.14;
      const cFrame = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.36, 0.03), darkWoodMat);
      const cPaper = new THREE.Mesh(
        new THREE.PlaneGeometry(0.22, 0.3),
        new THREE.MeshStandardMaterial({ color: '#FFFDF9' })
      );
      cPaper.position.z = 0.018;
      certGroup.add(cFrame, cPaper);
      achievementsGroup.add(certGroup);
    });
    registerStation('achievements', achievementsGroup);

    // --- STATION E: WORKSHOP GALLERY WALL (EDUCATION & EXPERIENCE) ---
    const educationGroup = new THREE.Group();
    educationGroup.position.set(-2.76, 2.35, 1.35);
    [
      { z: -0.35, y: 0.35, w: 0.56, h: 0.68, accent: '#6E9456' },
      { z: 0.38, y: 0.32, w: 0.52, h: 0.64, accent: '#D96B27' }
    ].forEach((f) => {
      const fGroup = new THREE.Group();
      fGroup.position.set(0, f.y, f.z);
      const border = new THREE.Mesh(new THREE.BoxGeometry(0.06, f.h, f.w), oakMat);
      border.castShadow = true;
      const matBoard = new THREE.Mesh(
        new THREE.PlaneGeometry(f.w - 0.1, f.h - 0.1),
        new THREE.MeshStandardMaterial({ color: '#FAF3E8' })
      );
      matBoard.position.x = 0.035;
      matBoard.rotation.y = Math.PI / 2;
      const badge = new THREE.Mesh(
        new THREE.CircleGeometry(0.12, 16),
        new THREE.MeshStandardMaterial({ color: f.accent })
      );
      badge.position.set(0.038, 0.04, 0);
      badge.rotation.y = Math.PI / 2;
      fGroup.add(border, matBoard, badge);
      educationGroup.add(fGroup);
    });
    const drawers = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 0.92, 0.95),
      new THREE.MeshStandardMaterial({ color: '#D49B66', roughness: 0.55 })
    );
    drawers.position.set(0.36, -1.88, 0.05);
    drawers.castShadow = true;
    educationGroup.add(drawers);
    registerStation('education', educationGroup);

    // --- STATION F: CONTACT CORNER (CONTACT) ---
    const contactGroup = new THREE.Group();
    contactGroup.position.set(2.15, 0.02, 1.35);
    const sideTable = new THREE.Mesh(
      new THREE.BoxGeometry(0.72, 0.76, 0.68),
      new THREE.MeshStandardMaterial({ color: '#D69E68', roughness: 0.55 })
    );
    sideTable.position.y = 0.38;
    sideTable.castShadow = true;
    contactGroup.add(sideTable);

    const mailbox = new THREE.Mesh(
      new THREE.BoxGeometry(0.26, 0.22, 0.36),
      new THREE.MeshStandardMaterial({ color: '#D96B27', roughness: 0.45 })
    );
    mailbox.position.set(-0.1, 0.88, -0.06);
    mailbox.rotation.y = -0.45;
    mailbox.castShadow = true;
    contactGroup.add(mailbox);

    const contactCactus = buildPottedPlant('#EFE6DA', 0.75, 'cactus');
    contactCactus.position.set(0.18, 0.76, 0.14);
    contactGroup.add(contactCactus);

    const parcel = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.44, 0.48),
      new THREE.MeshStandardMaterial({ color: '#E2B279', roughness: 0.62 })
    );
    parcel.position.set(0.12, 0.22, 0.85);
    parcel.castShadow = true;
    contactGroup.add(parcel);
    registerStation('contact', contactGroup);

    // ========================================================================
    // RAYCASTING FOR HOVER & CLICK ON 3D WORKSHOP OBJECTS
    // ========================================================================
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const getIntersectedStation = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      return hits.length > 0 ? (hits[0].object.userData.stationId as string) : null;
    };

    const handlePointerMove = (e: PointerEvent) => {
      const hitId = getIntersectedStation(e.clientX, e.clientY);
      setHoveredStation(hitId);
      renderer.domElement.style.cursor = hitId ? 'pointer' : 'grab';
    };

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist < 6) {
        const hitId = getIntersectedStation(e.clientX, e.clientY);
        if (hitId) {
          onSelectSection(hitId);
        }
      }
    };

    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);

    // ========================================================================
    // RESIZE HANDLER
    // ========================================================================
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // ========================================================================
    // ANIMATION & 3D-TO-2D PIN PROJECTION LOOP
    // ========================================================================
    let frameId: number;
    const clock = new THREE.Clock();
    const tempVec = new THREE.Vector3();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      // Gentle swaying hanging vines
      vine1.rotation.z = Math.sin(elapsed * 1.1) * 0.04;
      vine2.rotation.z = Math.sin(elapsed * 0.95 + 1.4) * 0.035;
      vine3.rotation.z = Math.sin(elapsed * 1.05 + 2.2) * 0.04;

      // Warm lamp breathing
      lampLight.intensity = 1.65 + Math.sin(elapsed * 2.2) * 0.15;

      // Subtle floating dust drift
      particles.rotation.y = elapsed * 0.03;

      // Subtle scale highlight on hovered/active 3D station
      Object.entries(stationGroups).forEach(([id, grp]) => {
        const isFocus =
          stateRef.current.hoveredStation === id || stateRef.current.activeSection === id;
        const targetS = isFocus ? 1.03 : 1.0;
        grp.scale.lerp(new THREE.Vector3(targetS, targetS, targetS), delta * 8);
      });

      // Smooth camera transition toward active station preset
      const goal = stateRef.current.cameraGoal;
      if (goal) {
        camera.position.lerp(new THREE.Vector3(...goal.position), delta * 3.2);
        controls.target.lerp(new THREE.Vector3(...goal.target), delta * 3.6);
      }

      controls.update();
      renderer.render(scene, camera);

      // Project 3D anchor points to screen space for clean floating hotspot pills
      const rect = renderer.domElement.getBoundingClientRect();
      const nextPins = STATION_HOTSPOTS.map((spot) => {
        tempVec.set(spot.anchor[0], spot.anchor[1], spot.anchor[2]);
        tempVec.project(camera);
        const visible = tempVec.z < 1;
        return {
          ...spot,
          x: (tempVec.x * 0.5 + 0.5) * rect.width,
          y: (-(tempVec.y * 0.5) + 0.5) * rect.height,
          visible
        };
      });
      setProjectedPins(nextPins);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      controls.removeEventListener('start', handleControlStart);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onSelectSection, setHoveredStation, onClearCameraGoal]);

  return (
    <div className="relative w-full h-full">
      <div ref={containerRef} className="w-full h-full" />

      {/* Projected 3D Station Hotspot Pills */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
        {projectedPins.map((pin) => {
          const isHovered = hoveredStation === pin.id;
          const isActive = activeSection === pin.id;
          if (!pin.visible || (!hasEntered && !isHovered && !isActive)) return null;

          return (
            <button
              key={pin.id}
              type="button"
              onClick={() => onSelectSection(pin.id)}
              onMouseEnter={() => setHoveredStation(pin.id)}
              onMouseLeave={() => setHoveredStation((prev) => (prev === pin.id ? null : prev))}
              style={{
                transform: `translate3d(${pin.x}px, ${pin.y}px, 0) translate(-50%, -50%)`
              }}
              className={`pointer-events-auto absolute top-0 left-0 flex items-center gap-2 px-3 py-1.5 rounded-full text-left transition-colors duration-200 shadow-lg backdrop-blur-md border whitespace-nowrap ${
                isActive
                  ? 'bg-[#D96B27] text-white border-[#F4A261] z-30'
                  : isHovered
                  ? 'bg-[#2C221E]/95 text-[#FAF5EE] border-[#D96B27] z-30'
                  : 'bg-[#FAF5EE]/90 text-[#2C221E] border-[#D8C3A5]/80 hover:bg-[#2C221E] hover:text-[#FAF5EE]'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  isActive || isHovered ? 'bg-[#F4A261] animate-ping' : 'bg-[#D96B27]'
                }`}
              />
              <div>
                <div className="text-[11px] font-semibold tracking-wide leading-none">
                  {pin.title}
                </div>
                {isHovered && (
                  <div className="text-[9px] opacity-80 leading-tight mt-0.5">{pin.subtitle}</div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}