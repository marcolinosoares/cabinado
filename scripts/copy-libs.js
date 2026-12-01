const fs=require('fs'),path=require('path');
const m=(p)=>path.join(__dirname,'..','node_modules',p);
const out=path.join(__dirname,'..','www','lib');
fs.mkdirSync(out,{recursive:true});
const files=[['chart.js/dist/chart.umd.js','chart.umd.js'],['jspdf/dist/jspdf.umd.min.js','jspdf.umd.min.js'],['xlsx/dist/xlsx.full.min.js','xlsx.full.min.js']];
let ok=true;
for(const [src,dst] of files){
  if(!fs.existsSync(m(src))){console.error('NAO ENCONTRADO:',src);ok=false;continue}
  fs.copyFileSync(m(src),path.join(out,dst));console.log('copiado',dst);
}
if(!ok)process.exit(1);
