# Relatório de testes — OFFLINE®

03 de dezembro de 2026. Verificação da prévia de produção do Vite em Windows, com Node.js 24 e Chrome controlado pelo Playwright.

## Compilação e metadados

- `npm run build` concluiu a checagem TypeScript e a compilação de produção.
- A compilação usou um endereço de teste para confirmar o sitemap com 13 URLs, a referência ao sitemap em `robots.txt` e a imagem absoluta de Open Graph.
- A abertura e a atualização de rotas internas foram verificadas na prévia local. O projeto inclui a configuração de fallback da Vercel.

## Fluxos Playwright

Resultado da suíte funcional e responsiva: 15 testes aprovados.

| Verificação | Cobertura |
| --- | --- |
| Navegação e busca | Home, Shop, Drops, Lookbook e Manifesto. Pesquisa no cabeçalho e abertura direta de produto após atualizar a página. |
| Catálogo | Oito peças, busca por nome, filtros de categoria, tamanho, cor e preço, três ordens alternativas, limpeza, estado vazio e visualização rápida. |
| Produto e carrinho | Atributos obrigatórios, miniaturas, zoom, guia de medidas, variações por tamanho, contador, alteração de quantidade, remoção e persistência após atualização. |
| Favoritos e checkout | Inclusão e remoção de favoritos com persistência. Checkout demonstrativo e confirmação da simulação. |
| Interação e acessibilidade básica | Menu touch, ações visíveis no mobile, Escape, restauração de foco, nome acessível do botão de voltar ao topo, modo de movimento reduzido e galeria ampliada. |
| Introdução e newsletter | Introdução na primeira visita da sessão. Validação de e-mail no navegador e descarte do endereço após a simulação. |
| Responsividade e imagens | Oito rotas verificadas em 320, 375, 390, 768, 1024, 1440 e 1920 px. Sem overflow horizontal, falhas de imagem ou erros JavaScript no console nessas verificações. |

## Prévia visual

Os PNGs capturam a home inteira em 1440 px e 390 px de largura. As duas versões foram inspecionadas visualmente.

## Limites da verificação

A execução automatizada foi em Chromium, incluindo emulação de toque. Safari, Firefox, dispositivos físicos, leitores de tela e uma publicação na Vercel ficaram fora desta rodada.
