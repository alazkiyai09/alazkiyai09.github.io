import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

export const origin = 'https://alazkiyai09.github.io';
const cards = new Map([
  ['/projects/missing-transactions/', 'missing-transactions'],
  ['/projects/procureflow/', 'procureflow'],
  ['/projects/releaseguard/', 'releaseguard'],
  ['/projects/fraudshield-rag/', 'fraudshield-rag'],
]);
export const expectedImage = path => origin + '/images/social/' + (cards.get(path) ?? 'home') + '.png';

// Run against the static build before starting Chrome so file errors are reported independently.
export async function checkSharing(paths) {
  const sitemap = await readFile('dist/sitemap.xml', 'utf8');
  const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  assert.deepEqual(locations.sort(), paths.map(path => origin + path).sort(), 'sitemap');
  const directory = 'dist/images/social';
  const filenames = ['home', ...cards.values()].map(name => name + '.png');
  assert.deepEqual((await readdir(directory)).sort(), filenames.sort());
  for (const file of filenames) {
    const image = sharp(join(directory, file));
    const { format, width, height } = await image.metadata();
    assert.deepEqual([format, width, height], ['png', 1200, 630], file);
    await image.raw().toBuffer();
  }
  const captions = new Map();
  for (const path of paths) {
    const html = await readFile(join('dist', path, 'index.html'), 'utf8');
    const head = html.split('</head>')[0];
    const tags = head.match(/<meta\s[^>]+>/g) ?? [];
    function meta(key) {
      const attr = key.startsWith('og:') ? 'property' : 'name';
      const matches = tags.filter(tag => tag.includes(attr + '="' + key + '"'));
      assert.equal(matches.length, 1, path + ' ' + key);
      const value = matches[0].match(/\bcontent="([^"]+)"/)?.[1];
      assert(value, path + ' ' + key);
      return value;
    }
    const url = expectedImage(path);
    assert.equal(meta('og:image'), url, path);
    assert.equal(meta('twitter:image'), url, path);
    assert.equal(meta('twitter:card'), 'summary_large_image');
    assert.equal(meta('og:image:width'), '1200');
    assert.equal(meta('og:image:height'), '630');
    const alt = meta('og:image:alt');
    assert(alt.trim().length > 30, path);
    assert.equal(meta('twitter:image:alt'), alt);
    if (captions.has(url)) assert.equal(alt, captions.get(url));
    captions.set(url, alt);
    const canonical = head.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    assert.equal(canonical, origin + path);
    assert.equal(meta('og:url'), canonical);
    const title = head.match(/<title>([^<]+)<\/title>/)?.[1];
    assert.equal(title, meta('og:title').replaceAll('&#38;', '&amp;'), path);
    assert.equal(meta('twitter:title'), meta('og:title'));
    assert.equal(meta('twitter:description'), meta('description'));
    assert.equal(meta('og:description'), meta('description'));
  }
  assert.equal(new Set(captions.values()).size, filenames.length);
  console.log('Checked sitemap, sharing tags on', paths.length, 'routes and', filenames.length, '1200 × 630 PNGs.');
}
