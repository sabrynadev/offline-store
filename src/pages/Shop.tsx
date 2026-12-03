import { Search, SlidersHorizontal } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { categories, colors, normalize, products, sizes, type Color, type Size } from '../data/products';
import { Tag } from '../ui/Brand';
import { usePageMotion } from '../ui/Motion';
import { ProductGrid } from '../ui/ProductUI';

const ranges = [
  { value: '0-15000', title: 'Até R$ 150', min: 0, max: 15000 },
  { value: '15001-25000', title: 'De R$ 150 a R$ 250', min: 15001, max: 25000 },
  { value: '25001-999999', title: 'Acima de R$ 250', min: 25001, max: Infinity },
];

export default function Shop() {
  const root = usePageMotion();
  const [params, setParams] = useSearchParams();
  const category = params.get('categoria') ?? '';
  const query = params.get('q') ?? '';
  const size = params.get('tamanho') as Size | null;
  const color = params.get('cor') as Color | null;
  const range = ranges.find(({ value }) => value === params.get('preco'));
  const sort = params.get('ordem') ?? '';
  const items = products.filter((product) =>
    (!category || product.category === category) && (!size || product.sizes.includes(size))
    && (!color || product.colors.includes(color)) && (!range || (product.price >= range.min && product.price <= range.max))
    && normalize(product.name).includes(normalize(query)),
  );
  if (sort === 'menor') items.sort((a, b) => a.price - b.price);
  if (sort === 'maior') items.sort((a, b) => b.price - a.price);
  if (sort === 'az') items.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));

  function filter(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true, preventScrollReset: true });
  }

  return <article className="shop light" ref={root}>
    <section className="page-cover padded"><Tag>OFFLINE® / DROP 001</Tag>
      <h1 data-mask>THE SHOP<span>.</span></h1><p data-enter>Wear what you stand for.</p>
    </section>
    <section className="catalog padded" aria-label="Catálogo de produtos">
      <div className="category-row"><SlidersHorizontal size={19} aria-hidden="true" />
        {['', ...categories].map((name) => <button type="button" key={name} aria-pressed={name === category} onClick={() => filter('categoria', name)}>{name || 'Todos'}</button>)}
      </div>
      <div className="filter-grid">
        <label className="filter-query"><span>Pesquisar por nome</span><div><Search size={15} aria-hidden="true" /><input type="search" placeholder="Nome da peça" value={query} onChange={(event) => filter('q', event.target.value)} /></div></label>
        <label>Tamanho<select value={size ?? ''} onChange={(event) => filter('tamanho', event.target.value)}><option value="">Todos</option>
          {[...sizes, 'Único'].map((value) => <option key={value}>{value}</option>)}</select></label>
        <label>Cor<select value={color ?? ''} onChange={(event) => filter('cor', event.target.value)}><option value="">Todas</option>
          {Object.keys(colors).map((value) => <option key={value}>{value}</option>)}</select></label>
        <label>Faixa de preço<select value={range?.value ?? ''} onChange={(event) => filter('preco', event.target.value)}><option value="">Todas</option>
          {ranges.map(({ value, title }) => <option value={value} key={value}>{title}</option>)}</select></label>
        <label>Ordenar por<select value={sort} onChange={(event) => filter('ordem', event.target.value)}>
          <option value="">Destaques</option><option value="menor">Menor preço</option><option value="maior">Maior preço</option><option value="az">Nome A–Z</option>
        </select></label>
      </div>
      <div className="results-row"><p role="status">{items.length} {items.length === 1 ? 'resultado' : 'resultados'} <span> / Preços fictícios</span></p>
        <button className="text-button" type="button" disabled={!params.size} onClick={() => setParams({}, { replace: true })}>Limpar filtros</button>
      </div>
      {items.length ? <ProductGrid items={items} /> : <div className="empty-state"><h2>NO SIGNAL.</h2><p>Nenhuma peça corresponde aos filtros selecionados.</p>
        <button className="action action--dark" type="button" onClick={() => setParams({}, { replace: true })}>VER TODAS AS PEÇAS</button></div>}
    </section>
  </article>;
}
