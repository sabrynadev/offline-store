import { useEffect, useState } from 'react';
import { Wordmark } from './Brand';
import { useReducedMotion } from './Motion';

const steps = ['INITIALIZING SYSTEM...', 'SEARCHING CONNECTION...', 'CONNECTION LOST.', 'YOU ARE NOW OFFLINE.'];
function firstVisit() {
  try { return sessionStorage.getItem('offline:intro') !== 'seen'; } catch { return true; }
}
export default function Intro() {
  const [open, setOpen] = useState(firstVisit);
  const [stage, setStage] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!open) return;
    if (reduced || location.pathname !== '/') { setOpen(false); return; }
    let active = true;
    let finish = 0;
    let started = false;
    const image = new Image();
    const start = performance.now();
    const settle = () => {
      if (!active || started) return;
      started = true;
      setStage(3);
      finish = window.setTimeout(() => {
        try { sessionStorage.setItem('offline:intro', 'seen'); } catch { /* optional */ }
        setOpen(false);
      }, Math.max(245, 605 - (performance.now() - start)));
    };
    const first = window.setTimeout(() => setStage((current) => Math.max(1, current)), 105);
    const second = window.setTimeout(() => setStage((current) => Math.max(2, current)), 235);
    const failsafe = window.setTimeout(settle, 1250);
    image.src = matchMedia('(max-width: 700px)').matches ? '/images/hero-mobile.webp' : '/images/hero.webp';
    let third = 0;
    const staged = new Promise((resolve) => { third = window.setTimeout(resolve, 260); });
    void Promise.allSettled([image.decode(), document.fonts.load('800 1em "Barlow Condensed"'), staged]).then(settle);
    return () => { active = false; [first, second, third, failsafe, finish].forEach(clearTimeout); };
  }, [open, reduced]);
  if (!open || reduced || location.pathname !== '/') return null;
  return <div className={'intro ' + (stage === 3 ? 'intro--ready' : '')} aria-hidden="true">
    <div><Wordmark tone="red" /><div className="intro-status"><span>{steps[stage]}</span><span>{[12, 42, 78, 100][stage]}%</span></div>
      <div className="intro-track"><i style={{ width: [12, 42, 78, 100][stage] + '%' }} /></div>
    </div>
  </div>;
}
