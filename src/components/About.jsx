import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const About = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
      }
    });

    tl.fromTo(
      imageRef.current,
      { opacity: 0, x: -50 },
      { opacity: 1, x: 0, duration: 1.2, ease: 'power3.out' }
    )
    .fromTo(
      textRef.current,
      { opacity: 0, x: 50 },
      { opacity: 1, x: 0, duration: 1.2, ease: 'power3.out' },
      '-=1'
    );
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-16 md:py-24 px-6 md:px-12 bg-ivory overflow-hidden">
      <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-16">
        {/* Image Side */}
        <div ref={imageRef} className="w-full md:w-1/2 relative">
          <div className="overflow-hidden h-[500px] md:h-[700px] w-full bg-stone-200">
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" 
              alt="Architectural Detail" 
              className="w-full h-full object-cover object-center transform transition-transform duration-1000 hover:scale-105"
            />
          </div>
        </div>

        {/* Text Side */}
        <div ref={textRef} className="w-full md:w-1/2">
          <h4 className="text-olive font-bold uppercase tracking-widest mb-4 text-sm">Our Philosophy</h4>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-charcoal mb-8 leading-tight">
            We Create Spaces <br /> That Inspire.
          </h2>
          <p className="text-lg text-charcoal/80 mb-6 font-light leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
          <p className="text-lg text-charcoal/80 mb-10 font-light leading-relaxed">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          </p>
          
          <div className="grid grid-cols-2 gap-8 mb-12">
             <div>
               <h3 className="text-5xl font-serif text-olive mb-2">15+</h3>
               <p className="uppercase tracking-wider text-sm">Years Experience</p>
             </div>
             <div>
               <h3 className="text-5xl font-serif text-olive mb-2">200+</h3>
               <p className="uppercase tracking-wider text-sm">Projects Delivered</p>
             </div>
          </div>

          <a href="#about" className="inline-block border-b border-charcoal text-charcoal pb-1 hover:text-olive hover:border-olive transition-all duration-300">
            More About Studio
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
