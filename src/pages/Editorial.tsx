import { useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { products } from '../data/products';
import { Action, Barcode, Tag } from '../ui/Brand';
import Dialog from '../ui/Dialog';
import { Newsletter } from '../ui/Layout';
import { usePageMotion } from '../ui/Motion';
import { ProductGrid } from '../ui/ProductUI';
import { Collection } from './Home';

export function Drops() {
  const root = usePageMotion();
  return <article ref={root} className="dark">
    <header className="editorial-cover drop-cover padded">
      <img src="/images/editorial.webp" alt="Campanha Drop 001 em uma escadaria industrial" width="1440" height="960" fetchPriority="high" />
      <div><Tag>DROP_001 / COLLECTION</Tag><h1 data-mask>NO SIGNAL<span>.</span></h1>
        <p data-enter>Silhuetas amplas. Identidade sem concessões.</p><Action to="/shop">SHOP THE DROP</Action></div>
    </header>
    <Collection />
    <section className="home-products padded light"><div className="section-title"><h2>DROP 001<span>.</span></h2><span className="mono">08 PEÇAS / DEMONSTRAÇÃO</span></div><ProductGrid items={products} /></section>
    <Newsletter />
  </article>;
}

const frames = [
  { title: 'NO SIGNAL', img: '/images/look-01.webp', alt: 'Modelo de camiseta oversized clara em uma rampa de concreto', note: 'No subsolo, o flash encontra espaço entre o tecido e o concreto.' },
  { title: 'UNFILTERED', img: '/images/look-02.webp', alt: 'Retrato de perfil de um modelo de capuz em preto e branco', note: 'Um capuz, luz direta e a textura do próprio tecido.' },
  { title: 'OUTSIDE THE SYSTEM', img: '/images/look-03.webp', alt: 'Modelo de calça cargo ampla em um terraço industrial', note: 'A silhueta ampla acompanha o movimento fora do quadro.' },
  { title: 'EXIST WITHOUT PERMISSION', img: '/images/look-04.webp', alt: 'Modelo com bolsa transversal em uma escadaria industrial', note: 'Alça, concreto e sombra. Tudo pronto para atravessar a noite.' },
];

export function Lookbook() {
  const root = usePageMotion();
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? null : frames[index];
  function shift(amount: number) {
    setIndex((value) => value === null ? null : (value + amount + frames.length) % frames.length);
  }
  return <article className="lookbook dark" ref={root}>
    <header className="page-cover padded"><Tag>CAMPAIGN / NO SIGNAL</Tag><h1 data-mask>OFFLINE IN<br />REAL LIFE<span>.</span></h1></header>
    <div className="look-grid padded">{frames.map((frame, i) => <figure className={'look-item look-item--' + (i + 1)} data-reveal key={frame.img}>
      <button type="button" className="look-image" onClick={() => setIndex(i)} aria-label={'Ampliar ' + frame.title} data-cursor="VIEW">
        <img src={frame.img} alt={frame.alt} width="512" height="512" loading={i > 0 ? 'lazy' : 'eager'} data-parallax />
        {i === 0 && <span className="look-overlay" aria-hidden="true">NO SIGNAL<span>.</span></span>}<ArrowUpRight size={24} aria-hidden="true" />
      </button>
      <figcaption><span className="mono">0{i + 1} / {frame.title}</span><p>{frame.note}</p></figcaption>
    </figure>)}</div>
    <Dialog open={!!current} title={current?.title ?? 'LOOKBOOK'} variant="dialog--gallery" close={() => setIndex(null)}>
      {current && <div onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          shift(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}>
        <img className="expanded-image" src={current.img} alt={current.alt} width="512" height="512" />
        <div className="gallery-controls"><button type="button" className="icon-button" aria-label="Foto anterior" onClick={() => shift(-1)}><ChevronLeft /></button>
          <p role="status">0{(index ?? 0) + 1} / 04</p>
          <button type="button" className="icon-button" aria-label="Próxima foto" onClick={() => shift(1)}><ChevronRight /></button>
        </div>
      </div>}
    </Dialog>
  </article>;
}

const declaration = [
  'Não existimos para alimentar o algoritmo.',
  'Não vestimos expectativas.',
  'Não precisamos de aprovação.',
  'Em um mundo que exige conexão constante, escolhemos a liberdade de estar desconectados.',
  'OFFLINE não é ausência.',
  'É presença.',
  'É identidade.',
  'É existir sem pedir permissão.',
];

export function Manifesto() {
  const root = usePageMotion();
  return <article className="manifesto dark" ref={root}>
    <header className="page-cover padded"><Tag>OFFLINE® / MANIFESTO</Tag><h1 data-mask>WE ARE NOT<br />A TREND<span>.</span></h1><Barcode /></header>
    <div className="manifesto-grid padded">
      <div>{declaration.map((line) => <p data-reveal key={line}>{line}</p>)}</div>
      <figure><img src="/images/look-02.webp" alt="Retrato editorial em preto e branco, com capuz de streetwear" width="512" height="512" data-parallax /><figcaption className="mono">02 / UNFILTERED</figcaption></figure>
    </div>
    <section className="manifesto-end padded"><h2 data-reveal>DISCONNECT<br />TO EXIST.</h2><Action to="/lookbook" kind="dark">VER LOOKBOOK</Action></section>
    <Newsletter />
  </article>;
}

export function Missing() {
  return <section className="page-cover padded dark"><Tag>ERROR 404 / SIGNAL LOST</Tag><h1>NO SIGNAL<span>.</span></h1><p>Essa página saiu de alcance.</p><Action to="/">VOLTAR À HOME</Action></section>;
}
