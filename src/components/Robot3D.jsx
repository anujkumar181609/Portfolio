import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export default function Robot3D({ theme = "light" }) {
  const containerRef = useRef(null);
  const themeRef = useRef(theme);
  const [webglFailed, setWebglFailed] = useState(false);
  const [waving, setWaving] = useState(false);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    if (!renderer || !renderer.getContext()) {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0.35, 6.1);

    // Studio Lighting
    const ambient = new THREE.AmbientLight(0xdbeafe, 0.95);
    scene.add(ambient);

    const hemi = new THREE.HemisphereLight(0xf0f9ff, 0x3b4d7a, 0.95);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.9);
    keyLight.position.set(3.5, 5, 4.5);
    scene.add(keyLight);

    const cyanRim = new THREE.PointLight(0x38bdf8, 5.5, 14);
    cyanRim.position.set(-3.2, 1.4, 2.2);
    scene.add(cyanRim);

    const indigoRim = new THREE.PointLight(0x6366f1, 4.8, 14);
    indigoRim.position.set(3.2, -0.6, -2.2);
    scene.add(indigoRim);

    // Materials
    const shellMat = new THREE.MeshPhysicalMaterial({
      color: 0xf4f8ff,
      roughness: 0.22,
      metalness: 0.1,
      clearcoat: 0.65,
      clearcoatRoughness: 0.18
    });

    const accentTrimMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.35,
      metalness: 0.55
    });

    const visorMat = new THREE.MeshPhysicalMaterial({
      color: 0x060c1a,
      roughness: 0.08,
      metalness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04
    });

    const eyeMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.9,
      roughness: 0.15
    });

    const indigoGlowMat = new THREE.MeshStandardMaterial({
      color: 0x818cf8,
      emissive: 0x6366f1,
      emissiveIntensity: 1.5,
      roughness: 0.2
    });

    const haloMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.38
    });

    const disposables = [
      shellMat,
      accentTrimMat,
      visorMat,
      eyeMat,
      indigoGlowMat,
      haloMat
    ];

    const trackGeo = (geo) => {
      disposables.push(geo);
      return geo;
    };

    // Robot Root
    const robot = new THREE.Group();
    robot.position.y = -0.1;
    scene.add(robot);

    // Head Group
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.98, 0);
    robot.add(headGroup);

    const headGeo = trackGeo(new RoundedBoxGeometry(1.56, 1.18, 1.18, 6, 0.32));
    const headMesh = new THREE.Mesh(headGeo, shellMat);
    headGroup.add(headMesh);

    const visorGeo = trackGeo(new RoundedBoxGeometry(1.24, 0.72, 0.18, 5, 0.16));
    const visorMesh = new THREE.Mesh(visorGeo, visorMat);
    visorMesh.position.set(0, 0.02, 0.53);
    headGroup.add(visorMesh);

    // Eyes
    const eyeGeo = trackGeo(new RoundedBoxGeometry(0.22, 0.3, 0.08, 4, 0.09));
    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(-0.27, 0.04, 0.61);
    const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    rightEye.position.set(0.27, 0.04, 0.61);
    headGroup.add(leftEye, rightEye);

    // Subtle smile arc / mouth indicator
    const mouthGeo = trackGeo(new THREE.TorusGeometry(0.11, 0.022, 12, 24, Math.PI));
    const mouthMesh = new THREE.Mesh(mouthGeo, eyeMat);
    mouthMesh.rotation.z = Math.PI;
    mouthMesh.position.set(0, -0.15, 0.61);
    headGroup.add(mouthMesh);

    // Ear pods
    const earGeo = trackGeo(new THREE.CylinderGeometry(0.24, 0.24, 0.16, 28));
    const earRingGeo = trackGeo(new THREE.TorusGeometry(0.21, 0.028, 12, 28));

    [-1, 1].forEach((side) => {
      const ear = new THREE.Mesh(earGeo, accentTrimMat);
      ear.rotation.z = Math.PI / 2;
      ear.position.set(side * 0.81, 0.02, 0);
      headGroup.add(ear);

      const earRing = new THREE.Mesh(earRingGeo, eyeMat);
      earRing.rotation.y = Math.PI / 2;
      earRing.position.set(side * 0.89, 0.02, 0);
      headGroup.add(earRing);
    });

    // Antenna
    const stemGeo = trackGeo(new THREE.CylinderGeometry(0.032, 0.045, 0.34, 16));
    const stemMesh = new THREE.Mesh(stemGeo, accentTrimMat);
    stemMesh.position.set(0, 0.72, 0);
    headGroup.add(stemMesh);

    const orbGeo = trackGeo(new THREE.SphereGeometry(0.095, 24, 24));
    const antennaOrb = new THREE.Mesh(orbGeo, eyeMat);
    antennaOrb.position.set(0, 0.92, 0);
    headGroup.add(antennaOrb);

    // Neck
    const neckGeo = trackGeo(new THREE.CylinderGeometry(0.24, 0.3, 0.24, 24));
    const neckMesh = new THREE.Mesh(neckGeo, accentTrimMat);
    neckMesh.position.set(0, 0.3, 0);
    robot.add(neckMesh);

    // Torso
    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, -0.38, 0);
    robot.add(torsoGroup);

    const torsoGeo = trackGeo(new RoundedBoxGeometry(1.24, 1.24, 0.92, 6, 0.3));
    const torsoMesh = new THREE.Mesh(torsoGeo, shellMat);
    torsoGroup.add(torsoMesh);

    // Chest AI Core
    const coreSocketGeo = trackGeo(new THREE.CylinderGeometry(0.27, 0.27, 0.08, 32));
    const coreSocket = new THREE.Mesh(coreSocketGeo, accentTrimMat);
    coreSocket.rotation.x = Math.PI / 2;
    coreSocket.position.set(0, 0.12, 0.45);
    torsoGroup.add(coreSocket);

    const coreRingGeo = trackGeo(new THREE.TorusGeometry(0.21, 0.034, 16, 36));
    const coreRing = new THREE.Mesh(coreRingGeo, eyeMat);
    coreRing.position.set(0, 0.12, 0.49);
    torsoGroup.add(coreRing);

    const coreInnerGeo = trackGeo(new THREE.SphereGeometry(0.1, 24, 24));
    const coreInner = new THREE.Mesh(coreInnerGeo, indigoGlowMat);
    coreInner.position.set(0, 0.12, 0.48);
    torsoGroup.add(coreInner);

    // Lower thruster pod
    const thrusterGeo = trackGeo(new THREE.CylinderGeometry(0.36, 0.24, 0.22, 28));
    const thrusterMesh = new THREE.Mesh(thrusterGeo, accentTrimMat);
    thrusterMesh.position.set(0, -0.68, 0);
    torsoGroup.add(thrusterMesh);

    const thrusterGlowGeo = trackGeo(new THREE.TorusGeometry(0.25, 0.032, 14, 32));
    const thrusterGlow = new THREE.Mesh(thrusterGlowGeo, eyeMat);
    thrusterGlow.rotation.x = Math.PI / 2;
    thrusterGlow.position.set(0, -0.78, 0);
    torsoGroup.add(thrusterGlow);

    // Arms
    const buildArm = (side) => {
      const armPivot = new THREE.Group();
      armPivot.position.set(side * 0.84, 0.25, 0);

      const shoulderGeo = trackGeo(new THREE.SphereGeometry(0.15, 20, 20));
      const shoulder = new THREE.Mesh(shoulderGeo, accentTrimMat);
      armPivot.add(shoulder);

      const armGeo = trackGeo(new THREE.CapsuleGeometry(0.15, 0.48, 12, 20));
      const armMesh = new THREE.Mesh(armGeo, shellMat);
      armMesh.position.set(side * 0.05, -0.34, 0);
      armMesh.rotation.z = side * 0.12;
      armPivot.add(armMesh);

      const cuffGeo = trackGeo(new THREE.TorusGeometry(0.145, 0.025, 12, 24));
      const cuff = new THREE.Mesh(cuffGeo, eyeMat);
      cuff.rotation.x = Math.PI / 2;
      cuff.position.set(side * 0.08, -0.52, 0);
      armPivot.add(cuff);

      torsoGroup.add(armPivot);
      return armPivot;
    };

    const leftArm = buildArm(-1);
    const rightArm = buildArm(1);

    // Orbiting Holographic Halo
    const haloGeo = trackGeo(new THREE.TorusGeometry(1.55, 0.018, 12, 64));
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    haloMesh.rotation.x = Math.PI / 2.2;
    haloMesh.rotation.y = 0.22;
    haloMesh.position.y = -1.25;
    robot.add(haloMesh);

    // Pointer & Interaction State
    const pointer = { x: 0, y: 0 };
    const drag = { active: false, startX: 0, rotOffset: 0, targetOffset: 0, moved: false };
    let waveEnergy = 0.8; // Gentle welcome wave on load
    let spinBoost = 0;

    const handleWindowPointerMove = (e) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      pointer.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointer.y = THREE.MathUtils.clamp(ny, -1, 1);

      if (drag.active) {
        const dx = e.clientX - drag.startX;
        if (Math.abs(dx) > 4) drag.moved = true;
        drag.targetOffset = THREE.MathUtils.clamp(dx * 0.012, -1.6, 1.6);
      }
    };

    const handlePointerDown = (e) => {
      drag.active = true;
      drag.startX = e.clientX;
      drag.moved = false;
    };

    const handleWindowPointerUp = () => {
      if (drag.active && !drag.moved) {
        waveEnergy = 1.0;
        spinBoost = Math.PI * 2;
        setWaving(true);
        window.setTimeout(() => setWaving(false), 1400);
      }
      drag.active = false;
      drag.targetOffset = 0;
    };

    window.addEventListener("pointermove", handleWindowPointerMove, { passive: true });
    renderer.domElement.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointerup", handleWindowPointerUp);

    // Resize Observer
    const resize = () => {
      const width = container.clientWidth || 360;
      const height = container.clientHeight || 360;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    // Animation Loop
    const clock = new THREE.Clock();
    let rafId = 0;
    let blinkTimer = 1.6;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.getElapsedTime();
      const isDark = themeRef.current === "dark";

      // Theme-adaptive lighting & material tint
      ambient.intensity = isDark ? 0.65 : 1.02;
      hemi.intensity = isDark ? 0.72 : 0.98;
      cyanRim.intensity = isDark ? 7.2 : 5.2;
      indigoRim.intensity = isDark ? 6.0 : 4.2;
      haloMat.opacity = isDark ? 0.45 : 0.3;

      if (!prefersReducedMotion) {
        // Gentle hover bob
        robot.position.y = -0.08 + Math.sin(t * 2.0) * 0.11;

        // Smooth drag & spin boost decay
        drag.rotOffset = THREE.MathUtils.lerp(drag.rotOffset, drag.targetOffset, 0.1);
        spinBoost = THREE.MathUtils.lerp(spinBoost, 0, 0.07);

        // Head & torso follow cursor
        const targetHeadY = pointer.x * 0.42 + drag.rotOffset * 0.4;
        const targetHeadX = pointer.y * 0.22;
        headGroup.rotation.y = THREE.MathUtils.lerp(headGroup.rotation.y, targetHeadY, 0.09);
        headGroup.rotation.x = THREE.MathUtils.lerp(headGroup.rotation.x, targetHeadX, 0.09);

        const targetBodyY = pointer.x * 0.18 + drag.rotOffset + spinBoost;
        robot.rotation.y = THREE.MathUtils.lerp(robot.rotation.y, targetBodyY, 0.08);
        torsoGroup.rotation.z = THREE.MathUtils.lerp(torsoGroup.rotation.z, -pointer.x * 0.05, 0.06);

        // Blinking eyes
        blinkTimer -= dt;
        let eyeScaleY = 1;
        if (blinkTimer < 0) {
          const blinkPhase = -blinkTimer;
          if (blinkPhase < 0.16) {
            eyeScaleY = Math.max(0.08, Math.abs(Math.cos((blinkPhase / 0.16) * Math.PI)));
          } else {
            blinkTimer = 2.8 + Math.random() * 1.8;
          }
        }
        leftEye.scale.y = eyeScaleY;
        rightEye.scale.y = eyeScaleY;

        // Arms sway + cheerful wave
        leftArm.rotation.z = -0.14 + Math.sin(t * 2.1) * 0.06;
        leftArm.rotation.x = Math.sin(t * 1.6) * 0.06;

        if (waveEnergy > 0.02) {
          waveEnergy = Math.max(0, waveEnergy - dt * 0.55);
          const waveSwing = Math.sin(t * 12) * 0.34 * waveEnergy;
          rightArm.rotation.z = THREE.MathUtils.lerp(rightArm.rotation.z, 2.25 + waveSwing, 0.2);
          rightArm.rotation.x = THREE.MathUtils.lerp(rightArm.rotation.x, -0.25, 0.15);
        } else {
          rightArm.rotation.z = THREE.MathUtils.lerp(rightArm.rotation.z, 0.14 - Math.sin(t * 2.1) * 0.06, 0.08);
          rightArm.rotation.x = THREE.MathUtils.lerp(rightArm.rotation.x, -Math.sin(t * 1.6) * 0.06, 0.08);
        }

        // Core & antenna pulse
        const pulse = 1 + Math.sin(t * 3.2) * 0.08;
        coreInner.scale.setScalar(pulse);
        eyeMat.emissiveIntensity = (isDark ? 2.1 : 1.75) + Math.sin(t * 3.2) * 0.25;
        haloMesh.rotation.z = t * 0.45;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("pointermove", handleWindowPointerMove);
      renderer.domElement.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handleWindowPointerUp);
      disposables.forEach((item) => item.dispose?.());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="robot-fallback" aria-label="Interactive AI Robot">
        <div className="robot-fallback-head">
          <div className="robot-fallback-visor">
            <span /><span />
          </div>
        </div>
        <div className="robot-fallback-body" />
      </div>
    );
  }

  return (
    <div
      className={`robot-stage ${waving ? "is-waving" : ""}`}
      ref={containerRef}
      role="img"
      aria-label="Interactive 3D AI Robot companion — move cursor to interact or click to wave"
      title="Move cursor to interact · Click to wave · Drag to rotate"
    />
  );
}
