import assert from 'node:assert/strict';
import { readdir, readFile, mkdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import puppeteer from 'puppeteer';

const base = new URL(process.argv[2] || 'http://127.0.0.1:4321/');
assert(['127.0.0.1', 'localhost', '[::1]'].includes(base.hostname), 'Use a local preview');
const destination = process.argv[3] || '.astro/screenshots';
const paths = (await readdir('dist', { recursive: true }))
  .filter(file => file.endsWith('index.html')).map(file => '/' + file.slice(0, -10));
const pages = ['/', '/experience/', '/about/', '/projects/', ...['missing-transactions', 'procureflow', 'releaseguard', 'fraudshield-rag']
  .map(slug => '/projects/' + slug + '/')];
const blocked = new Set();
const failures = new Set();
const ids = new Map();
const links = [];
const figures = new Set();
const origin = 'https://alazkiyai09.github.io';
const stale = /run\.app|live demo|try it\b|swagger|services live|live (?:cloud run )?services|AI Security Researcher|MPhil|40\/40|99[.]9|94[.]5|\+62[\s-]?8/i;
await mkdir(destination, { recursive: true });
const browser = await puppeteer.launch();
try {
  const tab = await browser.newPage();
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
  for (const path of paths) {
    const html = await readFile(join('dist', path, 'index.html'), 'utf8');
    assert.doesNotMatch(html, stale, path);
    const response = await tab.goto(new URL(path, base).href);
    assert(response.ok(), path);
    const result = await tab.evaluate(() => {
      const all = sel => [...document.querySelectorAll(sel)];
      const meta = name => document.querySelector('meta[property="' + name + '"],meta[name="' + name + '"]')?.content;
      return {
        headings: all('h1').length,
        ids: all('[id]').map(el => el.id),
        links: all('a').map(el => el.href),
        images: all('img').map(el => [el.getAttribute('src'), el.getAttribute('alt'), el.naturalWidth]),
        canonical: document.querySelector('link[rel="canonical"]')?.href,
        title: document.title, social: meta('og:title'), url: meta('og:url'), description: meta('description'),
        share: meta('og:description'), image: meta('og:image'),
        styles: document.styleSheets.length,
        person: JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent),
      };
    });
    assert.equal(result.headings, 1, path);
    assert.equal(new Set(result.ids).size, result.ids.length, path);
    assert.equal(result.canonical, origin + path);
    assert.equal(result.url, result.canonical);
    assert.equal(result.title, result.social);
    assert.equal(result.description, result.share);
    assert(result.description && !result.image && result.styles > 0, path);
    assert.equal(result.person.jobTitle, 'Solutions & Implementation Engineer');
    for (const [src, alt, width] of result.images) {
      assert(src.startsWith('/') && alt !== null && width > 0, path + ' ' + src);
      if (src.startsWith('/images/cases/')) {
        assert(alt.length > 30);
        figures.add(src);
      }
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
  assert.deepEqual(await readFile('dist/resume.pdf'), await readFile('public/resume.pdf'));
  for (const path of pages) {
    for (const [width, height] of [[320, 800], [390, 844], [768, 1024], [1280, 900]]) {
      await tab.setViewport({ width, height });
      await tab.goto(new URL(path, base).href);
      await tab.evaluate(() => document.fonts.ready);
      const fits = () => tab.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
      assert(await fits(), path + width);
      if (path === '/') {
        const selector = width === 1280 ? '.lead a' : '.lead h2';
        if (width === 1280 || width === 390) {
          assert(await tab.$eval(selector, el => el.getBoundingClientRect().bottom <= innerHeight));
        }
      } else if (path === '/experience/') {
        assert.equal(await tab.$$eval('.role-record section', rows => rows.length), 9);
        assert.match(await tab.$eval('main', el => el.innerText), /ITSEC Asia/);
      } else if (path.startsWith('/projects/') && path !== '/projects/' && !path.includes('missing-transactions')) {
        assert.match(await tab.$eval('.opening .eyebrow', el => el.innerText), /Simulated/);
        assert.equal(await tab.$$eval('#verification h2', nodes => nodes.length), 1);
        const record = await tab.$eval('#verification a', link => link.pathname);
        assert.equal(record, '/evidence/' + path.split('/')[2] + '.json');
        assert.deepEqual(JSON.parse(await readFile(join('dist', record), 'utf8')),
          JSON.parse(await readFile(join('src/data', record), 'utf8')));
      }
      if (width !== 320) {
        const name = path.split('/')[2] || path.split('/')[1] || 'home';
        await tab.screenshot({ path: join(destination, name + '-' + width + '.png'), fullPage: true });
      }
      await tab.$$eval('main details', elements => elements.forEach(el => { el.open = true; }));
      assert(await fits(), path + width + ' expanded');
      await tab.addStyleTag({ content: 'html { font-size: 200% !important; }' });
      assert(await fits(), path + width + ' enlarged');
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
  await tab.setJavaScriptEnabled(true);
  await tab.goto(base.href, { waitUntil: 'networkidle0' });
  assert.deepEqual([...blocked], []);
  assert.deepEqual([...failures], []);
  console.log('Checked', paths.length, 'pages and 11 figures. Screenshots in', destination);
} finally {
  await browser.close();
}
