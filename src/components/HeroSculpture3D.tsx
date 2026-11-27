import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface HeroSculpture3DProps {
  className?: string;
  style?: React.CSSProperties;
}

export const HeroSculpture3D: React.FC<HeroSculpture3DProps> = ({
  className = '',
  style,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // WebGL support check
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setHasWebGL(false);
      return;
    }

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    // Group for the entire sculpture
    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    // 1. Core Polyhedron (Obsidian faceted crystalline core)
    const coreGeometry = new THREE.IcosahedronGeometry(1.6, 0);
    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x141416,
      metalness: 0.9,
      roughness: 0.15,
      clearcoat: 0.8,
      clearcoatRoughness: 0.1,
      reflectivity: 0.9,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    sculptureGroup.add(coreMesh);

    // 2. Crimson Emissive Inner Core
    const innerGeometry = new THREE.OctahedronGeometry(0.85, 0);
    const innerMaterial = new THREE.MeshStandardMaterial({
      color: 0xe50914,
      emissive: 0xe50914,
      emissiveIntensity: 0.7,
      roughness: 0.2,
      metalness: 0.8,
      wireframe: false,
    });
    const innerMesh = new THREE.Mesh(innerGeometry, innerMaterial);
    sculptureGroup.add(innerMesh);

    // 3. Delicate Architectural Outer Wireframe Cage
    const cageGeometry = new THREE.IcosahedronGeometry(2.35, 1);
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0x333338,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const cageMesh = new THREE.Mesh(cageGeometry, wireframeMaterial);
    sculptureGroup.add(cageMesh);

    // 4. Subtle Orbital Crimson Accent Ring
    const ringGeometry = new THREE.TorusGeometry(2.8, 0.018, 16, 100);
    const ringMaterial = new THREE.MeshStandardMaterial({
      color: 0xe50914,
      emissive: 0xe50914,
      emissiveIntensity: 0.4,
      roughness: 0.3,
      metalness: 0.9,
    });
    const ringMesh = new THREE.Mesh(ringGeometry, ringMaterial);
    ringMesh.rotation.x = Math.PI * 0.35;
    ringMesh.rotation.y = Math.PI * 0.15;
    sculptureGroup.add(ringMesh);

    // Lighting Setup
    // Key Light: Deep crimson directional light
    const crimsonLight = new THREE.DirectionalLight(0xe50914, 3.2);
    crimsonLight.position.set(4, 3, 5);
    scene.add(crimsonLight);

    // Rim Light: Cool white edge light
    const rimLight = new THREE.DirectionalLight(0xffffff, 1.8);
    rimLight.position.set(-5, -4, -2);
    scene.add(rimLight);

    // Top Fill: Subtle slate accent
    const topLight = new THREE.PointLight(0xff4d5e, 1.5, 15);
    topLight.position.set(0, 5, 2);
    scene.add(topLight);

    // Ambient baseline
    const ambientLight = new THREE.AmbientLight(0x0a0a0c, 1.2);
    scene.add(ambientLight);

    // Mouse tracking with smooth lerp
    let targetRotationX = 0;
    let targetRotationY = 0;
    let currentRotationX = 0;
    let currentRotationY = 0;

    let targetTranslateY = 0;
    let currentTranslateY = 0;

    const handlePointerMove = (e: MouseEvent) => {
      if (prefersReducedMotion) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;

      // Restrained pointer interaction range
      targetRotationY = nx * 0.45;
      targetRotationX = ny * 0.35;
      targetTranslateY = -ny * 0.15;
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });

    // Handle Resize
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth interpolation for pointer interaction
      const lerpSpeed = 0.045;
      currentRotationX += (targetRotationX - currentRotationX) * lerpSpeed;
      currentRotationY += (targetRotationY - currentRotationY) * lerpSpeed;
      currentTranslateY += (targetTranslateY - currentTranslateY) * lerpSpeed;

      // Base idle rotation
      const baseRotationY = prefersReducedMotion ? 0 : elapsedTime * 0.12;
      const baseRotationX = prefersReducedMotion ? 0 : Math.sin(elapsedTime * 0.3) * 0.08;
      const baseFloatY = prefersReducedMotion ? 0 : Math.sin(elapsedTime * 0.8) * 0.12;

      sculptureGroup.rotation.y = baseRotationY + currentRotationY;
      sculptureGroup.rotation.x = baseRotationX + currentRotationX;
      sculptureGroup.position.y = baseFloatY + currentTranslateY;

      // Counter-rotate inner core for dimensional depth
      innerMesh.rotation.y = -elapsedTime * 0.22;
      innerMesh.rotation.z = elapsedTime * 0.15;

      // Subtle pulse on outer ring
      ringMesh.rotation.z = elapsedTime * 0.08;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      coreGeometry.dispose();
      coreMaterial.dispose();
      innerGeometry.dispose();
      innerMaterial.dispose();
      cageGeometry.dispose();
      wireframeMaterial.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  if (!hasWebGL) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className={`hero-sculpture-3d ${className}`}
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        pointerEvents: 'none',
        ...style,
      }}
      aria-hidden="true"
    />
  );
};
