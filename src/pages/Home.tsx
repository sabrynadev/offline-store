import { ArrowDownRight, ArrowUpRight, Crosshair, WifiOff } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import { Action, Barcode, ScrollLink, Tag, Wordmark } from '../ui/Brand';
import { Newsletter } from '../ui/Layout';
import { usePageMotion } from '../ui/Motion';
import { ProductGrid } from '../ui/ProductUI';

export function Collection() {
  return <section className="collection padded" id="drop-001" aria-labelledby="collection-title">
    <div className="section-register mono"><span><i /> DROP 001 — NO SIGNAL</span><span>COLLECTION / 001</span></div>
    <div className="collection-grid">
      <div className="collection-copy" data-reveal>
        <h2 id="collection-title">NOT FOR<br />EVERYONE<span>.</span></h2>
        <p>Uma coleção para quem não precisa estar conectado para existir. Silhuetas amplas, tons essenciais e identidade sem concessões.</p>
        <Action to="/shop" kind="dark">SHOP THE DROP</Action>
      </div>
      <figure className="campaign-frame">
        <div className="campaign-picture"><img src="/images/editorial.webp" width="1440" height="960" loading="lazy" alt="Três modelos de streetwear oversized em uma escadaria de concreto" data-parallax />
          <span className="frame-corner frame-corner--top" aria-hidden="true" /><span className="frame-corner frame-corner--bottom" aria-hidden="true" />
          <span className="campaign-stamp mono">DROP_001</span>
        </div>
        <figcaption className="mono"><span>FIG. 01 / NO SIGNAL</span><span>INDEPENDENT EXPRESSION</span></figcaption>
      </figure>
    </div>
  </section>;
}

function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <picture className="hero-image">
      <source media="(max-width: 700px)" srcSet="/images/hero-mobile.webp" />
      <img src="/images/hero.webp" alt="Dois modelos vestem peças oversized em um estacionamento subterrâneo" width="1536" height="1024" fetchPriority="high" />
    </picture>
    <div className="hero-image-shade" aria-hidden="true" />
    <div className="hero-grid" aria-hidden="true"><i /><i /><i /></div>
    <div className="hero-top mono padded"><span><WifiOff size={18} /> SYSTEM STATUS: <b>OFFLINE</b></span><span>DROP_001 <Crosshair size={16} /></span></div>
    <div className="hero-copy padded">
      <p className="mono hero-kicker" data-enter><span /> INDEPENDENT STREETWEAR / EST. CONCEPT</p>
      <h1 id="hero-title" className="hero-title"><span data-mask>DISCONNECT</span><span className="hero-outline" data-mask>TO EXIST<span className="hero-period">.</span></span></h1>
      <p className="hero-subtitle" data-enter>Você não nasceu para seguir o algoritmo.</p>
      <div className="hero-actions" data-enter><Action to="/shop">EXPLORE THE DROP</Action><Action to="/manifesto" kind="outline">OUR MANIFESTO</Action></div>
    </div>
    <div className="hero-index mono" aria-hidden="true"><Crosshair size={16} /> 01 / 04</div>
    <div className="hero-bottom mono padded">
      <ScrollLink />
      <span className="hero-coordinate">23° S / 46° W <br />COORD. CONCEITUAIS</span>
      <span className="hero-barcode"><Barcode /><span>OFFLINE® / NS—001</span></span>
    </div>
  </section>;
}
function Marquee() {
  return <div className="campaign-marquee" role="img" aria-label="NO SIGNAL — NO RULES — NO EXPECTATIONS — OFFLINE®">
    <div className="campaign-track" aria-hidden="true">
      {['A', 'B'].map((group) => <div key={group}>{['NO SIGNAL', 'NO RULES', 'NO EXPECTATIONS', 'OFFLINE®'].map((word) =>
        <span key={word}>{word}<b>✳</b></span>)}</div>)}
    </div>
  </div>;
}
function SignalLost() {
  return <section className="signal padded" aria-labelledby="signal-title">
    <div className="signal-meta mono"><span><Crosshair size={17} /> SYSTEM EVENT / SIGNAL LOST</span><span>[ ERR_404 ]</span></div>
    <div className="signal-marker" aria-hidden="true">×</div>
    <h2 id="signal-title" data-drift><span data-glitch="ERROR 404">ERROR 404</span><span>IDENTITY NOT FOUND.</span></h2>
    <div className="signal-end"><p><ArrowDownRight aria-hidden="true" /> BUILD YOUR OWN.</p><Wordmark tone="black" /></div>
  </section>;
}
export default function Home() {
  const root = usePageMotion();
  return <div className="home"><article ref={root}>
    <Hero /><Marquee /><Collection />
    <section className="home-products padded">
      <div className="section-register mono"><span><i /> DROP_001 / CATÁLOGO</span><span>PREÇOS DEMONSTRATIVOS</span></div>
      <div className="section-title" data-reveal><h2>NO SIGNAL<span>.</span></h2><Link className="inline-action" to="/shop">VER AS 8 PEÇAS <ArrowUpRight size={18} /></Link></div>
      <ProductGrid items={products.slice(0, 4)} />
    </section>
    <SignalLost />
    <section className="home-manifesto padded">
      <figure><img src="/images/look-02.webp" alt="Modelo de perfil usando moletom preto, sob flash" width="512" height="512" loading="lazy" data-parallax /></figure>
      <div data-reveal><Tag>OFFLINE® / MANIFESTO</Tag><h2>WE ARE NOT<br />A TREND<span>.</span></h2>
        <p>Em um mundo que exige conexão constante, escolhemos a liberdade de estar desconectados.</p>
        <Action to="/manifesto" kind="outline">LER MANIFESTO</Action>
      </div>
    </section>
    <Newsletter />
  </article></div>;
}
