const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const dir=process.argv[2];
async function shot(svg,out,w,h,bg){const p=await b.newPage({viewport:{width:w,height:h}});
 const s=fs.readFileSync(dir+'/'+svg,'utf8').replace(/<svg ([^>]*?)width="[^"]*" height="[^"]*"/,'<svg $1 style="width:100%;height:100%;display:block"');
 await p.setContent(`<html><body style="margin:0;background:${bg}">${s}</body></html>`);
 await p.screenshot({path:dir+'/'+out,omitBackground:bg==='transparent'});await p.close();}
await shot('usa-valet-logo.svg','png/usa-valet-logo@2x.png',1613,1174,'transparent');
await shot('usa-valet-logo-on-black.svg','png/usa-valet-logo-on-black.png',1800,1498,'#000');
await shot('usa-valet-mark.svg','png/usa-valet-mark@2x.png',880,837,'transparent');
for(const s of [512,192,180,32]) await shot('usa-valet-icon.svg',`png/icon-${s}.png`,s,s,'#000');
// contact sheet on dark gray to show transparency edges
const p=await b.newPage({viewport:{width:1600,height:900}});
const svgs=['usa-valet-logo.svg','usa-valet-mark.svg','usa-valet-wordmark.svg','usa-valet-icon.svg'].map(f=>fs.readFileSync(dir+'/'+f,'utf8').replace(/width="[^"]*" height="[^"]*"/,'style="max-width:100%;max-height:100%"'));
await p.setContent(`<html><body style="margin:0;background:#1c1c1e;display:grid;grid-template-columns:1fr 1fr;gap:20px;padding:20px;box-sizing:border-box;height:900px">${svgs.map(s=>`<div style="display:flex;align-items:center;justify-content:center;border:1px solid #333;padding:20px;overflow:hidden">${s}</div>`).join('')}</body></html>`);
await p.screenshot({path:dir+'/../logo-build/sheet.png'});await b.close();})();
