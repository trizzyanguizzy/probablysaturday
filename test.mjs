import assert from 'node:assert';import fs from 'node:fs';import {execSync} from 'node:child_process';import C from './site.config.mjs';
assert(/^https:\/\/.+\/$/.test(C.url),'url must start with https:// and end with /');
for(const p of C.plans){for(const k of['buyUrl','video'])assert(!p[k]||/^https:\/\//.test(p[k]),`${p.id}: ${k} must start with https://`);assert(p.price>0);assert(fs.existsSync(`src/img/${p.id}-1.webp`))}
execSync('node build.mjs');const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(f=>f.isDirectory()?walk(d+'/'+f.name):[d+'/'+f.name]);
const all=walk('_site');assert(!all.some(f=>f.endsWith('.pdf')),'Never put a paid PDF in this public site');
for(const f of all.filter(f=>f.endsWith('.html')&&!f.endsWith('404.html'))){const h=fs.readFileSync(f,'utf8'),dir=f.slice(0,f.lastIndexOf('/')+1);
for(const[,u]of h.matchAll(/(?:href|src)="([^"]+)"/g)){if(/^(https?:|mailto:)/.test(u))continue;const[path,hash]=u.split('#');let t=path?new URL(path,'file:///'+dir).pathname.slice(1):f;if(t.endsWith('/'))t+='index.html';assert(fs.existsSync(t),`${f} links to missing ${u}`);if(hash)assert(fs.readFileSync(t,'utf8').includes(`id="${hash}"`),`${f}: no #${hash}`)}}
console.log('tests pass');
