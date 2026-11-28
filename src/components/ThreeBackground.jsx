import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeBackground() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect mobile for optimization
    const isMobile = window.innerWidth < 768;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.0018);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 26;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isMobile,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1 : 2));
    container.appendChild(renderer.domElement);

    // Group for objects
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // 1. Center Interactive Wireframe Sphere / Icosahedron
    const icoGeo = new THREE.IcosahedronGeometry(9, isMobile ? 1 : 2);
    const icoMat = new THREE.MeshBasicMaterial({
      color: 0xf6570a,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const icoMesh = new THREE.Mesh(icoGeo, icoMat);
    mainGroup.add(icoMesh);

    // 2. Inner Dot Nodes on vertices
    const icoInnerGeo = new THREE.IcosahedronGeometry(8.9, isMobile ? 1 : 2);
    const icoInnerMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: isMobile ? 0.12 : 0.16,
      transparent: true,
      opacity: 0.6,
    });
    const icoPoints = new THREE.Points(icoInnerGeo, icoInnerMat);
    mainGroup.add(icoPoints);

    // 3. Floating Ambient Tech Particle Cloud
    const particleCount = isMobile ? 140 : 380;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const orangeColor = new THREE.Color(0xf6570a);
    const whiteColor = new THREE.Color(0xffffff);
    const darkOrange = new THREE.Color(0x9a3412);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      // Spread across a wide cyber sphere
      const radius = 12 + Math.random() * 28;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi);

      const chosenColor = Math.random() > 0.6 ? orangeColor : Math.random() > 0.3 ? whiteColor : darkOrange;
      colors[i3] = chosenColor.r;
      colors[i3 + 1] = chosenColor.g;
      colors[i3 + 2] = chosenColor.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: isMobile ? 0.16 : 0.22,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    mainGroup.add(particles);

    // 4. Subtle Orbital Rings
    const ringGeo = new THREE.RingGeometry(12, 12.08, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf6570a,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.18,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 3;
    mainGroup.add(ringMesh);

    // Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Window Resize
    const handleResize = () => {
      if (!container) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse lerp
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      // Rotate geometries
      icoMesh.rotation.y = elapsedTime * 0.08 + targetX * 0.3;
      icoMesh.rotation.x = elapsedTime * 0.04 - targetY * 0.3;

      icoPoints.rotation.y = icoMesh.rotation.y;
      icoPoints.rotation.x = icoMesh.rotation.x;

      particles.rotation.y = -elapsedTime * 0.03 + targetX * 0.15;
      particles.rotation.x = elapsedTime * 0.02;

      ringMesh.rotation.z = elapsedTime * 0.06;
      ringMesh.rotation.y = targetX * 0.2;

      // Group subtle parallax
      mainGroup.position.x = targetX * 1.5;
      mainGroup.position.y = targetY * 1.5;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      icoGeo.dispose();
      icoMat.dispose();
      icoInnerGeo.dispose();
      icoInnerMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      style={{ opacity: 0.85 }}
      aria-hidden="true"
    />
  );
}
