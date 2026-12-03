import { products } from '../data/products';
import { useStore } from '../store';
import { Action, Tag } from '../ui/Brand';
import { usePageMotion } from '../ui/Motion';
import { ProductGrid } from '../ui/ProductUI';

export default function Favorites() {
  const { favorites } = useStore();
  const root = usePageMotion();
  const items = products.filter((product) => favorites.includes(product.slug));
  return <article className="light" ref={root}>
    <header className="page-cover padded"><Tag>OFFLINE® / FAVORITOS</Tag><h1 data-mask>FAVORITES<span>.</span></h1><p>Peças salvas neste navegador.</p></header>
    <section className="catalog padded" aria-label="Lista de favoritos">
      {items.length ? <ProductGrid items={items} /> : <div className="empty-state"><h2>NO SIGNAL.</h2><p>Seu arquivo de favoritos está vazio.</p><Action to="/shop" kind="dark">EXPLORE THE DROP</Action></div>}
    </section>
  </article>;
}
