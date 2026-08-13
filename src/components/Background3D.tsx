import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Background3DOptions } from '../types';

interface Background3DProps {
  options: Background3DOptions;
  isDarkMode: boolean;
}

export const Background3D: React.FC<Background3DProps> = ({ options, isDarkMode }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    if (!options.enabled || !mountRef.current) return;

    // Respect prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const prefersReduced = mediaQuery.matches;

    const width = mountRef.current.clientWidth || window.innerWidth;
    const height = mountRef.current.clientHeight || window.innerHeight;

    // Scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(isDarkMode ? 0x070913 : 0xf1f5f9, 0.015);

    // Camera
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 40;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !options.performanceMode,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, options.performanceMode ? 1 : 2));

    const container = mountRef.current;
    container.appendChild(renderer.domElement);

    // Particle Count based on Density
    let particleCount = 120;
    if (options.particleDensity === 'low') particleCount = 60;
    if (options.particleDensity === 'high') particleCount = 220;
    if (options.performanceMode || prefersReduced) particleCount = 40;

    // 1. Floating Particles & Connected Network Nodes
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const nodeVelocities: { x: number; y: number; z: number }[] = [];

    for (let i = 0; i < particleCount; i++) {
      const x = (Math.random() - 0.5) * 80;
      const y = (Math.random() - 0.5) * 80;
      const z = (Math.random() - 0.5) * 60;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      nodeVelocities.push({
        x: (Math.random() - 0.5) * 0.03,
        y: (Math.random() - 0.5) * 0.03,
        z: (Math.random() - 0.5) * 0.02,
      });
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particleMat = new THREE.PointsMaterial({
      color: isDarkMode ? 0x38bdf8 : 0x0284c7,
      size: isDarkMode ? 0.7 : 0.6,
      transparent: true,
      opacity: isDarkMode ? 0.8 : 0.6,
      blending: isDarkMode ? THREE.AdditiveBlending : THREE.NormalBlending,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 2. Network Node Connecting Lines
    const lineMat = new THREE.LineBasicMaterial({
      color: isDarkMode ? 0x6366f1 : 0x0284c7,
      transparent: true,
      opacity: isDarkMode ? 0.15 : 0.1,
      blending: isDarkMode ? THREE.AdditiveBlending : THREE.NormalBlending,
    });

    const lineGeo = new THREE.BufferGeometry();
    const maxConnections = particleCount * 4;
    const linePositions = new Float32Array(maxConnections * 6);
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const linesMesh = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(linesMesh);

    // 3. Rotating Wireframe Geometries (Cyber Objects)
    const shapesGroup = new THREE.Group();

    const shapeMat = new THREE.MeshBasicMaterial({
      color: isDarkMode ? 0xa855f7 : 0x7e22ce,
      wireframe: true,
      transparent: true,
      opacity: isDarkMode ? 0.25 : 0.15,
    });

    // Icosahedron
    const icoGeo = new THREE.IcosahedronGeometry(8, 1);
    const icoMesh = new THREE.Mesh(icoGeo, shapeMat);
    icoMesh.position.set(-25, 10, -10);
    shapesGroup.add(icoMesh);

    // Torus
    const torusGeo = new THREE.TorusGeometry(6, 1.5, 8, 24);
    const torusMesh = new THREE.Mesh(torusGeo, shapeMat);
    torusMesh.position.set(28, -12, -15);
    shapesGroup.add(torusMesh);

    // Cube
    const cubeGeo = new THREE.BoxGeometry(8, 8, 8);
    const cubeMesh = new THREE.Mesh(cubeGeo, shapeMat);
    cubeMesh.position.set(0, -20, -25);
    shapesGroup.add(cubeMesh);

    scene.add(shapesGroup);

    // Mouse movement parallax listener
    const handleMouseMove = (e: MouseEvent) => {
      if (!options.mouseParallax || prefersReduced) return;
      mousePos.current.targetX = (e.clientX / window.innerWidth - 0.5) * 8;
      mousePos.current.targetY = -(e.clientY / window.innerHeight - 0.5) * 8;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Resize handler
    const handleResize = () => {
      if (!mountRef.current) return;
      const w = mountRef.current.clientWidth || window.innerWidth;
      const h = mountRef.current.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animId: number;

    const animate = () => {
      animId = requestAnimationFrame(animate);

      if (options.animation && !prefersReduced) {
        // Rotate Wireframes
        icoMesh.rotation.x += 0.003;
        icoMesh.rotation.y += 0.005;

        torusMesh.rotation.x += 0.004;
        torusMesh.rotation.z += 0.002;

        cubeMesh.rotation.y += 0.003;
        cubeMesh.rotation.x += 0.003;

        // Move Particles
        const posAttr = particleGeo.attributes.position as THREE.BufferAttribute;
        const posArr = posAttr.array as Float32Array;

        for (let i = 0; i < particleCount; i++) {
          posArr[i * 3] += nodeVelocities[i].x;
          posArr[i * 3 + 1] += nodeVelocities[i].y;
          posArr[i * 3 + 2] += nodeVelocities[i].z;

          // Bounce bounds
          if (Math.abs(posArr[i * 3]) > 45) nodeVelocities[i].x *= -1;
          if (Math.abs(posArr[i * 3 + 1]) > 45) nodeVelocities[i].y *= -1;
          if (Math.abs(posArr[i * 3 + 2]) > 35) nodeVelocities[i].z *= -1;
        }

        posAttr.needsUpdate = true;

        // Update Network Lines between close nodes
        let lineIdx = 0;
        const linePosArr = lineGeo.attributes.position.array as Float32Array;
        const connectDist = 18;

        for (let i = 0; i < particleCount; i++) {
          for (let j = i + 1; j < particleCount; j++) {
            const dx = posArr[i * 3] - posArr[j * 3];
            const dy = posArr[i * 3 + 1] - posArr[j * 3 + 1];
            const dz = posArr[i * 3 + 2] - posArr[j * 3 + 2];
            const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

            if (dist < connectDist && lineIdx < maxConnections * 6 - 6) {
              linePosArr[lineIdx++] = posArr[i * 3];
              linePosArr[lineIdx++] = posArr[i * 3 + 1];
              linePosArr[lineIdx++] = posArr[i * 3 + 2];

              linePosArr[lineIdx++] = posArr[j * 3];
              linePosArr[lineIdx++] = posArr[j * 3 + 1];
              linePosArr[lineIdx++] = posArr[j * 3 + 2];
            }
          }
        }

        // Zero out unused line segments
        for (let k = lineIdx; k < linePosArr.length; k++) {
          linePosArr[k] = 0;
        }

        (lineGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      }

      // Smooth Camera Parallax
      if (options.mouseParallax && !prefersReduced) {
        mousePos.current.x += (mousePos.current.targetX - mousePos.current.x) * 0.05;
        mousePos.current.y += (mousePos.current.targetY - mousePos.current.y) * 0.05;

        camera.position.x = mousePos.current.x;
        camera.position.y = mousePos.current.y;
        camera.lookAt(scene.position);
      }

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      particleGeo.dispose();
      particleMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      icoGeo.dispose();
      torusGeo.dispose();
      cubeGeo.dispose();
      shapeMat.dispose();
      renderer.dispose();
    };
  }, [options, isDarkMode]);

  if (!options.enabled) return null;

  return (
    <div
      ref={mountRef}
      id="three-background-canvas"
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-60 transition-opacity duration-700"
    />
  );
};
