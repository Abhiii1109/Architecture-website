import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ThreeDMarquee from './ThreeDMarquee'; // Import the new marquee

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "The Glass House",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Urban Loft",
    category: "Interior",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop",
  },
  {
    title: "Azure Villa",
    category: "Residential",
    image: "https://assets.architecturaldigest.in/photos/67ada7a6df8715d6de67ffe2/16:9/w_1620,h_911,c_limit/Untitled%20design%20-%202025-02-13T133446.458.png",
  },
  {
    title: "Modern Muse",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=2070&auto=format&fit=crop",
  },
    {
    title: "Nordic Retreat",
    category: "Hospitality",
    image: "https://edwardgeorgelondon.com/wp-content/uploads/2024/07/11smallhomeinteriordesignideas3123644.jpgv=1711455681",
  },
    {
    title: "Eco Workspaces",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
  },
];

const Projects = () => {
  const sectionRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if device is small screen
    const checkMobile = () => {
      setIsMobile(window.matchMedia('(max-width: 768px)').matches);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
     // Animate Title
     const ctx = gsap.context(() => {
        gsap.from('.section-title', {
            y: 30,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 80%",
            }
        });
     }, sectionRef);
     return () => ctx.revert();
  }, []);

  const handleProjectClick = (project, index) => {
      console.log('Clicked project:', project.title);
      // Logic to open modal or navigate
  };

  return (
    <section id="projects" ref={sectionRef} className="py-16 md:py-24 bg-ivory overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 section-title">
          <div>
            <h4 className="text-olive font-bold uppercase tracking-widest mb-4 text-sm">Portfolio</h4>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal">Selected Works</h2>
          </div>
          <a href="#" className="hidden md:block border-b border-charcoal pb-1 uppercase tracking-widest text-sm hover:text-olive hover:border-olive transition-colors mt-8 md:mt-0 interactive">
            View All Projects
          </a>
        </div>
      </div>

       {/* 
           Desktop: 3D Marquee
           Mobile: Horizontal Scroll / Snap
       */}
      {isMobile ? (
        <div className="flex gap-4 overflow-x-auto pb-8 px-6 snap-x snap-mandatory scrollbar-hide">
            {projects.map((project, index) => (
                <div 
                    key={index} 
                    className="flex-shrink-0 w-[80vw] h-[400px] bg-stone-200 rounded-2xl overflow-hidden relative snap-center"
                    onClick={() => handleProjectClick(project, index)}
                >
                    <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover"
                        loading="lazy"
                    />
                    <div className="absolute inset-0 p-6 flex flex-col justify-end bg-gradient-to-t from-black/60 to-transparent">
                         <span className="text-white/80 text-xs uppercase tracking-wider mb-1">{project.category}</span>
                        <h3 className="text-white text-xl font-serif font-bold">{project.title}</h3>
                    </div>
                </div>
            ))}
        </div>
      ) : (
         <ThreeDMarquee 
            images={projects} 
            speed={40} // Seconds per loop, adjust as needed
            onClick={handleProjectClick}
         />
      )}

      {/* Mobile "View All" Link */}
       <div className="md:hidden mt-8 text-center">
             <a href="#" className="border-b border-charcoal pb-1 uppercase tracking-widest text-sm hover:text-olive hover:border-olive transition-colors interactive">
            View All Projects
          </a>
        </div>
    </section>
  );
};

export default Projects;
