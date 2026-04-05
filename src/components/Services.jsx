import { useRef, useEffect } from 'react';
import { PenTool, Layers, Layout, Home } from 'lucide-react';
import gsap from 'gsap';

const services = [
  {
    icon: <PenTool size={32} />,
    title: 'Architectural Design',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.'
  },
  {
    icon: <Home size={32} />,
    title: 'Interior Design',
    description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'
  },
  {
    icon: <Layers size={32} />,
    title: 'Urban Planning',
    description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.'
  },
  {
    icon: <Layout size={32} />,
    title: 'Landscape Architecture',
    description: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.'
  }
];

const Services = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.service-card', 
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%', // Trigger earlier to ensure visibility
            toggleActions: 'play none none reverse',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="py-16 md:py-24 px-6 md:px-12 bg-stone-100">
      <div className="max-w-screen-2xl mx-auto">
        <div className="text-center mb-12">
          <h4 className="text-olive font-bold uppercase tracking-widest mb-4 text-sm">Services</h4>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal">Design Excellence</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="service-card p-10 bg-ivory border border-transparent hover:border-olive/20 hover:shadow-lg transition-all duration-500 group"
            >
              <div className="mb-8 text-charcoal group-hover:text-olive transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-serif font-bold mb-4 text-charcoal">{service.title}</h3>
              <p className="text-stone-500 leading-relaxed text-sm">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
