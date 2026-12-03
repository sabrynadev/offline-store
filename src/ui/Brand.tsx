import { ArrowDown, ArrowUpRight, Crosshair } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { PointerEvent, ReactNode } from 'react';

export function Wordmark({ className = '', tone = 'white' }: { className?: string; tone?: 'black' | 'white' | 'red' }) {
  return <span className={'wordmark wordmark--' + tone + ' ' + className} aria-label="OFFLINE®"><span>OFFL<span className="wordmark-i">I</span>NE</span><sup>®</sup></span>;
}
export function Barcode() { return <span aria-hidden="true" className="barcode" />; }
export function Tag({ children }: { children: ReactNode }) {
  return <div className="tag"><Crosshair size={15} aria-hidden="true" />{children}</div>;
}
function attract(event: PointerEvent<HTMLAnchorElement>) {
  if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const bounds = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--mx', ((event.clientX - bounds.x - bounds.width / 2) * 0.13) + 'px');
  event.currentTarget.style.setProperty('--my', ((event.clientY - bounds.y - bounds.height / 2) * 0.15) + 'px');
}
export function Action({ to, children, kind = 'primary', onClick }: {
  to: string; children: ReactNode; kind?: 'primary' | 'outline' | 'dark'; onClick?: () => void;
}) {
  return <Link className={'action action--' + kind} to={to} onClick={onClick} data-cursor="EXPLORE"
    onPointerMove={attract} onPointerLeave={(event) => {
      event.currentTarget.style.removeProperty('--mx');
      event.currentTarget.style.removeProperty('--my');
    }}>
    <span>{children}</span><ArrowUpRight size={17} aria-hidden="true" />
  </Link>;
}
export function ScrollLink() {
  return <a className="scroll-link" href="#drop-001"><ArrowDown size={16} aria-hidden="true" /> SCROLL TO DISCOVER</a>;
}
