import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Hero = () => {
  const heroRef = useRef(null);
  const headlineRef = useRef(null);
  const sublineRef = useRef(null);
  const buttonsRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo(
      headlineRef.current,
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.5, delay: 0.5 }
    )
    .fromTo(
      sublineRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1 },
      '-=1'
    )
    .fromTo(
      buttonsRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8 },
      '-=0.8'
    );

    // Parallax effect on scroll
    gsap.to(heroRef.current, {
      backgroundPosition: '50% 100%',
      ease: 'none',
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

  }, []);

  return (
    <section
      ref={heroRef}
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-stone-200"
      style={{
        backgroundImage: 'url("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-black/30 md:bg-black/20" /> {/* Overlay for readability */}
      
      <div className="relative z-10 container mx-auto px-6 text-center text-ivory">
        <h1 
          ref={headlineRef} 
          className="text-5xl md:text-7xl lg:text-9xl font-serif font-bold tracking-tighter mb-6 leading-tight"
        >
          Designing <br />
          <span className="italic font-light">Eternity</span>
        </h1>
        
        <p 
          ref={sublineRef} 
          className="text-lg md:text-xl lg:text-2xl font-light tracking-wide max-w-2xl mx-auto mb-12 opacity-90"
        >
          We craft spaces that transcend time, blending luxury with minimalist architectural purity.
        </p>

        <div ref={buttonsRef} className="flex flex-col md:flex-row gap-6 justify-center items-center">
          <a 
            href="#projects" 
            className="px-8 py-4 bg-ivory text-charcoal font-medium uppercase tracking-widest hover:bg-olive hover:text-ivory transition-all duration-300 min-w-[200px]"
          >
            View Projects
          </a>
          <a 
            href="#contact" 
            className="px-8 py-4 border border-ivory text-ivory font-medium uppercase tracking-widest hover:bg-ivory hover:text-charcoal transition-all duration-300 min-w-[200px]"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
