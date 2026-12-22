/* Engine: saved progress, Python runner, question types, spaced review. Content lives in the other files. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const el=h=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstElementChild};
const rnd=n=>Math.round(n*1e4)/1e4;
const fx=(n,d=2)=>{const r=Number(n).toFixed(d);return r.includes('.')?r.replace(/\.?0+$/,''):r};
const shuffle=(a,r=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

/* ---------- saved progress (this browser only) ---------- */
const DB={items:{},cards:{},drafts:{},seen:{}};
try{Object.assign(DB,JSON.parse(localStorage.getItem('dss-coach')||'{}'))}catch(e){}
let sv;const save=()=>{clearTimeout(sv);sv=setTimeout(()=>{try{localStorage.setItem('dss-coach',JSON.stringify(DB))}catch(e){}},250)};
const DAY=864e5,GAPS=[0,.007,1,3,7,14];
function record(id,ok,sure){const m=DB.items[id]||{n:0,box:1};m.n++;m.ok=ok;m.sure=sure;
 m.box=ok?(sure===false?Math.max(2,m.box):Math.min(5,m.box+1)):1;m.due=Date.now()+GAPS[m.box]*DAY;m.trap=!ok&&sure===true;DB.items[id]=m;save();dispatchEvent(new Event('progress'))}

/* ---------- Python ---------- */
const PY={w:null,n:0,wait:{},st:'',subs:new Set(),
 start(){if(this.w)return;this.w=new Worker('py-worker.js');
  this.w.onerror=e=>this.fail('Python could not start: '+(e.message||'unknown reason'));
  this.w.onmessage=({data:m})=>{if(m.st){this.st=m.st;this.pct=m.pct;this.subs.forEach(f=>f());return}
   const j=this.wait[m.id];if(!j)return;
   if(m.begin){j.t=setTimeout(()=>{this.kill();j.ok({out:'',view:[],err:{t:'Stopped',m:'Your code ran for more than 10 seconds.',line:null,src:'',tip:'This is almost always a while loop that never ends. Check that something inside the loop changes the condition.'},ok:false})},10000);return}
   clearTimeout(j.t);delete this.wait[m.id];m.fail?j.ok({out:'',view:[],err:{t:'Python did not load',m:m.fail,src:'',tip:'Check your connection, then reload the page.'},ok:false}):j.ok(m.r)}},
 kill(){this.w&&this.w.terminate();this.w=null;this.wait={}},
 fail(x){for(const k in this.wait)this.wait[k].ok({out:'',view:[],err:{t:'Python did not load',m:x,src:'',tip:'Reload the page and try again.'},ok:false});this.kill()},
 run(code,check,w){this.start();return new Promise(ok=>{const id=++this.n;this.wait[id]={ok};this.w.postMessage({id,code,check,w})})},
 warm(k){this.start();this.w.postMessage({warm:k||1})}};
let plotP;const plotly=()=>plotP||(plotP=new Promise((ok,no)=>{const s=document.createElement('script');s.src='lib/plotly-basic.min.js';s.onload=ok;s.onerror=no;document.head.append(s)}));
const css=v=>getComputedStyle(document.body).getPropertyValue(v).trim();
const COL=()=>['#0a5cff','#f09a00','#00a05a','#e6261f','#7a8794','#00a3c4'];

/* draws what the mini Streamlit asked for */
function drawView(v,box,W,rerun){box.replaceChildren(...v.map(n=>node(n)));
 function kids(k){const d=el('<div class="sg"></div>');d.append(...k.map(node));return d}
 function node(n){let e;const T=(tag,x,c)=>{const q=document.createElement(tag);q.textContent=x;if(c)q.className=c;return q};
  switch(n.t){
  case'h1':return T('div',n.x,'s1');case'h2':return T('div',n.x,'s2');case'h3':return T('div',n.x,'s3');case'cap':return T('div',n.x,'scap');
  case'p':{e=T('p',n.x);e.innerHTML=e.innerHTML.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/`(.+?)`/g,'<code>$1</code>');return e}
  case'code':return T('pre',n.x);case'hr':return el('<hr>');case'box':return T('div',n.x,'sbox '+n.c);
  case'metric':e=el('<div class="smet"></div>');e.append(T('span',n.l),T('b',n.x));n.d!=null&&e.append(T('i',n.d));return e;
  case'table':e=el('<div class="scroll"><table class="sdf"><thead><tr><th></th></tr></thead><tbody></tbody></table></div>');n.cols.forEach(c=>$('tr',e).append(T('th',c)));
   n.rows.forEach((r,i)=>{const tr=document.createElement('tr');tr.append(T('th',n.idx[i]),...r.map(c=>T('td',c)));$('tbody',e).append(tr)});return e;
  case'group':return kids(n.k);case'side':e=kids(n.k);e.classList.add('side');return e;case'exp':e=el('<details open><summary></summary></details>');$('summary',e).textContent=n.l;e.append(kids(n.k));return e;
  case'cols':e=el('<div class="scols"></div>');e.append(...n.k.map(kids));return e;
  case'tabs':e=el('<div><div class="stabs"></div></div>');{const ps=n.k.map(kids);n.l.forEach((l,i)=>{const b=T('button',l);b.type='button';b.onclick=()=>{ps.forEach((p,j)=>p.hidden=i!==j);$$('button',$('.stabs',e)).forEach((x,j)=>x.setAttribute('aria-pressed',i===j));$$('.fig',ps[i]).forEach(f=>window.Plotly&&Plotly.Plots.resize(f))};$('.stabs',e).append(b)});e.append(...ps);ps.forEach((p,j)=>p.hidden=j>0);$('button',e).setAttribute('aria-pressed',true)}return e;
  case'fig':e=el('<div class="fig"></div>');plotly().then(()=>requestAnimationFrame(()=>{const ink=css('--ink'),ln=css('--line');const ax=a=>({gridcolor:ln,zerolinecolor:ln,automargin:true,...a});
   Plotly.newPlot(e,n.data,{...n.layout,colorway:COL(),height:330,margin:{t:n.layout.title?48:16,r:12,b:48,l:52},paper_bgcolor:'rgba(0,0,0,0)',plot_bgcolor:'rgba(0,0,0,0)',font:{color:ink,family:'Figtree,sans-serif',size:13},xaxis:ax(n.layout.xaxis),yaxis:ax(n.layout.yaxis),legend:{orientation:'h',y:-.25}},{responsive:true,displayModeBar:false})})).catch(()=>e.textContent='The chart library did not load.');return e;
  case'w':{e=el('<label class="sw"></label>');e.append(T('span',n.l));const set=x=>{W[n.id]=x;rerun()};let i;
   if(n.kind==='select'){i=el('<select></select>');n.o.forEach(o=>i.append(new Option(o,o)));i.value=n.v;i.onchange=()=>set(i.value)}
   else if(n.kind==='radio'||n.kind==='multi'){e=el('<fieldset class="sw"><legend></legend></fieldset>');$('legend',e).textContent=n.l;n.o.forEach(o=>{const l=el(`<label><input type="${n.kind==='radio'?'radio':'checkbox'}" name="r${PY.n}${esc(n.id)}"> </label>`);l.append(o);const c=$('input',l);c.checked=n.kind==='radio'?String(o)===String(n.v):n.v.map(String).includes(String(o));c.onchange=()=>set(n.kind==='radio'?o:n.o.filter((_,j)=>$$('input',e)[j].checked));e.append(l)});return e}
   else if(n.kind==='button'){e=T('button',n.l,'btn');e.type='button';e.onclick=()=>{W[n.id]=true;rerun();delete W[n.id]};return e}
   else if(n.kind==='check'){i=el('<input type="checkbox">');i.checked=n.v;i.onchange=()=>set(i.checked)}
   else{i=el(`<input type="${n.kind==='slider'?'range':n.kind==='number'?'number':'text'}">`);['min','max','step'].forEach(a=>n[a]!=null&&(i[a]=n[a]));if(n.kind==='number'&&n.step==null)i.step='any';i.value=n.v;const o=T('output',n.v);i.oninput=()=>o.textContent=i.value;i.onchange=()=>set(n.kind==='text'?i.value:+i.value);if(n.kind==='slider')e.append(o)}
   e.append(i);return e}}
  return document.createTextNode('')}}

let uid=0;
/* code editor + Run (+ Check). o: {code, check, id, onresult, label} */
function runner(o){const e=el(`<div class="run"><div class="ed"><textarea aria-label="Python code" spellcheck="false" autocapitalize="off"></textarea></div>
 <div class="bar"><button type="button" class="btn go">Run</button>${o.check?'<button type="button" class="btn main ck">Check my code</button>':''}<button type="button" class="btn quiet rs">Reset</button><span class="pst" role="status"></span></div><div class="out" hidden></div></div>`);
 const ta=$('textarea',e),out=$('.out',e),pst=$('.pst',e);const key=o.id&&'c:'+o.id;ta.value=(key&&DB.drafts[key])??o.code;let cm,W={},busy=false;
 const get=()=>cm?cm.getValue():ta.value;
 const up=()=>{cm=CodeMirror.fromTextArea(ta,{mode:'python',indentUnit:4,lineNumbers:true,matchBrackets:true,autoCloseBrackets:true,viewportMargin:Infinity,extraKeys:{'Ctrl-Enter':()=>go(),'Cmd-Enter':()=>go(),Tab:c=>c.somethingSelected()?c.indentSelection('add'):c.replaceSelection('    ')}});
  cm.getInputField().setAttribute('aria-label','Python code');cm.on('change',()=>{if(key){DB.drafts[key]=cm.getValue();save()}})};
 const io=new IntersectionObserver(x=>{if(x.some(i=>i.isIntersecting)){io.disconnect();up()}},{rootMargin:'300px'});io.observe(e);
 const stat=()=>pst.textContent=busy?(PY.st&&PY.pct<100?`${PY.st}… ${PY.pct}%`:'Running…'):'';
 async function go(chk,keep){if(busy)return;busy=true;PY.subs.add(stat);stat();if(!keep)W={};
  const r=await PY.run(get(),chk?o.check:'',keep?W:null);busy=false;PY.subs.delete(stat);stat();show(r,chk);if(chk&&o.onresult)o.onresult(r);return r}
 function show(r,chk){out.hidden=false;out.replaceChildren();
  if(r.out){const p=document.createElement('pre');p.className='std';p.textContent=r.out.replace(/\n$/,'');out.append(p)}
  if(r.err){const x=el(`<div class="perr"><b>${esc(r.err.t)}</b>${r.err.line?` on line ${r.err.line}`:''}: ${esc(r.err.m)}${r.err.src?`<pre>${esc(r.err.src)}</pre>`:''}${r.err.tip?`<p>${esc(r.err.tip)}</p>`:''}</div>`);out.append(x)}
  if(r.view&&r.view.length){const f=el('<div class="web"><div class="webh">Streamlit preview</div><div class="webb"></div></div>');out.append(f);drawView(r.view,$('.webb',f),W,()=>go(false,true))}
  if(!r.out&&!r.err&&!(r.view||[]).length&&!chk)out.append(el('<p class="scap">It ran with no error, but shows nothing. Use print(...) to see a value.</p>'));
  if(chk)out.prepend(el(`<div class="vd ${r.ok?'ok':'no'}">${r.ok?'<b>Correct.</b> Your code passes the tests.':`<b>Not yet.</b> ${esc(r.err?'Fix the error below first.':r.msg)}`}</div>`))}
 $('.go',e).onclick=()=>go();if(o.check)$('.ck',e).onclick=()=>go(true);
 $('.rs',e).onclick=()=>{cm?cm.setValue(o.code):ta.value=o.code;out.hidden=true};
 e.get=get;e.set=v=>cm?cm.setValue(v):ta.value=v;e.go=go;return e}

/* ---------- answers ---------- */
const lev=(a,b)=>{const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]!==b[j-1]));p=t}}return d[b.length]};
const normT=s=>s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[’`]/g,"'").replace(/[-_\s]+/g,' ').replace(/[.;]$/,'').trim();
const normC=s=>s.replace(/[’‘“”]/g,'"').replace(/'/g,'"').replace(/\s*([=+\-*/<>(),:[\]{}%!])\s*/g,'$1').replace(/\s+/g,' ').trim();
const num=s=>{s=String(s).trim().replace(/[\s_]/g,'').replace(/^\$|\$$|dzd$/i,'');if(/^-?[\d.,]+\/[\d.,]+$/.test(s)){const[a,b]=s.split('/').map(num);return a/b}const pc=/%$/.test(s);s=s.replace('%','');if(/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)&&!/^-?0,/.test(s))s=s.replace(/,/g,'');else s=s.replace(',','.');return s===''||isNaN(s)?NaN:+s/(pc?100:1)};
function blankOK(v,alts,code){if(code)return alts.some(a=>normC(a)===normC(v));const n=normT(v);if(!n)return false;
 if(alts.some(a=>normT(a)===n))return true;if(alts.some(a=>!isNaN(num(a))&&Math.abs(num(a)-num(v))<1e-3))return true;
 return alts.some(a=>{a=normT(a);return a.length>5&&isNaN(num(a))&&lev(a,n)<=(a.length>9?2:1)})&&'typo'}
const blanks=(s,code)=>{const A=[];const h=(code?esc(s):s).replace(/\[\[(.+?)\]\]/g,(_,x)=>{const a=(code?x.replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&'):x).split('|');A.push(a);return`<input class="bl" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Blank ${A.length}" size="${Math.max(4,Math.min(26,a[0].length+2))}">`}).replace(/⟦/g,'[[').replace(/⟧/g,']]');return{h,A}};

/* one question. exam=true hides feedback until grade(). returns element with .grade():Promise<0..1> */
function item(q,exam){const id=q.id;const e=el(`<section class="q" data-k="${q.t}"><div class="qh"></div><div class="qb"></div></section>`);const h=$('.qh',e),b=$('.qb',e);
 const kind={mcq:'Choose',fill:'Fill the blanks',num:'Calculate',code:'Write the code',cfill:'Complete the code',out:'Predict the output'}[q.t];
 h.innerHTML=`<span class="kind">${kind}</span><div class="qq">${q.q||''}</div>`;let grade,mark,R;
 if(q.t==='mcq'){const os=shuffle(q.o.map((o,i)=>({o:Array.isArray(o)?o:[o],i})));const nm='m'+(++uid);
  b.append(...os.map(({o,i})=>el(`<label class="op" data-i="${i}"><input type="radio" name="${nm}"><span>${o[0]}<small hidden>${o[1]||''}</small></span></label>`)));
  grade=()=>{const c=$('input:checked',b);return c?+(c.closest('.op').dataset.i==='0'):null};
  mark=()=>$$('.op',b).forEach(l=>{const g=l.dataset.i==='0',c=$('input',l);l.classList.toggle('good',g);l.classList.toggle('bad',!g&&c.checked);const s=$('small',l);s.hidden=!s.innerHTML;c.disabled=true})}
 if(q.t==='fill'||q.t==='cfill'){const code=q.t==='cfill',{h:hh,A}=blanks(code?q.code:q.text,code);b.append(el(code?`<pre class="cf">${hh}</pre>`:`<div class="ft">${hh}</div>`));const I=$$('.bl',b);
  grade=()=>{if(I.every(i=>!i.value.trim()))return null;R=I.map((i,k)=>blankOK(i.value,A[k],code));return R.filter(Boolean).length/I.length};
  mark=()=>I.forEach((i,k)=>{i.classList.toggle('good',!!R?.[k]);i.classList.toggle('bad',!R?.[k]);const n=i.nextElementSibling;if(n&&n.className==='fixb')n.remove();if(R?.[k]==='typo')i.after(el(`<span class="fixb">${esc(A[k][0])}</span>`))});
  e.reveal=()=>I.forEach((i,k)=>{if(!R?.[k]){const n=i.nextElementSibling;if(!(n&&n.className==='fixb'))i.after(el(`<span class="fixb">${esc(A[k][0])}</span>`))}});
  if(code)e.solved=()=>q.code.replace(/\[\[(.+?)\]\]/g,(_,x)=>x.split('|')[0]).replace(/⟦/g,'[[').replace(/⟧/g,']]')}
 if(q.t==='out'){b.append(el(`<pre class="cf">${esc(q.code)}</pre>`),el(`<textarea class="ot" rows="${Math.max(2,q.a.split('\n').length)}" spellcheck="false" aria-label="What Python prints"></textarea>`));const t=$('.ot',b),N=s=>s.trim().split('\n').map(x=>x.trim().replace(/\s+/g,' ')).join('\n');
  grade=()=>t.value.trim()?+(N(t.value)===N(q.a)):null;mark=()=>t.classList.add(N(t.value)===N(q.a)?'good':'bad')}
 if(q.t==='num'){b.append(el(`<div class="nf">${q.f.map((f,i)=>`<label><span>${f.l}</span>${f.o?`<select><option value="">choose</option>${f.o.map(o=>`<option>${esc(o)}</option>`).join('')}</select>`:`<input type="text" inputmode="text" autocomplete="off">`}<em></em></label>`).join('')}</div>`));const I=$$('input,select',b);
  const one=(f,i)=>f.o?i.value===f.a:Math.abs(num(i.value)-f.a)<=(f.tol??Math.max(.006,Math.abs(f.a)*.006));
  grade=()=>{if(I.every(i=>!i.value.trim()))return null;R=q.f.map((f,k)=>one(f,I[k]));return R.filter(Boolean).length/R.length};
  mark=()=>I.forEach((i,k)=>{i.classList.toggle('good',!!R?.[k]);i.classList.toggle('bad',!R?.[k]);const x=q.f[k];i.nextElementSibling.textContent=R?.[k]?'right':(!x.o&&!isNaN(num(i.value))&&Math.abs(num(i.value)+x.a)<Math.max(.01,Math.abs(x.a)*.006)&&x.a?'check the sign':'wrong')});
  e.reveal=()=>I.forEach((i,k)=>{if(!R?.[k]){const x=q.f[k];i.nextElementSibling.textContent=x.o?x.a:fx(x.a,Math.abs(x.a)<1?4:2)}})}
 let rn;if(q.t==='code'){rn=runner({code:q.start||'',check:exam?'':q.check,id:exam?null:id,onresult:r=>done(+!!r.ok)});b.append(rn);
  grade=async()=>{const c=rn.get().trim();if(!c||c===(q.start||'').trim())return null;const r=await PY.run(rn.get(),q.check);R=r;return r.ok?1:(r.err?0:.35)};mark=()=>{}}
 /* feedback */
 const fb=el('<div class="fb" hidden></div>');e.append(fb);
 const why=()=>{let s=q.why||'';if(q.t==='out')s=`<p>Python prints:</p><pre>${esc(q.a)}</pre>${s}`;if(q.sol)s+=(q.t==='code'?`<pre class="sol">${esc(q.sol)}</pre>`:q.sol);if(q.t==='cfill')s=`<pre class="sol">${esc(e.solved())}</pre>`+s;return s};
 let tries=0;
 async function done(s,sure){tries++;const ok=s===1;if(!q.gen)record(id,ok,sure);
  if(q.t!=='code')mark();fb.hidden=false;const part=s>0&&s<1;
  const msg=q.t==='code'?'':ok?(sure===false?'<b>Right, but you were guessing.</b> It goes back in your review pile so it becomes solid.':'<b>Right.</b>'):sure?'<b>Not this time, and you were sure.</b> Good news: mistakes you make with confidence are the ones people remember best once corrected. Read why.':part?`<b>Partly right.</b> Fix the red ones, or open the solution.`:'<b>Not yet.</b>'+(q.hint&&tries<2?' Hint: '+q.hint:' Compare with the solution.');
  fb.innerHTML=`<p class="vd ${ok?'ok':'no'}" ${msg?'':'hidden'}>${msg}</p>`;
  if(ok||q.t==='mcq'||q.t==='out')openSol();else{const x=el('<button type="button" class="btn quiet">Show the solution</button>');x.onclick=()=>{x.remove();openSol()};fb.append(x)}
  e.dispatchEvent(new CustomEvent('done',{bubbles:true,detail:{ok,s}}))}
 function openSol(){e.reveal&&e.reveal();const w=why();if(w)fb.append(el(`<div class="why">${w}</div>`));if(q.t==='cfill'&&!q.norun){const x=el('<button type="button" class="btn">Run the finished code</button>');x.onclick=()=>{x.remove();const r=runner({code:e.solved()});fb.append(r);r.go()};fb.append(x)}}
 if(!exam&&q.t!=='code'){const bar=el('<div class="bar"></div>');const two=q.t==='mcq'||q.t==='fill'||q.t==='out';
  const mk=(l,c,s)=>{const x=el(`<button type="button" class="btn ${c}">${l}</button>`);x.onclick=async()=>{const g=await grade();if(g===null){fb.hidden=false;fb.innerHTML='<p class="vd no">Write an answer first, even a guess. Guessing before you see the answer helps you remember it.</p>';return}if(q.t==='mcq')bar.remove();done(g,s)};bar.append(x)};
  two?(mk("Check, I'm sure",'main',true),mk("Check, I'm guessing",'',false)):mk('Check my answer','main');
  if(q.hint){const x=el('<button type="button" class="btn quiet">Hint</button>');x.onclick=()=>x.replaceWith(el(`<span class="hint">${q.hint}</span>`));bar.append(x)}
  if(q.gen){const x=el('<button type="button" class="btn quiet">New numbers</button>');x.onclick=()=>e.replaceWith(item(q.gen()));bar.append(x)}
  b.after(bar)}
 else if(!exam&&q.hint){const x=el('<button type="button" class="btn quiet">Hint</button>');x.onclick=()=>x.replaceWith(el(`<span class="hint">${q.hint}</span>`));$('.bar',rn).append(x)}
 if(!exam&&q.t==='code'){const x=el('<button type="button" class="btn quiet stuck">I\'m stuck</button>');x.onclick=()=>{if(!tries&&rn.get().trim()===(q.start||'').trim()){fb.hidden=false;fb.innerHTML='<p class="vd no">Type one line first, even a wrong one, then press this again. The solution sticks better after a real attempt.</p>';return}done(0)};$('.bar',rn).append(x)}
 e.grade=async()=>{const g=await grade();if(q.t!=='code')mark();e.reveal&&e.reveal();$$('input,select,textarea',b).forEach(i=>q.t!=='code'&&(i.disabled=true));fb.hidden=false;const s=g||0;
  fb.innerHTML=`<p class="vd ${s===1?'ok':'no'}"><b>${g===null?'No answer.':s===1?'Right.':s>0?'Partly right.':'Wrong.'}</b>${q.t==='code'&&R&&!R.ok?' '+esc(R.err?R.err.t+': '+R.err.m:R.msg):''}</p><div class="why">${why()}</div>`;if(!q.gen&&g!==null)record(id,s===1);return s};
 return e}
