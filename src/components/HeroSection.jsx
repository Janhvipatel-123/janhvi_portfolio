import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import heroImg from '../assets/hero/hero.jpeg';
import flowerImg2 from '../assets/Flower/image-2.png';

gsap.registerPlugin(ScrollTrigger);

const BadgeClip = () => (
  <svg viewBox="0 0 80 100" fill="none" className="w-[50px] h-[60px] -mb-[8px] z-30 pointer-events-auto cursor-grab relative drop-shadow-lg">
    <rect x="25" y="20" width="30" height="5" fill="#111827" />
    <path d="M 30 30 L 50 30 C 55 30 55 45 50 45 L 30 45 C 25 45 25 30 30 30 Z" fill="#d1d5db" />
    <circle cx="40" cy="37" r="4" fill="#4b5563" />
    <path d="M 32 45 L 48 45 L 45 70 L 35 70 Z" fill="#9ca3af" />
    <rect x="20" y="70" width="40" height="12" rx="3" fill="#d1d5db" />
    <rect x="15" y="82" width="50" height="6" rx="2" fill="#6b7280" />
  </svg>
);

const HeroSection = ({ preloaderDone }) => {
  const heroRef = useRef(null);
  const badgeRef = useRef(null);
  const dragState = useRef({ isDragging: false, startY: 0, currentY: 0 });
  const scrollOffset = useRef(0);

  useGSAP(() => {
    // Initial hidden state
    gsap.set('.hero-text-anim', { opacity: 0, y: 40 });
    gsap.set('.hero-bottom-img', { opacity: 0, y: 60 });
    gsap.set(badgeRef.current, { y: -window.innerHeight, rotationZ: 15 });

    ScrollTrigger.create({
      trigger: heroRef.current,
      start: 'top top',
      end: 'bottom top',
      onUpdate: (self) => {
        scrollOffset.current = Math.max(0, self.scroll() - self.start);
      }
    });

    if (preloaderDone) {
      gsap.timeline()
        .to(badgeRef.current, { y: 0, rotationZ: 0, duration: 2, ease: 'elastic.out(1, 0.4)' })
        .to('.hero-text-anim', { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: 'power3.out' }, '-=1.2')
        .to('.hero-bottom-img', { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }, '-=0.8');
    }
  }, [preloaderDone]);

  const handlePointerDown = (e) => {
    dragState.current.isDragging = true;
    dragState.current.startY = e.clientY - dragState.current.currentY;
  };

  const handlePointerMove = (e) => {
    if (!dragState.current.isDragging) return;
    const pull = Math.max(0, e.clientY - dragState.current.startY) * 0.4;
    dragState.current.currentY = pull;
    gsap.set(badgeRef.current, { y: pull, rotationZ: pull * 0.02 });
    gsap.set('#lanyard-strap', { height: `calc(80px + ${scrollOffset.current * 0.3}px + ${pull}px)` });
  };

  const handlePointerUp = () => {
    if (!dragState.current.isDragging) return;
    dragState.current.isDragging = false;
    dragState.current.currentY = 0;
    const animConfig = { duration: 1.2, ease: 'elastic.out(1, 0.4)' };
    gsap.to(badgeRef.current, { y: 0, rotationZ: 0, ...animConfig });
    gsap.to('#lanyard-strap', { height: `calc(80px + ${scrollOffset.current * 0.3}px)`, ...animConfig });
  };

  return (
    <section
      ref={heroRef}
      id="hero-section"
      className="bg-white h-screen w-screen relative flex flex-col font-inter text-[#1a1a1a] overflow-hidden select-none"
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      {/* Pinned 3D Badge */}
      <div className="absolute inset-0 z-[40] pointer-events-none w-full h-full" style={{ perspective: '1500px' }}>
        <div className="w-[305px] md:w-[350px] scale-[0.85] md:scale-100 pointer-events-none flex flex-col items-center absolute top-[55%] left-1/2 -translate-x-1/2 -translate-y-1/2 origin-top">
          <div
            ref={badgeRef}
            onPointerDown={handlePointerDown}
            className="relative flex flex-col items-center w-full origin-top pointer-events-none z-10"
          >
            {/* Dynamic Lanyard Strap */}
            <div
              id="lanyard-strap"
              className="absolute bottom-full w-[14px] bg-[#1a1a1a] origin-top z-0"
              style={{ height: '50vh', marginBottom: '-10px' }}
            >
              <div className="absolute inset-0 opacity-20" style={{ background: 'repeating-linear-gradient(90deg, transparent, transparent 2px, #fff 2px, #fff 4px)' }} />
            </div>

            <BadgeClip />

            {/* Clear Sleeve */}
            <div className="w-full relative p-[15px] rounded-[15px] bg-white/20 border-2 border-white/80 shadow-[0_15px_35px_rgba(0,0,0,0.1),inset_0_0_10px_rgba(255,255,255,0.8)] backdrop-blur-sm flex flex-col pointer-events-auto cursor-grab active:cursor-grabbing">
              <div className="absolute inset-0 rounded-[15px] shadow-[inset_0_4px_10px_rgba(255,255,255,0.9),inset_0_-4px_10px_rgba(0,0,0,0.05)] pointer-events-none" />
              <div className="absolute top-[8px] left-1/2 -translate-x-1/2 w-[50px] h-[12px] rounded-full border-2 border-white/60 shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)] z-10" />

              {/* ID Card Content */}
              <div className="bg-[#fcfcfc] rounded-[5px] pl-2.5 md:pl-3.5 pr-4 md:pr-5 pt-8 md:pt-10 pb-5 md:pb-6 flex flex-col border border-gray-200 shadow-[0_2px_8px_rgba(0,0,0,0.05)] mt-3 h-[360px] md:h-[420px] relative z-0">
                <div className="leading-[0.85] tracking-tighter text-[#111] font-black text-4xl mb-6">
                  NEW<br />PORTFOLIO
                </div>

                {/* Portrait with B&W to Color Hover Transition */}
                <div className="w-full flex justify-center mb-4 md:mb-5">
                  <div className="w-[150px] md:w-[175px] h-[170px] md:h-[202px] bg-gray-200 overflow-hidden shadow-sm rounded-sm group/photo cursor-pointer">
                    <img
                      src={heroImg}
                      alt="Portrait"
                      className="w-full h-full object-cover object-top grayscale contrast-125 transition-all duration-500 ease-out group-hover/photo:grayscale-0 group-hover/photo:contrast-100 hover:grayscale-0 hover:contrast-100 hover:scale-105"
                    />
                  </div>
                </div>

                {/* Info Fields */}
                <div className="flex flex-col gap-3.5 md:gap-4.5 mt-auto mb-2 md:mb-3">
                  {[
                    { label: 'NAME', value: 'Janhvi Patel' },
                    { label: 'ROLE', value: 'Full Stack & AI Engineer' },
                  ].map(({ label, value }) => (
                    <div key={label} className="relative flex items-baseline gap-2">
                      <span className="font-black text-[12px] md:text-[13px] tracking-wide uppercase text-black shrink-0 select-none">
                        {label}
                      </span>
                      <div className="relative flex-1 flex items-baseline min-w-0">
                        {/* Continuous dotted baseline */}
                        <div className="absolute inset-x-0 bottom-[5.5px] md:bottom-[6px] border-b-[1.5px] border-dotted border-black pointer-events-none" />
                        {/* Handwritten script text sitting right on the baseline */}
                        <span
                          className="relative z-10 font-cursive text-[22.5px] md:text-[24.5px] leading-none text-black whitespace-nowrap"
                          style={{ WebkitTextStroke: '0.35px black' }}
                        >
                          {value}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Typography */}
      <div className="absolute top-[50vh] md:top-[55vh] left-0 w-full flex items-center justify-center z-10 px-4">
        <h1 className="hero-text-anim text-[16vw] sm:text-[14vw] md:text-[clamp(80px,26vh,30vw)] font-black tracking-[-0.04em] leading-[0.75] text-[#111] uppercase select-none text-center">
          portfolio
        </h1>
      </div>

      {/* Left Info */}
      <div className="hero-text-anim absolute left-6 md:left-12 bottom-16 md:bottom-10 z-20 flex flex-col gap-2">
        <p className="text-[12px] md:text-[10px] font-bold uppercase tracking-[0.25em] text-gray-400">UI/UX Designer</p>
        <p className="text-[12px] md:text-[10px] font-bold uppercase tracking-[0.25em] text-gray-400">Developer</p>
        <div className="flex items-center gap-2 mt-1">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[12px] md:text-[10px] font-bold uppercase tracking-widest text-gray-400">Available</span>
        </div>
      </div>

      {/* Right Scroll Indicator */}
      <div className="hero-text-anim absolute right-6 md:right-12 bottom-16 md:bottom-10 z-20 flex flex-col items-end gap-2">
        <p className="text-[12px] md:text-[10px] font-bold uppercase tracking-[0.25em] text-gray-400">Scroll to explore</p>
        <div className="w-px h-10 bg-gradient-to-b from-black/20 to-transparent mr-1" />
      </div>

      {/* Decorative Bottom Flora */}
      <img src={flowerImg2} alt="" className="hero-bottom-img absolute bottom-0 left-0 -translate-x-1/4 translate-y-1/4 w-[22rem] sm:w-[26rem] md:w-96 lg:w-[35rem] object-contain pointer-events-none z-0" />

      {/* Tagline Watermark */}
      <div className="hero-text-anim absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3 z-10">
        <div className="w-8 h-px bg-[#f03e3e]" />
        <p className="text-[10px] md:text-xs font-bold text-[#f03e3e] uppercase tracking-widest">Janhvi Patel</p>
        <div className="w-8 h-px bg-[#f03e3e]" />
      </div>
    </section>
  );
};

export default HeroSection;
