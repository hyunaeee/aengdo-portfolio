const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),site=path.join(root,'work/fall-in-korea');
const evidence=JSON.parse(fs.readFileSync(path.join(site,'evidence.json'),'utf8'));
assert.equal(evidence.failed,0);
assert.equal(evidence.skipped,0);
assert.equal(evidence.passed,evidence.total);
assert.ok(evidence.total>=116);
assert.equal(evidence.tests.length,evidence.total);
assert.ok(evidence.tests.every(t=>t.passed&&!t.skipped));
assert.equal(evidence.simulation.playthroughs.length,4);
assert.ok(evidence.simulation.playthroughs.every(run=>run.eras.length===4&&run.delivered===14&&run.buildingsDone));
assert.ok(evidence.simulation.playthroughs.some(run=>run.discovered===84&&run.albums===14));
const tap=fs.readFileSync(path.join(site,evidence.rawTapFile),'utf8');
assert.deepEqual([...tap.matchAll(/^ok (\d+) - (.+)$/gm)].map(line=>line[2]),evidence.tests.map(test=>test.title));
assert.ok(fs.existsSync(path.join(site,evidence.rawTapFile)), 'Raw test output must resolve beside the evidence record');
const archive=require('../assets/portfolio-archive.js');
assert.equal(archive.filter(e=>e.id==='fall-in-korea').length,1);
const entry=archive.find(e=>e.id==='fall-in-korea');
assert.equal(entry.live,true);assert.ok(entry.summary.ko&&entry.summary.en);
for(const file of ['index.html','en.html','preview.webp','showcase.css','showcase.js','tests.tap','source/package.json'])assert.ok(fs.existsSync(path.join(site,file)),file);
for(const lang of ['index.html','en.html']){
 const html=fs.readFileSync(path.join(site,lang),'utf8');
 assert.ok(html.includes('?lang='+(lang==='en.html'?'en':'ko')+'&amp;arcade=1'), 'Arcade link missing');
 assert.ok(html.includes('<strong>'+evidence.total+'</strong>'));
 assert.ok(/<html lang="(ko|en)"/.test(html));
 for(const match of html.matchAll(/(?:href|src)="([^"#]+)"/g)){
  if(/^(https?:|data:|mailto:)/.test(match[1]))continue;
  const clean=match[1].split(/[?#]/)[0];
  assert.ok(fs.existsSync(path.resolve(site,clean)),`${lang}: ${match[1]}`);
 }
}
const game=path.join(site,'game');
for (const file of ['game.js','guide.js','content.js','travel-content.js','progress-store.js','views-v4.js','panels-v4.js','passport.js','arcade.js','arcade-action.js','arcade-extra.js','arcade-mind.js','arcade-puzzles.js']) {
 const actual=fs.readFileSync(path.join(game,'src',file),'utf8');
 const tested=fs.readFileSync(path.join(site,'source/src',file),'utf8');
 assert.equal(actual.replaceAll('\r\n','\n'),tested.replaceAll('\r\n','\n'),file+' diverged from test inputs');
}
const app=fs.readFileSync(path.join(game,'src/app-v4.js'),'utf8');
assert.ok(!app.includes('serviceWorker.register'), 'Embedded game must not register a service worker');
assert.ok(!app.includes('native-bridge.js'),'Native bridge must not run in the demo');
assert.ok(app.includes('event.source!==parent')&&app.includes('event.origin!==location.origin'));
assert.ok(fs.readFileSync(path.join(game,'bootstrap.js'),'utf8').includes("prefix='portfolio-fall-in-korea:'"));
for(const name of fs.readdirSync(path.join(game,'src'))){
 const text=fs.readFileSync(path.join(game,'src',name),'utf8');
 assert.ok(!/['"]\/(assets|fonts|src)\//.test(text),`${name}: unscoped asset URL`);
 for(const match of text.matchAll(/url\(['"]?([^)'"\s]+)['"]?\)/g)){
  if(match[1].startsWith('data:')||match[1].includes('$'))continue;
  // Inline SVG paint servers refer to an element in the same document.
  if(match[1].startsWith('#')){
   const id=match[1].slice(1);
   assert.ok(id && (text.includes('id="'+id+'"') || text.includes("id='"+id+"'")),name+': missing SVG target '+match[1]);
   continue;
  }
  const base=name.endsWith('.css')?path.join(game,'src'):game;
  assert.ok(fs.existsSync(path.resolve(base,match[1])),`${name}: ${match[1]}`);
 }
}
console.log('PASS: bilingual game entry, actual test evidence, scoped assets, iframe commands and isolated demo storage.');
