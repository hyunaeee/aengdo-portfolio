// The site's official address is https://aengdo.vercel.app/.
// The older GitHub Pages address (hyunaeee.github.io/aengdo-portfolio/) stays online so links
// that were already handed out keep working. GitHub Pages cannot redirect on the server, so
// every page carries the one-line script below in <head>: opened on the old address, it moves
// the visitor to the same page, query and hash on the official one.
//
//   node scripts/host-forward.cjs           add the script (and a canonical link) to pages that lack it
//   node scripts/host-forward.cjs --check   list pages that lack it; exit 1 if any
const fs = require('node:fs');
const path = require('node:path');
const { execSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const origin = 'https://aengdo.vercel.app/';
const oldHost = 'hyunaeee.github.io';
const oldBase = '/aengdo-portfolio';
const forward = `<script>if(location.hostname==='${oldHost}'){document.documentElement.style.visibility='hidden';location.replace('${origin.slice(0, -1)}'+(location.pathname.slice(${oldBase.length})||'/')+location.search+location.hash)}</script>`;
const present = /<script>if\(location\.hostname==='hyunaeee\.github\.io'\)[^<]*<\/script>/;
const charset = /<meta charset="utf-8"\s*\/?>/i;
const canonicalFor = file => `<link rel="canonical" href="${origin}${file.replace(/(^|\/)index\.html$/, '$1')}">`;

// Hand-written pages: put the script right after the charset tag. Pages that search engines may
// index and that name no canonical address get one pointing at the official address.
function apply(html, file) {
  if (present.test(html)) return html.replace(present, forward);
  const tag = html.match(charset);
  if (!tag) throw new Error(`No charset tag: ${file}`);
  const at = tag.index + tag[0].length;
  const eol = html.slice(at).match(/^\r?\n/);
  const indent = eol ? html.slice(html.lastIndexOf('\n', tag.index) + 1, tag.index).match(/^\s*/)[0] : '';
  const join = eol ? eol[0] + indent : '';
  const indexable = !/<meta name="robots"[^>]*noindex/i.test(html);
  const extra = indexable && !/rel="canonical"/.test(html) ? join + canonicalFor(file) : '';
  return html.slice(0, at) + join + forward + extra + html.slice(at);
}

if (require.main === module) {
  const check = process.argv.includes('--check');
  const pages = execSync('git ls-files "*.html"', { cwd: root, encoding: 'utf8' }).trim().split('\n').filter(f => !f.startsWith('scripts/'));
  const touched = [];
  for (const file of pages) {
    const target = path.join(root, file);
    const html = fs.readFileSync(target, 'latin1');
    if (check) { if (!html.includes(forward)) touched.push(file); continue; }
    const next = apply(html, file);
    if (next !== html) { fs.writeFileSync(target, next, 'latin1'); touched.push(file); }
  }
  if (check) {
    if (touched.length) { console.error(`Missing the old-address forward:\n${touched.join('\n')}\nRun: node scripts/host-forward.cjs`); process.exit(1); }
    console.log(`All ${pages.length} pages forward from the old address.`);
  } else console.log(`Checked ${pages.length} pages, updated ${touched.length}.${touched.length ? '\n' + touched.join('\n') : ''}`);
}

module.exports = { origin, forward, apply };
