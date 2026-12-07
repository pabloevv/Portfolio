import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';

const base = process.argv[2] || '/';
const origin = process.argv[3];
const html = readFileSync('dist/index.html', 'utf8');
assert(!html.includes('__SITE_URL__'), 'Unresolved metadata');
const refs = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(m => m[1]).filter(ref => ref.startsWith(base));
assert(refs.length >= 3, 'Expected local assets');
for (const ref of refs) assert(existsSync(join('dist', ref.slice(base.length))), `Missing asset: ${ref}`);
const structured = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
assert(structured, 'Structured data missing');
assert.equal(JSON.parse(structured[1])['@type'], 'Person');
const png = readFileSync('dist/social-card.png');
assert.equal(png.readUInt32BE(16), 1200);
assert.equal(png.readUInt32BE(20), 630);
if (origin) {
  for (const ref of [base, ...refs, `${base}social-card.png`]) {
    const response = await fetch(`${origin}${ref}`);
    assert.equal(response.status, 200, `HTTP failure: ${ref}`);
    if (ref.endsWith('.js')) assert(response.headers.get('content-type')?.includes('javascript'), `Wrong MIME: ${ref}`);
    if (ref.endsWith('.css')) assert(response.headers.get('content-type')?.includes('css'), `Wrong MIME: ${ref}`);
  }
}
console.log(`PASS: ${base} asset paths, Person JSON-LD, social image${origin ? ' and HTTP responses' : ''}`);
