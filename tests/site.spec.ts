import { expect, test, type Page } from '@playwright/test';

async function ready(page: Page, path = '/') {
  await page.goto(path);
  await expect(page.locator('main h1')).toBeVisible();
  await expect(page.locator('.intro')).toHaveCount(0);
}

test('navegação, busca do cabeçalho e recarga de rota interna', async ({ page }) => {
  await ready(page);
  const nav = page.getByRole('navigation', { name: 'Navegação principal' });
  for (const [link, title] of [['Drops', 'NO SIGNAL.'], ['Lookbook', /OFFLINE IN.*REAL LIFE/s], ['Manifesto', /WE ARE NOT.*A TREND/s], ['Shop', 'THE SHOP.'], ['Home', /DISCONNECT.*TO EXIST/s]] as const) {
    await nav.getByRole('link', { name: link }).click();
    await expect(page.locator('main h1')).toHaveText(title);
  }
  await page.getByRole('button', { name: 'Pesquisar produtos' }).click();
  const search = page.getByRole('dialog', { name: 'SEARCH.' });
  await expect(search.getByRole('searchbox')).toBeFocused();
  await search.getByRole('searchbox').fill('Blackout');
  await search.getByRole('link', { name: 'BLACKOUT HOODIE' }).click();
  await expect(page).toHaveURL(/produto\/blackout-hoodie$/);
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('BLACKOUT HOODIE.');
});

test('catálogo com busca, categoria, tamanho, cor, preço, ordenação e visualização rápida', async ({ page }) => {
  await ready(page, '/shop');
  const cards = page.locator('.product-card');
  await expect(cards).toHaveCount(8);
  await page.getByRole('button', { name: 'Camisetas' }).click();
  await expect(cards).toHaveCount(2);
  await page.getByRole('combobox', { name: 'Tamanho', exact: true }).selectOption('XGG');
  await expect(cards).toHaveCount(2);
  await page.getByRole('combobox', { name: 'Cor', exact: true }).selectOption('Off-white');
  await expect(cards).toHaveCount(1);
  await page.getByRole('combobox', { name: 'Faixa de preço' }).selectOption('25001-999999');
  await expect(page.getByText('Nenhuma peça corresponde')).toBeVisible();
  await page.getByRole('button', { name: 'Limpar filtros' }).click();
  await page.getByRole('combobox', { name: 'Ordenar por' }).selectOption('menor');
  await expect(cards.first().getByRole('heading')).toHaveText('OFFLINE CAP');
  await page.getByRole('combobox', { name: 'Ordenar por' }).selectOption('maior');
  await expect(cards.first().getByRole('heading')).toHaveText('NO RULES CARGO');
  await page.getByRole('combobox', { name: 'Ordenar por' }).selectOption('az');
  await expect(cards.first().getByRole('heading')).toHaveText('BLACKOUT HOODIE');
  await page.getByRole('searchbox', { name: 'Pesquisar por nome' }).fill('system');
  await expect(page.getByRole('status')).toContainText('1 resultado');
  await cards.first().hover();
  await page.getByRole('button', { name: 'Visualização rápida: SYSTEM ERROR HOODIE' }).click();
  await expect(page.getByRole('dialog')).toHaveText(/SYSTEM ERROR HOODIE/);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('atributos obrigatórios, zoom, tamanhos independentes, quantidade, persistência e checkout simulado', async ({ page }) => {
  await ready(page, '/produto/no-signal-tee');
  const add = page.getByRole('button', { name: 'ADICIONAR AO CARRINHO' });
  await add.click();
  await expect(page.getByText('Selecione uma cor e um tamanho.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Preto', exact: true })).toBeFocused();
  await page.getByRole('button', { name: 'Preto', exact: true }).click();
  await add.click();
  await expect(page.getByText('Selecione um tamanho.')).toBeVisible();
  await page.getByRole('button', { name: 'Detalhe da peça' }).click();
  await page.getByRole('button', { name: 'Ampliar imagem do produto' }).click();
  await expect(page.getByRole('dialog').locator('img')).toHaveAttribute('src', /detail/);
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Guia de medidas' }).click();
  await expect(page.getByRole('table')).toBeVisible();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'P', exact: true }).click();
  await add.click();
  await expect(page.getByText('Peça adicionada ao carrinho.')).toBeVisible();
  await page.getByRole('button', { name: 'M', exact: true }).click();
  await add.click();
  await page.getByRole('button', { name: 'Carrinho (2)', exact: true }).click();
  const drawer = page.getByRole('dialog', { name: 'YOUR BAG.' });
  await expect(drawer.locator('.bag-line')).toHaveCount(2);
  await drawer.getByRole('button', { name: 'Aumentar quantidade' }).first().click();
  await expect(drawer.getByText('3 ITENS / DROP 001')).toBeVisible();
  await page.reload();
  await page.getByRole('button', { name: 'Carrinho (3)', exact: true }).click();
  await drawer.getByRole('button', { name: 'Remover NO SIGNAL TEE, M' }).click();
  await expect(drawer.locator('.bag-line')).toHaveCount(1);
  await drawer.getByRole('button', { name: 'Diminuir quantidade' }).click();
  await expect(drawer.getByText('1 ITEM / DROP 001')).toBeVisible();
  await drawer.getByRole('link', { name: 'CHECKOUT DEMONSTRATIVO' }).click();
  await page.getByRole('button', { name: 'FINALIZAR SIMULAÇÃO' }).click();
  await expect(page.getByRole('heading', { name: 'SIMULAÇÃO CONCLUÍDA.' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Carrinho (0)' })).toBeVisible();
});

test('favoritos persistem e podem ser removidos', async ({ page }) => {
  await ready(page, '/shop');
  await page.getByRole('button', { name: 'Favoritar: NO SIGNAL TEE' }).click();
  await page.getByRole('link', { name: 'Favoritos', exact: true }).click();
  await expect(page.locator('.product-card')).toHaveCount(1);
  await page.reload();
  await page.getByRole('button', { name: 'Remover dos favoritos: NO SIGNAL TEE' }).click();
  await expect(page.getByText('Seu arquivo de favoritos está vazio.')).toBeVisible();
});

test('menu mobile, navegação por teclado, galeria e motion reduzido', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await ready(page);
  expect(await page.locator('.campaign-track').evaluate((element) => getComputedStyle(element).animationName)).toBe('none');
  const trigger = page.getByRole('button', { name: 'Abrir menu' });
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await trigger.click();
  await page.getByRole('navigation', { name: 'Menu mobile' }).getByRole('link', { name: /Lookbook/ }).click();
  await expect(page).toHaveURL(/lookbook$/);
  await page.getByRole('button', { name: 'Ampliar NO SIGNAL' }).click();
  await page.getByRole('button', { name: 'Próxima foto' }).click();
  await expect(page.getByRole('dialog')).toHaveAccessibleName('UNFILTERED');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Ampliar NO SIGNAL' })).toBeFocused();
});

test('sessão de introdução e newsletter com validação local', async ({ page }) => {
  await ready(page);
  await expect.poll(() => page.evaluate(() => sessionStorage.getItem('offline:intro'))).toBe('seen');
  await page.reload();
  await expect(page.locator('.intro')).toHaveCount(0);
  const email = page.getByRole('textbox', { name: 'Seu e-mail' });
  await email.fill('incorreto');
  await page.getByRole('button', { name: 'JOIN THE MOVEMENT' }).click();
  expect(await email.evaluate((element: HTMLInputElement) => element.validity.valid)).toBe(false);
  await email.fill('teste@example.com');
  await page.getByRole('button', { name: 'JOIN THE MOVEMENT' }).click();
  await expect(page.getByRole('status')).toContainText('O endereço foi descartado.');
  await expect(email).toHaveValue('');
  expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toContain('teste@example.com');
});

for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
  test('layout sem overflow e imagens válidas em ' + width + ' px', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
    await page.setViewportSize({ width, height: 900 });
    for (const path of ['/', '/shop', '/drops', '/lookbook', '/manifesto', '/produto/lost-connection-bag', '/checkout', '/favoritos']) {
      await ready(page, path);
      const layout = await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all([...document.images].map((image) => { image.loading = 'eager'; return image.decode().catch(() => null); }));
        return { overflow: document.documentElement.scrollWidth > innerWidth, broken: [...document.images].filter((image) => !image.naturalWidth).map((image) => image.currentSrc) };
      });
      expect(layout, path).toEqual({ overflow: false, broken: [] });
    }
    expect(errors).toEqual([]);
  });
}
