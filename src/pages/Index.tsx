import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import Certifications from '@/components/Certifications';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { useEffect } from 'react';

const Index = () => {
  useEffect(() => {
    const revealElements = document.querySelectorAll('.section-shell, .section-shell h2, .section-shell article, .section-shell .info-row, .section-shell .tech-chip, .section-shell .skill-chip');

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    revealElements.forEach((element) => revealObserver.observe(element));

    const updateScrollProgress = () => {
      const scrollTop = window.scrollY;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? (scrollTop / scrollable) * 100 : 0;
      const heroProgress = Math.min(scrollTop / Math.max(window.innerHeight, 1), 1);
      document.documentElement.style.setProperty('--scroll-progress', `${progress}%`);
      document.documentElement.style.setProperty('--hero-copy-offset', `${-heroProgress * 20}px`);
      document.documentElement.style.setProperty('--hero-image-offset', `${heroProgress * 32}px`);
    };

    const cursorGlow = document.querySelector<HTMLElement>('.cursor-glow');
    const cursorDot = document.querySelector<HTMLElement>('.cursor-dot');
    const interactiveSelector = 'a, button, input, textarea, select, [role="button"], iframe';
    let cursorX = 0;
    let cursorY = 0;
    let glowX = 0;
    let glowY = 0;
    let glowFrame = 0;

    const moveCursor = (event: PointerEvent) => {
      cursorX = event.clientX;
      cursorY = event.clientY;

      if (cursorDot) {
        cursorDot.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
      }
    };

    const isInteractiveTarget = (target: EventTarget | null) =>
      target instanceof Element && target.closest(interactiveSelector) !== null;

    const handlePointerOver = (event: PointerEvent) => {
      if (isInteractiveTarget(event.target)) {
        cursorDot?.classList.add('is-hovering');
        cursorGlow?.classList.add('is-hovering');
      }
    };

    const handlePointerOut = (event: PointerEvent) => {
      if (!event.relatedTarget || !isInteractiveTarget(event.relatedTarget)) {
        cursorDot?.classList.remove('is-hovering');
        cursorGlow?.classList.remove('is-hovering');
      }
    };

    const animateGlow = () => {
      glowX += (cursorX - glowX) * 0.12;
      glowY += (cursorY - glowY) * 0.12;
      if (cursorGlow) {
        cursorGlow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0)`;
      }
      glowFrame = requestAnimationFrame(animateGlow);
    };

    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    window.addEventListener('pointermove', moveCursor, { passive: true });
    document.addEventListener('pointerover', handlePointerOver);
    document.addEventListener('pointerout', handlePointerOut);
    updateScrollProgress();
    glowFrame = requestAnimationFrame(animateGlow);

    return () => {
      revealObserver.disconnect();
      window.removeEventListener('scroll', updateScrollProgress);
      window.removeEventListener('pointermove', moveCursor);
      document.removeEventListener('pointerover', handlePointerOver);
      document.removeEventListener('pointerout', handlePointerOut);
      cancelAnimationFrame(glowFrame);
    };
  }, []);

  return (
    <div className="min-h-screen">
      <div className="scroll-progress" aria-hidden="true" />
      <div className="cursor-glow" aria-hidden="true" />
      <div className="cursor-dot" aria-hidden="true" />
      <Header />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Certifications />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
