import { Check } from 'lucide-react';
import { useRef, useEffect } from 'react';
import gsap from 'gsap';

const reasons = [
  "Award-winning sustainable design practices",
  "End-to-end project management excellence",
  "Global network of premium material suppliers",
  "Dedicated team of senior architects",
  "3D visualization and VR walkthroughs",
  "Post-completion maintenance support"
];

const WhyUs = () => {
   const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.reason-item', {
        x: -30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 md:py-24 px-6 md:px-12 bg-ivory">
      <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row gap-16 items-center">
         <div className="w-full md:w-1/2">
             <div className="overflow-hidden h-[600px] w-full bg-stone-200">
                <img 
                  src="https://api.gharpedia.com/wp-content/uploads/2018/08/0502010004-01-Minimalist-Interior-Style.jpg" 
                  alt="Minimalist Interior" 
                  className="w-full h-full object-cover"
                />
             </div>
         </div>
         <div className="w-full md:w-1/2">
            <h4 className="text-olive font-bold uppercase tracking-widest mb-4 text-sm">Why Choose Us</h4>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal mb-8">Elevating Standards</h2>
            <p className="text-lg text-charcoal/80 mb-10 font-light leading-relaxed">
              We don't just build structures; we craft environments that enhance the human experience. Our diverse expertise ensures every detail is considered.
            </p>

            <ul className="space-y-6">
              {reasons.map((reason, i) => (
                <li key={i} className="reason-item flex items-center space-x-4 text-lg text-charcoal/90">
                   <span className="flex-shrink-0 w-6 h-6 rounded-full border border-olive flex items-center justify-center text-olive">
                     <Check size={14} />
                   </span>
                   <span>{reason}</span>
                </li>
              ))}
            </ul>
         </div>
      </div>
    </section>
  );
};

export default WhyUs;
