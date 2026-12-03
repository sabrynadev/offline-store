import { useEffect, useId, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

export default function Dialog({ open, title, variant = '', close, children, initialFocus }: {
  open: boolean; title: string; variant?: string; close: () => void; children: ReactNode; initialFocus?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const heading = useId();
  useEffect(() => {
    const dialog = ref.current;
    if (!open || !dialog) return;
    const previous = document.activeElement;
    const owner = document.documentElement;
    const overflow = owner.style.overflow;
    dialog.showModal();
    owner.style.overflow = 'hidden';
    if (initialFocus) dialog.querySelector<HTMLElement>(initialFocus)?.focus();
    return () => {
      dialog.close();
      owner.style.overflow = overflow;
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true });
    };
  }, [open, initialFocus]);
  if (!open) return null;
  return <dialog ref={ref} className={'dialog ' + variant} aria-labelledby={heading} data-lenis-prevent
    onCancel={(event) => { event.preventDefault(); close(); }}
    onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
    <div className="dialog-inner">
      <div className="dialog-head"><h2 id={heading}>{title}</h2>
        <button className="icon-button" type="button" aria-label="Fechar" onClick={close}><X size={24} /></button>
      </div>
      {children}
    </div>
  </dialog>;
}
