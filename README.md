# OFFLINE® — Disconnect to Exist.

Projeto de portfólio da Nyx Studio. A marca, as peças e os preços são fictícios. O símbolo ® integra a identidade gráfica conceitual.

A campanha **DROP 001 — NO SIGNAL** inclui oito peças, catálogo com filtros e busca, páginas de produto, favoritos, carrinho lateral, checkout demonstrativo, lookbook e manifesto. O navegador guarda somente as escolhas do carrinho e dos favoritos, além de uma marca de sessão para a introdução. A newsletter valida o formato localmente e descarta o endereço.

## Organização

- `src/data/products.ts` define as oito peças, valores em centavos, atributos e disponibilidade. `src/data/routes.ts` alimenta a navegação e o sitemap.
- `src/store.tsx` concentra carrinho e favoritos. Cada combinação de peça, cor e tamanho tem sua própria linha.
- `src/pages/` contém as rotas. `src/ui/` contém layout, diálogos, controles de catálogo e integração de movimento.
- `public/images/` contém os WebPs usados no site. Os créditos detalham a origem, os recortes e as referências da campanha.
- `tests/` contém a suíte Playwright. `RELATORIO-TESTES.md` registra a execução da entrega.
