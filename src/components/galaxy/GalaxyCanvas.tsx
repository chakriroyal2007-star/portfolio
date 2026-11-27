import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import {
  starVertexShader,
  starFragmentShader,
  coreVertexShader,
  coreFragmentShader,
  atmosphereVertexShader,
  atmosphereFragmentShader,
  nebulaVertexShader,
  nebulaFragmentShader,
} from './galaxyShaders';

export interface GalaxyCanvasProps {
  viewMode?: 'intro' | 'profiles' | 'portfolio' | 'modal';
  isPaused?: boolean;
  onResetView?: () => void;
  className?: string;
}

export const GalaxyCanvas: React.FC<GalaxyCanvasProps> = ({
  viewMode = 'portfolio',
  isPaused = false,
  className = '',
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const isInteractingRef = useRef(false);
  const isPausedRef = useRef(isPaused);
  isPausedRef.current = isPaused;

  // Interaction & Camera Target State
  const cameraStateRef = useRef({
    targetRadius: 46,
    currentRadius: 46,
    targetTheta: 0.78, // polar angle (elevation)
    currentTheta: 0.78,
    targetPhi: 1.15, // azimuth angle
    currentPhi: 1.15,
    autoRotateSpeed: 0.0008,
    lastInteractionTime: performance.now(),
    isDragging: false,
    prevMouseX: 0,
    prevMouseY: 0,
    touchStartDist: 0,
    velocityPhi: 0,
    velocityTheta: 0,
  });

  // Galaxy View Mode Targets
  useEffect(() => {
    const cam = cameraStateRef.current;
    if (viewMode === 'intro') {
      cam.targetRadius = 65;
      cam.targetTheta = 0.65;
      cam.targetPhi = 0.4;
    } else if (viewMode === 'profiles') {
      cam.targetRadius = 48;
      cam.targetTheta = 0.82;
      cam.targetPhi = 1.25;
    } else if (viewMode === 'modal') {
      cam.targetRadius = 28;
      cam.targetTheta = 0.95;
    } else {
      // portfolio
      cam.targetRadius = 44;
      cam.targetTheta = 0.88;
    }
  }, [viewMode]);

  // Three.js Scene Setup & Animation Loop
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let animationFrameId: number;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // 1. Scene, Camera & Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.0035);

    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 2000);
    camera.position.set(0, 24, 46);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Master Galaxy Group for rotation and tilting
    const galaxyGroup = new THREE.Group();
    galaxyGroup.rotation.z = THREE.MathUtils.degToRad(-14);
    galaxyGroup.rotation.x = THREE.MathUtils.degToRad(22);
    scene.add(galaxyGroup);

    // =========================================================================
    // 2. PROCEDURAL SPIRAL GALAXY STARS (60,000 Particles with Multi-Arms)
    // =========================================================================
    const starCount = 55000;
    const starGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const starSizes = new Float32Array(starCount);
    const starTwinkleSpeeds = new Float32Array(starCount);
    const starTwinkleOffsets = new Float32Array(starCount);
    const starAlphas = new Float32Array(starCount);

    const arms = 4;
    const galaxyRadius = 38.0;

    // Color palettes matching the reference artwork
    const colorCoreInner = new THREE.Color(0xffffff);
    const colorCoreWarm = new THREE.Color(0xffb74d); // Golden amber
    const colorMidRose = new THREE.Color(0xe040fb); // Vibrant violet/magenta
    const colorArmCyan = new THREE.Color(0x00e5ff); // Electric cyan
    const colorArmDeepBlue = new THREE.Color(0x2979ff); // Deep space blue
    const colorOuterSilver = new THREE.Color(0xdce775); // Silver/lime dust

    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3;

      // Distance from center (logarithmic-like distribution concentrated near core)
      const rRatio = Math.pow(Math.random(), 1.65);
      const r = rRatio * galaxyRadius;

      // Spiral arm assignment
      const armIndex = i % arms;
      const armAngle = (armIndex * ((Math.PI * 2) / arms));

      // Logarithmic spiral angle + branch scatter
      const spin = r * 0.42;
      const spreadX = (Math.pow(Math.random(), 2) * (Math.random() < 0.5 ? 1 : -1) * (0.65 + r * 0.16));
      const spreadY = (Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * (0.45 + (1 - rRatio) * 1.8));
      const spreadZ = (Math.pow(Math.random(), 2) * (Math.random() < 0.5 ? 1 : -1) * (0.65 + r * 0.16));

      const angle = armAngle + spin + spreadX * 0.22;

      const x = Math.cos(angle) * r + spreadX;
      const y = spreadY * (1.0 - rRatio * 0.6); // Thicker core, thin outer disc
      const z = Math.sin(angle) * r + spreadZ;

      starPositions[i3] = x;
      starPositions[i3 + 1] = y;
      starPositions[i3 + 2] = z;

      // Color temperature based on radius & arm position
      let starColor = new THREE.Color();
      if (r < 4.5) {
        // High-energy Core: Pure white to warm amber
        starColor.lerpColors(colorCoreInner, colorCoreWarm, r / 4.5);
      } else if (r < 16.0) {
        // Mid Arms: Warm Amber to Violet / Magenta
        const t = (r - 4.5) / 11.5;
        starColor.lerpColors(colorCoreWarm, colorMidRose, t);
      } else if (r < 28.0) {
        // Outer Spiral Arms: Violet to Electric Cyan / Sky Blue
        const t = (r - 16.0) / 12.0;
        starColor.lerpColors(colorMidRose, colorArmCyan, t);
      } else {
        // Outer Periphery: Cyan to Deep Blue & Silver
        const t = (r - 28.0) / (galaxyRadius - 28.0);
        starColor.lerpColors(colorArmCyan, colorArmDeepBlue, t);
      }

      // 8% Brilliant Supergiant Diamond White stars
      if (Math.random() < 0.08) {
        starColor.set(0xffffff);
      }

      starColors[i3] = starColor.r;
      starColors[i3 + 1] = starColor.g;
      starColors[i3 + 2] = starColor.b;

      // Particle Size & Twinkle
      starSizes[i] = Math.random() * (r < 6.0 ? 3.2 : 2.4) + 0.8;
      starTwinkleSpeeds[i] = Math.random() * 2.5 + 0.8;
      starTwinkleOffsets[i] = Math.random() * Math.PI * 2;
      starAlphas[i] = Math.random() * 0.4 + 0.6;
    }

    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute('aColor', new THREE.BufferAttribute(starColors, 3));
    starGeometry.setAttribute('aSize', new THREE.BufferAttribute(starSizes, 1));
    starGeometry.setAttribute('aTwinkleSpeed', new THREE.BufferAttribute(starTwinkleSpeeds, 1));
    starGeometry.setAttribute('aTwinkleOffset', new THREE.BufferAttribute(starTwinkleOffsets, 1));
    starGeometry.setAttribute('aAlpha', new THREE.BufferAttribute(starAlphas, 1));

    const starMaterial = new THREE.ShaderMaterial({
      vertexShader: starVertexShader,
      fragmentShader: starFragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
        uSizeScale: { value: 1.0 },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const starPoints = new THREE.Points(starGeometry, starMaterial);
    galaxyGroup.add(starPoints);

    // =========================================================================
    // 3. VOLUMETRIC GALACTIC CORE (Layered Thermonuclear Glow)
    // =========================================================================
    const coreInnerGeo = new THREE.SphereGeometry(2.4, 32, 32);
    const coreInnerMat = new THREE.ShaderMaterial({
      vertexShader: coreVertexShader,
      fragmentShader: coreFragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uColorCore: { value: new THREE.Vector3(1.0, 0.98, 0.9) },
        uColorGlow: { value: new THREE.Vector3(1.0, 0.65, 0.2) },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
    });
    const coreInnerMesh = new THREE.Mesh(coreInnerGeo, coreInnerMat);
    galaxyGroup.add(coreInnerMesh);

    // Outer Volumetric Core Halo
    const coreOuterGeo = new THREE.SphereGeometry(6.2, 32, 32);
    const coreOuterMat = new THREE.ShaderMaterial({
      vertexShader: coreVertexShader,
      fragmentShader: coreFragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uColorCore: { value: new THREE.Vector3(1.0, 0.7, 0.25) },
        uColorGlow: { value: new THREE.Vector3(0.7, 0.15, 0.8) },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
    });
    const coreOuterMesh = new THREE.Mesh(coreOuterGeo, coreOuterMat);
    galaxyGroup.add(coreOuterMesh);

    // Core Warm Point Lights
    const corePointLight1 = new THREE.PointLight(0xffb74d, 3.5, 85, 1.2);
    corePointLight1.position.set(0, 0, 0);
    galaxyGroup.add(corePointLight1);

    const corePointLight2 = new THREE.PointLight(0x00e5ff, 2.0, 110, 1.4);
    corePointLight2.position.set(0, 4, 0);
    galaxyGroup.add(corePointLight2);

    // =========================================================================
    // 4. NEBULA GAS CLOUDS & INTERSTELLAR DUST (5,000 Billow Particles)
    // =========================================================================
    const nebulaCount = 4500;
    const nebulaGeometry = new THREE.BufferGeometry();
    const nebulaPositions = new Float32Array(nebulaCount * 3);
    const nebulaColors = new Float32Array(nebulaCount * 3);
    const nebulaSizes = new Float32Array(nebulaCount);
    const nebulaAlphas = new Float32Array(nebulaCount);

    const nebulaCol1 = new THREE.Color(0x311b92); // Deep Indigo
    const nebulaCol2 = new THREE.Color(0xad1457); // Deep Pink / Magenta
    const nebulaCol3 = new THREE.Color(0x006064); // Deep Cyan Teal
    const nebulaCol4 = new THREE.Color(0xff8f00); // Warm Core Dust

    for (let i = 0; i < nebulaCount; i++) {
      const i3 = i * 3;
      const rRatio = Math.pow(Math.random(), 1.4);
      const r = rRatio * galaxyRadius * 0.95;
      const armIndex = i % arms;
      const armAngle = armIndex * ((Math.PI * 2) / arms);
      const spin = r * 0.42;

      const spreadX = (Math.random() - 0.5) * (2.2 + r * 0.18);
      const spreadY = (Math.random() - 0.5) * (1.2 + (1 - rRatio) * 2.2);
      const spreadZ = (Math.random() - 0.5) * (2.2 + r * 0.18);

      const angle = armAngle + spin + (Math.random() - 0.5) * 0.35;

      nebulaPositions[i3] = Math.cos(angle) * r + spreadX;
      nebulaPositions[i3 + 1] = spreadY * 0.8;
      nebulaPositions[i3 + 2] = Math.sin(angle) * r + spreadZ;

      let col = new THREE.Color();
      if (r < 7.0) {
        col.lerpColors(nebulaCol4, nebulaCol2, r / 7.0);
      } else if (r < 20.0) {
        col.lerpColors(nebulaCol2, nebulaCol1, (r - 7.0) / 13.0);
      } else {
        col.lerpColors(nebulaCol1, nebulaCol3, (r - 20.0) / (galaxyRadius - 20.0));
      }

      nebulaColors[i3] = col.r;
      nebulaColors[i3 + 1] = col.g;
      nebulaColors[i3 + 2] = col.b;
      nebulaSizes[i] = Math.random() * 22.0 + 12.0;
      nebulaAlphas[i] = Math.random() * 0.18 + 0.06;
    }

    nebulaGeometry.setAttribute('position', new THREE.BufferAttribute(nebulaPositions, 3));
    nebulaGeometry.setAttribute('aColor', new THREE.BufferAttribute(nebulaColors, 3));
    nebulaGeometry.setAttribute('aSize', new THREE.BufferAttribute(nebulaSizes, 1));
    nebulaGeometry.setAttribute('aAlpha', new THREE.BufferAttribute(nebulaAlphas, 1));

    const nebulaMaterial = new THREE.ShaderMaterial({
      vertexShader: nebulaVertexShader,
      fragmentShader: nebulaFragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const nebulaPoints = new THREE.Points(nebulaGeometry, nebulaMaterial);
    galaxyGroup.add(nebulaPoints);

    // =========================================================================
    // 5. 3D PLANETS IN SPATIAL DEPTH (Reference Artwork Exact Layout)
    // =========================================================================

    // Group for all celestial planetary bodies
    const planetsGroup = new THREE.Group();
    scene.add(planetsGroup);

    // Planet Texture Canvas Generators for Photorealistic Shading
    const createPlanetTexture = (type: 'earth_ocean' | 'gas_giant' | 'cratered_moon') => {
      const texCanvas = document.createElement('canvas');
      texCanvas.width = 512;
      texCanvas.height = 256;
      const ctx = texCanvas.getContext('2d')!;

      if (type === 'earth_ocean') {
        ctx.fillStyle = '#06162d';
        ctx.fillRect(0, 0, 512, 256);
        // Landmasses & Clouds
        ctx.fillStyle = '#103952';
        for (let i = 0; i < 40; i++) {
          ctx.beginPath();
          ctx.arc(Math.random() * 512, Math.random() * 256, Math.random() * 45 + 15, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
        for (let i = 0; i < 25; i++) {
          ctx.beginPath();
          ctx.ellipse(Math.random() * 512, Math.random() * 256, Math.random() * 90 + 30, Math.random() * 18 + 5, Math.random(), 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (type === 'gas_giant') {
        // Striped Gas Giant Bands
        const grad = ctx.createLinearGradient(0, 0, 0, 256);
        grad.addColorStop(0, '#2b1b17');
        grad.addColorStop(0.2, '#6d4c41');
        grad.addColorStop(0.4, '#a1887f');
        grad.addColorStop(0.6, '#4e342e');
        grad.addColorStop(0.8, '#8d6e63');
        grad.addColorStop(1, '#1b110e');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 512, 256);
      } else {
        // Cratered Moon
        ctx.fillStyle = '#37474f';
        ctx.fillRect(0, 0, 512, 256);
        ctx.fillStyle = '#263238';
        for (let i = 0; i < 50; i++) {
          ctx.beginPath();
          ctx.arc(Math.random() * 512, Math.random() * 256, Math.random() * 12 + 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const texture = new THREE.CanvasTexture(texCanvas);
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
      return texture;
    };

    // --- PLANET 1: FOREGROUND OCEAN/ATMOSPHERE GIANT (Bottom-Left) ---
    const planet1Group = new THREE.Group();
    planet1Group.position.set(-18, -12, 14);

    const planet1Geo = new THREE.SphereGeometry(10.5, 48, 48);
    const planet1Mat = new THREE.MeshStandardMaterial({
      map: createPlanetTexture('earth_ocean'),
      roughness: 0.65,
      metalness: 0.1,
    });
    const planet1Mesh = new THREE.Mesh(planet1Geo, planet1Mat);
    planet1Group.add(planet1Mesh);

    // Planet 1 Atmosphere Rim (Fresnel Shader)
    const atmo1Geo = new THREE.SphereGeometry(10.85, 48, 48);
    const atmo1Mat = new THREE.ShaderMaterial({
      vertexShader: atmosphereVertexShader,
      fragmentShader: atmosphereFragmentShader,
      uniforms: {
        uAtmosphereColor: { value: new THREE.Vector3(0.0, 0.75, 1.0) }, // Electric Cyan Glow
        uLightDirection: { value: new THREE.Vector3(18, 12, -14).normalize() },
        uAtmosphereIntensity: { value: 1.45 },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
    });
    const atmo1Mesh = new THREE.Mesh(atmo1Geo, atmo1Mat);
    planet1Group.add(atmo1Mesh);

    // Planet 1 Orbiting Moon
    const moon1Geo = new THREE.SphereGeometry(1.6, 24, 24);
    const moon1Mat = new THREE.MeshStandardMaterial({
      map: createPlanetTexture('cratered_moon'),
      roughness: 0.85,
    });
    const moon1Mesh = new THREE.Mesh(moon1Geo, moon1Mat);
    moon1Mesh.position.set(13.5, 6.5, -4.0);
    planet1Group.add(moon1Mesh);

    planetsGroup.add(planet1Group);

    // --- PLANET 2: TERRESTRIAL / GAS WORLD (Middle-Right) ---
    const planet2Group = new THREE.Group();
    planet2Group.position.set(22, 2.5, 6);

    const planet2Geo = new THREE.SphereGeometry(5.4, 40, 40);
    const planet2Mat = new THREE.MeshStandardMaterial({
      map: createPlanetTexture('gas_giant'),
      roughness: 0.7,
      metalness: 0.15,
    });
    const planet2Mesh = new THREE.Mesh(planet2Geo, planet2Mat);
    planet2Group.add(planet2Mesh);

    // Planet 2 Atmosphere Rim
    const atmo2Geo = new THREE.SphereGeometry(5.6, 40, 40);
    const atmo2Mat = new THREE.ShaderMaterial({
      vertexShader: atmosphereVertexShader,
      fragmentShader: atmosphereFragmentShader,
      uniforms: {
        uAtmosphereColor: { value: new THREE.Vector3(1.0, 0.65, 0.3) }, // Amber rim
        uLightDirection: { value: new THREE.Vector3(-22, -2.5, -6).normalize() },
        uAtmosphereIntensity: { value: 1.25 },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
    });
    const atmo2Mesh = new THREE.Mesh(atmo2Geo, atmo2Mat);
    planet2Group.add(atmo2Mesh);

    // Planet 2 Sweeping Dust Ring
    const ringGeo = new THREE.RingGeometry(6.4, 9.8, 48);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xd7ccc8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.35,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.3;
    planet2Group.add(ringMesh);

    planetsGroup.add(planet2Group);

    // --- PLANET 3: DISTANT SATELLITE / COMPANION NEBULA (Top-Left Background) ---
    const planet3Group = new THREE.Group();
    planet3Group.position.set(-28, 26, -35);

    const planet3Geo = new THREE.SphereGeometry(2.8, 32, 32);
    const planet3Mat = new THREE.MeshStandardMaterial({
      color: 0xffcc80,
      emissive: 0xff8f00,
      emissiveIntensity: 0.35,
      roughness: 0.5,
    });
    const planet3Mesh = new THREE.Mesh(planet3Geo, planet3Mat);
    planet3Group.add(planet3Mesh);
    planetsGroup.add(planet3Group);

    // =========================================================================
    // 6. ASTEROID BELT (Instanced Mesh for 60fps Performance)
    // =========================================================================
    const asteroidCount = 180;
    const asteroidGeo = new THREE.DodecahedronGeometry(0.38, 1);
    const asteroidMat = new THREE.MeshStandardMaterial({
      color: 0x546e7a,
      roughness: 0.9,
    });
    const asteroidInstanced = new THREE.InstancedMesh(asteroidGeo, asteroidMat, asteroidCount);
    const dummy = new THREE.Object3D();

    for (let i = 0; i < asteroidCount; i++) {
      const angle = (i / asteroidCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.15;
      const radius = 26.0 + (Math.random() - 0.5) * 4.5;
      const height = (Math.random() - 0.5) * 2.8;

      dummy.position.set(
        Math.cos(angle) * radius,
        height,
        Math.sin(angle) * radius
      );
      dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      const scale = Math.random() * 1.4 + 0.4;
      dummy.scale.set(scale, scale, scale);
      dummy.updateMatrix();
      asteroidInstanced.setMatrixAt(i, dummy.matrix);
    }
    galaxyGroup.add(asteroidInstanced);

    // =========================================================================
    // 7. BACKGROUND DEEP-SPACE CELESTIAL STARFIELD (3,000 Distant Stars)
    // =========================================================================
    const bgStarCount = 3000;
    const bgStarGeo = new THREE.BufferGeometry();
    const bgStarPos = new Float32Array(bgStarCount * 3);
    const bgStarCols = new Float32Array(bgStarCount * 3);

    for (let i = 0; i < bgStarCount; i++) {
      const i3 = i * 3;
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 450.0 + Math.random() * 200.0;

      bgStarPos[i3] = r * Math.sin(phi) * Math.cos(theta);
      bgStarPos[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      bgStarPos[i3 + 2] = r * Math.cos(phi);

      const col = Math.random() > 0.3 ? 0xffffff : Math.random() > 0.5 ? 0x80d8ff : 0xffd54f;
      const c = new THREE.Color(col);
      bgStarCols[i3] = c.r;
      bgStarCols[i3 + 1] = c.g;
      bgStarCols[i3 + 2] = c.b;
    }

    bgStarGeo.setAttribute('position', new THREE.BufferAttribute(bgStarPos, 3));
    bgStarGeo.setAttribute('color', new THREE.BufferAttribute(bgStarCols, 3));

    const bgStarMat = new THREE.PointsMaterial({
      size: 1.8,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      sizeAttenuation: true,
    });
    const bgStars = new THREE.Points(bgStarGeo, bgStarMat);
    scene.add(bgStars);

    // =========================================================================
    // 8. INTERACTIVE ORBIT CONTROLS & GESTURE SYSTEM
    // =========================================================================
    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      isInteractingRef.current = true;
      const cam = cameraStateRef.current;
      cam.isDragging = true;
      cam.velocityPhi = 0;
      cam.velocityTheta = 0;

      if ('touches' in e) {
        if (e.touches.length === 1) {
          cam.prevMouseX = e.touches[0].clientX;
          cam.prevMouseY = e.touches[0].clientY;
        } else if (e.touches.length === 2) {
          const dx = e.touches[0].clientX - e.touches[1].clientX;
          const dy = e.touches[0].clientY - e.touches[1].clientY;
          cam.touchStartDist = Math.hypot(dx, dy);
        }
      } else {
        cam.prevMouseX = e.clientX;
        cam.prevMouseY = e.clientY;
      }
    };

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      const cam = cameraStateRef.current;
      if (!cam.isDragging) return;

      cam.lastInteractionTime = performance.now();

      if ('touches' in e) {
        if (e.touches.length === 1) {
          const deltaX = e.touches[0].clientX - cam.prevMouseX;
          const deltaY = e.touches[0].clientY - cam.prevMouseY;
          cam.prevMouseX = e.touches[0].clientX;
          cam.prevMouseY = e.touches[0].clientY;

          const speed = 0.005;
          cam.targetPhi -= deltaX * speed;
          cam.targetTheta = Math.max(0.18, Math.min(Math.PI - 0.18, cam.targetTheta - deltaY * speed));
          cam.velocityPhi = -deltaX * speed;
          cam.velocityTheta = -deltaY * speed;
        } else if (e.touches.length === 2) {
          const dx = e.touches[0].clientX - e.touches[1].clientX;
          const dy = e.touches[0].clientY - e.touches[1].clientY;
          const currentDist = Math.hypot(dx, dy);
          if (cam.touchStartDist > 0) {
            const factor = currentDist / cam.touchStartDist;
            cam.targetRadius = Math.max(16, Math.min(85, cam.targetRadius / factor));
            cam.touchStartDist = currentDist;
          }
        }
      } else {
        const deltaX = e.clientX - cam.prevMouseX;
        const deltaY = e.clientY - cam.prevMouseY;
        cam.prevMouseX = e.clientX;
        cam.prevMouseY = e.clientY;

        const speed = 0.0042;
        cam.targetPhi -= deltaX * speed;
        cam.targetTheta = Math.max(0.18, Math.min(Math.PI - 0.18, cam.targetTheta - deltaY * speed));
        cam.velocityPhi = -deltaX * speed;
        cam.velocityTheta = -deltaY * speed;
      }
    };

    const handlePointerUp = () => {
      isInteractingRef.current = false;
      cameraStateRef.current.isDragging = false;
      cameraStateRef.current.touchStartDist = 0;
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const cam = cameraStateRef.current;
      cam.lastInteractionTime = performance.now();
      const zoomSpeed = 0.035;
      cam.targetRadius = Math.max(16, Math.min(85, cam.targetRadius + e.deltaY * zoomSpeed));
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('mousemove', handlePointerMove);
    window.addEventListener('mouseup', handlePointerUp);
    domEl.addEventListener('touchstart', handlePointerDown, { passive: true });
    window.addEventListener('touchmove', handlePointerMove, { passive: true });
    window.addEventListener('touchend', handlePointerUp);
    domEl.addEventListener('wheel', handleWheel, { passive: false });

    // Handle Window Resize
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth || window.innerWidth;
      const newHeight = container.clientHeight || window.innerHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      starMaterial.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio, 2);
      nebulaMaterial.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio, 2);
    };
    window.addEventListener('resize', handleResize);

    // =========================================================================
    // 9. 60FPS MASTER ANIMATION LOOP
    // =========================================================================
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const delta = clock.getDelta();
      const elapsedTime = clock.getElapsedTime();
      const cam = cameraStateRef.current;

      // Update Shader Uniforms
      starMaterial.uniforms.uTime.value = elapsedTime;
      nebulaMaterial.uniforms.uTime.value = elapsedTime;
      coreInnerMat.uniforms.uTime.value = elapsedTime;
      coreOuterMat.uniforms.uTime.value = elapsedTime;

      // Celestial Rotations
      if (!isPausedRef.current) {
        galaxyGroup.rotation.y += 0.0006;
        planet1Mesh.rotation.y += 0.0025;
        planet2Mesh.rotation.y += 0.0018;
        moon1Mesh.position.x = Math.cos(elapsedTime * 0.45) * 14.0;
        moon1Mesh.position.z = Math.sin(elapsedTime * 0.45) * 14.0;
        asteroidInstanced.rotation.y += 0.0003;
      }

      // Autonomous Camera Orbit when idle (after 1.5s of no user drag)
      if (!cam.isDragging && performance.now() - cam.lastInteractionTime > 1500 && !isPausedRef.current) {
        cam.targetPhi += cam.autoRotateSpeed;
      }

      // Smooth Inertia Damping
      if (!cam.isDragging) {
        cam.targetPhi += cam.velocityPhi;
        cam.targetTheta = Math.max(0.18, Math.min(Math.PI - 0.18, cam.targetTheta + cam.velocityTheta));
        cam.velocityPhi *= 0.92;
        cam.velocityTheta *= 0.92;
      }

      // Smooth Camera LERP Interpolation (Damping factor 0.065)
      cam.currentRadius += (cam.targetRadius - cam.currentRadius) * 0.065;
      cam.currentTheta += (cam.targetTheta - cam.currentTheta) * 0.065;
      cam.currentPhi += (cam.targetPhi - cam.currentPhi) * 0.065;

      // Convert Spherical Coordinates to Cartesian (X, Y, Z)
      const sinTheta = Math.sin(cam.currentTheta);
      camera.position.x = cam.currentRadius * sinTheta * Math.sin(cam.currentPhi);
      camera.position.y = cam.currentRadius * Math.cos(cam.currentTheta);
      camera.position.z = cam.currentRadius * sinTheta * Math.cos(cam.currentPhi);

      camera.lookAt(0, 0, 0);

      // Render Scene
      renderer.render(scene, camera);
    };

    animate();

    // =========================================================================
    // 10. CLEANUP & MEMORY DISPOSAL
    // =========================================================================
    return () => {
      cancelAnimationFrame(animationFrameId);

      domEl.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('mouseup', handlePointerUp);
      domEl.removeEventListener('touchstart', handlePointerDown);
      window.removeEventListener('touchmove', handlePointerMove);
      window.removeEventListener('touchend', handlePointerUp);
      domEl.removeEventListener('wheel', handleWheel);
      window.removeEventListener('resize', handleResize);

      // Dispose Three.js Resources
      starGeometry.dispose();
      starMaterial.dispose();
      coreInnerGeo.dispose();
      coreInnerMat.dispose();
      coreOuterGeo.dispose();
      coreOuterMat.dispose();
      nebulaGeometry.dispose();
      nebulaMaterial.dispose();
      planet1Geo.dispose();
      planet1Mat.dispose();
      atmo1Geo.dispose();
      atmo1Mat.dispose();
      moon1Geo.dispose();
      moon1Mat.dispose();
      planet2Geo.dispose();
      planet2Mat.dispose();
      atmo2Geo.dispose();
      atmo2Mat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      planet3Geo.dispose();
      planet3Mat.dispose();
      asteroidGeo.dispose();
      asteroidMat.dispose();
      bgStarGeo.dispose();
      bgStarMat.dispose();

      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`cosmos-galaxy-canvas-container ${className}`}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        pointerEvents: 'auto',
        background: '#000000',
      }}
      aria-label="Interactive 3D Cosmic Spiral Galaxy Universe"
    />
  );
};
