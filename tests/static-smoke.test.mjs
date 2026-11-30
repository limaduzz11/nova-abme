import assert from 'node:assert/strict';
import { access, readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');

async function exists(path) {
  await access(path);
  return true;
}

const indexHtml = await readFile(join(dist, 'index.html'), 'utf8');
const enHtml = await readFile(join(dist, 'en', 'index.html'), 'utf8');
const esHtml = await readFile(join(dist, 'es', 'index.html'), 'utf8');
const notFoundHtml = await readFile(join(dist, '404.html'), 'utf8');
const headers = await readFile(join(dist, '_headers'), 'utf8');
const robots = await readFile(join(dist, 'robots.txt'), 'utf8');

test('static routes and metadata exist', async () => {
  assert.ok(await exists(join(dist, 'index.html')));
  assert.ok(await exists(join(dist, '404.html')));
  assert.match(indexHtml, /<html lang="pt-BR"/);
  assert.match(indexHtml, /<title>[^<]*Eduardo Paranhos[^<]*TOTVS Protheus[^<]*<\/title>/);
  assert.match(indexHtml, /property="og:locale" content="pt_BR"/);
  assert.match(indexHtml, /application\/ld\+json/);
  assert.match(indexHtml, /ProfilePage/);
  assert.match(indexHtml, /TOTVS Protheus/);
  assert.match(indexHtml, /rel="canonical"/);
  assert.match(indexHtml, /property="og:image"[^>]+og-image\.png/);
  assert.match(indexHtml, /href="[^"]*CV-PT\.pdf"/);
  assert.match(indexHtml, /href="https:\/\/wa\.me\/[^"]+"/);
  assert.match(notFoundHtml, /CAMINHO_<em>NÃO ENCONTRADO\.<\/em>/);
});

test('localized pages exist with hreflang and canonical', () => {
  assert.match(enHtml, /<html lang="en"/);
  assert.match(esHtml, /<html lang="es"/);
  assert.match(enHtml, /<title>[^<]*Software Developer[^<]*<\/title>/);
  assert.match(esHtml, /<title>[^<]*Desarrollador de Software[^<]*<\/title>/);
  // canonical e hreflang completos na página PT
  assert.match(indexHtml, /rel="canonical" href="https:\/\/portfolioeduardo\.elptecnologia\.com\.br\/"/);
  assert.match(indexHtml, /hreflang="pt-BR" href="https:\/\/portfolioeduardo\.elptecnologia\.com\.br\/"/);
  assert.match(indexHtml, /hreflang="en" href="https:\/\/portfolioeduardo\.elptecnologia\.com\.br\/en\/"/);
  assert.match(indexHtml, /hreflang="es" href="https:\/\/portfolioeduardo\.elptecnologia\.com\.br\/es\/"/);
  assert.match(indexHtml, /hreflang="x-default"/);
  // canonical próprio das páginas traduzidas
  assert.match(enHtml, /rel="canonical" href="https:\/\/portfolioeduardo\.elptecnologia\.com\.br\/en\/"/);
  assert.match(esHtml, /rel="canonical" href="https:\/\/portfolioeduardo\.elptecnologia\.com\.br\/es\/"/);
  // projetos + tech stack presentes nas três páginas
  for (const html of [indexHtml, enHtml, esHtml]) {
    assert.match(html, /NOVA HUB WEB/);
    assert.match(html, /protheus-rest-lab/);
    assert.match(html, /data-work-track/);
    assert.match(html, /id="stack"/);
  }
});

test('core navigation anchors resolve to rendered sections', () => {
  const ids = new Set([...indexHtml.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
  const fragments = [...indexHtml.matchAll(/href="(#[^"]+)"/g)].map((match) => match[1].slice(1));
  assert.ok(ids.has('top'));
  assert.ok(ids.has('main-content'));
  assert.ok(ids.has('engineering'));
  assert.ok(ids.has('trajectory'));
  assert.ok(ids.has('results'));
  assert.ok(ids.has('work'));
  assert.ok(ids.has('stack'));
  assert.ok(ids.has('lab'));
  assert.ok(ids.has('business'));
  assert.ok(ids.has('connect'));
  fragments.forEach((fragment) => assert.ok(ids.has(fragment), `missing fragment #${fragment}`));
});

test('external links use safe new-tab attributes', () => {
  const newTabAnchors = [...indexHtml.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)].map((match) => match[0]);
  assert.ok(newTabAnchors.length >= 6);
  newTabAnchors.forEach((anchor) => assert.match(anchor, /rel="noopener noreferrer"/));
});

test('security headers and privacy contract are present', () => {
  assert.match(headers, /Strict-Transport-Security:/);
  assert.match(headers, /X-Content-Type-Options: nosniff/);
  assert.match(headers, /Referrer-Policy:/);
  assert.match(headers, /Permissions-Policy:/);
  assert.match(headers, /Content-Security-Policy:/);
  assert.match(headers, /connect-src 'self'/);
  assert.doesNotMatch(headers, /unsafe-(?:inline|eval)/);
  assert.match(robots, /Sitemap: https:\/\/portfolioeduardo\.elptecnologia\.com\.br\//);
  assert.doesNotMatch(indexHtml, /google-analytics|googletagmanager|hotjar|facebook\.net/i);
});

test('the generated artifact does not reference local runtime dependencies', async () => {
  const entries = await readdir(dist, { withFileTypes: true });
  const files = entries.filter((entry) => entry.isFile() && /\.(?:html|js|css|json|txt|svg)$/.test(entry.name));
  for (const entry of files) {
    const content = await readFile(join(dist, entry.name), 'utf8');
    assert.doesNotMatch(content, /https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?/i, entry.name);
    assert.doesNotMatch(content, /javascript:/i, entry.name);
  }
});

test('project showcase ships seven slides, real capture assets and no inline progress style', async () => {
  const slides = indexHtml.match(/data-work-slide/g) ?? [];
  assert.equal(slides.length, 7);

  for (const project of [
    'NOVA HUB WEB',
    'VANTA Reader',
    'Desenvolvimento Web',
    'OpenPantheon',
    'ELP Tecnologia',
    'NOVA CRM',
    'protheus-research',
    'protheus-rest-lab',
    'protheus-po-ui-template',
  ]) {
    assert.ok(indexHtml.includes(project), `missing project: ${project}`);
  }

  for (const asset of ['nova-hub', 'nova-hub-nexus', 'nova-hub-arcadia', 'nova-hub-nahi', 'vanta-reader', 'openpantheon', 'elp-tecnologia', 'nova-crm']) {
    assert.ok(await exists(join(dist, 'images', 'projects', `${asset}.webp`)), `missing ${asset}.webp`);
    assert.ok(await exists(join(dist, 'images', 'projects', `${asset}.avif`)), `missing ${asset}.avif`);
    assert.ok(await exists(join(dist, 'images', 'projects', `${asset}-720.webp`)), `missing ${asset}-720.webp`);
  }

  assert.match(indexHtml, /N\.A\.H\.I/);
  assert.doesNotMatch(indexHtml, /LINK · NEXUS · ARCADIA · CORTEX/);
  assert.match(indexHtml, /LINK · NEXUS · ARCADIA · N\.A\.H\.I/);
  // CSP uses style-src 'self': the initial progress must be driven by data attributes, not inline style.
  assert.doesNotMatch(indexHtml, /work-progress-fill[^>]+style=/);
  assert.match(indexHtml, /work-progress-fill[^>]+data-progress="1"/);
  assert.match(indexHtml, /data-work-lightbox/);
  assert.match(indexHtml, /data-work-gallery/);
});

test('new projects are present in every locale', () => {
  const localizedWebLabel = { pt: 'Desenvolvimento Web', en: 'Web Development', es: 'Desarrollo Web' };
  for (const [code, html] of [['pt', indexHtml], ['en', enHtml], ['es', esHtml]]) {
    for (const label of ['VANTA Reader', localizedWebLabel[code], 'OpenPantheon', 'ELP Tecnologia', 'NOVA CRM', 'N.A.H.I']) {
      assert.ok(html.includes(label), `missing ${label} on ${code}`);
    }
    assert.doesNotMatch(html, /LINK · NEXUS · ARCADIA · CORTEX/);
  }
});

test('language-specific ATS CVs are built and linked from the right pages', async () => {
  const enCv = join(dist, 'cv', 'Eduardo-Paranhos-Software-Developer-CV-EN.pdf');
  const ptCv = join(dist, 'cv', 'Eduardo-Paranhos-Desenvolvedor-Software-CV-PT.pdf');
  const legacyCv = join(dist, 'cv', 'eduardo-paranhos-cv.pdf');

  for (const path of [enCv, ptCv, legacyCv]) {
    assert.ok(await exists(path), `missing CV: ${path}`);
    const data = await readFile(path);
    assert.ok(data.length > 10_000, `CV too small: ${path}`);
    assert.equal(data.subarray(0, 4).toString('ascii'), '%PDF');
  }

  assert.match(indexHtml, /Eduardo-Paranhos-Desenvolvedor-Software-CV-PT\.pdf/);
  assert.match(enHtml, /Eduardo-Paranhos-Software-Developer-CV-EN\.pdf/);
  assert.match(esHtml, /Eduardo-Paranhos-Software-Developer-CV-EN\.pdf/);
  assert.match(indexHtml, /download/);
});

test('case study routes exist with localized canonical and hreflang', async () => {
  const routes = [
    ['projetos/nova-hub', 'pt-BR', 'https://portfolioeduardo.elptecnologia.com.br/projetos/nova-hub/'],
    ['en/projects/nova-hub', 'en', 'https://portfolioeduardo.elptecnologia.com.br/en/projects/nova-hub/'],
    ['es/proyectos/nova-hub', 'es', 'https://portfolioeduardo.elptecnologia.com.br/es/proyectos/nova-hub/'],
  ];

  for (const [route, lang, canonical] of routes) {
    const file = join(dist, route, 'index.html');
    assert.ok(await exists(file), `missing case study route: ${route}`);
    const html = await readFile(file, 'utf8');
    assert.match(html, new RegExp(`<html lang="${lang}"`));
    assert.match(html, new RegExp(`rel="canonical" href="${canonical.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`));
    assert.match(html, /hreflang="pt-BR"/);
    assert.match(html, /hreflang="en"/);
    assert.match(html, /hreflang="es"/);
    assert.match(html, /NOVA HUB WEB/);
    assert.match(html, /Minha contribuição|My contribution|Mi contribución/);
  }

  const sitemap = await readFile(join(dist, 'sitemap-0.xml'), 'utf8');
  assert.match(sitemap, /\/projetos\/nova-hub\//);
  assert.match(sitemap, /\/en\/projects\/nova-hub\//);
  assert.match(sitemap, /\/es\/proyectos\/nova-hub\//);
});
