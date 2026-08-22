import React, { useRef, useEffect } from 'react';
import { useGLTF, useAnimations } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import butterflyUrl from '../assets/3d butterfly/ulysses_butterfly.glb';

gsap.registerPlugin(ScrollTrigger);

const ButterflyScene = () => {
  const group = useRef();
  const { scene, animations } = useGLTF(butterflyUrl);
  const { actions } = useAnimations(animations, group);

  // Target coordinates for smooth frame damping (perched at the top clip of the badge)
  const targetPos = useRef({ x: 0, y: 0.88, z: 0.2 });
  const targetRot = useRef({ x: 0.1, y: 0, z: 0 });
  const targetScale = useRef({ val: 1 });

  // Play embedded wing flap animation
  useEffect(() => {
    if (actions && Object.keys(actions).length > 0) {
      const actionName = Object.keys(actions)[0];
      const action = actions[actionName];
      action.reset().play();
      action.timeScale = 1.3;
    }
  }, [actions]);

  useEffect(() => {
    if (!group.current) return;

    // Reset initial perched position
    targetPos.current = { x: 0, y: 0.88, z: 0.2 };
    targetRot.current = { x: 0.1, y: 0, z: 0 };
    targetScale.current = { val: 1 };

    const ctx = gsap.context(() => {
      // 1. Hero -> About Section Flight Path
      gsap.timeline({
        scrollTrigger: {
          trigger: '#about-section',
          start: 'top bottom',
          end: 'center center',
          scrub: 1.2,
          immediateRender: false,
        }
      })
      .to(targetPos.current, { x: 1.4, y: 0.8, z: -0.8, ease: 'power1.inOut' })
      .to(targetRot.current, { x: -0.15, y: Math.PI / 4, z: 0.12, ease: 'power1.inOut' }, '<');

      // 2. Services Section: Left-to-Right Zigzag Flight with Dynamic Banking
      const servicesTl = gsap.timeline({
        scrollTrigger: {
          trigger: '#services-section',
          start: 'top 85%',
          end: 'bottom 15%',
          scrub: 1.2,
          immediateRender: false,
        }
      });

      servicesTl
        // Swoop to the Right across Card 1 (banking right)
        .to(targetPos.current, { x: 2.2, y: 0.6, z: -1.0, ease: 'sine.inOut' })
        .to(targetRot.current, { x: 0.15, y: -0.85, z: -0.35, ease: 'sine.inOut' }, '<')

        // Swoop to the Left across Card 2 (banking left)
        .to(targetPos.current, { x: -2.3, y: 0.1, z: -1.2, ease: 'sine.inOut' })
        .to(targetRot.current, { x: -0.15, y: 0.95, z: 0.4, ease: 'sine.inOut' }, '<')

        // Swoop back to the Right across Card 3 (banking right)
        .to(targetPos.current, { x: 2.2, y: -0.4, z: -1.1, ease: 'sine.inOut' })
        .to(targetRot.current, { x: 0.15, y: -0.9, z: -0.35, ease: 'sine.inOut' }, '<')

        // Swoop to the Left across Card 4 (banking left)
        .to(targetPos.current, { x: -1.8, y: -0.8, z: -1.0, ease: 'sine.inOut' })
        .to(targetRot.current, { x: -0.1, y: 0.85, z: 0.3, ease: 'sine.inOut' }, '<');

      // 3. Projects Section: Flutter above the stacking project deck
      const projectsTl = gsap.timeline({
        scrollTrigger: {
          trigger: '#projects-section',
          start: 'top 85%',
          end: 'bottom 20%',
          scrub: 1.2,
          immediateRender: false,
        }
      });

      projectsTl
        .to(targetPos.current, { x: 1.6, y: 0.5, z: -0.8, ease: 'sine.inOut' })
        .to(targetRot.current, { x: 0.05, y: Math.PI * 1.5, z: -0.2, ease: 'sine.inOut' }, '<')
        .to(targetScale.current, { val: 1.15, ease: 'sine.inOut' }, '<')

        .to(targetPos.current, { x: -1.4, y: 0.0, z: -1.1, ease: 'sine.inOut' })
        .to(targetRot.current, { x: -0.05, y: Math.PI * 2.2, z: 0.25, ease: 'sine.inOut' }, '<')

        .to(targetPos.current, { x: 1.3, y: -0.5, z: -0.9, ease: 'sine.inOut' })
        .to(targetRot.current, { x: 0.08, y: Math.PI * 2.8, z: -0.2, ease: 'sine.inOut' }, '<');

      // 4. Contact Section: Landing glide to center
      gsap.timeline({
        scrollTrigger: {
          trigger: '#contact-section',
          start: 'top 85%',
          end: 'center center',
          scrub: 1.2,
          immediateRender: false,
        }
      })
      .to(targetPos.current, { x: 0, y: 0.1, z: 0, ease: 'power2.out' })
      .to(targetRot.current, { x: 0, y: Math.PI * 4, z: 0, ease: 'power2.out' }, '<')
      .to(targetScale.current, { val: 1.0, ease: 'power1.inOut' }, '<');
    });

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 300);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, []);

  // Per-frame physics damping: smoothly interpolates position, rotation, and scale
  useFrame((state, delta) => {
    if (!group.current) return;
    const d = Math.min(delta, 0.1);
    const smoothFactor = 5.0;

    // Smooth position interpolation
    group.current.position.x = THREE.MathUtils.damp(group.current.position.x, targetPos.current.x, smoothFactor, d);
    group.current.position.y = THREE.MathUtils.damp(group.current.position.y, targetPos.current.y, smoothFactor, d);
    group.current.position.z = THREE.MathUtils.damp(group.current.position.z, targetPos.current.z, smoothFactor, d);

    // Smooth rotation interpolation
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, targetRot.current.x, smoothFactor, d);
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, targetRot.current.y, smoothFactor, d);
    group.current.rotation.z = THREE.MathUtils.damp(group.current.rotation.z, targetRot.current.z, smoothFactor, d);

    // Smooth scale interpolation
    const s = THREE.MathUtils.damp(group.current.scale.x, targetScale.current.val, smoothFactor, d);
    group.current.scale.set(s, s, s);

    // Micro-motion organic floating sway
    const time = state.clock.getElapsedTime();
    group.current.position.y += Math.sin(time * 2.5) * 0.0015;
    group.current.rotation.z += Math.cos(time * 1.8) * 0.0012;
  });

  return (
    <group ref={group} dispose={null} position={[0, 0.88, 0.2]} scale={[1, 1, 1]}>
      <primitive object={scene} />
    </group>
  );
};

useGLTF.preload(butterflyUrl);

export default ButterflyScene;
