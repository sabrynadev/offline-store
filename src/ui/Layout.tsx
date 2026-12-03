import { useState, type FormEvent } from 'react';
import { ArrowUp, ArrowUpRight, Heart, Menu, Search, ShoppingBag, WifiOff, Trash2 } from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { navigation } from '../data/routes';
import { findProduct, money, normalize, products } from '../data/products';
import { lineKey, useStore } from '../store';
import { Action, Barcode, Tag, Wordmark } from './Brand';
import Dialog from './Dialog';
import { Quantity } from './ProductUI';

export function Header() {
  const { count, setPanel } = useStore();
  const notice = 'DROP 001 — NO SIGNAL — AVAILABLE NOW';
  return <header id="site-header" className="site-header">
    <Link to="/drops" className="notice" aria-label={notice}><span className="notice-track" aria-hidden="true">
      {['A', 'B'].map((group) => <span className="notice-group" key={group}>{Array.from({ length: 6 }, (_, index) =>
        <span key={index}>{notice} <b>✳</b></span>)}</span>)}
    </span></Link>
    <div className="navbar">
      <Link to="/" className="brand-home" aria-label="OFFLINE® — Home"><Wordmark /></Link>
      <nav aria-label="Navegação principal" className="nav-links">
        {navigation.map(({ label, to }) => <NavLink end={to === '/'} to={to} key={to}>{label}</NavLink>)}
      </nav>
      <div className="nav-actions">
        <button type="button" className="icon-button" aria-label="Pesquisar produtos" onClick={() => setPanel('search')}><Search size={20} /></button>
        <Link className="icon-button" to="/favoritos" aria-label="Favoritos"><Heart size={20} /></Link>
        <button type="button" className="icon-button bag-trigger" aria-label={'Carrinho (' + count + ')'} onClick={() => setPanel('bag')}>
          <ShoppingBag size={20} /><span className="bag-count" aria-hidden="true">{count}</span>
        </button>
        <button type="button" className="icon-button menu-trigger" aria-label="Abrir menu" onClick={() => setPanel('menu')}><Menu size={22} /></button>
      </div>
    </div>
  </header>;
}
export function Newsletter() {
  const [status, setStatus] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setStatus(true);
  }
  return <section className="newsletter padded">
    <div><Tag>TRANSMISSION / END</Tag><h2>STAY OFFLINE.</h2><p>Menos ruído. Mais identidade.</p></div>
    <form onSubmit={submit} className="newsletter-form">
      <label htmlFor="newsletter-email">Seu e-mail</label>
      <div className="newsletter-input"><input id="newsletter-email" type="email" required autoComplete="off" placeholder="voce@exemplo.com" onChange={() => setStatus(false)} />
        <button className="action action--dark" type="submit">JOIN THE MOVEMENT <ArrowUpRight size={16} /></button></div>
      <p role="status">{status ? 'Simulação concluída. O endereço foi descartado.' : 'Demonstração com validação local. O endereço será descartado.'}</p>
    </form>
  </section>;
}
export function Footer() {
  return <footer className="footer padded">
    <div className="footer-top">
      <div><span className="connection"><WifiOff size={18} /> SYSTEM STATUS: OFFLINE</span>
        <p>Projeto conceitual desenvolvido pela <a href="https://nyx-studio-eight.vercel.app/" target="_blank" rel="noreferrer">Nyx Studio <ArrowUpRight size={13} /></a>.</p>
      </div>
      <nav aria-label="Navegação do rodapé">{navigation.slice(1).map(({ label, to }) => <Link to={to} key={to}>{label}</Link>)}</nav>
      <button className="back-top" aria-label="Voltar ao topo" type="button" onClick={() => {
        window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
        document.querySelector<HTMLElement>('.brand-home')?.focus({ preventScroll: true });
      }}><ArrowUp size={17} /> <span>VOLTAR AO TOPO</span></button>
    </div>
    <Wordmark className="footer-mark" />
    <div className="footer-bottom"><span>OFFLINE® / EST. CONCEPT</span><span>DISCONNECT TO EXIST.</span><Barcode /></div>
  </footer>;
}

function SearchPanel({ close }: { close: () => void }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const term = normalize(query);
  const matches = term ? products.filter((product) => normalize(product.name).includes(term)) : [];
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    close();
    navigate(term ? '/shop?q=' + encodeURIComponent(query.trim()) : '/shop');
  }
  return <div className="search-body">
    <form onSubmit={submit}><label htmlFor="site-search">Nome do produto</label>
      <div className="search-field"><input id="site-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ex. NO SIGNAL" /><button className="icon-button" type="submit" aria-label="Buscar no catálogo"><Search size={21} /></button></div>
    </form>
    <ul className="search-results">{matches.map((product) => <li key={product.slug}>
      <Link to={'/produto/' + product.slug} onClick={close}><span>{product.name}</span><ArrowUpRight size={18} /></Link>
    </li>)}</ul>
    {term && matches.length === 0 && <p role="status">Nenhuma peça encontrada.</p>}
    <Action to="/shop" onClick={close} kind="outline">ABRIR CATÁLOGO</Action>
  </div>;
}

function Bag({ close }: { close: () => void }) {
  const { bag, count, subtotal, update, remove } = useStore();
  return bag.length === 0 ? <div className="bag-empty">
    <ShoppingBag size={38} strokeWidth={1.4} />
    <h3>YOUR BAG IS OFFLINE.</h3><p>Nothing here yet.</p>
    <Action to="/shop" onClick={close}>EXPLORE THE DROP</Action>
  </div> : <>
    <p className="bag-meta mono">{count} {count === 1 ? 'ITEM' : 'ITENS'} / DROP 001</p>
    <ul className="bag-list">
      {bag.map((line) => {
        const product = findProduct(line.slug)!;
        const key = lineKey(line);
        return <li className="bag-line" key={key}>
          <Link to={'/produto/' + line.slug} onClick={close} tabIndex={-1}><img src={product.image} alt="" width="86" height="86" /></Link>
          <div><Link className="bag-name" to={'/produto/' + line.slug} onClick={close}>{product.name}</Link>
            <p>{line.color} / {line.size}</p>
            <Quantity value={line.quantity} change={(value) => update(key, value)} />
          </div>
          <div className="bag-line-end"><span>{money(product.price * line.quantity)}</span>
            <button type="button" className="icon-button" aria-label={'Remover ' + product.name + ', ' + line.size} onClick={() => remove(key)}><Trash2 size={16} /></button>
          </div>
        </li>;
      })}
    </ul>
    <div className="bag-bottom">
      <div><span>Subtotal demonstrativo</span><strong>{money(subtotal)}</strong></div>
      <Action to="/checkout" onClick={close}>CHECKOUT DEMONSTRATIVO</Action>
      <button className="text-button" type="button" onClick={close}>Continuar comprando</button>
    </div>
  </>;
}

export function Panels() {
  const { panel, setPanel } = useStore();
  const close = () => setPanel(null);
  return <>
    <Dialog open={panel === 'bag'} title="YOUR BAG." variant="dialog--bag" close={close}>
      <Bag close={close} />
    </Dialog>
    <Dialog open={panel === 'search'} title="SEARCH." close={close} initialFocus="#site-search">
      <SearchPanel close={close} />
    </Dialog>
    <Dialog open={panel === 'menu'} title="OFFLINE®" variant="dialog--menu" close={close}>
      <nav aria-label="Menu mobile" className="mobile-nav">
        {navigation.map(({ label, to }, index) => <NavLink end={to === '/'} onClick={close} to={to} key={to}>
          <span>0{index + 1}</span><strong>{label}</strong><ArrowUpRight aria-hidden="true" /></NavLink>)}
      </nav>
      <p className="mono mobile-status">SYSTEM STATUS: OFFLINE</p>
    </Dialog>
  </>;
}
