import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { Quote } from 'lucide-react';

const Testimonials = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
     gsap.fromTo(sectionRef.current, 
       { opacity: 0, y: 50 },
       { opacity: 1, y: 0, duration: 1, scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }}
     );
  }, []);

  return (
    <section ref={sectionRef} className="py-32 px-6 md:px-12 bg-stone-100 text-center">
      <div className="max-w-4xl mx-auto">
         <Quote size={48} className="mx-auto text-olive mb-8 opacity-50" />
         <h2 className="text-3xl md:text-5xl font-serif leading-tight text-charcoal mb-12">
           "The team at Architēt understood our vision perfectly. They transformed our concept into a breathtaking reality that exceeded our wildest expectations. Truly world-class."
         </h2>
         <div>
           <h4 className="font-bold text-lg text-charcoal">Alexander Hamilton</h4>
           <p className="text-stone-500 uppercase tracking-widest text-sm mt-2">CEO, Horizon Group</p>
         </div>
      </div>
    </section>
  );
};

export default Testimonials;
