import { useState, useRef, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import clsx from 'clsx';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const navRef = useRef(null);
  const tl = useRef(null);
  const menuItemsRef = useRef([]);

  // Sticky Scroll Effect with GSAP ScrollTrigger
  useEffect(() => {
    if (!navRef.current) return;

    let trigger;
    const ctx = gsap.context(() => {
        // Initial set to transparent/white state
        gsap.set(navRef.current, { backgroundColor: 'transparent', paddingTop: '24px', paddingBottom: '24px' });
        gsap.set('.nav-text', { color: '#FFFFF0' }); // Ivory
        gsap.set('.nav-btn', { color: '#FFFFF0', borderColor: '#FFFFF0' });
        gsap.set('.mobile-trigger', { color: '#FFFFF0' });

         // Animating the background color/opacity on scroll
        trigger = ScrollTrigger.create({
            trigger: document.body,
            start: "top top",
            end: "max",
            onUpdate: (self) => {
                if (!navRef.current) return;
                
                if (self.scroll() > 50) {
                    // Scrolled State (Solid Ivory + Charcoal Text)
                    gsap.to(navRef.current, { 
                        backgroundColor: 'rgba(255, 255, 240, 0.9)', 
                        backdropFilter: 'blur(12px)',
                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                        paddingTop: '16px',
                        paddingBottom: '16px',
                        duration: 0.3,
                        overwrite: 'auto'
                    });
                    gsap.to('.nav-text', { color: '#2A2A2A', duration: 0.3, overwrite: 'auto' });
                    gsap.to('.nav-btn', { color: '#2A2A2A', borderColor: '#2A2A2A', duration: 0.3, overwrite: 'auto' });
                    gsap.to('.mobile-trigger', { color: '#2A2A2A', duration: 0.3, overwrite: 'auto' });

                } else {
                    // Top State (Transparent + White Text)
                    gsap.to(navRef.current, { 
                        backgroundColor: 'transparent',
                        backdropFilter: 'blur(0px)',
                        boxShadow: 'none',
                        paddingTop: '24px',
                        paddingBottom: '24px',
                        duration: 0.3,
                        overwrite: 'auto'
                    });
                    gsap.to('.nav-text', { color: '#FFFFF0', duration: 0.3, overwrite: 'auto' });
                    gsap.to('.nav-btn', { color: '#FFFFF0', borderColor: '#FFFFF0', duration: 0.3, overwrite: 'auto' });
                    gsap.to('.mobile-trigger', { color: '#FFFFF0', duration: 0.3, overwrite: 'auto' });
                }
            }
        });
    }, navRef); 

    return () => {
        ctx.revert();
        if (trigger) trigger.kill();
    };
  }, []);

  // Mobile Menu Animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      tl.current = gsap.timeline({ paused: true })
        .to(menuRef.current, { x: '0%', duration: 0.5, ease: 'power3.out' })
        .from(menuItemsRef.current, { 
            x: 50, 
            opacity: 0, 
            stagger: 0.1, 
            duration: 0.4, 
            ease: 'power2.out' 
        }, "-=0.2");
    }, menuRef); 

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      tl.current?.play();
      document.body.style.overflow = 'hidden';
      // Force text color charcoal when menu is open so close button is visible? 
      // Actually close button is inside nav but over overlay?
      // Close button is in the navbar header. If navbar is transparent (at top), but menu is open (ivory bg), close button should be charcoal.
      // Let's handle this in render logic or GSAP.
    } else {
      tl.current?.reverse();
      document.body.style.overflow = 'auto';
    }
  }, [isMobileMenuOpen]);

  // Handle Close Button Color when Menu Open
  // If menu is open, we likely want the header items to be dark (or at least the close button)
  // But wait, the menu overlay covers the screen. The close button is `z-50`.
  // The menu overlay is `bg-ivory` (light). So close button MUST be dark.
  // We should toggle a class or animate trigger when open.
  
  useEffect(() => {
      const trigger = navRef.current?.querySelector('.mobile-trigger');
      const logo = navRef.current?.querySelector('.logo-text');
      if (!trigger || !logo) return;

      if (isMobileMenuOpen) {
          gsap.to([trigger, logo], { color: '#2A2A2A', duration: 0.3, overwrite: true });
      } else {
          // Revert to scroll state
          const scrollY = window.scrollY;
          const targetColor = scrollY > 50 ? '#2A2A2A' : '#FFFFF0';
          gsap.to([trigger, logo], { color: targetColor, duration: 0.3, overwrite: true });
      }
  }, [isMobileMenuOpen]);


  const handleMouseEnter = (e) => {
      const underline = e.currentTarget.querySelector('.underline-bar');
      if (underline) {
        gsap.to(underline, { width: '100%', duration: 0.3, ease: 'power2.out' });
      }
  };
  
  const handleMouseLeave = (e) => {
      const underline = e.currentTarget.querySelector('.underline-bar');
      if (underline) {
        gsap.to(underline, { width: '0%', duration: 0.3, ease: 'power2.in' });
      }
  };

  const navLinks = [
    { name: 'Projects', href: '#projects' },
    { name: 'Studio', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      ref={navRef}
      className={clsx(
        'fixed top-0 left-0 w-full z-50 transition-none px-6 py-6 md:px-12'
      )}
    >
      <div className="max-w-screen-2xl mx-auto flex justify-between items-center">
        <a href="#" className="font-serif text-2xl md:text-3xl font-bold tracking-tighter nav-text logo-text z-50 relative">
          ARCHITĒT
        </a>

        {/* Desktop Menu */}  
        <div className="hidden md:flex space-x-12 items-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative py-1 font-medium tracking-wide text-sm uppercase group nav-text"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              {link.name}
              {/* Underline color needs to switch too? Yes, usually inherited from text color or bg-current */}
              <span className="underline-bar absolute bottom-0 left-0 w-0 h-[1px] bg-current"></span>
            </a>
          ))}
          <a
            href="#contact"
            className="px-6 py-2 border nav-btn transition-all duration-300 text-sm uppercase tracking-wider interactive hover:bg-olive hover:text-ivory hover:border-olive"
          >
            Inquire
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden z-50 relative interactive mobile-trigger"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Menu Overlay */}
        <div 
          ref={menuRef}
          className="fixed top-0 right-0 h-screen w-full bg-ivory z-40 flex flex-col justify-center items-center transform translate-x-full md:hidden"
        >
          {navLinks.map((link, index) => (
            <a
              key={link.name}
              ref={el => menuItemsRef.current[index] = el}
              href={link.href}
              className="text-4xl font-serif mb-8 text-charcoal hover:text-olive transition-colors interactive"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
