import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { ChakradharAvatar } from './ChakradharAvatar';
import { Project } from '../../types';
import { projectsData } from '../../data/projects';

interface CinematicWorldCanvasProps {
  onSelectProject: (project: Project) => void;
  activeProfile?: string;
  onExploreSkills?: () => void;
  onViewResume?: () => void;
  className?: string;
}

export const CinematicWorldCanvas: React.FC<CinematicWorldCanvasProps> = ({
  onSelectProject,
  activeProfile = 'developer',
  onExploreSkills,
  onViewResume,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hasWebGL, setHasWebGL] = useState(true);
  const [activeProjectHover, setActiveProjectHover] = useState<string | null>(null);
  const [isCinematicDone, setIsCinematicDone] = useState(false);

  // References for cross-scope access
  const avatarRef = useRef<ChakradharAvatar | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check reduced motion
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // WebGL Renderer Setup
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setHasWebGL(false);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    scene.fog = new THREE.FogExp2(0x000000, 0.08);

    // Camera setup: Centered cinematic perspective
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 80);
    camera.position.set(0, 1.8, 5.8);
    camera.lookAt(0, 1.1, 0);
    cameraRef.current = camera;

    // -------------------------------------------------------------------------
    // 1. LIGHTING (Photo 1 Aesthetic: Dark with Crimson Rim & Soft White Key)
    // -------------------------------------------------------------------------
    // Ambient light baseline
    const ambientLight = new THREE.AmbientLight(0x0d0d10, 1.4);
    scene.add(ambientLight);

    // Spotlight over Avatar Center Stage
    const avatarSpotlight = new THREE.SpotLight(0xffffff, 3.2, 18, Math.PI * 0.22, 0.65, 1.2);
    avatarSpotlight.position.set(0, 6.2, 1.5);
    avatarSpotlight.target.position.set(0, 0.8, 0);
    avatarSpotlight.castShadow = true;
    avatarSpotlight.shadow.mapSize.width = 1024;
    avatarSpotlight.shadow.mapSize.height = 1024;
    avatarSpotlight.shadow.bias = -0.0005;
    scene.add(avatarSpotlight);
    scene.add(avatarSpotlight.target);

    // Iconic Crimson Directional Rim Light (from behind-right, matching Photo 1)
    const crimsonRimLight = new THREE.DirectionalLight(0xe50914, 4.0);
    crimsonRimLight.position.set(3.5, 3.0, -3.5);
    scene.add(crimsonRimLight);

    // Cool White Key Light (front-left soft fill)
    const keyLight = new THREE.DirectionalLight(0xf1f5f9, 2.2);
    keyLight.position.set(-3.5, 4.0, 4.5);
    scene.add(keyLight);

    // -------------------------------------------------------------------------
    // 2. ARCHITECTURAL GALLERY ENVIRONMENT
    // -------------------------------------------------------------------------
    // Obsidian Reflective Floor Grid
    const floorGeom = new THREE.PlaneGeometry(35, 35);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x08080a,
      roughness: 0.22,
      metalness: 0.82,
    });
    const floorMesh = new THREE.Mesh(floorGeom, floorMat);
    floorMesh.rotation.x = -Math.PI * 0.5;
    floorMesh.position.y = 0;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    // Architectural Grid Lines
    const gridHelper = new THREE.GridHelper(30, 30, 0x330006, 0x16161a);
    gridHelper.position.y = 0.002;
    scene.add(gridHelper);

    // Center Stage Subtle Circular Pedestal
    const stageCircleGeom = new THREE.RingGeometry(1.4, 1.43, 64);
    const stageCircleMat = new THREE.MeshBasicMaterial({
      color: 0xe50914,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide,
    });
    const stageCircle = new THREE.Mesh(stageCircleGeom, stageCircleMat);
    stageCircle.rotation.x = -Math.PI * 0.5;
    stageCircle.position.y = 0.005;
    scene.add(stageCircle);

    // -------------------------------------------------------------------------
    // 3. CHAKRADHAR 3D AVATAR INSTANTIATION
    // -------------------------------------------------------------------------
    const avatar = new ChakradharAvatar();
    avatarRef.current = avatar;
    scene.add(avatar.group);

    // Entrance Animation State
    let isEntering = !prefersReducedMotion;
    let entranceProgress = prefersReducedMotion ? 1 : 0;
    const entranceStartPos = new THREE.Vector3(0, 0, -3.8);
    const entranceEndPos = new THREE.Vector3(0, 0, 0);

    if (isEntering) {
      avatar.group.position.copy(entranceStartPos);
      avatar.setAnimation('walk');
      avatar.setFacingAngle(0);
      avatarSpotlight.intensity = 0.8;
    } else {
      avatar.group.position.copy(entranceEndPos);
      avatar.setAnimation('idle');
      avatar.setFacingAngle(0);
      avatarSpotlight.intensity = 3.2;
      setIsCinematicDone(true);
    }

    // -------------------------------------------------------------------------
    // 4. INTERACTIVE 3D PROJECT MONOLITHS (3 Curated Projects)
    // -------------------------------------------------------------------------
    interface MonolithData {
      project: Project;
      position: THREE.Vector3;
      group: THREE.Group;
      beaconLight: THREE.PointLight;
      plaqueMesh: THREE.Mesh;
      accentColor: string;
    }

    const monoliths: MonolithData[] = [];
    const monolithPositions = [
      new THREE.Vector3(-2.8, 0, 0.3), // 1. Intervo AI (Left)
      new THREE.Vector3(0, 0, -2.4),    // 2. Cyber Trace (Center-Back)
      new THREE.Vector3(2.8, 0, 0.3),  // 3. Smart Classroom (Right)
    ];

    projectsData.slice(0, 3).forEach((proj, idx) => {
      const pos = monolithPositions[idx] || new THREE.Vector3(idx * 2, 0, 0);
      const mGroup = new THREE.Group();
      mGroup.position.copy(pos);
      mGroup.name = `Monolith_${proj.id}`;

      // Pedestal Base (Dark architectural cylinder)
      const baseGeom = new THREE.CylinderGeometry(0.38, 0.44, 0.85, 24);
      const baseMat = new THREE.MeshStandardMaterial({
        color: 0x141416,
        roughness: 0.3,
        metalness: 0.8,
      });
      const baseMesh = new THREE.Mesh(baseGeom, baseMat);
      baseMesh.position.y = 0.425;
      baseMesh.castShadow = true;
      baseMesh.receiveShadow = true;
      mGroup.add(baseMesh);

      // Glowing Pedestal Ring
      const pColor = new THREE.Color(proj.accentColor || 0xe50914);
      const ringGeom = new THREE.TorusGeometry(0.42, 0.015, 16, 32);
      const ringMat = new THREE.MeshStandardMaterial({
        color: pColor,
        emissive: pColor,
        emissiveIntensity: 0.8,
        roughness: 0.2,
      });
      const pRing = new THREE.Mesh(ringGeom, ringMat);
      pRing.rotation.x = Math.PI * 0.5;
      pRing.position.y = 0.84;
      mGroup.add(pRing);

      // Floating Holographic Display Plaque
      const plaqueGeom = new THREE.BoxGeometry(0.65, 0.45, 0.04);
      const plaqueMat = new THREE.MeshPhysicalMaterial({
        color: 0x181820,
        emissive: pColor,
        emissiveIntensity: 0.15,
        roughness: 0.1,
        metalness: 0.3,
        transmission: 0.7,
        transparent: true,
        opacity: 0.85,
        clearcoat: 1.0,
      });
      const plaqueMesh = new THREE.Mesh(plaqueGeom, plaqueMat);
      plaqueMesh.position.y = 1.35;
      plaqueMesh.castShadow = true;
      mGroup.add(plaqueMesh);

      // Rotating Crystalline Core inside Plaque
      const coreGeom = new THREE.OctahedronGeometry(0.12, 0);
      const coreMat = new THREE.MeshStandardMaterial({
        color: pColor,
        emissive: pColor,
        emissiveIntensity: 0.9,
        wireframe: true,
      });
      const coreMesh = new THREE.Mesh(coreGeom, coreMat);
      coreMesh.position.y = 1.35;
      mGroup.add(coreMesh);

      // Point Light Illuminating Monolith
      const beaconLight = new THREE.PointLight(pColor, 1.2, 5);
      beaconLight.position.set(0, 1.6, 0.2);
      mGroup.add(beaconLight);

      scene.add(mGroup);

      monoliths.push({
        project: proj,
        position: pos,
        group: mGroup,
        beaconLight,
        plaqueMesh,
        accentColor: proj.accentColor || '#E50914',
      });
    });

    // -------------------------------------------------------------------------
    // 5. RAYCASTING & POINTER INTERACTION
    // -------------------------------------------------------------------------
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2(-999, -999);
    let targetCameraX = 0;
    let targetCameraY = 1.8;

    const handlePointerMove = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      mouse.x = nx;
      mouse.y = ny;

      // Pass look-at coordinates to avatar
      avatar.setLookAt(nx, ny);

      // Gentle parallax sway on camera
      if (!prefersReducedMotion) {
        targetCameraX = nx * 0.45;
        targetCameraY = 1.8 + ny * 0.25;
      }

      // Raycast check for hover on project monoliths
      raycaster.setFromCamera(mouse, camera);
      let hoveredId: string | null = null;

      monoliths.forEach((m) => {
        const intersects = raycaster.intersectObjects(m.group.children, true);
        if (intersects.length > 0) {
          hoveredId = m.project.id;
          m.beaconLight.intensity = 2.4;
          m.plaqueMesh.scale.set(1.08, 1.08, 1.08);

          // Avatar gestures toward hovered project
          if (!isEntering) {
            avatar.setAnimation('present');
            const angleToMonolith = Math.atan2(
              m.position.x - avatar.group.position.x,
              m.position.z - avatar.group.position.z
            );
            avatar.setFacingAngle(angleToMonolith);
          }
        } else {
          m.beaconLight.intensity = 1.2;
          m.plaqueMesh.scale.set(1.0, 1.0, 1.0);
        }
      });

      if (!hoveredId && !isEntering) {
        avatar.setAnimation('idle');
        avatar.setFacingAngle(0); // Face user camera
      }

      setActiveProjectHover(hoveredId);
    };

    const handleClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);

      // Check click on monoliths
      for (const m of monoliths) {
        const intersects = raycaster.intersectObjects(m.group.children, true);
        if (intersects.length > 0) {
          onSelectProject(m.project);
          return;
        }
      }
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    renderer.domElement.addEventListener('click', handleClick);

    // Handle Window Resize
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // -------------------------------------------------------------------------
    // 6. MAIN RENDER & ANIMATION LOOP
    // -------------------------------------------------------------------------
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const delta = clock.getDelta();
      const elapsedTime = clock.getElapsedTime();

      // Handle Cinematic Avatar Entrance
      if (isEntering) {
        entranceProgress += delta * 0.65; // ~2.2 seconds entrance walk
        if (entranceProgress >= 1) {
          entranceProgress = 1;
          isEntering = false;
          avatar.group.position.copy(entranceEndPos);
          avatar.setAnimation('idle');
          avatar.setFacingAngle(0);
          setIsCinematicDone(true);
        } else {
          avatar.group.position.lerpVectors(entranceStartPos, entranceEndPos, entranceProgress);
          avatarSpotlight.intensity = THREE.MathUtils.lerp(0.8, 3.2, entranceProgress);
        }
      }

      // Update Avatar Animation State & Skeleton
      avatar.update(delta);

      // Animate Monoliths: Gentle Floating & Crystal Rotation
      monoliths.forEach((m, i) => {
        const floatY = Math.sin(elapsedTime * 1.8 + i * 1.2) * 0.04;
        m.plaqueMesh.position.y = 1.35 + floatY;

        const core = m.group.children[3];
        if (core) {
          core.position.y = 1.35 + floatY;
          core.rotation.y = elapsedTime * 0.8 + i;
          core.rotation.x = Math.sin(elapsedTime * 0.5 + i) * 0.2;
        }
      });

      // Smooth Camera Parallax Damping
      camera.position.x += (targetCameraX - camera.position.x) * 0.04;
      camera.position.y += (targetCameraY - camera.position.y) * 0.04;
      camera.lookAt(0, 1.1, 0);

      renderer.render(scene, camera);
    };

    animate();

    // -------------------------------------------------------------------------
    // 7. CLEANUP
    // -------------------------------------------------------------------------
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('click', handleClick);

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      avatar.dispose();
      floorGeom.dispose();
      floorMat.dispose();
      gridHelper.dispose();
      stageCircleGeom.dispose();
      stageCircleMat.dispose();
      renderer.dispose();
    };
  }, [onSelectProject]);

  if (!hasWebGL) {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#000000',
          color: '#FFFFFF',
          padding: '2rem',
          textAlign: 'center',
        }}
      >
        <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem', color: '#E50914' }}>
          3D Accelerator Mode Unavailable
        </h3>
        <p style={{ color: '#A3A3A3', maxWidth: '420px', fontSize: '0.9rem' }}>
          WebGL is disabled or unsupported in your browser. You can explore the full portfolio via the document view.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`cinematic-world-canvas-container ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight: '85vh',
        background: '#000000',
        overflow: 'hidden',
      }}
      aria-label="3D Interactive Studio Gallery of Beesabattini Chakradhar"
    >
      {/* Subtle Cinematic HUD Overlay (Top Status & Bottom Project Pills) */}
      <div
        style={{
          position: 'absolute',
          top: '1.5rem',
          left: '2rem',
          zIndex: 10,
          pointerEvents: 'none',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#E50914',
              boxShadow: '0 0 10px #E50914',
              display: 'inline-block',
            }}
          />
          <span
            style={{
              fontFamily: 'var(--font-mono, monospace)',
              fontSize: '0.74rem',
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
            }}
          >
            STUDIO ENVIRONMENT · 3D AVATAR ONLINE
          </span>
        </div>
      </div>

      {/* Floating Project Selector Monolith Labels on Screen */}
      <div
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
          display: 'flex',
          gap: '1rem',
          flexWrap: 'wrap',
          justifyContent: 'center',
          maxWidth: '90vw',
          pointerEvents: 'auto',
        }}
      >
        {projectsData.slice(0, 3).map((proj) => {
          const isHovered = activeProjectHover === proj.id;
          return (
            <button
              key={proj.id}
              onClick={() => onSelectProject(proj)}
              style={{
                background: isHovered ? '#E50914' : 'rgba(20, 20, 24, 0.85)',
                color: '#FFFFFF',
                border: isHovered
                  ? '1px solid #FF4D5E'
                  : '1px solid rgba(255, 255, 255, 0.12)',
                backdropFilter: 'blur(12px)',
                borderRadius: '6px',
                padding: '0.65rem 1.25rem',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                textAlign: 'left',
                boxShadow: isHovered
                  ? '0 10px 30px rgba(229, 9, 20, 0.5)'
                  : '0 4px 16px rgba(0, 0, 0, 0.6)',
                transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                transform: isHovered ? 'translateY(-4px)' : 'none',
              }}
              aria-label={`Inspect ${proj.title} in 3D Gallery`}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono, monospace)',
                  fontSize: '0.68rem',
                  color: isHovered ? '#FFFFFF' : proj.accentColor || '#E50914',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  marginBottom: '0.15rem',
                }}
              >
                {proj.category}
              </span>
              <strong style={{ fontSize: '0.88rem', fontWeight: 700 }}>
                {proj.title}
              </strong>
            </button>
          );
        })}
      </div>
    </div>
  );
};
