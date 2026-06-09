import { useEffect, useRef, useCallback } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navigation from '@/sections/Navigation';
import Hero from '@/sections/Hero';
import BrandStatement from '@/sections/BrandStatement';
import FeaturedCollection from '@/sections/FeaturedCollection';
import Craftsmanship from '@/sections/Craftsmanship';
import NewArrivals from '@/sections/NewArrivals';
import Newsletter from '@/sections/Newsletter';
import Footer from '@/sections/Footer';
import Testimonials from '@/sections/Testimonials';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      duration: 1.2,
    });
    lenisRef.current = lenis;

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Page load fade in
    gsap.from('#root', {
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out',
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  const handleNavigate = useCallback((id: string) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(`#${id}`, { offset: 0 });
    }
  }, []);

  return (
    <div>
      <Navigation onNavigate={handleNavigate} />
      <Hero />
      <BrandStatement />
      <FeaturedCollection />
      <Craftsmanship />
      <NewArrivals />
      <Testimonials />
      <Newsletter />
      <Footer />
    </div>
  );
}
