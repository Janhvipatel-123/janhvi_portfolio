import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, PerspectiveCamera, ContactShadows } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ButterflyScene from './components/ButterflyScene';

gsap.registerPlugin(ScrollTrigger);

// Components
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServiceSection from './components/ServiceSection';
import ProjectsSection from './components/ProjectsSection';

import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);

  useEffect(() => {
    if (preloaderDone) {
      setTimeout(() => {
        ScrollTrigger.refresh();
      }, 100);
    }
  }, [preloaderDone]);

  return (
    <div className="relative min-h-screen bg-dark-bg text-white selection:bg-green-accent selection:text-black font-inter overflow-x-clip">
      <Preloader onComplete={() => setPreloaderDone(true)} />
      {preloaderDone && <Navbar />}

      {/* 3D Canvas - POSITIONED OVER ALL CONTENT (z-50) */}
      <div className="fixed top-0 left-0 w-screen h-screen z-50 pointer-events-none">
        <Canvas
          dpr={[1, 2]}
          gl={{ powerPreference: 'high-performance', antialias: true, alpha: true }}
          style={{ pointerEvents: 'none' }}
        >
          <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
          <ambientLight intensity={1.8} />
          <directionalLight position={[10, 12, 6]} intensity={2.5} color="#ffffff" />
          <directionalLight position={[-10, -5, -5]} intensity={1.2} color="#93c5fd" />
          <pointLight position={[2, 2, 4]} intensity={2} color="#38bdf8" />

          <Suspense fallback={null}>
            <Environment preset="city" />
            <ButterflyScene />
            {/* Soft shadow underneath the butterfly for depth */}
            <ContactShadows position={[0, -2, 0]} opacity={0.3} scale={10} blur={2.5} far={4} color="#0284c7" />
          </Suspense>
        </Canvas>
      </div>

      {/* Main Content */}
      <main className="relative z-10 w-full flex flex-col">
        <HeroSection preloaderDone={preloaderDone} />
        <AboutSection />

        <ServiceSection />

        <ProjectsSection />
        <ContactSection />
        <Footer />
      </main>
    </div>
  );
}

export default App;
