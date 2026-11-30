import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

async function revealWholePage(page: Page) {
  await page.evaluate(async () => {
    document.querySelectorAll('.reveal').forEach((element) => element.classList.add('is-visible'));
    const height = document.documentElement.scrollHeight;
    for (let y = 0; y < height; y += 700) {
      window.scrollTo(0, y);
      await new Promise((resolve) => window.setTimeout(resolve, 25));
    }
    window.scrollTo(0, 0);
    (document.activeElement as HTMLElement | null)?.blur();
  });
  // Aguarda o término das transições de reveal (700ms) e o carregamento das capturas.
  await page.waitForTimeout(900);
}

async function gotoPage(page: Page) {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-gateway-ready', 'true');
}

test('desktop keeps the main routes visible and captures a reference', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await gotoPage(page);

  await expect(page).toHaveTitle('Eduardo Paranhos — Desenvolvedor de Software | TOTVS Protheus, ADVPL e SQL Server');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.locator('#hero-title')).toBeVisible();
  await expect(page.locator('#engineering')).toBeVisible();
  await expect(page.locator('#results')).toBeVisible();
  await expect(page.locator('#work')).toBeVisible();
  await expect(page.locator('#connect')).toBeVisible();
  await revealWholePage(page);
  await page.locator('html').evaluate((element) => element.setAttribute('data-reference-capture', 'true'));

  await page.screenshot({ path: 'docs/screenshots/desktop-1440.png', fullPage: true });
});

test('mobile remains navigable and captures a reference', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await gotoPage(page);

  await expect(page.locator('#hero-title')).toBeVisible();
  await expect(page.locator('[data-nav-toggle]')).toBeVisible();
  await expect(page.locator('body')).toHaveCSS('overflow-x', 'hidden');
  await revealWholePage(page);
  await page.locator('html').evaluate((element) => element.setAttribute('data-reference-capture', 'true'));

  await page.screenshot({ path: 'docs/screenshots/mobile-390.png', fullPage: true });
});

test('command palette supports shortcut, filtering and escape focus return', async ({ page }) => {
  await gotoPage(page);
  const trigger = page.locator('[data-command-open]').first();
  const dialog = page.locator('#command-palette');

  await trigger.focus();
  await page.keyboard.press('Control+KeyK');
  await expect(dialog).toBeVisible();
  await expect(page.locator('[data-command-search]')).toBeFocused();

  await page.locator('[data-command-search]').fill('linkedin');
  await expect(page.locator('[data-command-item]:visible')).toHaveCount(1);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('specialties are visible without interaction and can be scanned', async ({ page }) => {
  await gotoPage(page);

  const cards = page.locator('.specialty-card');
  await expect(cards).toHaveCount(6);
  await expect(cards.first()).toBeVisible();
  await expect(cards.first()).toContainText('ADVPL / TL++');
  await expect(cards.nth(1)).toContainText('módulos operacionais');
});

test('reduced motion exposes stable content without animation dependency', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await gotoPage(page);

  const firstReveal = page.locator('.reveal').first();
  await expect(firstReveal).toBeVisible();
  await expect(firstReveal).toHaveCSS('opacity', '1');
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
});

test('responsive layout stays inside the viewport matrix', async ({ page }) => {
  for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await gotoPage(page);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(0);
    await expect(page.locator('#hero-title')).toBeVisible();
  }
});

test('projects carousel exposes counter, dots and arrow navigation', async ({ page }) => {
  await gotoPage(page);
  const current = page.locator('[data-work-current]');
  await expect(current).toHaveText('01');

  await page.locator('[data-work-next]').click();
  await expect(current).toHaveText('02', { timeout: 5000 });

  const secondDot = page.locator('[data-work-dot]').nth(1);
  await expect(secondDot).toHaveAttribute('aria-current', 'true');

  await page.locator('[data-work-prev]').click();
  await expect(current).toHaveText('01', { timeout: 5000 });
});

test('tech stack is grouped by domain with levels visible', async ({ page }) => {
  await gotoPage(page);
  await revealWholePage(page);

  const groups = page.locator('.stack-group');
  await expect(groups).toHaveCount(3);
  await expect(groups.first()).toContainText('Atuação profissional');
  await expect(groups.first()).toContainText('ADVPL / TL++');
  await expect(groups.first()).toContainText('Avançado');
  await expect(groups.nth(1)).toContainText('Engenharia & interfaces');
  await expect(groups.nth(2)).toContainText('Projetos & pesquisa');
});

test('language switch navigates to the localized page', async ({ page }) => {
  await gotoPage(page);
  await page.locator('[data-lang-option][data-lang-target="en"]').click();
  await page.waitForURL('**/en/', { timeout: 10_000 });
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page).toHaveTitle(/Software Developer/);
  await expect(page.locator('#hero-title')).toBeVisible();
});

test('page has no automated accessibility violations', async ({ page }) => {
  await gotoPage(page);
  await revealWholePage(page);
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test('localized pages have no automated accessibility violations', async ({ page }) => {
  for (const path of ['/en/', '/es/']) {
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('data-gateway-ready', 'true');
    await revealWholePage(page);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations, path).toEqual([]);
  }
});

test('project carousel shows one slide per view, supports keyboard and the inner site gallery', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await gotoPage(page);
  await page.evaluate(() => window.scrollTo(0, document.querySelector('#work')!.offsetTop - 80));

  const slides = page.locator('[data-work-slide]');
  await expect(slides).toHaveCount(7);
  const dimensions = await page.evaluate(() => ({
    viewport: document.querySelector<HTMLElement>('[data-work-viewport]')!.clientWidth,
    slide: document.querySelector<HTMLElement>('[data-work-slide]')!.getBoundingClientRect().width,
  }));
  expect(Math.abs(dimensions.viewport - dimensions.slide)).toBeLessThanOrEqual(2);

  const viewport = page.locator('[data-work-viewport]');
  await viewport.focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('[data-work-current]')).toHaveText('02');
  await page.waitForTimeout(800);

  await page.locator('[data-work-dot]').nth(2).click();
  await expect(page.locator('[data-work-current]')).toHaveText('03');
  await page.waitForTimeout(700);
  const elpTab = page.locator('#work-gallery-tab-elp-tecnologia');
  await expect(elpTab).toHaveAttribute('aria-selected', 'false');
  await elpTab.click();
  await expect(elpTab).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#work-gallery-elp-tecnologia')).toBeVisible();

  // NOVA HUB exposes its four modules in the same inner gallery.
  await page.locator('[data-work-dot]').nth(0).click();
  await expect(page.locator('[data-work-current]')).toHaveText('01');
  const hubTabs = page.locator('.work-slide.is-active [data-work-gallery-tab]');
  await expect(hubTabs).toHaveCount(4);
  await page.locator('#work-gallery-tab-arcadia').click();
  await expect(page.locator('#work-gallery-arcadia')).toBeVisible();

  await page.locator('[data-work-dot]').nth(2).click();
  await expect(page.locator('[data-work-current]')).toHaveText('03');
  const zoom = page.locator('.work-slide.is-active .work-gallery__slide:not([hidden]) [data-work-zoom]').first();
  await expect(zoom).toBeVisible();
  await zoom.click();
  const lightbox = page.locator('[data-work-lightbox]');
  await expect(lightbox).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(lightbox).toBeHidden();
  await expect(zoom).toBeFocused();
});

test('project carousel keeps one slide per view on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await gotoPage(page);
  await page.evaluate(() => window.scrollTo(0, document.querySelector('#work')!.offsetTop - 70));
  const dimensions = await page.evaluate(() => ({
    viewport: document.querySelector<HTMLElement>('[data-work-viewport]')!.clientWidth,
    slide: document.querySelector<HTMLElement>('[data-work-slide]')!.getBoundingClientRect().width,
    body: document.documentElement.scrollWidth,
    width: window.innerWidth,
  }));
  expect(Math.abs(dimensions.viewport - dimensions.slide)).toBeLessThanOrEqual(2);
  expect(dimensions.body).toBeLessThanOrEqual(dimensions.width);
});

test('mobile navigation is visible, keyboard-safe and closes on Escape', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await gotoPage(page);

  const toggle = page.locator('[data-nav-toggle]');
  const nav = page.locator('[data-nav]');
  await expect(toggle).toBeVisible();
  await expect(nav).toBeHidden();
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(nav).toBeVisible();
  await expect(nav.locator('a')).toHaveCount(5);
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(nav).toBeHidden();
});

test('case study route exposes project evidence, canonical and hreflang', async ({ page }) => {
  await page.goto('/projetos/nova-hub/');
  await expect(page.locator('html')).toHaveAttribute('data-gateway-ready', 'true');
  await expect(page.locator('h1')).toContainText('NOVA HUB WEB');
  await expect(page.locator('.case-section')).toHaveCount(10);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/projetos\/nova-hub\/$/);
  await expect(page.locator('link[hreflang="en"]')).toHaveAttribute('href', /\/en\/projects\/nova-hub\/$/);
  await expect(page.locator('link[hreflang="es"]')).toHaveAttribute('href', /\/es\/proyectos\/nova-hub\/$/);
});

test('language switch keeps the case study context', async ({ page }) => {
  await page.goto('/projetos/nova-hub/');
  await expect(page.locator('html')).toHaveAttribute('data-gateway-ready', 'true');
  await page.locator('[data-lang-option][data-lang-target="en"]').click();
  await page.waitForURL('**/en/projects/nova-hub/', { timeout: 10_000 });
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('h1')).toContainText('NOVA HUB WEB');
});

test('case study page has no automated accessibility violations', async ({ page }) => {
  await page.goto('/projetos/nova-hub/');
  await expect(page.locator('html')).toHaveAttribute('data-gateway-ready', 'true');
  await revealWholePage(page);
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test('CV download resolves to the language-specific ATS PDF', async ({ page }) => {
  await gotoPage(page);
  const ptLink = page.locator('.hero__actions a[download]').first();
  await expect(ptLink).toHaveAttribute('href', '/cv/Eduardo-Paranhos-Desenvolvedor-Software-CV-PT.pdf');
  expect(await ptLink.getAttribute('download')).not.toBeNull();
  const ptResponse = await page.request.get(new URL('/cv/Eduardo-Paranhos-Desenvolvedor-Software-CV-PT.pdf', page.url()).href);
  expect(ptResponse.status()).toBe(200);
  expect(ptResponse.headers()['content-type']).toContain('application/pdf');

  await page.goto('/en/');
  await expect(page.locator('html')).toHaveAttribute('data-gateway-ready', 'true');
  const enLink = page.locator('.hero__actions a[download]').first();
  await expect(enLink).toHaveAttribute('href', '/cv/Eduardo-Paranhos-Software-Developer-CV-EN.pdf');
  const enResponse = await page.request.get(new URL('/cv/Eduardo-Paranhos-Software-Developer-CV-EN.pdf', page.url()).href);
  expect(enResponse.status()).toBe(200);
  expect(enResponse.headers()['content-type']).toContain('application/pdf');
});
