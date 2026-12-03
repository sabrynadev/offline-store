import { expect, test } from '@playwright/test';

test.use({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
});

test('menu e ações do catálogo em toque com movimento normal', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.intro')).toHaveCount(0);
  expect(await page.locator('.campaign-track').evaluate((element) => getComputedStyle(element).animationName)).toBe('marquee');
  await page.getByRole('button', { name: 'Abrir menu' }).tap();
  await page.getByRole('navigation', { name: 'Menu mobile' }).getByRole('link', { name: /Shop/ }).tap();
  await expect(page).toHaveURL(/shop$/);
  const preview = page.getByRole('button', { name: 'Visualização rápida: NO SIGNAL TEE' });
  await expect(preview).toHaveCSS('opacity', '1');
  await preview.tap();
  const quick = page.getByRole('dialog', { name: 'NO SIGNAL TEE' });
  await expect(quick).toBeVisible();
  await quick.getByRole('link', { name: 'VER PRODUTO' }).tap();
  await page.getByRole('button', { name: 'Preto', exact: true }).tap();
  await page.getByRole('button', { name: 'P', exact: true }).tap();
  await page.getByRole('button', { name: 'ADICIONAR AO CARRINHO' }).tap();
  await page.getByRole('button', { name: 'Carrinho (1)' }).tap();
  await expect(page.getByRole('dialog', { name: 'YOUR BAG.' })).toContainText('Preto / P');
});

test('o botão de voltar ao topo tem nome acessível em 320 px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto('/shop');
  const button = page.getByRole('button', { name: 'Voltar ao topo' });
  await button.tap();
  await expect(page.getByRole('link', { name: 'OFFLINE® — Home' })).toBeFocused();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});
