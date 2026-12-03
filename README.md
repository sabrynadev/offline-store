# OFFLINE® — Disconnect to Exist.

Projeto de portfólio da Nyx Studio. A marca, as peças e os preços são fictícios. O símbolo ® integra a identidade gráfica conceitual.

A campanha **DROP 001 — NO SIGNAL** inclui oito peças, catálogo com filtros e busca, páginas de produto, favoritos, carrinho lateral, checkout demonstrativo, lookbook e manifesto. O navegador guarda somente as escolhas do carrinho e dos favoritos, além de uma marca de sessão para a introdução. A newsletter valida o formato localmente e descarta o endereço.

## Publicar pelo navegador

1. Extraia `OFFLINE.zip`. No GitHub, crie um repositório e use **Add file → Upload files**. Envie o conteúdo extraído preservando `src/`, `public/` e as outras pastas. O `package.json` deve ficar na raiz do repositório.
2. Na Vercel, selecione **Add New → Project**, importe esse repositório e confirme **Vite** em Framework Preset.
3. Confira a raiz do projeto. O `vercel.json` define `npm run build`, a pasta `dist` e o fallback para rotas internas.
4. Se desejar definir um domínio canônico específico, configure `OFFLINE_SITE_URL` com a URL absoluta de produção, por exemplo `https://sua-offline.vercel.app`. Com as variáveis de sistema expostas, o build usa `VERCEL_PROJECT_PRODUCTION_URL` automaticamente. O endereço do site é usado no sitemap, no robots.txt e no Open Graph.
5. Clique em **Deploy**. No endereço atribuído, abra `/shop` e `/produto/no-signal-tee` diretamente e atualize a página para verificar o fallback do host.

O GitHub e a Vercel cuidam do envio e da compilação nesse fluxo. [Documentação da Vercel para Vite](https://vercel.com/docs/frameworks/frontend/vite)

## Desenvolvimento local

Use Node.js 22.12 ou superior (recomendado Node.js 22 LTS ou 24 LTS).

```bash
npm ci
npm run dev
```

O Vite informa a URL local. Para reproduzir o build e as verificações:

```bash
npm run build
npx playwright install chromium
npm test
```

A suíte inicia a prévia de produção usando a porta 4173. Para validar o sitemap localmente, defina `OFFLINE_SITE_URL` antes do build. No PowerShell, use `$env:OFFLINE_SITE_URL = 'https://offline.example'`. É possível apontar a suíte para um Chromium existente com `OFFLINE_CHROMIUM`.

## Organização

- `src/data/products.ts` define as oito peças, valores em centavos, atributos e disponibilidade. `src/data/routes.ts` alimenta a navegação e o sitemap.
- `src/store.tsx` concentra carrinho e favoritos. Cada combinação de peça, cor e tamanho tem sua própria linha.
- `src/pages/` contém as rotas. `src/ui/` contém layout, diálogos, controles de catálogo e integração de movimento.
- `public/images/` contém os WebPs usados no site. Os créditos detalham a origem, os recortes e as referências da campanha.
- `tests/` contém a suíte Playwright. `RELATORIO-TESTES.md` registra a execução da entrega.
