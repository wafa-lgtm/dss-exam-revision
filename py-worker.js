/* Runs real Python (Pyodide) off the main thread. zip() rebuilds the standard library archive from stdlib.json. */
const enc=new TextEncoder(),CRC=(()=>{const t=new Uint32Array(256);for(let i=0;i<256;i++){let c=i;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[i]=c>>>0}return t})();
const crc=b=>{let c=~0;for(let i=0;i<b.length;i++)c=CRC[(c^b[i])&255]^(c>>>8);return ~c>>>0};
function zip(files){const parts=[],cen=[];let off=0,n=0;for(const k in files){const name=enc.encode(k),d=enc.encode(files[k]),c=crc(d);
 const h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x800,true);h.setUint16(12,33,true);h.setUint32(14,c,true);h.setUint32(18,d.length,true);h.setUint32(22,d.length,true);h.setUint16(26,name.length,true);
 parts.push(new Uint8Array(h.buffer),name,d);
 const e=new DataView(new ArrayBuffer(46));e.setUint32(0,0x02014b50,true);e.setUint16(4,20,true);e.setUint16(6,20,true);e.setUint16(8,0x800,true);e.setUint16(14,33,true);e.setUint32(16,c,true);e.setUint32(20,d.length,true);e.setUint32(24,d.length,true);e.setUint16(28,name.length,true);e.setUint32(42,off,true);
 cen.push(new Uint8Array(e.buffer),name);off+=30+name.length+d.length;n++}
 const cs=cen.reduce((a,b)=>a+b.length,0),z=new DataView(new ArrayBuffer(22));z.setUint32(0,0x06054b50,true);z.setUint16(8,n,true);z.setUint16(10,n,true);z.setUint32(12,cs,true);z.setUint32(16,off,true);
 return new Blob([...parts,...cen,new Uint8Array(z.buffer)])}
const base=new URL('py/',location.href).href,say=(st,pct)=>postMessage({st,pct});
let p,packs;
const files={
'tp2_buyingacar.csv':`label,brend,model,year,price_dzd,fuel,gear,state
Symbol 2015,Renault,Symbol,2015,1850000,essence,manual,used
Clio 2019,Renault,Clio 4,2019,2900000,diesel,manual,used
i10 2021,Hyundai,Grand i10,2021,2450000,essence,automatic,used
Picanto 2018,Kia,Picanto,2018,2100000,essence,manual,used
208 2022,Peugeot,208,2022,3900000,essence,automatic,used
Doblo 2024,Fiat,Doblo,2024,3350000,diesel,manual,new
500 2023,Fiat,500,2023,2750000,essence,automatic,new
Tiggo 2024,Chery,Tiggo 2,2024,2990000,essence,manual,new
`,
'payoffs.csv':'decision,Low,Medium,High\nExpand,120,260,520\nMaintain,180,240,300\n',
'probas_expand.csv':'State,probas\nLow,0.25\nMedium,0.45\nHigh,0.30\n',
'Forecast.csv':'state,p_favorable\nLow,0.15\nMedium,0.55\nHigh,0.85\n',
'payoffs_simple.csv':'decision,Low,High\nExpand,120,520\nMaintain,180,300\n',
'probas_simple.csv':'State,probas\nLow,0.25\nHigh,0.75\n'};
const boot=(async()=>{
 say('Starting Python',5);importScripts('py/pyodide.js');
 const std=await (await fetch('py/stdlib.json')).json();say('Starting Python',35);
 p=await loadPyodide({indexURL:base,stdLibURL:URL.createObjectURL(zip(std))});
 p.runPython(await (await fetch('py/shim.txt')).text());
 p.globals.set('_J',JSON.stringify(files));p.runPython('_FILES.update(json.loads(_J))');say('Python is ready',100)})();
const loadPacks=()=>packs||(packs=(async()=>{
 say('Loading pandas and numpy',5);const pk=await (await fetch('py/packages.json')).json(),sp='/lib/python3.12/site-packages/',made=new Set();
 const mk=f=>{const d=f.slice(0,f.lastIndexOf('/'));if(!made.has(d)){p.FS.mkdirTree(d);made.add(d)}};
 for(const n in pk.py){mk(sp+n);p.FS.writeFile(sp+n,pk.py[n])}
 let k=0;await Promise.all(pk.so.map(async([n,f])=>{const r=await fetch('py/'+f);if(!r.ok)throw Error('Could not load '+f);const b=new Uint8Array(await r.arrayBuffer());mk(sp+n);p.FS.writeFile(sp+n,b);say('Loading pandas and numpy',10+Math.round(70*++k/pk.so.length))}));
 say('Opening pandas',85);p.runPython('import importlib;importlib.invalidate_caches();import pandas');say('Python and pandas are ready',100)})());
let q=Promise.resolve();
onmessage=({data:m})=>{q=q.then(async()=>{try{await boot;
 if(m.warm){if(m.warm==='pandas')await loadPacks();return}
 if(/pandas|numpy|streamlit|plotly/.test(m.code+(m.check||'')))await loadPacks();
 postMessage({id:m.id,begin:1});
 const f=p.globals.get('_run'),r=f(m.code,m.check||'',m.w?JSON.stringify(m.w):'');f.destroy();postMessage({id:m.id,r:JSON.parse(r)})
}catch(e){postMessage({id:m.id,fail:String(e.message||e)})}})};
