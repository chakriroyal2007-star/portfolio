import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { ArrowRight, Box, ExternalLink, FileText, Layers, Play, RotateCcw, Sparkles } from 'lucide-react';
import { ChakradharAvatar } from './ChakradharAvatar';
import { Project } from '../../types';
import { projectsData } from '../../data/projects';

interface CinematicWorldCanvasProps {
  onSelectProject: (project: Project) => void;
  onOpenCaseStudy?: (path: string) => void;
  onExploreProjects?: () => void;
  onViewResume?: () => void;
  onSwitchToClassic?: () => void;
  activeProfile?: string;
  className?: string;
}

export const CinematicWorldCanvas: React.FC<CinematicWorldCanvasProps> = ({
  onSelectProject,
  onOpenCaseStudy,
  onExploreProjects,
  onViewResume,
  onSwitchToClassic,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hasWebGL, setHasWebGL] = useState(true);
  const [teraFocused, setTeraFocused] = useState(false);
  const [isWalkingToTera, setIsWalkingToTera] = useState(false);

  const avatarRef = useRef<ChakradharAvatar | null>(null);
  const walkActionRef = useRef<(() => void) | null>(null);
  const resetActionRef = useRef<(() => void) | null>(null);
  const waveActionRef = useRef<(() => void) | null>(null);

  const teraProject = projectsData[0];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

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
    renderer.toneMappingExposure = 1.22;

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x040406);
    scene.fog = new THREE.FogExp2(0x040406, 0.065);

    // Closer 3/4 framing on arrival so face & blazer are clear
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
    const closeCamPos = new THREE.Vector3(0.42, 1.54, isMobile ? 2.75 : 2.25);
    const closeLookAt = new THREE.Vector3(0.05, 1.4, 0);

    const wideCamPos = new THREE.Vector3(0.45, 1.48, isMobile ? 4.8 : 3.95);
    const wideLookAt = new THREE.Vector3(0.95, 1.22, -0.45);

    camera.position.copy(closeCamPos);
    camera.lookAt(closeLookAt);

    // Soft key light on face + restrained red rim light
    const ambientLight = new THREE.AmbientLight(0x18181f, 1.5);
    scene.add(ambientLight);

    const faceKeyLight = new THREE.DirectionalLight(0xfff5eb, 2.4);
    faceKeyLight.position.set(-1.8, 2.4, 3.2);
    faceKeyLight.castShadow = true;
    faceKeyLight.shadow.mapSize.set(1024, 1024);
    faceKeyLight.shadow.bias = -0.0005;
    scene.add(faceKeyLight);

    const softFillLight = new THREE.DirectionalLight(0xdbeafe, 0.9);
    softFillLight.position.set(2.2, 1.8, 2.5);
    scene.add(softFillLight);

    const crimsonRimLight = new THREE.DirectionalLight(0xe50914, 2.8);
    crimsonRimLight.position.set(2.8, 2.6, -2.8);
    scene.add(crimsonRimLight);

    // Reflective obsidian floor & subtle red stage ring
    const floorGeom = new THREE.PlaneGeometry(30, 30);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x060609,
      roughness: 0.24,
      metalness: 0.78,
    });
    const floorMesh = new THREE.Mesh(floorGeom, floorMat);
    floorMesh.rotation.x = -Math.PI * 0.5;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    const gridHelper = new THREE.GridHelper(24, 24, 0x2a0509, 0x121218);
    gridHelper.position.y = 0.002;
    scene.add(gridHelper);

    const ringGeom = new THREE.RingGeometry(0.95, 0.98, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xe50914,
      transparent: true,
      opacity: 0.4,
      side: THREE.DoubleSide,
    });
    const stageRing = new THREE.Mesh(ringGeom, ringMat);
    stageRing.rotation.x = -Math.PI * 0.5;
    stageRing.position.y = 0.004;
    scene.add(stageRing);

    // Instantiate Avatar
    const avatar = new ChakradharAvatar();
    avatarRef.current = avatar;
    avatar.group.position.set(0, 0, 0);
    avatar.setFacingAngle(0.14); // Subtle 3/4 pose on arrival
    avatar.setAnimation('idle');
    scene.add(avatar.group);

    // Prominent TERA Display Pedestal
    const teraGroup = new THREE.Group();
    const teraPos = new THREE.Vector3(1.75, 0, -0.85);
    teraGroup.position.copy(teraPos);
    teraGroup.rotation.y = -0.35;

    const pedGeom = new THREE.CylinderGeometry(0.45, 0.52, 0.72, 24);
    const pedMat = new THREE.MeshStandardMaterial({ color: 0x111217, roughness: 0.3, metalness: 0.8 });
    const pedMesh = new THREE.Mesh(pedGeom, pedMat);
    pedMesh.position.y = 0.36;
    pedMesh.castShadow = true;
    pedMesh.receiveShadow = true;
    teraGroup.add(pedMesh);

    const frameGeom = new THREE.BoxGeometry(1.56, 0.94, 0.05);
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x18181f,
      roughness: 0.25,
      metalness: 0.8,
      emissive: new THREE.Color(0xe50914),
      emissiveIntensity: 0.12,
    });
    const frameMesh = new THREE.Mesh(frameGeom, frameMat);
    frameMesh.position.y = 1.38;
    frameMesh.castShadow = true;
    teraGroup.add(frameMesh);

    const screenGeom = new THREE.PlaneGeometry(1.46, 0.84);
    const screenMat = new THREE.MeshBasicMaterial({ color: 0x14161f });
    const screenMesh = new THREE.Mesh(screenGeom, screenMat);
    screenMesh.position.set(0, 1.38, 0.028);
    teraGroup.add(screenMesh);

    // Lazy-load TERA dashboard screenshot onto the 3D display
    const texLoader = new THREE.TextureLoader();
    const teraTexture = texLoader.load('/assets/tera/operator-dashboard.png', (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      screenMat.color.setHex(0xffffff);
      screenMat.map = tex;
      screenMat.needsUpdate = true;
    });

    const teraLight = new THREE.PointLight(0xe50914, 1.4, 4.5);
    teraLight.position.set(0, 1.5, 0.6);
    teraGroup.add(teraLight);
    scene.add(teraGroup);

    // Choreography State
    let mode: 'arrival' | 'walking_to_tera' | 'presenting_tera' | 'waving' = 'arrival';
    let walkProgress = 0;
    let waveTimer = 0;
    const walkStartPos = new THREE.Vector3(0, 0, 0);
    const walkEndPos = new THREE.Vector3(0.85, 0, -0.35);

    const currentCamPos = closeCamPos.clone();
    const currentLookTarget = closeLookAt.clone();
    const desiredCamPos = closeCamPos.clone();
    const desiredLookTarget = closeLookAt.clone();
    let pointerOffset = new THREE.Vector2(0, 0);

    walkActionRef.current = () => {
      if (prefersReducedMotion) {
        avatar.group.position.copy(walkEndPos);
        avatar.setFacingAngle(Math.atan2(teraPos.x - walkEndPos.x, teraPos.z - walkEndPos.z));
        avatar.setAnimation('present');
        currentCamPos.copy(wideCamPos);
        currentLookTarget.copy(wideLookAt);
        mode = 'presenting_tera';
        setTeraFocused(true);
        setIsWalkingToTera(false);
        return;
      }
      mode = 'walking_to_tera';
      walkProgress = 0;
      walkStartPos.copy(avatar.group.position);
      setIsWalkingToTera(true);
      setTeraFocused(true);
      avatar.setAnimation('walk');
      const walkAngle = Math.atan2(walkEndPos.x - walkStartPos.x, walkEndPos.z - walkStartPos.z);
      avatar.setFacingAngle(walkAngle);
    };

    resetActionRef.current = () => {
      mode = 'arrival';
      setTeraFocused(false);
      setIsWalkingToTera(false);
      avatar.group.position.set(0, 0, 0);
      avatar.setFacingAngle(0.14);
      avatar.setAnimation('idle');
    };

    waveActionRef.current = () => {
      if (prefersReducedMotion) return;
      mode = 'waving';
      waveTimer = 0;
      avatar.setFacingAngle(0.1);
      avatar.setAnimation('wave');
    };

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();

    const handlePointerMove = (e: MouseEvent) => {
      if (isMobile || prefersReducedMotion) return;
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointerOffset.set(nx, ny);
      avatar.setLookAt(nx, ny);
    };

    const handleClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(teraGroup.children, true);
      if (hits.length > 0) {
        if (mode === 'presenting_tera' && onOpenCaseStudy) {
          onOpenCaseStudy('/projects/tera');
        } else {
          walkActionRef.current?.();
        }
      }
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    renderer.domElement.addEventListener('click', handleClick);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Offscreen & tab visibility pause
    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const handleVisibility = () => {
      isVisible = document.visibilityState === 'visible';
    };
    document.addEventListener('visibilitychange', handleVisibility);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) {
        clock.getDelta();
        return;
      }

      const delta = clock.getDelta();

      if (mode === 'walking_to_tera') {
        walkProgress = Math.min(walkProgress + delta * 0.72, 1);
        const eased = 1 - Math.pow(1 - walkProgress, 2);
        avatar.group.position.lerpVectors(walkStartPos, walkEndPos, eased);
        if (walkProgress >= 1) {
          mode = 'presenting_tera';
          setIsWalkingToTera(false);
          avatar.setAnimation('present');
          const angleToDisplay = Math.atan2(
            teraPos.x - walkEndPos.x,
            teraPos.z - walkEndPos.z
          );
          avatar.setFacingAngle(angleToDisplay);
        }
      } else if (mode === 'waving') {
        waveTimer += delta;
        if (waveTimer >= 2.2) {
          mode = 'arrival';
          avatar.setAnimation('idle');
          avatar.setFacingAngle(0.14);
        }
      }

      avatar.update(delta, prefersReducedMotion);

      if (mode === 'walking_to_tera' || mode === 'presenting_tera') {
        desiredCamPos.copy(wideCamPos);
        desiredLookTarget.copy(wideLookAt);
      } else {
        desiredCamPos.copy(closeCamPos);
        desiredLookTarget.copy(closeLookAt);
      }

      if (!prefersReducedMotion && !isMobile) {
        desiredCamPos.x += pointerOffset.x * 0.16;
        desiredCamPos.y += pointerOffset.y * 0.08;
      }

      const camLerp = Math.min(delta * 3.5, 1);
      currentCamPos.lerp(desiredCamPos, camLerp);
      currentLookTarget.lerp(desiredLookTarget, camLerp);
      camera.position.copy(currentCamPos);
      camera.lookAt(currentLookTarget);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('click', handleClick);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      avatar.dispose();
      teraTexture.dispose();
      floorGeom.dispose();
      floorMat.dispose();
      ringGeom.dispose();
      ringMat.dispose();
      pedGeom.dispose();
      pedMat.dispose();
      frameGeom.dispose();
      frameMat.dispose();
      screenGeom.dispose();
      screenMat.dispose();
      renderer.dispose();
    };
  }, [onOpenCaseStudy]);

  const handleExploreTera = useCallback(() => {
    walkActionRef.current?.();
  }, []);

  if (!hasWebGL) {
    return (
      <div
        style={{
          width: '100%',
          minHeight: '78vh',
          background: 'radial-gradient(circle at 75% 25%, rgba(229,9,20,0.18), #040406 65%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
        }}
      >
        <div
          style={{
            maxWidth: '820px',
            width: '100%',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '2rem',
            alignItems: 'center',
            background: 'rgba(14, 15, 20, 0.9)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '12px',
            padding: '2rem',
          }}
        >
          <img
            src="/assets/avatars/chakri-front-ref.jpg"
            alt="Beesabattini Chakradhar"
            style={{ width: '100%', maxWidth: '260px', borderRadius: '10px', margin: '0 auto', display: 'block' }}
          />
          <div>
            <p style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: '0.75rem', color: '#E50914', margin: '0 0 0.5rem 0' }}>
              BEESABATTINI CHAKRADHAR PORTFOLIO
            </p>
            <h1 style={{ margin: '0 0 0.75rem 0', fontSize: '1.8rem', fontWeight: 800 }}>
              Featured Build: TERA
            </h1>
            <p style={{ color: '#CBD5E1', fontSize: '0.95rem', margin: '0 0 1.25rem 0' }}>
              {teraProject.description}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {onOpenCaseStudy && (
                <button
                  onClick={() => onOpenCaseStudy('/projects/tera')}
                  style={{
                    background: '#E50914',
                    color: '#FFF',
                    border: 'none',
                    padding: '0.65rem 1.15rem',
                    borderRadius: '6px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  Read TERA Case Study
                </button>
              )}
              {onExploreProjects && (
                <button
                  onClick={onExploreProjects}
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    color: '#FFF',
                    border: '1px solid rgba(255,255,255,0.18)',
                    padding: '0.65rem 1.15rem',
                    borderRadius: '6px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Projects
                </button>
              )}
              {onViewResume && (
                <button
                  onClick={onViewResume}
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    color: '#FFF',
                    border: '1px solid rgba(255,255,255,0.18)',
                    padding: '0.65rem 1.15rem',
                    borderRadius: '6px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Resume
                </button>
              )}
            </div>
          </div>
        </div>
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
        minHeight: '82vh',
        background: '#040406',
        overflow: 'hidden',
      }}
      aria-label="3D Interactive Studio of Beesabattini Chakradhar"
    >
      {/* Minimal Top-Left Studio Label */}
      <div
        style={{
          position: 'absolute',
          top: '1.25rem',
          left: 'clamp(1rem, 3vw, 2rem)',
          zIndex: 10,
          pointerEvents: 'none',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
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
              fontSize: '0.72rem',
              fontWeight: 800,
              color: '#E2E8F0',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            BEESABATTINI CHAKRADHAR · 3D STUDIO
          </span>
        </div>
      </div>

      {/* TERA Spotlight Summary Card (Shown when Explore TERA is clicked) */}
      {teraFocused && (
        <div
          style={{
            position: 'absolute',
            top: '4rem',
            left: 'clamp(1rem, 3vw, 2rem)',
            zIndex: 15,
            maxWidth: '380px',
            background: 'rgba(10, 11, 15, 0.9)',
            backdropFilter: 'blur(14px)',
            border: '1px solid rgba(229, 9, 20, 0.4)',
            borderRadius: '10px',
            padding: '1.2rem',
            boxShadow: '0 20px 45px rgba(0, 0, 0, 0.75)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
            <span style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: '0.7rem', color: '#E50914', fontWeight: 800 }}>
              TEAM DBMS PROJECT · FEATURED
            </span>
            <button
              onClick={() => resetActionRef.current?.()}
              style={{
                background: 'none',
                border: 'none',
                color: '#94A3B8',
                fontSize: '0.75rem',
                cursor: 'pointer',
                padding: 0,
              }}
            >
              Reset view
            </button>
          </div>
          <h2 style={{ margin: '0 0 0.25rem 0', fontSize: '1.35rem', fontWeight: 800, color: '#FFFFFF' }}>
            TERA
          </h2>
          <p style={{ margin: '0 0 0.7rem 0', fontSize: '0.86rem', color: '#CBD5E1', lineHeight: 1.5 }}>
            {teraProject.description}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {onOpenCaseStudy && (
              <button
                onClick={() => onOpenCaseStudy('/projects/tera')}
                style={{
                  background: '#E50914',
                  color: '#FFFFFF',
                  border: 'none',
                  padding: '0.5rem 0.9rem',
                  borderRadius: '5px',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  cursor: 'pointer',
                }}
              >
                <span>Read case study</span>
                <ArrowRight size={14} />
              </button>
            )}
            {teraProject.demoUrl && (
              <a
                href={teraProject.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  color: '#FFFFFF',
                  border: '1px solid rgba(255,255,255,0.16)',
                  padding: '0.5rem 0.85rem',
                  borderRadius: '5px',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                }}
              >
                <ExternalLink size={13} />
                <span>Prototype demo</span>
              </a>
            )}
          </div>
        </div>
      )}

      {/* Clean, Uncluttered Bottom Control Bar */}
      <div
        style={{
          position: 'absolute',
          bottom: '1.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 15,
          display: 'flex',
          alignItems: 'center',
          gap: '0.65rem',
          flexWrap: 'wrap',
          justifyContent: 'center',
          maxWidth: '94vw',
          background: 'rgba(10, 11, 15, 0.78)',
          backdropFilter: 'blur(14px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '999px',
          padding: '0.45rem 0.75rem',
        }}
      >
        <button
          onClick={handleExploreTera}
          disabled={isWalkingToTera}
          style={{
            background: '#E50914',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '999px',
            padding: '0.5rem 1.05rem',
            fontSize: '0.82rem',
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            cursor: 'pointer',
          }}
        >
          <Play size={13} fill="#FFF" />
          <span>Explore TERA</span>
        </button>

        {onOpenCaseStudy && (
          <button
            onClick={() => onOpenCaseStudy('/projects/tera')}
            style={pillBtnStyle}
          >
            <Sparkles size={13} color="#E50914" />
            <span>TERA Case Study</span>
          </button>
        )}

        <button
          onClick={() => waveActionRef.current?.()}
          style={pillBtnStyle}
          title="Wave greeting"
        >
          <RotateCcw size={13} />
          <span>Wave</span>
        </button>

        {onExploreProjects && (
          <button onClick={onExploreProjects} style={pillBtnStyle}>
            <Layers size={13} />
            <span>Projects</span>
          </button>
        )}

        {onViewResume && (
          <button onClick={onViewResume} style={pillBtnStyle}>
            <FileText size={13} />
            <span>Resume</span>
          </button>
        )}

        {onSwitchToClassic && (
          <button onClick={onSwitchToClassic} style={pillBtnStyle}>
            <Box size={13} />
            <span>Classic View</span>
          </button>
        )}
      </div>
    </div>
  );
};

const pillBtnStyle: React.CSSProperties = {
  background: 'rgba(255, 255, 255, 0.06)',
  color: '#E2E8F0',
  border: '1px solid rgba(255, 255, 255, 0.12)',
  borderRadius: '999px',
  padding: '0.46rem 0.9rem',
  fontSize: '0.8rem',
  fontWeight: 600,
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.35rem',
  cursor: 'pointer',
};
