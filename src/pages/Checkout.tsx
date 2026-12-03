import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { findProduct, money } from '../data/products';
import { lineKey, useStore } from '../store';
import { Action, Tag } from '../ui/Brand';
import { usePageMotion } from '../ui/Motion';

const notice = 'Este é um e-commerce conceitual desenvolvido para demonstração de portfólio. Nenhuma compra ou cobrança real será realizada.';

export default function Checkout() {
  const root = usePageMotion();
  const { bag, count, subtotal, clear } = useStore();
  const [done, setDone] = useState(false);
  function simulate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!count) return;
    setDone(true);
    clear();
  }
  return <article ref={root} className="checkout light">
    <header className="page-cover padded"><Tag>OFFLINE® / SIMULAÇÃO</Tag><h1 data-mask>CHECKOUT<span>.</span></h1><p>{notice}</p></header>
    <section className="padded checkout-content">
      {done ? <div className="empty-state" role="status"><Check aria-hidden="true" size={28} /><h2>SIMULAÇÃO CONCLUÍDA.</h2>
        <p>A demonstração foi concluída e o carrinho foi esvaziado.</p><Action to="/shop" kind="dark">VOLTAR AO CATÁLOGO</Action></div>
        : !bag.length ? <div className="empty-state"><h2>YOUR BAG IS OFFLINE.</h2><p>Adicione uma peça para testar o checkout.</p><Action to="/shop" kind="dark">EXPLORE THE DROP</Action></div>
        : <div className="checkout-grid">
          <form onSubmit={simulate}><h2>FINALIZAR SIMULAÇÃO</h2>
            <label htmlFor="mode">Cenário de entrega — opcional</label>
            <select id="mode"><option>Sem preferência</option><option>Entrega simulada</option><option>Retirada simulada</option></select>
            <button className="action action--primary" type="submit">FINALIZAR SIMULAÇÃO <ArrowUpRight size={19} /></button>
          </form>
          <div className="checkout-summary"><h2>RESUMO</h2><ul>{bag.map((line) => {
            const item = findProduct(line.slug)!;
            return <li key={lineKey(line)}><img src={item.image} alt="" width="62" height="62" />
              <div><strong>{item.name}</strong><p>{line.color} / {line.size} · {line.quantity} un.</p></div>
              <strong>{money(line.quantity * item.price)}</strong></li>;
          })}</ul><div className="checkout-subtotal"><span>Subtotal demonstrativo</span><strong>{money(subtotal)}</strong></div></div>
        </div>}
    </section>
  </article>;
}
