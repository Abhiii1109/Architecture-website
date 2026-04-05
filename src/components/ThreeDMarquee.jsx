import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';

const ThreeDMarquee = ({ images, speed = 20, onClick }) => {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const loopRef = useRef(null);

  // Clone images to ensure seamless loop
  const marqueeItems = [...images, ...images, ...images]; 

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // Calculate width of one set of items to know when to reset
    // This simple approach assumes items are roughly equal or we just loop a long percentage
    // A more robust way is using modifiers, or just a simple long tween that repeats
    
    const ctx = gsap.context(() => {
        // Horizontal loop logic
        // We move xPercent from 0 to -33.33% (since we have 3 sets) then reset
        // 3 sets: [Original] [Clone1] [Clone2]
        // We move until Clone1 occupies Original's place, then reset to 0 instantly
        
        const totalWidthPercent = -100 / 3;

        loopRef.current = gsap.to(track, {
            xPercent: totalWidthPercent,
            repeat: -1,
            duration: speed, // Duration controls speed (seconds for one cycle)
            ease: "none",
        });

    }, containerRef);

    return () => ctx.revert();
  }, [speed, images.length]);

  useEffect(() => {
      // Pause/Resume on hover
      if (loopRef.current) {
          if (isHovered) {
              loopRef.current.timeScale(0); // Pause
          } else {
              loopRef.current.timeScale(1); // Resume
              // Could animate timeScale for smoother stop/start:
              // gsap.to(loopRef.current, { timeScale: 1, duration: 0.5 });
          }
      }
  }, [isHovered]);

  const handleMouseEnter = (e) => {
      setIsHovered(true);
      // Lift the item z-axis
      gsap.to(e.currentTarget, {
          scale: 1.05,
          z: 30, // 3D translate
          boxShadow: '0 20px 40px -5px rgba(0,0,0,0.3)',
          duration: 0.4,
          ease: "power2.out"
      });
  };

  const handleMouseLeave = (e) => {
      setIsHovered(false);
       // Reset item
      gsap.to(e.currentTarget, {
          scale: 1,
          z: 0,
          boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
          duration: 0.4,
          ease: "power2.out"
      });
  };

  return (
    <div 
        ref={containerRef} 
        className="relative w-full overflow-hidden py-12 perspective-1000" // Perspective for 3D
        style={{ perspective: '1000px' }}
    >
      <div 
        ref={trackRef}
        className="flex gap-8 w-max px-4"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {marqueeItems.map((item, index) => (
          <div
            key={`${item.title}-${index}`}
            className="relative flex-shrink-0 w-[300px] md:w-[400px] h-[400px] md:h-[500px] rounded-2xl overflow-hidden cursor-pointer"
            style={{ 
                transformStyle: 'preserve-3d',
                backfaceVisibility: 'hidden'
             }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={() => onClick && onClick(item, index)}
          >
            <img 
              src={item.image} 
              alt={item.title} 
              className="w-full h-full object-cover pointer-events-none"
              loading="lazy"
            />
            {/* Minimal Overlay */}
            <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end translate-z-10">
                <span className="text-white/80 text-xs uppercase tracking-wider mb-1">{item.category}</span>
                <h3 className="text-white text-xl font-serif font-bold">{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ThreeDMarquee;
