import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const root = new URL('../', import.meta.url);
const project = new URL('https://example.org/isometric-pku/');
const bootstrap = await readFile(new URL('start.js', root), 'utf8');

async function checkFile(siteURL) {
  assert.ok(siteURL.href.startsWith(project.href), siteURL.href);
  const file = new URL(siteURL.pathname.slice(project.pathname.length), root);
  assert.ok((await stat(file)).isFile(), file.href);
}

for (const route of ['index.html', 'pixel.html']) {
  test(route + ' loads its assets below the deployment prefix', async () => {
    const html = await readFile(new URL(route, root), 'utf8');
    for (const [, path] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
      const url = new URL(path, project);
      await checkFile(url);
      if (!url.pathname.endsWith('.css')) continue;
      const css = await readFile(new URL(url.pathname.slice(project.pathname.length), root), 'utf8');
      for (const [, image] of css.matchAll(/url\(["']?([^'")]+)["']?\)/g)) {
        if (image.startsWith('data:')) continue; // inline, nothing to deploy
        await checkFile(new URL(image, url));
      }
    }
    const imports = JSON.parse(html.match(/<script type="importmap">([^<]+)</)[1]).imports;
    await checkFile(new URL(imports.three, project));
  });
}

test('reloading before the first map frame skips the first-visit animation on both routes', async () => {
  for (const path of ['index.html', 'pixel.html']) {
    const html = await readFile(new URL(path, root), 'utf8');
    const init = html.match(/<script>([\s\S]*?)<\/script>/)[1];
    for (const type of ['navigate', 'reload']) {
      const classes = new Set();
      runInNewContext(init, {
        document: {documentElement: {classList: classes}},
        performance: {getEntriesByType: () => [{type}]},
        sessionStorage: {getItem: () => null},
      });
      assert.ok(classes.has('launching'));
      assert.equal(classes.has('first-visit'), type === 'navigate');
    }
  }
});

for (const scheme of ['https:', 'file:']) {
  test(scheme + ' selects a published browser bundle', async () => {
    const scripts = [];
    const document = {
      getElementById: () => ({}),
      documentElement: { classList: { contains: () => false } },
      createElement: () => ({}),
      body: { append: script => scripts.push(script) },
    };
    runInNewContext(bootstrap, { location: { protocol: scheme, pathname: '/isometric-pku/pixel.html' }, document, navigator: {} });
    assert.equal(scripts.length, 1);
    assert.equal(scripts[0].type === 'module', scheme === 'https:');
    await checkFile(new URL(scripts[0].src, project));
  });
}

test('both map entries provide a usable recovery surface before the bundle loads', async () => {
  const shells = await Promise.all(['index.html','pixel.html'].map(async path => {
    const html = await readFile(new URL(path, root), 'utf8');
    assert.match(html, /start\.js[^>]+onerror=/);
    assert.match(html, /<noscript>[\s\S]+?查看燕园概览图/);
    return html.match(/<section id="map-state"[\s\S]+?<\/section>/)[0];
  }));
  assert.equal(shells[0], shells[1]);
});

test('offline navigation preserves server errors and never substitutes HTML for a resource', async () => {
  const worker = await readFile(new URL('map-worker.js', root), 'utf8');
  const listeners = {};
  const offline = {status:200, offline:true};
  let result;
  const self = {registration:{scope:project.href}, location:project, addEventListener:(name, handler) => {listeners[name]=handler;}};
  runInNewContext(worker, {self, URL, caches:{open:async()=>({match:async()=>offline})}});
  const navigate = (path, preloadResponse, mode='navigate') => {
    result = undefined;
    listeners.fetch({request:{url:new URL(path,project).href,method:'GET',mode}, preloadResponse, respondWith:value=>{result=value;}});
    return result;
  };
  const missing = {status:404};
  assert.equal(await navigate('deep/missing', Promise.resolve(missing)), missing);
  assert.equal(await navigate('pixel.html', Promise.reject(new TypeError('offline'))), offline);
  assert.equal(navigate('missing.js'), undefined);
  assert.equal(navigate('art/3d/catalog.json', undefined, 'cors'), undefined);
});
