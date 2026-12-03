import { useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowUpRight, Check, ZoomIn } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { colors, findProduct, money, products, sizes, type Color, type Size } from '../data/products';
import { useStore } from '../store';
import { Action, Tag } from '../ui/Brand';
import Dialog from '../ui/Dialog';
import { usePageMotion } from '../ui/Motion';
import { FavoriteButton, ProductGrid, Quantity } from '../ui/ProductUI';

export default function ProductPage() {
  const { slug } = useParams();
  const product = findProduct(slug);
  const root = usePageMotion();
  const [selection, setSelection] = useState(0);
  const [color, setColor] = useState<Color>();
  const [size, setSize] = useState<Size>();
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');
  const [added, setAdded] = useState(false);
  const [modal, setModal] = useState<'zoom' | 'size'>();
  const form = useRef<HTMLFormElement>(null);
  const { add, setPanel } = useStore();

  if (!product) return <section className="page-cover padded"><Tag>ERROR 404 / PRODUTO</Tag><h1>NO SIGNAL<span>.</span></h1><p>Essa peça saiu de alcance.</p><Action to="/shop">ABRIR CATÁLOGO</Action></section>;

  const item = product;
  const images = [item.image, item.detail];
  const related = products.filter((other) => other.slug !== item.slug)
    .sort((a, b) => Number(b.category === item.category) - Number(a.category === item.category)).slice(0, 4);

  function reset() { setMessage(''); setAdded(false); }
  function submit(event: FormEvent) {
    event.preventDefault();
    if (!color || !size) {
      setMessage(!color && !size ? 'Selecione uma cor e um tamanho.' : !color ? 'Selecione uma cor.' : 'Selecione um tamanho.');
      form.current?.querySelector<HTMLButtonElement>(!color ? '[data-color]' : '[data-size]')?.focus();
      return;
    }
    add(item, color, size, quantity);
    setMessage('Peça adicionada ao carrinho.');
    setAdded(true);
  }

  return <article className="product-page padded light" ref={root}>
    <Link className="inline-action back-link" to="/shop"><ArrowLeft size={15} /> CATÁLOGO / {item.category}</Link>
    <div className="product-layout">
      <section className="product-gallery" aria-label="Galeria do produto">
        <button type="button" className="product-main-image" data-cursor="VIEW" aria-label="Ampliar imagem do produto" onClick={() => setModal('zoom')}>
          <img src={images[selection]} alt={item.name + (selection === 0 ? ' — vista de catálogo' : ' — detalhe do tecido e acabamento')} width="512" height="512" />
          <span><ZoomIn size={21} /></span>
        </button>
        <div className="thumbs">{images.map((img, i) => <button type="button" key={img} aria-label={i === 0 ? 'Vista de catálogo' : 'Detalhe da peça'} aria-pressed={selection === i} onClick={() => setSelection(i)}>
          <img src={img} alt="" width="80" height="80" /></button>)}</div>
      </section>
      <section className="product-info">
        <Tag>{item.id} / DROP_001</Tag><h1 data-mask>{item.name}<span>.</span></h1>
        <p className="product-price">{money(item.price)} <span>Preço demonstrativo</span></p>
        <p>{item.description}</p><p className="availability mono"><i /> {item.availability}</p>
        <form className="product-options" onSubmit={submit} ref={form}>
          <fieldset><legend>Cor</legend><div className="size-row">{item.colors.map((value) => <button className="swatch" type="button" key={value} data-color="" onClick={() => { setColor(value); reset(); }} aria-pressed={color === value}>
            <span style={{ backgroundColor: colors[value] }} />{value}</button>)}</div></fieldset>
          <fieldset><legend>Tamanho</legend>
            <div className="size-row">{item.sizes.map((value) => <button type="button" key={value} data-size="" className="size-button" aria-pressed={value === size} onClick={() => { setSize(value); reset(); }}>{value}</button>)}</div>
            <button className="text-button" type="button" onClick={() => setModal('size')}>Guia de medidas</button>
          </fieldset>
          <Quantity value={quantity} change={(next) => { setQuantity(next); reset(); }} />
          <div className="product-buy">
            <button className="action action--primary" type="submit">{added ? 'ADICIONADO' : 'ADICIONAR AO CARRINHO'} {added ? <Check size={19} /> : <ArrowUpRight size={19} />}</button>
            <FavoriteButton product={item} />
          </div>
          <div className="product-feedback"><p role="status">{message}</p>
            {added && <button type="button" className="text-button" onClick={() => setPanel('bag')}>Ver carrinho</button>}</div>
        </form>
        <details className="composition"><summary>Composição conceitual</summary><p>{item.composition}</p></details>
      </section>
    </div>
    <section className="related"><div className="section-title"><h2>MAIS DO DROP<span>.</span></h2></div><ProductGrid items={related} /></section>
    <Dialog open={modal === 'zoom'} title={item.name} variant="dialog--gallery" close={() => setModal(undefined)}>
      <img className="expanded-image" src={images[selection]} alt={item.name + ' ampliado'} width="512" height="512" />
    </Dialog>
    <Dialog open={modal === 'size'} title="GUIA DE MEDIDAS." close={() => setModal(undefined)}>
      <div className="size-guide"><p>Medidas ilustrativas da coleção, em centímetros.</p>
        {item.category === 'Acessórios' ? <p>Tamanho único. {item.slug === 'offline-cap' ? 'Circunferência ajustável entre 54 e 62 cm.' : 'Alça ajustável entre 68 e 125 cm.'}</p>
          : <table><caption>Guia conceitual</caption><thead><tr><th>Tamanho</th><th>{item.category === 'Calças' ? 'Cintura' : 'Largura'}</th><th>Comprimento</th></tr></thead>
            <tbody>{sizes.map((value, i) => <tr key={value}><th scope="row">{value}</th><td>{item.category === 'Calças' ? 72 + i * 6 : 55 + i * 4}</td><td>{item.category === 'Calças' ? 98 + i * 2 : 68 + i * 3}</td></tr>)}</tbody></table>}
      </div>
    </Dialog>
  </article>;
}
