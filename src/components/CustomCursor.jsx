import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if device is touch-enabled
    const checkMobile = () => {
      setIsMobile(window.matchMedia('(pointer: coarse)').matches);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const cursor = cursorRef.current;
    const follower = followerRef.current;
    
    // Safety check - if refs are null, don't run GSAP
    if (!cursor || !follower) return;

    // Center the cursor elements
    gsap.set(cursor, { xPercent: -50, yPercent: -50 });
    gsap.set(follower, { xPercent: -50, yPercent: -50 });

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const mouse = { x: pos.x, y: pos.y };
    const speed = 0.15; // Lower = more lag

    // Safe setters
    const xSet = gsap.quickSetter(cursor, "x", "px");
    const ySet = gsap.quickSetter(cursor, "y", "px");
    const xSetFollower = gsap.quickSetter(follower, "x", "px");
    const ySetFollower = gsap.quickSetter(follower, "y", "px");

    const onMouseMove = (e) => {
      mouse.x = e.x;
      mouse.y = e.y;
      
      // Immediate update for the dot
      if (cursorRef.current) {
         xSet(mouse.x);
         ySet(mouse.y);
      }
    };

    // Animation loop for smooth follower lag
    const loop = () => {
      const dt = 1.0 - Math.pow(1.0 - speed, gsap.ticker.deltaRatio());
      
      pos.x += (mouse.x - pos.x) * dt;
      pos.y += (mouse.y - pos.y) * dt;
      
      if (followerRef.current) {
        xSetFollower(pos.x);
        ySetFollower(pos.y);
      }
    };
    
    gsap.ticker.add(loop);

    window.addEventListener('mousemove', onMouseMove);

    // Hover effects
    const handleMouseEnter = () => {
      if (!cursorRef.current || !followerRef.current) return;
      gsap.to(cursorRef.current, { scale: 0, duration: 0.1 });
      gsap.to(followerRef.current, { 
        scale: 3, 
        // backgroundColor: 'rgba(212, 212, 212, 0.4)', // transparent grey
        mixBlendMode: 'difference',
        duration: 0.3 
      });
    };

    const handleMouseLeave = () => {
        if (!cursorRef.current || !followerRef.current) return;
      gsap.to(cursorRef.current, { scale: 1, duration: 0.1 });
      gsap.to(followerRef.current, { 
        scale: 1, 
        backgroundColor: 'transparent',
        border: '1px solid #2A2A2A', // charcoal border
        mixBlendMode: 'normal',
        duration: 0.3 
      });
    };

    // Delegation for dynamic content
    const onHover = (e) => {
      if (e.target.closest('a, button, input, textarea, .interactive')) {
        handleMouseEnter();
      } else {
        handleMouseLeave();
      }
    };
    // Replacing direct attachment with delegation for React compatibility
    document.addEventListener('mouseover', onHover);


    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      gsap.ticker.remove(loop); // Correctly remove the function
      document.removeEventListener('mouseover', onHover);
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <>
      <div 
        ref={cursorRef} 
        className="fixed top-0 left-0 w-2 h-2 bg-charcoal rounded-full pointer-events-none z-[9999]"
      />
      <div 
        ref={followerRef} 
        className="fixed top-0 left-0 w-8 h-8 border border-charcoal rounded-full pointer-events-none z-[9998] transition-colors duration-200"
      />
    </>
  );
};

export default CustomCursor;
