import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return reduced;
}

export function MotionRoot() {
  const { pathname } = useLocation();
  const reduced = useReducedMotion();
  const lenis = useRef<Lenis | null>(null);
  const progress = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const instance = reduced ? null : new Lenis({ smoothWheel: true, syncTouch: false });
    lenis.current = instance;
    const raf = (time: number) => instance?.raf(time * 1000);
    if (instance) {
      instance.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(raf);
    }
    const updateProgress = () => {
      const distance = document.documentElement.scrollHeight - innerHeight;
      if (progress.current) progress.current.style.transform = 'scaleX(' + (distance > 0 ? scrollY / distance : 0) + ')';
    };
    const resize = new ResizeObserver(updateProgress);
    resize.observe(document.documentElement);
    addEventListener('scroll', updateProgress, { passive: true });
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !cursor.current) return;
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-cursor]') : null;
      cursor.current.style.transform = 'translate3d(' + event.clientX + 'px,' + event.clientY + 'px,0)';
      cursor.current.dataset.label = target?.dataset.cursor || '';
    };
    const leave = () => { if (cursor.current) cursor.current.dataset.label = ''; };
    if (matchMedia('(hover: hover) and (pointer: fine)').matches && !reduced) {
      addEventListener('pointermove', move, { passive: true });
      document.addEventListener('pointerleave', leave);
    }
    return () => {
      gsap.ticker.remove(raf);
      instance?.destroy();
      lenis.current = null;
      resize.disconnect();
      removeEventListener('scroll', updateProgress);
      removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
    };
  }, [reduced]);

  useEffect(() => {
    window.scrollTo(0, 0);
    lenis.current?.scrollTo(0, { immediate: true, force: true });
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  return <><div className="scroll-progress" ref={progress} aria-hidden="true" /><div className="cursor-label" ref={cursor} aria-hidden="true" /></>;
}
export function usePageMotion() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced || !root.current) return;
    const context = gsap.context(() => {
      gsap.from('[data-enter]', { y: 18, opacity: 0.5, duration: 0.66, stagger: 0.07, ease: 'power3.out', clearProps: 'transform,opacity' });
      gsap.from('[data-mask]', { clipPath: 'inset(0 0 100% 0)', y: 30, duration: 0.8, stagger: 0.1, ease: 'power4.out', clearProps: 'transform,clipPath' });
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
        gsap.from(element, { y: 24, opacity: 0.5, duration: 0.75, ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 92%', once: true }, clearProps: 'transform,opacity' });
      });
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((element) => {
        gsap.fromTo(element, { yPercent: -3 }, { yPercent: 3, ease: 'none',
          scrollTrigger: { trigger: element.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
      gsap.utils.toArray<HTMLElement>('[data-drift]').forEach((element) => {
        gsap.fromTo(element, { x: '-1.5vw' }, { x: '1.5vw', ease: 'none', scrollTrigger: { trigger: element, scrub: 0.4 } });
      });
    }, root);
    const refresh = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { cancelAnimationFrame(refresh); context.revert(); };
  }, [reduced]);
  return root;
}
