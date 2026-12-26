const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const output = path.join(root, 'dist');
if (path.dirname(output) !== root || path.basename(output) !== 'dist') throw new Error('Invalid build directory');
if (fs.existsSync(output)) {
  if (fs.lstatSync(output).isSymbolicLink()) throw new Error('Build directory must not be a link');
  fs.rmSync(output, { recursive: true });
}
fs.mkdirSync(output);
for (const name of ['index.html', 'setup.html', 'css', 'js', 'assets']) {
  fs.cpSync(path.join(root, name), path.join(output, name), {
    recursive: true,
    filter: source => !/-reference\.jpg$/i.test(source) &&
      (fs.statSync(source).isDirectory() || /\.(?:html|css|js|png|svg|webp|jpg|jpeg|ico|woff2|txt)$/i.test(source))
  });
}
fs.copyFileSync(path.join(root, 'cloudflare', '_headers'), path.join(output, '_headers'));
// Immutable URLs change whenever the file changes; HTML continues to revalidate.
const manifest = {};
const fingerprint = (name, bytes) => {
  const extension = path.extname(name), stem = name.slice(0, -extension.length);
  const target = 'static/' + stem + '.' + crypto.createHash('sha256').update(bytes).digest('hex').slice(0,12) + extension;
  fs.mkdirSync(path.dirname(path.join(output,target)), {recursive:true});
  fs.writeFileSync(path.join(output,target),bytes);
  manifest[name] = target;
};
for (const name of fs.readdirSync(path.join(output,'assets'),{recursive:true})) {
  const full = path.join(output,'assets',name);
  if (fs.statSync(full).isFile() && /\.(?:png|svg|webp|jpg|jpeg|ico|woff2)$/i.test(name)) fingerprint('assets/'+name.replaceAll('\\','/'),fs.readFileSync(full));
}
function rewriteAssets(text, css = false) {
  for (const [name,target] of Object.entries(manifest).filter(([name])=>name.startsWith('assets/')).sort((a,b)=>b[0].length-a[0].length)) {
    text = text.replaceAll(css ? '../'+name : name, css ? '/'+target : target);
  }
  return text;
}
for(const directory of ['css','js']) for(const name of fs.readdirSync(path.join(output,directory),{recursive:true})) {
  const full=path.join(output,directory,name);
  if(fs.statSync(full).isFile() && /\.(?:css|js)$/.test(name)) fingerprint(directory+'/'+name.replaceAll('\\','/'),Buffer.from(rewriteAssets(fs.readFileSync(full,'utf8'),directory==='css')));
}
for(const page of ['index.html','setup.html']) {
  let html=rewriteAssets(fs.readFileSync(path.join(output,page),'utf8'));
  html=html.replace(/((?:src|href)=")((?:js|css)\/[^"?]+)(?:\?v=[^"]+)?"/g,(_,prefix,name)=>prefix+(manifest[name]||name)+'"');
  fs.writeFileSync(path.join(output,page),html);
}
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'js/providers.js'), 'utf8'), context);
fs.mkdirSync(path.join(root, '.cloudflare'), { recursive: true });
fs.writeFileSync(path.join(root,'.cloudflare/asset-manifest.json'),JSON.stringify(manifest,null,2));
fs.writeFileSync(path.join(root, '.cloudflare/providers.mjs'),
  'export default ' + JSON.stringify(Object.fromEntries(context.window.PROVIDERS.map(p => [p.id, p.directorySection]))) + ';\n');
console.log('Built public website in dist/; generated Worker provider metadata separately.');
