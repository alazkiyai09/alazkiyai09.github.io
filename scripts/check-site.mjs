import assert from 'node:assert/strict';
import { readdir, readFile, mkdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import puppeteer from 'puppeteer';
import { checkSharing, expectedImage, origin } from './check-sharing.mjs';

const paths = (await readdir('dist', { recursive: true }))
  .filter(file => file.endsWith('index.html')).map(file => '/' + file.slice(0, -10));
await checkSharing(paths);
if (process.argv[2] === '--sharing-only') process.exit(0);

// Inspect the rendered claims even when a browser or preview server is unavailable.
const builtPage = path => readFile(join('dist', path, 'index.html'), 'utf8');
const experience = await builtPage('experience');
for (const html of [experience, await builtPage('about')]) {
  const section = id => html.split('id="' + id + '"')[1]?.split('</section>')[0] ?? '';
  assert.match(section('monitoring'), /helped shorten the monitoring refresh interval from 30 minutes to 1–5 minutes/);
  assert.match(section('incidents'), /helped the team reduce incident response time from 20 minutes to under 5 minutes/);
  assert.match(section('reporting'), /one month of previously extracted transactions and logs for Excel took about 30 minutes, excluding analysis/);
}
assert.match(experience, /supported 15\+ production releases/);
const work = await builtPage('projects');
for (const slug of ['procureflow', 'releaseguard']) {
  const run = JSON.parse(await readFile('src/data/checks/' + slug + '-retest.json', 'utf8'));
  const html = await builtPage('projects/' + slug);
  const score = n => n + '/' + run.cases;
  const change = 'from ' + score(run.beforeMatched) + ' to ' + score(run.afterMatched) + ' on the same';
  const summary = html.match(/<p class="standfirst">([^<]+)<\/p>/)?.[1];
  assert(summary?.includes(change), slug);
  assert(work.includes(change), 'Work preview for ' + slug);
  assert(html.includes('datetime="' + run.date + '"'), slug);
}
console.log('Checked release support, three separate time measurements and both dated local comparisons.');
if (process.argv[2] === '--static-only') process.exit(0);

const base = new URL(process.argv[2] || 'http://127.0.0.1:4321/');
assert(['127.0.0.1', 'localhost', '[::1]'].includes(base.hostname), 'Use a local preview');
const destination = process.argv[3] || '.astro/screenshots';
const lead = '/projects/missing-transactions/';
const independent = ['/projects/procureflow/', '/projects/releaseguard/', '/projects/fraudshield-rag/'];
const archived = paths.filter(path => path.startsWith('/projects/') &&
  !['/projects/', lead, ...independent].includes(path)).sort();
const pages = ['/', '/experience/', '/about/', '/projects/', '/contact/', lead, ...independent];
const blocked = new Set();
const failures = new Set();
const ids = new Map();
const links = [];
const figures = new Set();
const productImages = new Set();
const profile = JSON.parse(await readFile('src/data/profile.json', 'utf8'));
const { fraudShield } = JSON.parse(await readFile('src/data/case-data.json', 'utf8'));
const shortcut = '.intro a[href="#independent"]';
const stale = /run\.app|live demo|try it\b|swagger|services live|live (?:cloud run )?services|AI Security Researcher|MPhil|40\/40|99[.]9|94[.]5|\+62[\s-]?8/i;
for (const dir of ['viewport', 'full']) await mkdir(join(destination, dir), { recursive: true });
const browser = await puppeteer.launch();
try {
  const tab = await browser.newPage();
  // Repeated viewport checks should each validate a fresh HTTP response.
  await tab.setCacheEnabled(false);
  await tab.setRequestInterception(true);
  tab.on('request', request => {
    if (new URL(request.url()).origin === base.origin || request.url().startsWith('data:')) {
      return request.continue();
    }
    blocked.add(request.url());
    return request.abort();
  });
  tab.on('response', response => {
    if (response.status() >= 400) failures.add(response.url());
  });
  await tab.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await tab.setJavaScriptEnabled(false);
  async function openPage(path) {
    const response = await tab.goto(new URL(path, base).href);
    assert(response?.ok(), path + ' returned ' + (response ? 'HTTP ' + response.status() : 'no response'));
    await tab.evaluate(async () => {
      await document.fonts.ready;
      for (const image of document.images) {
        if (image.loading === 'lazy') image.scrollIntoView();
        await image.decode();
      }
      scrollTo(0, 0);
    });
  }
  for (const path of paths) {
    const html = await readFile(join('dist', path, 'index.html'), 'utf8');
    assert.doesNotMatch(html, stale, path);
    await openPage(path);
    const result = await tab.evaluate(() => {
      const all = sel => [...document.querySelectorAll(sel)];
      const meta = name => document.querySelector('meta[property="' + name + '"],meta[name="' + name + '"]')?.content;
      return {
        headings: all('h1').length,
        levels: all('main :is(h1,h2,h3,h4,h5,h6)').map(h => Number(h.tagName[1])),
        ids: all('[id]').map(el => el.id),
        links: all('a').map(el => el.href),
        unnamed: all('a, summary').filter(el => !(el.getAttribute('aria-label') || el.textContent.trim())).length,
        images: all('img').map(el => [el.getAttribute('src'), el.getAttribute('alt'), el.naturalWidth]),
        canonical: document.querySelector('link[rel="canonical"]')?.href,
        title: document.title, social: meta('og:title'), url: meta('og:url'), description: meta('description'),
        share: meta('og:description'), image: meta('og:image'),
        styles: document.styleSheets.length,
        person: JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent),
      };
    });
    assert.equal(result.headings, 1, path);
    if (pages.includes(path)) {
      assert.equal(result.levels[0], 1, path);
      assert(result.levels.every((level, i, levels) => !i || level <= levels[i - 1] + 1), path);
    }
    assert.equal(new Set(result.ids).size, result.ids.length, path);
    assert.equal(result.canonical, origin + path);
    assert.equal(result.url, result.canonical);
    assert.equal(result.title, result.social);
    assert.equal(result.description, result.share);
    assert(result.description && result.styles > 0, path);
    assert.equal(result.unnamed, 0, path);
    assert.equal(result.image, expectedImage(path), path);
    assert(result.title.endsWith('Azka Al Azkiyai — Solutions & Implementation Engineer'), path);
    assert.equal(result.person.jobTitle, 'Solutions & Implementation Engineer');
    for (const [src, alt, width] of result.images) {
      assert(src.startsWith('/') && alt !== null && width > 0, path + ' ' + src);
      if (src.startsWith('/images/products/')) productImages.add(src);
      if (src.startsWith('/images/cases/')) {
        assert(alt.length > 30);
        figures.add(src);
      }
    }
    if (path === '/' || path === '/contact/') {
      const availability = path === '/' ? '.intro .eyebrow' : '.opening .standfirst';
      assert((await tab.$eval(availability, el => el.textContent)).includes(profile.availability), path);
    }
    if (path === '/' || path === '/projects/') {
      for (const href of [profile.resume, lead]) {
        assert(await tab.$('main a[href="' + href + '"]'), path + ' → ' + href);
      }
      for (const href of [...Object.values(profile.social), 'mailto:' + profile.contact.email]) {
        assert(result.links.includes(href), path + ' → ' + href);
      }
      const previews = await tab.$$eval('.lead, .story-row:has(.story-meta)', rows =>
        rows.map(row => row.querySelector('a').pathname));
      assert.deepEqual(previews, [lead, ...independent], path);
      const label = await tab.$eval('a[href="/projects/fraudshield-rag/"]', el => el.textContent.trim());
      assert.equal(label, 'Check the transfer records');
      if (path === '/projects/') {
        assert.deepEqual(await tab.$$eval('.archive-group a', links => links.map(a => a.pathname).sort()), archived);
      }
    }
    const hasChecks = ['/projects/procureflow/', '/projects/releaseguard/'].includes(path);
    assert.equal(await tab.$$eval('#application-checks', els => els.length), Number(hasChecks), path);
    if (hasChecks) {
      assert(await tab.$('.scenario ~ #application-checks ~ #verification ~ .case-body.proposal'));
      for (const suffix of ['', '-retest']) {
        const record = '/checks/' + path.split('/')[2] + suffix + '.json';
        assert(await tab.$('#application-checks a[href="' + record + '"]'));
        assert.deepEqual(JSON.parse(await readFile('dist' + record)), JSON.parse(await readFile('src/data' + record)));
      }
    }
    const captures = await tab.$$eval('.product-capture img', els => els.map(img => ({
      correctSize: img.naturalWidth === Number(img.getAttribute('width')) && img.naturalHeight === Number(img.getAttribute('height')),
      linked: img.closest('figure').querySelector('a')?.href === img.src,
      alt: img.alt.length > 30,
    })));
    assert.deepEqual(captures, path === '/projects/procureflow/' ? [{ correctSize: true, linked: true, alt: true }] : [], path);
    if (path === '/projects/procureflow/') {
      assert(await tab.$('#application-checks ~ .capacity'));
      assert(await tab.$('#application-checks a[href="/images/products/procureflow-freight.webp"]'));
      assert(await tab.$('.opening a[href="#verification"]'));
      assert(await tab.$('.opening a[href="/images/products/procureflow-hold.webp"]'));
      assert(await tab.$('#what-i-built ~ .scenario ~ .quotes'));
      assert(await tab.$('#application-checks a[href="/images/products/procureflow-totals.webp"]'));
    }
    if (path === '/projects/releaseguard/') {
      assert(await tab.$('#application-checks a[href="/images/products/releaseguard-date.webp"]'));
    }
    ids.set(path, new Set(result.ids));
    for (const href of result.links) links.push([path, new URL(href)]);
  }
  for (const [source, url] of links) {
    if (url.origin !== base.origin) continue;
    if (url.pathname.endsWith('/')) {
      assert(ids.has(url.pathname), source + ' → ' + url);
      if (url.hash) assert(ids.get(url.pathname).has(decodeURIComponent(url.hash.slice(1))), url.href);
    } else {
      assert((await stat(join('dist', url.pathname))).isFile(), url.href);
    }
  }
  assert.equal(figures.size, 11);
  assert.deepEqual([...productImages], ['/images/products/procureflow-hold.webp']);
  for (const name of ['comparison', 'freight', 'totals', 'hold', 'hold-mobile']) {
    assert((await stat('dist/images/products/procureflow-' + name + '.webp')).size < 300000);
  }
  assert.deepEqual(await readFile('dist/resume.pdf'), await readFile('public/resume.pdf'));
  for (const path of paths) {
    for (const [width, height] of [[320, 800], [390, 844], [768, 1024], [1280, 900]]) {
      await tab.setViewport({ width, height });
      await openPage(path);
      if (path === '/projects/procureflow/') {
        const [source, pixels] = await tab.$eval('.product-capture img', img => [new URL(img.currentSrc).pathname, img.naturalWidth]);
        const compact = width <= 700;
        assert.equal(source, '/images/products/procureflow-' + (compact ? 'hold-mobile' : 'hold') + '.webp');
        assert.equal(pixels, compact ? 375 : 1204);
      }
      const fits = () => tab.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
      assert(await fits(), path + width);
      if (path === '/') {
        const order = await tab.$$eval('.lead, #independent, .story-row, .role-highlights', nodes =>
          nodes.map(el => el.id || el.querySelector('a').pathname));
        assert.deepEqual(order, [lead, 'independent', ...independent, '/experience/']);
        assert.equal(await tab.$eval('.story-links a[href^="https:"]', link => link.href), fraudShield.source);
        if (width === 1280 || width === 390) {
          for (const selector of [shortcut, '.intro a[href="/resume.pdf"]', width === 1280 ? '.lead a' : '.lead h2']) {
            assert(await tab.$eval(selector, el => {
              const { top, bottom, height } = el.getBoundingClientRect();
              return top >= 0 && bottom <= innerHeight && height > 0 && el.checkVisibility();
            }), selector + ' at ' + width);
          }
        }
      } else if (path === '/experience/') {
        assert.deepEqual(await tab.$$eval('.role-record section', rows => rows.map(el => el.id)),
          ['investigation', 'training', 'incidents', 'reporting', 'monitoring', 'risk', 'releases', 'database', 'security']);
        const career = await tab.$eval('main', el => el.textContent);
        assert.match(career, /ITSEC Asia/);
        assert(career.includes('Fraud Management Consultant (Resident Engineer)'));
        assert(career.includes('September 2021 – December 2024') && career.includes('January 2025 – Present'));
      } else if (independent.includes(path)) {
        assert.match(await tab.$eval('.opening .eyebrow', el => el.innerText), /Simulated/);
        assert.equal(await tab.$$eval('#verification h2', nodes => nodes.length), 1);
        assert.equal(await tab.$$eval('#verification a', nodes => nodes.length), 1);
        assert(await tab.$('.scenario ~ #verification ~ .case-body.proposal'), path);
        const record = await tab.$eval('#verification a', link => link.pathname);
        assert.equal(record, '/evidence/' + path.split('/')[2] + '.json');
        assert.deepEqual(JSON.parse(await readFile(join('dist', record), 'utf8')),
          JSON.parse(await readFile(join('src/data', record), 'utf8')));
      }
      if (pages.includes(path)) {
        const name = path.split('/')[2] || path.split('/')[1] || 'home';
        const file = name + '-' + width + '.png';
        await tab.screenshot({ path: join(destination, 'viewport', file) });
        await tab.screenshot({ path: join(destination, 'full', file), fullPage: true });
      }
      if (path === '/') {
        await tab.focus(shortcut);
        await Promise.all([tab.waitForNavigation(), tab.keyboard.press('Enter')]);
        assert.equal(new URL(tab.url()).hash, '#independent');
        assert(await tab.evaluate(() => {
          const heading = document.querySelector('#independent');
          const first = document.querySelector('.story-row h3');
          return document.activeElement === heading && heading.getBoundingClientRect().top >= 0 &&
            first.textContent.startsWith('ProcureFlow') && first.getBoundingClientRect().bottom <= innerHeight;
        }), 'Project jump at ' + width);
      }
      await tab.$$eval('main details', elements => elements.forEach(el => { el.open = true; }));
      assert(await fits(), path + width + ' expanded');
      await tab.addStyleTag({ content: 'html { font-size: 200% !important; }' });
      assert(await fits(), path + width + ' enlarged');
      // A fragment jump can keep the same document alive across viewport changes.
      if (path === '/') await tab.goto('about:blank');
    }
  }
  await tab.setViewport({ width: 390, height: 844 });
  await tab.goto(base.href);
  await tab.keyboard.press('Tab');
  assert(await tab.$eval('.skip', el => el === document.activeElement && getComputedStyle(el).outlineStyle !== 'none'));
  await tab.keyboard.press('Enter');
  assert(await tab.$eval('main', el => el === document.activeElement));
  await tab.focus('.small-nav summary');
  await tab.keyboard.press('Enter');
  assert(await tab.$eval('.small-nav', el => el.open));
  await tab.keyboard.press('Tab');
  assert(await tab.$eval('.small-nav nav a', el => el === document.activeElement));
  async function tabTo(selector) {
    const stops = await tab.$$eval('a, summary', nodes => nodes.length);
    for (let n = 0; n < stops; n++) {
      await tab.keyboard.press('Tab');
      if (await tab.$eval(selector, el => el === document.activeElement)) {
        assert(await tab.$eval(selector, el => getComputedStyle(el).outlineStyle !== 'none'), selector);
        return;
      }
    }
    assert.fail('Unreachable by keyboard: ' + selector);
  }
  await tab.focus('.small-nav summary');
  await tab.keyboard.press('Enter');
  await tabTo(shortcut);
  await tabTo('figcaption a');
  await tabTo('footer a[href="/contact/"]');
  await Promise.all([tab.waitForNavigation(), tab.keyboard.press('Enter')]);
  await tabTo('main a[href^="mailto:"]');
  await tabTo('main a[href="/resume.pdf"]');
  await openPage('/projects/');
  await tabTo('.opening a[href="/resume.pdf"]');
  await tabTo('.story-links a[href="/projects/missing-transactions/"]');
  const groups = await tab.$$eval('.archive-group', els => els.length);
  for (let index = 1; index <= groups; index++) {
    const group = '.archive-group:nth-of-type(' + index + ')';
    await tabTo(group + ' summary');
    await tab.keyboard.press('Enter');
    assert(await tab.$eval(group, el => el.open));
    const entries = await tab.$$eval(group + ' li', rows => rows.map(row => row.id));
    for (const slug of entries) await tabTo('#' + slug + ' a');
  }
  const archiveTarget = archived[0].split('/')[2];
  await openPage('/projects/');
  await tab.evaluate(slug => { location.hash = slug; }, archiveTarget);
  await tab.waitForSelector('#' + archiveTarget + ' a', { visible: true });
  for (const path of [lead, ...independent]) {
    await openPage(path);
    await tabTo('main summary');
    await tab.keyboard.press('Enter');
    assert(await tab.$('main details[open]'), path);
  }
  await openPage('/projects/procureflow/');
  await tabTo('.product-capture a');
  await openPage('/projects/procureflow/');
  await tabTo('.opening a[href="#verification"]');
  await Promise.all([tab.waitForNavigation(), tab.keyboard.press('Enter')]);
  assert(await tab.$eval('#verification h2', el => {
    const { top, bottom } = el.getBoundingClientRect();
    return top >= 0 && bottom <= innerHeight;
  }), 'ERPNext retry result is visible after keyboard navigation');
  await tab.setJavaScriptEnabled(true);
  await tab.goto(base.href, { waitUntil: 'networkidle0' });
  assert.deepEqual([...blocked], []);
  assert.deepEqual([...failures], []);
  console.log('Checked', paths.length, 'pages, 11 figures and', productImages.size, 'product images. Screenshots in', destination);
} finally {
  await browser.close();
}
