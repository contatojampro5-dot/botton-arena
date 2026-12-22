const fs=require('fs'),b=f=>fs.readFileSync(f).toString('base64'),n='node_modules/';
let h=fs.readFileSync('src.html','utf8');
const m={LIL:b(n+'@fontsource/lilita-one/files/lilita-one-latin-400-normal.woff2'),R5:b(n+'@fontsource/rubik/files/rubik-latin-500-normal.woff2'),R8:b(n+'@fontsource/rubik/files/rubik-latin-800-normal.woff2'),QR:fs.readFileSync(process.argv[2],'utf8')};
for(const k in m)h=h.replace('@@'+k+'@@',()=>m[k]);
fs.mkdirSync('out',{recursive:true});fs.writeFileSync('out/index.html',h);console.log(h.length);
