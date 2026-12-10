"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Full-bleed interactive WebGL scene combining a cybernetic orbital core
 * with a 3D DNA double-helix particle strand that responds smoothly to scroll and mouse movement.
 */
export default function TechfestCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x040711, 0.032);

    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      120
    );
    camera.position.set(0, 0.4, 15);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x040711, 1);
    container.appendChild(renderer.domElement);

    // Master rig moved by mouse + scroll
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // 1. Cybernetic Orbital Reactor Core (CS side)
    const coreGroup = new THREE.Group();
    coreGroup.position.set(3.2, 0.2, 0);
    masterGroup.add(coreGroup);

    const icosaGeo = new THREE.IcosahedronGeometry(2.35, 1);
    const icosaMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.32,
    });
    const icosaMesh = new THREE.Mesh(icosaGeo, icosaMat);
    coreGroup.add(icosaMesh);

    const innerGeo = new THREE.OctahedronGeometry(1.15, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      wireframe: true,
      transparent: true,
      opacity: 0.5,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerMesh);

    const ringSpecs = [
      { radius: 3.4, tube: 0.022, color: 0x38bdf8, rx: 1.1, ry: 0.3 },
      { radius: 4.1, tube: 0.018, color: 0xa78bfa, rx: -0.8, ry: 0.9 },
      { radius: 4.9, tube: 0.014, color: 0x10b981, rx: 0.4, ry: -1.1 },
    ];
    const rings: THREE.Mesh[] = [];
    for (const spec of ringSpecs) {
      const rGeo = new THREE.TorusGeometry(spec.radius, spec.tube, 12, 100);
      const rMat = new THREE.MeshBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: 0.42,
      });
      const ring = new THREE.Mesh(rGeo, rMat);
      ring.rotation.set(spec.rx, spec.ry, 0);
      coreGroup.add(ring);
      rings.push(ring);
    }

    // 2. 3D DNA Double Helix (Bioscience side)
    const helixGroup = new THREE.Group();
    helixGroup.position.set(-4.2, -1.5, -2.5);
    helixGroup.rotation.z = 0.32;
    masterGroup.add(helixGroup);

    const helixCount = 72;
    const strandPositions = new Float32Array(helixCount * 2 * 3);
    const strandColors = new Float32Array(helixCount * 2 * 3);
    const rungPositions = new Float32Array(helixCount * 2 * 3);

    const cCyan = new THREE.Color(0x38bdf8);
    const cEmerald = new THREE.Color(0x10b981);

    for (let i = 0; i < helixCount; i++) {
      const t = (i / helixCount) * Math.PI * 5.5;
      const y = (i - helixCount / 2) * 0.28;
      const radius = 1.45;

      const x1 = Math.cos(t) * radius;
      const z1 = Math.sin(t) * radius;
      const x2 = Math.cos(t + Math.PI) * radius;
      const z2 = Math.sin(t + Math.PI) * radius;

      const p1 = i * 6;
      strandPositions[p1] = x1;
      strandPositions[p1 + 1] = y;
      strandPositions[p1 + 2] = z1;
      strandPositions[p1 + 3] = x2;
      strandPositions[p1 + 4] = y;
      strandPositions[p1 + 5] = z2;

      strandColors[p1] = cCyan.r;
      strandColors[p1 + 1] = cCyan.g;
      strandColors[p1 + 2] = cCyan.b;
      strandColors[p1 + 3] = cEmerald.r;
      strandColors[p1 + 4] = cEmerald.g;
      strandColors[p1 + 5] = cEmerald.b;

      // Base-pair rung endpoints every 2 steps
      rungPositions[p1] = x1;
      rungPositions[p1 + 1] = y;
      rungPositions[p1 + 2] = z1;
      rungPositions[p1 + 3] = x2;
      rungPositions[p1 + 4] = y;
      rungPositions[p1 + 5] = z2;
    }

    const helixGeo = new THREE.BufferGeometry();
    helixGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(strandPositions, 3)
    );
    helixGeo.setAttribute("color", new THREE.BufferAttribute(strandColors, 3));

    const helixMat = new THREE.PointsMaterial({
      size: 0.14,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });
    const helixPoints = new THREE.Points(helixGeo, helixMat);
    helixGroup.add(helixPoints);

    const rungGeo = new THREE.BufferGeometry();
    rungGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(rungPositions, 3)
    );
    const rungMat = new THREE.LineBasicMaterial({
      color: 0x64748b,
      transparent: true,
      opacity: 0.28,
    });
    const rungLines = new THREE.LineSegments(rungGeo, rungMat);
    helixGroup.add(rungLines);

    // 3. Cosmic Particle Field
    const starCount = 1300;
    const starPos = new Float32Array(starCount * 3);
    const starCol = new Float32Array(starCount * 3);
    const palette = [
      new THREE.Color(0x38bdf8),
      new THREE.Color(0x10b981),
      new THREE.Color(0xa78bfa),
      new THREE.Color(0xe2e8f0),
    ];

    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 55;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 45;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 40 - 4;
      const col = palette[i % palette.length];
      starCol[i * 3] = col.r;
      starCol[i * 3 + 1] = col.g;
      starCol[i * 3 + 2] = col.b;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute("color", new THREE.BufferAttribute(starCol, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Interaction state
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;
    let targetScroll = 0;
    let currentScroll = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    onScroll();

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      currentMouseX += (targetMouseX - currentMouseX) * 0.05;
      currentMouseY += (targetMouseY - currentMouseY) * 0.05;
      currentScroll += (targetScroll - currentScroll) * 0.06;

      // Spin cybernetic reactor & DNA helix
      icosaMesh.rotation.y = elapsed * 0.22 + currentScroll * 3.5;
      icosaMesh.rotation.x = elapsed * 0.14;
      innerMesh.rotation.y = -elapsed * 0.35;
      innerMesh.rotation.z = elapsed * 0.2;

      rings[0].rotation.z = elapsed * 0.32;
      rings[1].rotation.x = elapsed * 0.25;
      rings[2].rotation.y = -elapsed * 0.28;

      helixGroup.rotation.y = elapsed * 0.3 + currentScroll * 5.0;

      // Scroll-choreographed 3D camera & scene glide
      coreGroup.position.x = 3.4 - currentScroll * 7.2;
      coreGroup.position.y = 0.2 + Math.sin(currentScroll * Math.PI) * 1.6;
      helixGroup.position.x = -4.2 + currentScroll * 7.8;
      helixGroup.position.y = -1.2 + currentScroll * 2.8;

      camera.position.x = currentMouseX * 0.9 + Math.sin(currentScroll * Math.PI * 2) * 1.4;
      camera.position.y = -currentMouseY * 0.6 + 0.3 - currentScroll * 0.8;
      camera.position.z = 15 - Math.sin(currentScroll * Math.PI) * 3.8;
      camera.lookAt(0, 0, 0);

      stars.rotation.y = elapsed * 0.02 + currentScroll * 0.4;
      stars.rotation.x = currentMouseY * 0.06;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);

      icosaGeo.dispose();
      icosaMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      rings.forEach((r) => {
        r.geometry.dispose();
        (r.material as THREE.Material).dispose();
      });
      helixGeo.dispose();
      helixMat.dispose();
      rungGeo.dispose();
      rungMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
