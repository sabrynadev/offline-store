import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart, Minus, Plus } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { money, type Product } from '../data/products';
import { useStore } from '../store';
import { Action } from './Brand';
import Dialog from './Dialog';

export function FavoriteButton({ product }: { product: Product }) {
  const { favorites, toggleFavorite } = useStore();
  const reduced = useReducedMotion();
  const active = favorites.includes(product.slug);
  return <motion.button className={'icon-button favorite-button ' + (active ? 'is-favorite' : '')}
    type="button" aria-label={(active ? 'Remover dos favoritos: ' : 'Favoritar: ') + product.name} aria-pressed={active}
    whileTap={reduced ? undefined : { scale: 0.86 }} onClick={() => toggleFavorite(product.slug)}>
    <Heart size={19} fill={active ? 'currentColor' : 'none'} />
  </motion.button>;
}
export function Quantity({ value, change }: { value: number; change: (next: number) => void }) {
  return <div className="quantity" aria-label="Quantidade" role="group">
    <button type="button" aria-label="Diminuir quantidade" disabled={value <= 1} onClick={() => change(value - 1)}><Minus size={16} /></button>
    <output aria-live="polite">{value}</output>
    <button type="button" aria-label="Aumentar quantidade" disabled={value >= 99} onClick={() => change(value + 1)}><Plus size={16} /></button>
  </div>;
}
export function ProductCard({ product, preview }: { product: Product; preview: () => void }) {
  return <article className="product-card">
    <div className="card-visual">
      <Link to={'/produto/' + product.slug} className="card-image" data-cursor="VIEW" aria-label={'Ver ' + product.name}>
        <img src={product.image} alt={product.name + ' — vista de catálogo'} loading="lazy" width="512" height="512" />
        <img className="card-detail" src={product.detail} alt="" loading="lazy" width="320" height="320" />
      </Link>
      <span className="card-code mono">{product.id}</span>
      <div className="card-actions"><FavoriteButton product={product} /><button type="button" className="icon-button quick-button" aria-label={'Visualização rápida: ' + product.name} onClick={preview}><Eye size={19} /></button></div>
    </div>
    <div className="card-caption"><span className="mono">{product.category}</span>
      <div><h3><Link to={'/produto/' + product.slug}>{product.name}</Link></h3><span>{money(product.price)}</span></div>
    </div>
  </article>;
}
export function ProductGrid({ items }: { items: Product[] }) {
  const [quick, setQuick] = useState<Product>();
  return <>
    <div className="product-grid">{items.map((product) => <ProductCard key={product.slug} product={product} preview={() => setQuick(product)} />)}</div>
    <Dialog open={!!quick} title={quick?.name ?? 'Produto'} close={() => setQuick(undefined)}>
      {quick && <div className="quick-view">
        <img src={quick.image} alt={quick.name} width="512" height="512" />
        <p>{quick.description}</p><p>{money(quick.price)} · preço demonstrativo</p>
        <Action to={'/produto/' + quick.slug} onClick={() => setQuick(undefined)}>VER PRODUTO</Action>
      </div>}
    </Dialog>
  </>;
}
