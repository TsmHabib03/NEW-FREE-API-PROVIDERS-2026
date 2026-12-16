const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..');
for(const page of ['index.html','setup.html']){
 let html=fs.readFileSync(path.join(root,page),'utf8');
 html=html.replace(/((?:src|href)="((?:js|css)\/[^"?]+))(?:\?v=[^"]+)?"/g,(_,prefix,name)=>prefix+'?v='+crypto.createHash('sha256').update(fs.readFileSync(path.join(root,name))).digest('hex').slice(0,12)+'"');
 fs.writeFileSync(path.join(root,page),html);
}
