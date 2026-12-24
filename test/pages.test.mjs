import assert from 'node:assert/strict';
import { existsSync, globSync, lstatSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import config from '../astro.config.mjs';

const base = new URL(config.base.replace(/\/?$/, '/'), config.site);
const files = globSync('**/*', { cwd: 'dist' });
const read = file => readFileSync('dist/' + file, 'utf8');

test('the Pages artifact contains only publishable files', () => {
  assert.deepEqual(files.filter(file => /\.(html|xml)$/.test(file)).sort(), [
    '404.html', 'about/index.html', 'experience/index.html', 'index.html',
    'resume/index.html', 'sitemap-0.xml', 'sitemap-index.xml',
  ]);
  for (const file of files) {
    const info = lstatSync('dist/' + file);
    assert.ok(info.isDirectory() || (info.isFile() && info.nlink === 1), file);
    assert.doesNotMatch(file, /\.(docx?|pdf|md|astro|env)$/i);
  }
});

test('HTML links and assets resolve under the Pages URL', () => {
  for (const file of files.filter(name => name.endsWith('.html'))) {
    const content = read(file);
    const page = new URL(file.replace(/index\.html$/, ''), base);
    if (file !== '404.html') {
      assert.ok(content.includes('rel="canonical" href="' + page.href + '"'), file);
    }
    for (const [, value] of content.matchAll(/\s(?:src|href)="([^"]+)"/g)) {
      const destination = new URL(value, page);
      if (destination.origin !== base.origin) continue;
      assert.ok(destination.pathname.startsWith(base.pathname), file + ' leaves site: ' + value);
      const path = destination.pathname.slice(base.pathname.length);
      const target = path + (destination.pathname.endsWith('/') ? 'index.html' : '');
      assert.ok(existsSync('dist/' + decodeURIComponent(target)), file + ' -> ' + value);
    }
  }
});

test('the sitemap lists only the public portfolio pages', () => {
  assert.ok(read('sitemap-index.xml').includes('<loc>' + base.href + 'sitemap-0.xml</loc>'));
  const urls = Array.from(read('sitemap-0.xml').matchAll(/<loc>([^<]+)<\/loc>/g), match => match[1]);
  assert.deepEqual(urls.sort(), ['', 'about/', 'experience/', 'resume/'].map(path => base.href + path));
});
