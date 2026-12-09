/* 編輯台：只有按下「編輯」才會載入。修改後按「儲存到 GitHub」就會更新網站。 */
(()=>{
if(window.TRPG_EDIT)return;
const D=window.TRPG,$=s=>document.querySelector(s),te=new TextEncoder(),ITER=200000,PEND=window.PENDING=window.PENDING||{};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const HEAD="// ===== 太陽的魔法包包：網站內容 =====\n// 平常用網頁上的「編輯」修改就好，也可以直接改這個檔案。\n";
const gp=(o,p)=>p.split(".").reduce((a,k)=>a==null?a:a[k],o),sp=(o,p,v)=>{const k=p.split("."),l=k.pop();k.reduce((a,x)=>a[x]??={},o)[l]=v};
const tob=u=>{let s="";for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)};
let ls={};try{ls=JSON.parse(localStorage.getItem("ghcfg")||"{}")}catch(e){}
const m0=/^(.+)\.github\.io$/.exec(location.hostname),cfg={repo:m0?m0[1]+"/"+(location.pathname.split("/")[1]||""):"",branch:"main",token:"",...ls};
const S={tab:"runs",q:"",dirty:false,msg:""};let W,LIST=[];

/* ---------- 加密 ---------- */
async function wrap(a,p,dek){a=a.trim().toLowerCase();const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
 const id=[...new Uint8Array(await crypto.subtle.digest("SHA-256",te.encode("trpg:"+a)))].map(x=>x.toString(16).padStart(2,"0")).join("");
 const k0=await crypto.subtle.importKey("raw",te.encode(a+":"+p),"PBKDF2",false,["deriveKey"]);
 const key=await crypto.subtle.deriveKey({name:"PBKDF2",salt,iterations:ITER,hash:"SHA-256"},k0,{name:"AES-GCM",length:256},false,["encrypt"]);
 return{id,salt:tob(salt),iv:tob(iv),ct:tob(new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv},key,dek)))}}
const idOf=async a=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",te.encode("trpg:"+a.trim().toLowerCase())))].map(x=>x.toString(16).padStart(2,"0")).join("");
async function buildPriv(users){const iv=crypto.getRandomValues(new Uint8Array(12)),k=await crypto.subtle.importKey("raw",window.DEK,"AES-GCM",false,["encrypt"]);
 return{v:2,iter:ITER,users,payload:{iv:tob(iv),ct:tob(new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv},k,te.encode(JSON.stringify(W)))))}}}

/* ---------- 表單 ---------- */
const MDB=[["<b>B</b>","**","**","粗體"],["<i>I</i>","*","*","斜體"],["<u>U</u>","__","__","底線"],["<s>S</s>","~~","~~","刪除線"],["H","# ","","標題",1],["•","- ","","項目清單",1],["1.","1. ","","編號清單",1],["❝","> ","","引言",1],["&lt;/&gt;","`","`","程式碼"]];
const selOpts=(o,v)=>v!==undefined&&v!==""&&v!==null&&!o.some(x=>(Array.isArray(x)?x[0]:x)==v)?[...o,v]:o;
const rbRow=(cols,r)=>`<div class="rr">${cols.map(c=>{const v=r[c.k]??c.d??"",t=c.t||"text";
 if(t==="bool")return `<label><input type="checkbox" data-c="${c.k}" ${v?"checked":""}> ${c.ph}</label>`;
 if(t==="sel")return `<select data-c="${c.k}">${selOpts(c.o,v).map(x=>`<option ${x==v?"selected":""}>${esc(x)}</option>`).join("")}</select>`;
 if(t==="num")return `<input type="number" data-c="${c.k}" min="${c.min??""}" max="${c.max??""}" value="${esc(v)}" title="${esc(c.ph||"")}" placeholder="${esc(c.ph||"")}">`;
 return `<input data-c="${c.k}" value="${esc(v)}" placeholder="${esc(c.ph||"")}" style="flex:${c.f||1} 1 0 !important">`}).join("")}<button type="button" class="eb" data-delrow title="刪除這一行">✕</button></div>`;
const setPos=(d,f,x,y)=>{x=Math.round(x);y=Math.round(y);d.querySelector(`[data-k="${f.pos}"]`).value=`${x}% ${y}%`;d.querySelector(`[data-px="${f.k}"]`).value=x;d.querySelector(`[data-py="${f.k}"]`).value=y;const i=d.querySelector(`[data-pv="${f.k}"] img`);if(i)i.style.objectPosition=`${x}% ${y}%`};
function fld(f,o){const v=f.get?f.get(o):gp(o,f.k),t=f.t||"text",L=`<label class="ef${f.w?" w":""}"><span>${f.l}</span>`;
 if(t==="hidden")return"";
 if(t==="bool"&&f.hide)return"";
 if(t==="bool"&&f.grp)return `<div class="ef ck2">${[f,...f.grp].map(g=>`<label><input type="checkbox" data-k="${g.k}" ${gp(o,g.k)?"checked":""}> ${g.l}</label>`).join("")}</div>`;
 if(t==="bool")return `<label class="ef ck"><input type="checkbox" data-k="${f.k}" ${v?"checked":""}> ${f.l}</label>`;
 if(t==="area")return L+`<textarea data-k="${f.k}" rows="${f.r||3}">${esc(v)}</textarea></label>`;
 if(t==="sel")return L+`<select data-k="${f.k}">${selOpts(f.o,v).map(x=>{const[a,b]=Array.isArray(x)?x:[x,x];return `<option value="${esc(a)}" ${a==v?"selected":""}>${esc(b)}</option>`}).join("")}</select></label>`;
 if(t==="list")return L+`<input data-k="${f.k}" value="${esc((v||[]).join("、"))}" placeholder="用「、」分隔"></label>`;
 if(t==="rows")return L+`<textarea data-k="${f.k}" rows="${f.r||4}" placeholder="${esc(f.ph||"")}">${esc((v||[]).map(r=>f.cols.map((c,i)=>f.arr?r[i]:r[c]).join("｜")).join("\n"))}</textarea></label>`;
 if(t==="tog")return `<div class="ef w"><span>${f.l}</span><div class="tg2" data-k="${f.k}">${(v||[]).map(([a,b])=>`<label><input type="checkbox" ${b?"checked":""} data-n="${esc(a)}"> ${esc(a)}</label>`).join("")}</div><input data-add="${f.k}" placeholder="新增選項後按 Enter"></div>`;
 if(t==="multi"){const sel=v||[],opts=typeof f.o==="function"?f.o():f.o;return `<div class="ef w"><span>${f.l}</span><div class="mt" data-k="${f.k}">${sel.map(x=>`<span class="chip on" data-v="${esc(x)}" title="點一下移除">${esc(x)} ✕</span>`).join("")}</div><div class="mtc"><select data-addsel="${f.k}"><option value="">＋ 從清單加入…</option>${opts.filter(x=>!sel.includes(x)).map(x=>`<option>${esc(x)}</option>`).join("")}</select><input data-addnew="${f.k}" placeholder="新增一個新的選項，按 Enter"></div></div>`}
 if(t==="md")return `<div class="ef w mdw" data-view="edit"><span>${f.l}</span><div class="mdt">${MDB.map(([l,,,tip],i)=>`<button type="button" class="eb" data-mdi="${i}" title="${tip}">${l}</button>`).join("")}<span class="mdsw"><button type="button" class="eb pri" data-mdv="edit">編輯</button><button type="button" class="eb" data-mdv="view">預覽</button></span></div><textarea data-k="${f.k}" data-mdta rows="${f.r||8}">${esc(v)}</textarea><div class="mdp md" data-mdp>${window.MD(v)||"<small>（沒有內容）</small>"}</div></div>`;
 if(t==="days")return `<div class="ef w"><span>${f.l}</span><div class="tg2" data-k="${f.k}">${Object.entries(v||{}).map(([a,b])=>`<label><input type="checkbox" ${b?"checked":""} data-n="${esc(a)}"> 星期${esc(a)}</label>`).join("")}</div></div>`;
 if(t==="rb")return `<div class="ef w"><span>${f.l}</span><div class="rb" data-k="${f.k}">${(v||[]).map(r=>rbRow(f.cols,r)).join("")}<button type="button" class="eb" data-addrow="${f.k}">＋ 新增內容</button></div></div>`;
 if(t==="img"){const pos=f.pos?gp(o,f.pos)||"50% 50%":"",ft=f.pos&&gp(o,"coverFit")!=="fill"?"object-fit:contain;":"",[x,y]=pos.split(" ").map(parseFloat);
  return `<div class="ef w"><span>${f.l}</span><div class="imgf"><div class="pv ${f.pr||(f.pos?"big":"")}" data-pv="${f.k}" ${f.pos?`data-drag="${f.k}"`:""}>${v?`<img src="${esc(PEND[v]||v)}" style="${ft}object-position:${esc(pos)}">`:"（無）"}</div><div class="ic"><input type="file" accept="image/*" data-file="${f.k}">${f.touch?`<input type="hidden" data-k="${f.touch}" value="${esc(gp(o,f.touch)||"")}">`:""}<input type="hidden" data-k="${f.k}" value="${esc(v||"")}">
  ${f.pos?`<input type="hidden" data-k="${f.pos}" value="${esc(pos)}"><label>裁切位置　水平 <input type="range" min="0" max="100" data-px="${f.k}" value="${x}"></label><label>垂直 <input type="range" min="0" max="100" data-py="${f.k}" value="${y}"></label>`:""}
  ${f.pos?`<small>可以直接在左邊的圖上拖曳，調整要顯示的位置</small>`:""}${f.pos?`<button type="button" class="eb" data-ctr="${f.k}">置中</button>`:""}<button type="button" class="eb" data-clr="${f.k}">移除圖片</button></div></div></div>`}
 return L+`<input type="${t==="color"?"color":t}" data-k="${f.k}" value="${esc(t==="color"&&!/^#[0-9a-f]{6}$/i.test(v||"")?"#9aa3c7":v)}"></label>`}
function read(root,spec,o){spec.forEach(f=>{const el=root.querySelector(`[data-k="${f.k}"]`);if(!el)return;const t=f.t||"text";let v;
 if(t==="bool")v=el.checked;
 else if(t==="list")v=el.value.split(/[、,，]/).map(s=>s.trim()).filter(Boolean);
 else if(t==="rows")v=el.value.split("\n").map(l=>l.trim()).filter(Boolean).map(l=>{const p=l.split(/[｜|]/).map(s=>s.trim());return f.arr?f.cols.map((c,i)=>p[i]??""):Object.fromEntries(f.cols.map((c,i)=>[c,f.num&&f.num.includes(c)?+p[i]||0:p[i]??""]))});
 else if(t==="multi")v=[...el.querySelectorAll("[data-v]")].map(i=>i.dataset.v);
 else if(t==="days")v=Object.fromEntries([...el.querySelectorAll("input")].map(i=>[i.dataset.n,i.checked?1:0]));
 else if(t==="rb")v=[...el.querySelectorAll(".rr")].map(rr=>Object.fromEntries(f.cols.map(c=>{const i=rr.querySelector(`[data-c="${c.k}"]`);return[c.k,c.t==="bool"?(i.checked?1:0):c.t==="num"?+i.value||0:i.value.trim()]}))).filter(r=>f.cols.some(c=>!c.t&&r[c.k]));
 else if(t==="tog")v=[...el.querySelectorAll("input")].map(i=>[i.dataset.n,i.checked?1:0]);
 else if(t==="num")v=el.value===""?"":+el.value;else v=el.value;
 f.set?f.set(o,v):sp(o,f.k,v)})}
async function shrink(file,w,h,fmt){const webp=fmt==="webp",png=fmt==="png";const b=await createImageBitmap(file),s=Math.min(1,w/b.width,h/b.height),c=document.createElement("canvas");c.width=Math.round(b.width*s);c.height=Math.round(b.height*s);const x=c.getContext("2d");if(!webp&&!png){x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height)}x.drawImage(b,0,0,c.width,c.height);return c.toDataURL(webp?"image/webp":png?"image/png":"image/jpeg",.86)}
function wire(d,spec,o){
 const pv=k=>{const f=spec.find(x=>x.k===k),p=d.querySelector(`[data-k="${k}"]`).value,pos=f.pos?d.querySelector(`[data-k="${f.pos}"]`).value:"";const fe=f.pos&&d.querySelector('[data-k="coverFit"]'),ft=fe&&fe.value!=="fill"?"object-fit:contain;":"";d.querySelector(`[data-pv="${k}"]`).innerHTML=p?`<img src="${esc(PEND[p]||p)}" style="${ft}object-position:${esc(pos||"50% 50%")}">`:"（無）"};
 d.addEventListener("change",e=>{if(e.target.dataset.k==="coverFit"){const f=spec.find(x=>x.pos);if(f)pv(f.k)}});
 d.addEventListener("change",async e=>{const i=e.target,k=i.dataset.file;if(!k||!i.files[0])return;const f=spec.find(x=>x.k===k),[w,h]=f.max,du=await shrink(i.files[0],w,h,f.fmt),ext=/^data:image\/(\w+)/.exec(du)[1].replace("jpeg","jpg"),path=`${f.dir}/${f.nm?f.nm(o):"img"}-${Date.now().toString(36)}.${ext}`;PEND[path]=du;d.querySelector(`[data-k="${k}"]`).value=path;pv(k);
  if(f.touch){const b=await createImageBitmap(i.files[0]),c=document.createElement("canvas");c.width=c.height=180;const x=c.getContext("2d");x.fillStyle="#e8effb";x.fillRect(0,0,180,180);const s=Math.min(150/b.width,150/b.height);x.drawImage(b,(180-b.width*s)/2,(180-b.height*s)/2,b.width*s,b.height*s);const tp=`icons/touch-${Date.now().toString(36)}.png`;PEND[tp]=c.toDataURL("image/png");d.querySelector(`[data-k="${f.touch}"]`).value=tp}});
 d.addEventListener("input",e=>{if(e.target.dataset.mdta!==undefined){d.querySelector("[data-mdp]").innerHTML=window.MD(e.target.value)||"<small>（預覽會顯示在這裡）</small>";return}const k=e.target.dataset.px||e.target.dataset.py;if(!k)return;const f=spec.find(x=>x.k===k);setPos(d,f,+d.querySelector(`[data-px="${k}"]`).value,+d.querySelector(`[data-py="${k}"]`).value)});
 const addChip=(k,v)=>{const m=d.querySelector(`.mt[data-k="${k}"]`);if(v&&![...m.children].some(c=>c.dataset.v===v))m.insertAdjacentHTML("beforeend",`<span class="chip on" data-v="${esc(v)}" title="點一下移除">${esc(v)} ✕</span>`)};
 d.addEventListener("change",e=>{const k=e.target.dataset.addsel;if(k&&e.target.value){addChip(k,e.target.value);e.target.selectedOptions[0].remove();e.target.value=""}});
 d.addEventListener("keydown",e=>{const k=e.target.dataset.addnew;if(k&&e.key==="Enter"){e.preventDefault();addChip(k,e.target.value.trim());e.target.value=""}});
 d.addEventListener("click",e=>{const c=e.target.closest(".mt [data-v]");if(c)c.remove()});
 d.addEventListener("click",e=>{const mv=e.target.closest("[data-mdv]");if(!mv)return;const w=mv.closest(".mdw"),ta=w.querySelector("[data-mdta]");w.dataset.view=mv.dataset.mdv;w.querySelectorAll("[data-mdv]").forEach(b=>b.classList.toggle("pri",b===mv));if(mv.dataset.mdv==="view")w.querySelector("[data-mdp]").innerHTML=window.MD(ta.value)||"<small>（沒有內容）</small>"});
 d.addEventListener("click",e=>{const bi=e.target.closest("[data-mdi]");if(!bi)return;const ta=d.querySelector("[data-mdta]"),[,a,b,,ln]=MDB[bi.dataset.mdi],s=ta.selectionStart,en=ta.selectionEnd,v=ta.value;
  if(ln){const ls=v.lastIndexOf("\n",s-1)+1,le=(v.indexOf("\n",en)+1||v.length+1)-1,seg=v.slice(ls,le).split("\n").map(x=>a+x).join("\n");ta.value=v.slice(0,ls)+seg+v.slice(le);ta.setSelectionRange(ls,ls+seg.length)}
  else{const sel=v.slice(s,en)||"文字";ta.value=v.slice(0,s)+a+sel+b+v.slice(en);ta.setSelectionRange(s+a.length,s+a.length+sel.length)}
  ta.focus();ta.dispatchEvent(new Event("input",{bubbles:true}))});
 d.addEventListener("click",e=>{const a=e.target.dataset.addrow;if(a){e.target.insertAdjacentHTML("beforebegin",rbRow(spec.find(x=>x.k===a).cols,{}));return}if(e.target.dataset.delrow!==undefined){e.target.closest(".rr").remove();return}});
 d.addEventListener("pointerdown",e=>{const box=e.target.closest("[data-drag]"),img=box&&box.querySelector("img");if(!img)return;e.preventDefault();const f=spec.find(x=>x.k===box.dataset.drag),[x0,y0]=d.querySelector(`[data-k="${f.pos}"]`).value.split(" ").map(parseFloat),sx=e.clientX,sy=e.clientY,bw=box.clientWidth,bh=box.clientHeight,sc=Math.max(bw/img.naturalWidth,bh/img.naturalHeight),ow=img.naturalWidth*sc-bw,oh=img.naturalHeight*sc-bh;
  const mv=ev=>setPos(d,f,ow>1?Math.min(100,Math.max(0,x0-(ev.clientX-sx)/ow*100)):x0,oh>1?Math.min(100,Math.max(0,y0-(ev.clientY-sy)/oh*100)):y0),up=()=>{removeEventListener("pointermove",mv);removeEventListener("pointerup",up)};addEventListener("pointermove",mv);addEventListener("pointerup",up)});
 d.addEventListener("click",e=>{const ct=e.target.dataset.ctr;if(ct){setPos(d,spec.find(x=>x.k===ct),50,50);return}});
 d.addEventListener("click",e=>{const c=e.target.dataset.clr;if(c){d.querySelector(`[data-k="${c}"]`).value="";const f=spec.find(x=>x.k===c);if(f&&f.touch)d.querySelector(`[data-k="${f.touch}"]`).value="";pv(c)}});
 d.addEventListener("keydown",e=>{const a=e.target.dataset.add;if(a&&e.key==="Enter"){e.preventDefault();const v=e.target.value.trim();if(v){d.querySelector(`[data-k="${a}"]`).insertAdjacentHTML("beforeend",`<label><input type="checkbox" checked data-n="${esc(v)}"> ${esc(v)}</label>`);e.target.value=""}}})}
function modal(title,spec,o,ok,ex){const d=document.createElement("dialog");d.className="emd";
 d.innerHTML=`<h3>${title}</h3><div class="ff">${spec.map(f=>fld(f,o)).join("")}</div>${ex?ex.html:""}<div class="fa"><button class="eb" data-x="c">取消</button><button class="eb pri" data-x="s">確定</button></div>`;
 document.body.append(d);d.showModal();wire(d,spec,o);
 d.addEventListener("click",e=>{const x=e.target.dataset.x;if(!x)return;if(x==="c")return d.remove();read(d,spec,o);
  if(x==="s"){if(ok(o)===false)return;S.dirty=true;d.remove();render()}else if(ex){d.remove();ex.on(x,o)}});
 d.addEventListener("cancel",()=>d.remove())}

/* ---------- 各頁的欄位 ---------- */
const RUN=[{k:"title",l:"團名",w:1},{k:"status",l:"狀態",t:"sel",o:["進行中","準備中","結團"]},{k:"role",l:"身分",t:"sel",o:["KP","PL"]},{k:"kp",l:"KP"},{k:"pc",l:"PC 名"},{k:"partners",l:"遊玩夥伴"},{k:"platform",l:"平台",t:"sel",o:[["","—"],"Discord","ココフォリア","TRPG網頁版"]},{k:"start",l:"開始日",t:"date"},{k:"end",l:"結束日",t:"date"},{k:"sessions",l:"次數"},{k:"hours",l:"時長（例：8hr47min）"},{k:"moduleUrl",l:"劇本連結",w:1},{k:"_hidden",l:"要登入才看得到這筆經歷",t:"bool"},{k:"_review",l:"心得連結（登入後可點）",w:1},{k:"_log",l:"團錄連結",w:1},{k:"_room",l:"房間連結",w:1}];
const TYPES=["City探索","Closed","タイマン","回SAN本","推理"];
const typeOpts=()=>D.typeOptions=D.typeOptions||[...new Set([...TYPES,...D.modules.flatMap(m=>m.type||[])])];
const MOD=[{k:"name",l:"劇本名（原文）",w:1},{k:"alias",l:"翻譯名",w:1},{k:"author",l:"作者"},{k:"players",l:"人數（例：3~4人）"},{k:"era",l:"背景（現代／大正／特殊）"},{k:"read",l:"閱讀狀態",t:"sel",o:[["","—（不顯示）"],"未讀","已讀","讀一半"]},
 {k:"type",l:"類型（可複選，也能新增新的選項）",t:"multi",o:typeOpts,w:1,set:(o,v)=>{o.type=v;v.forEach(t=>{const L=typeOpts();if(!L.includes(t))L.push(t)})}},
 {k:"mode",l:"繼續/新規",t:"sel",o:[["","—"],"新規限","新規推奨","継続推奨","継続限","不限"]},{k:"secret",l:"有秘密 HO",t:"bool",grp:[{k:"translated",l:"有中文翻譯"}]},{k:"translated",l:"有中文翻譯",t:"bool",hide:1},{k:"url",l:"商品頁連結",w:1},{k:"hoUrl",l:"HO 診斷連結（有填，劇本頁才會出現「HO診斷」按鈕）",w:1},{k:"note",l:"備註",w:1},{k:"intro",l:"簡介（可以用 Markdown）",t:"md",r:9,w:1},{k:"coverFit",l:"封面的顯示方式",t:"sel",o:[["","完整顯示（預設；橫式、直式都不會被裁掉）"],["fill","填滿裁切（可以拖曳調整位置）"]],w:1},{k:"cover",l:"封面",t:"img",dir:"covers",max:[900,1300],pos:"coverPos"},{k:"coverPos",t:"hidden"}];
const PC=eras=>[{k:"_era",l:"年代",t:"sel",o:eras.map(e=>[e.id,e.name])},{k:"name",l:"姓名"},{k:"reading",l:"讀音／外文名"},{k:"gender",l:"性別",t:"sel",o:[["","—"],["F","女"],["M","男"]]},{k:"age",l:"年齡"},{k:"birthday",l:"生日（月-日，例：7-17）"},{k:"nation",l:"國籍"},{k:"job",l:"職業"},{k:"emoji",l:"emoji"},{k:"color",l:"代表色",t:"color"},{k:"lock",l:"有秘密資訊 🔒",t:"bool"},
 {k:"photo",l:"照片（透明背景最好）",t:"img",dir:"photos",max:[520,640],fmt:"webp",pr:"ph",nm:o=>o.id},{k:"intro",l:"介紹（可以用 Markdown）",t:"md",r:6,w:1},{k:"history",l:"經歷（符號｜劇本名｜備註，一行一筆）",t:"rows",cols:["mark","title","note"],r:4,w:1},
 {k:"ccf",l:"角卡資料（貼上 CCFOLIA 複製出來的整段內容）",t:"area",r:5,w:1,get:o=>o.ccf&&typeof o.ccf==="object"?JSON.stringify(o.ccf):o.ccf||"",set:(o,v)=>{try{o.ccf=v.trim()?JSON.parse(v):""}catch(e){o.ccf=v}}}];
const LV={red:"紅・絕對不想",yellow:"黃・可以但別詳寫",green:"綠・超喜歡",none:"沒有想法"};
const MINE=[{k:"item",l:"項目",w:1},{k:"level",l:"分類",t:"sel",o:Object.entries(LV)},{k:"note",l:"備註",w:1}];
const AXC=[{k:"l",ph:"左邊內容",f:2},{k:"pos",t:"num",min:0,max:8,ph:"分數",d:4},{k:"r",ph:"右邊內容",f:2}];
const CURC=[{k:"t",ph:"團名",f:3},{k:"role",t:"sel",o:["KP","PL"]},{k:"who",ph:"人員",f:3},{k:"pf",ph:"平台",f:2},{k:"note",ph:"備註",f:2},{k:"h",t:"bool",ph:"登入後才可見"}];
const PROF=()=>[{k:"profile.since",l:"入坑年份",t:"num"},{k:"profile.updated",l:"編輯日期"},{k:"profile.time",l:"可以遊玩的時間",w:1},{k:"profile.calendar",l:"行事曆連結",w:1},
 {k:"profile.avatar",l:"名片圖片",t:"img",dir:"avatar",max:[600,800],pr:"ph"},
 {k:"profile.favicon",l:"網站圖示（瀏覽器分頁上的小圖，建議正方形、背景透明）",t:"img",dir:"icons",max:[256,256],fmt:"png",pr:"ph",touch:"profile.touchIcon"},{k:"profile.touchIcon",t:"hidden"},
 {k:"profile.systems.main",l:"常玩系統",t:"list"},{k:"profile.systems.played",l:"玩過",t:"list"},{k:"profile.systems.interested",l:"有興趣",t:"list"},
 {k:"profile.days",l:"可以遊玩的星期",t:"days"},
 {k:"profile.relations.0.items",l:"關係",t:"tog"},{k:"profile.relations.1.items",l:"戀愛類型",t:"tog"},{k:"profile.format",l:"跑團形式",t:"tog"},{k:"profile.platforms",l:"慣用平台",t:"list"},{k:"profile.likes",l:"喜歡的劇本傾向",t:"tog"},
 {k:"profile.axes",l:"RP 與遊玩習慣（分數 0～8：0＝最左邊、8＝最右邊）",t:"rb",cols:AXC},
 ...D.current.flatMap((g,i)=>[{k:`current.${i}.title`,l:`目前團務 第 ${i+1} 組名稱`},{k:`current.${i}.rows`,l:"這一組的團務",t:"rb",cols:CURC,w:1,
  get:o=>[...g.rows.map(([t,role,who,pf,note])=>({t,role,who,pf,note,h:0})),...W.cur.filter(x=>x.g===i).map(x=>({t:x.r[0],role:x.r[1],who:x.r[2],pf:x.r[3],note:x.r[4],h:1}))],
  set:(o,v)=>{D.current[i].rows=v.filter(r=>!r.h).map(r=>[r.t,r.role,r.who,r.pf,r.note]);W.cur=W.cur.filter(x=>x.g!==i).concat(v.filter(r=>r.h).map(r=>({g:i,r:[r.t,r.role,r.who,r.pf,r.note]})))}}])];
function ruleSpec(s){const L=a=>(a||[]).map(r=>Array.isArray(r)?r.join("｜"):r).join("\n"),P=(v,pair)=>v.split("\n").map(x=>x.trim()).filter(Boolean).map(l=>pair?l.split(/[｜|]/).map(z=>z.trim()):l);
 const r=[{k:"title",l:"標題",w:1}];
 if(s.items)r.push({k:"items",l:"條列（一行一條，「名稱｜內容」用｜分隔）",t:"area",r:6,w:1,get:o=>L(o.items),set:(o,v)=>o.items=P(v,Array.isArray(s.items[0]))});
 r.push({k:"note",l:"補充（顯示成引言框，可留空）",w:1});
 (s.blocks||[]).forEach((b,i)=>{r.push({k:`blocks.${i}.h`,l:`區塊 ${i+1} 標題`,w:1},{k:`blocks.${i}.p`,l:"說明文字（可留空）",w:1});
  [["items","條列"],["ladder","階梯（範圍｜等級｜說明）"],["lang","語言（數值｜說明）"]].forEach(([key,lab])=>{if(b[key])r.push({k:`blocks.${i}.${key}`,l:lab,t:"area",r:5,w:1,get:o=>L(gp(o,`blocks.${i}.${key}`)),set:(o,v)=>sp(o,`blocks.${i}.${key}`,P(v,key!=="items"||Array.isArray(b[key][0])))})})});
 return r}

/* ---------- 各頁的動作 ---------- */
const nextId=()=>"r"+String(Math.max(0,...[...D.runs,...W.runs].map(r=>+String(r.id).slice(1)||0))+1).padStart(3,"0");
function editRun(r,h){const L=W.links[r.id]||{};modal(r.title?"編輯經歷":"新增經歷",RUN,{...r,_hidden:h,_review:L.review||"",_log:L.log||"",_room:L.room||""},o=>{
 if(!o.title.trim())return alert("請填團名"),false;const n={};for(const k in o)if(k[0]!=="_")n[k]=o[k];
 const put=a=>{const i=a.findIndex(x=>x.id===n.id);i>=0?a[i]=n:a.push(n)};if(o._hidden){D.runs=D.runs.filter(x=>x.id!==n.id);put(W.runs)}else{W.runs=W.runs.filter(x=>x.id!==n.id);put(D.runs)}
 const l=Object.fromEntries(Object.entries({review:o._review,log:o._log,room:o._room}).filter(([,v])=>v));Object.keys(l).length?W.links[n.id]=l:delete W.links[n.id]})}
function editIn(title,spec,obj,arr,isNew){modal(title,spec,structuredClone(obj),o=>{if(isNew)arr.push(o);else Object.assign(obj,o)})}
function editPC(c,e,isNew){const eras=D.pcs.eras;modal(isNew?"新增調查員":"編輯調查員",PC(eras),{...structuredClone(c),_era:e.id},o=>{const era=eras.find(x=>x.id===o._era),n={...o};delete n._era;
 if(!n.name.trim())return alert("請填姓名"),false;const i=e.cards.findIndex(x=>x.id===n.id);if(i>=0&&era===e)e.cards[i]=n;else{if(i>=0)e.cards.splice(i,1);era.cards.push(n)}})}
function editRule(i,o){modal("編輯房規",ruleSpec(o),o,x=>{D.rules[i]=x},{html:`<div class="fa" style="justify-content:flex-start;margin-top:10px"><button class="eb" data-x="ab">＋新增區塊</button>${(o.blocks||[]).map((b,j)=>`<button class="eb" data-x="db${j}">刪除區塊 ${j+1}</button>`).join("")}</div>`,
 on:(x,o)=>{x==="ab"?(o.blocks=o.blocks||[]).push({h:"新區塊",items:[]}):o.blocks.splice(+x.slice(2),1);editRule(i,o)}})}
const del=(n,f)=>{if(confirm(`確定要刪除「${n}」嗎？`)){f();S.dirty=true;render()}};
function mvPC(i,d){const{o,e}=LIST[i],a=e.cards,j=a.indexOf(o),k=j+d;if(k<0||k>=a.length)return;[a[j],a[k]]=[a[k],a[j]];S.dirty=true;render()}
const ACT={
 runs:{add:()=>editRun({id:nextId(),title:"",status:"準備中",role:"KP",kp:"太陽",pc:"",partners:"",platform:"ココフォリア",start:"",end:"",sessions:"",hours:"",moduleUrl:""},false),ed:i=>editRun(LIST[i].o,LIST[i].h),
  dl:i=>del(LIST[i].o.title,()=>{const id=LIST[i].o.id;D.runs=D.runs.filter(x=>x.id!==id);W.runs=W.runs.filter(x=>x.id!==id);delete W.links[id]})},
 mods:{add:()=>editIn("新增模組",MOD,{name:"",alias:"",author:"",players:"",era:"",type:[],secret:false,mode:"",url:"",note:"",translated:false,cover:"",intro:"",coverPos:"",coverFit:"",hoUrl:"",read:""},D.modules,true),ed:i=>editIn("編輯模組",MOD,LIST[i].o,D.modules),dl:i=>del(LIST[i].o.name,()=>D.modules.splice(LIST[i].i,1))},
 pcs:{add:()=>editPC({id:"pc-"+Date.now().toString(36),name:"",reading:"",gender:"",lock:false,birthday:"",age:"",nation:"",job:"",color:"#9aa3c7",emoji:"",history:[],photo:"",intro:"",ccf:""},D.pcs.eras[0],true),ed:i=>editPC(LIST[i].o,LIST[i].e),up:i=>mvPC(i,-1),dn:i=>mvPC(i,1),dl:i=>del(LIST[i].o.name,()=>LIST[i].e.cards=LIST[i].e.cards.filter(x=>x!==LIST[i].o))},
 mines:{add:()=>editIn("新增項目",MINE,{item:"",level:"yellow",note:""},D.mines,true),ed:i=>editIn("編輯項目",MINE,LIST[i].o,D.mines),dl:i=>del(LIST[i].o.item,()=>D.mines.splice(LIST[i].i,1))},
 rules:{add:()=>{D.rules.push({title:"新段落",items:[]});S.dirty=true;render()},ed:i=>editRule(i,structuredClone(D.rules[i])),dl:i=>del(D.rules[i].title,()=>D.rules.splice(i,1))},
 prof:{apply(){read($("#pf"),PROF(),D);S.dirty=true;st("已套用，記得按「儲存到 GitHub」")}},
 acct:{async only(){const a=$("#ea").value.trim(),p=$("#ep").value;if(!a||p.length<6)return st("帳號不能空白，密碼至少 6 個字",1);window.DEK=crypto.getRandomValues(new Uint8Array(32));const u0=await wrap(a,p,window.DEK);window.TRPG_PRIVATE.users=[u0];W.accts=[{id:u0.id,name:a.toLowerCase(),at:new Date().toISOString().slice(0,10)}];S.me=u0.id;try{sessionStorage.setItem("cred",JSON.stringify([a,p]))}catch(e){}S.dirty=true;st("已更換。請按右上角「儲存到 GitHub」")},
  rm(i){const x=ACC()[i];if(x.id===S.me)return alert("不能刪除目前正在使用的帳號。");if(confirm(`刪除帳號「${x.name}」後，對方就不能再用它登入網站了。\n（如果擔心對方已經存過舊的檔案，請改用下面的「設為唯一帳號」更換金鑰。）\n確定刪除嗎？`)){window.TRPG_PRIVATE.users=window.TRPG_PRIVATE.users.filter(u=>u.id!==x.id);W.accts=W.accts.filter(a=>a.id!==x.id);S.dirty=true;render()}},
  async add(){const a=$("#ea").value.trim(),p=$("#ep").value;if(!a||p.length<6)return st("帳號不能空白，密碼至少 6 個字",1);const u=await wrap(a,p,window.DEK);window.TRPG_PRIVATE.users=[...window.TRPG_PRIVATE.users.filter(x=>x.id!==u.id),u];W.accts=[...W.accts.filter(x=>x.id!==u.id),{id:u.id,name:a.toLowerCase(),at:new Date().toISOString().slice(0,10)}];S.dirty=true;st("已新增（或更新）。請按右上角「儲存到 GitHub」")}},
 gh:{save(){cfg.repo=$("#g1").value.trim();cfg.branch=$("#g2").value.trim()||"main";cfg.token=$("#g3").value.trim();try{localStorage.setItem("ghcfg",JSON.stringify(cfg))}catch(e){}st("已存在這個瀏覽器")},
  async test(){ACT.gh.save();try{const r=await fetch(`https://api.github.com/repos/${cfg.repo}`,{headers:{Authorization:"Bearer "+cfg.token}});st(r.ok?"✓ 連線成功："+(await r.json()).full_name:"✗ 連線失敗（"+r.status+"）：請檢查專案名稱和存取碼",!r.ok)}catch(e){st("✗ "+e.message,1)}}}};

/* ---------- 畫面 ---------- */
const ACC=()=>window.TRPG_PRIVATE.users.map(u=>W.accts.find(a=>a.id===u.id)||{id:u.id,name:"（舊帳號，沒有記錄名稱）",at:""});
const TABS=[["prof","名片"],["rules","房規"],["runs","經歷"],["pcs","調查員"],["mines","地雷"],["mods","模組"],["acct","帳號"],["gh","GitHub 設定"]];
const st=(m,err)=>{S.msg=m;const e=$("#est");if(e){e.textContent=m;e.style.color=err?"var(--red)":""}};
const listHtml=rows=>rows.map((r,i)=>(r.m+r.s).toLowerCase().includes(S.q.toLowerCase())?`<div class="li"><div><b>${esc(r.m)}</b><small>${esc(r.s)}</small></div>${r.mv?`<button class="eb" data-act="up" data-i="${i}" title="往前移">↑</button><button class="eb" data-act="dn" data-i="${i}" title="往後移">↓</button>`:""}<button class="eb" data-act="ed" data-i="${i}">編輯</button><button class="eb" data-act="dl" data-i="${i}">刪除</button></div>`:"").join("");
const lp=(rows,lab)=>{LIST=rows;return `<div class="tb"><button class="eb pri" data-act="add">＋ ${lab}</button><input id="eq" type="search" placeholder="搜尋" value="${esc(S.q)}"></div><div class="ls" id="ls">${listHtml(rows)}</div>`};
function pane(){const p=$("#epane"),t=S.tab;
 if(t==="runs")p.innerHTML=lp([...D.runs.map(o=>({o,h:0})),...W.runs.map(o=>({o,h:1}))].sort((a,b)=>(b.o.start||"9").localeCompare(a.o.start||"9")).map(x=>({...x,m:(x.h?"🔒 ":"")+x.o.title,s:`${x.o.role}・${x.o.status}・${x.o.start||"未開始"}`})),"新增經歷");
 else if(t==="mods")p.innerHTML=lp(D.modules.map((o,i)=>({o,i,m:o.name,s:[o.author,o.players,o.type.join("／"),{"未讀":"× 未讀","已讀":"○ 已讀","讀一半":"△ 讀一半"}[o.read]].filter(Boolean).join("・")})),"新增模組");
 else if(t==="pcs")p.innerHTML=lp(D.pcs.eras.flatMap(e=>e.cards.map(o=>({o,e,m:o.name,s:e.name+"・"+(o.job||""),mv:1}))),"新增調查員");
 else if(t==="mines")p.innerHTML=`<label class="ef w" style="margin-bottom:12px"><span>其他備註（顯示在地雷頁下方）</span><textarea id="rmk" rows="3">${esc(D.mineRemark)}</textarea></label>`+lp(D.mines.map((o,i)=>({o,i,m:o.item,s:LV[o.level]+(o.note?"・"+o.note:"")})),"新增項目");
 else if(t==="rules")p.innerHTML=lp(D.rules.map((o,i)=>({o,i,m:o.title,s:`${(o.items||[]).length} 條・${(o.blocks||[]).length} 個區塊`})),"新增段落");
 else if(t==="prof"){const sp=PROF();p.innerHTML=`<div id="pf"><div class="ff">${sp.map(f=>fld(f,D)).join("")}</div></div><div class="fa"><button class="eb pri" data-act="apply">套用變更</button></div>`;wire($("#pf"),sp,D)}
 else if(t==="acct")p.innerHTML=`<h3>帳號（目前共 ${ACC().length} 個）</h3><div class="ls" style="margin-bottom:14px">${ACC().map((a,i)=>`<div class="li"><div><b>${esc(a.name)}${a.id===S.me?" ・目前登入中":""}</b><small>${a.at?"建立於 "+esc(a.at):"建立日期沒有記錄"}</small></div><button class="eb" data-act="rm" data-i="${i}">刪除</button></div>`).join("")}</div><p class="ep">登入網站用的帳號密碼。「設為唯一帳號」會換掉所有舊帳號（包含預覽用的），並更換加密金鑰；「新增帳號」可以多給朋友一組。密碼不會存在任何地方，忘記就只能重設。</p><div class="ff"><label class="ef"><span>帳號</span><input id="ea" autocomplete="off"></label><label class="ef"><span>密碼（至少 6 個字）</span><input id="ep" type="password" autocomplete="new-password"></label></div><div class="fa" style="justify-content:flex-start"><button class="eb pri" data-act="only">設為唯一帳號</button><button class="eb" data-act="add">新增／更新一個帳號</button></div>`;
 else p.innerHTML=`<h3>GitHub 設定</h3><p class="ep">儲存時，網站會用這組資訊把修改寫回你的 GitHub 專案。存取碼只會存在這台電腦的瀏覽器，不會上傳。到 GitHub → 右上角頭像 → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token，Repository access 選「Only select repositories」並選這個專案，Permissions 的 Contents 設為「Read and write」。</p><div class="ff"><label class="ef"><span>專案（帳號/專案名）</span><input id="g1" value="${esc(cfg.repo)}"></label><label class="ef"><span>分支</span><input id="g2" value="${esc(cfg.branch)}"></label><label class="ef w"><span>存取碼（token）</span><input id="g3" type="password" value="${esc(cfg.token)}" autocomplete="off"></label></div><div class="fa" style="justify-content:flex-start"><button class="eb pri" data-act="test">儲存並測試連線</button></div>`}
function shell(){let d=$("#ec");if(!d){d=document.createElement("dialog");d.id="ec";document.body.append(d)}return d}
function render(){const d=shell(),old=$("#epane"),top=S.reset||!old?0:old.scrollTop;S.reset=0;d.innerHTML=`<div class="eh"><b>✎ 編輯台</b><span id="est">${esc(S.msg)}</span><button class="eb pri" data-a="save">儲存到 GitHub${S.dirty?" ●":""}</button><button class="eb" data-a="close">關閉</button></div><div class="ebody"><nav>${TABS.map(([k,l])=>`<button data-t="${k}" class="${S.tab===k?"on":""}">${l}</button>`).join("")}</nav><div id="epane"></div></div>`;pane();$("#epane").scrollTop=top;if(!d.open)d.showModal();
 d.onclick=e=>{const t=e.target.closest("[data-t],[data-a],[data-act]");if(!t)return;if(t.dataset.t){S.tab=t.dataset.t;S.q="";S.reset=1;render()}else if(t.dataset.a==="save")save();else if(t.dataset.a==="close")close();else ACT[S.tab][t.dataset.act](+t.dataset.i)};
 d.oninput=e=>{if(e.target.id==="eq"){if(e.isComposing)return;S.q=e.target.value;$("#ls").innerHTML=listHtml(LIST)}else if(e.target.id==="rmk"){D.mineRemark=e.target.value;S.dirty=true}};
 d.oncompositionend=e=>{if(e.target.id==="eq"){S.q=e.target.value;$("#ls").innerHTML=listHtml(LIST)}}}
async function close(){window.TRPG_PRIVATE=await buildPriv(window.TRPG_PRIVATE.users);document.querySelectorAll("#ec,dialog.emd").forEach(x=>{x.close();x.remove()});window.APP.reboot()}

/* ---------- 儲存到 GitHub ---------- */
async function put(path,b64,msg){const base=`https://api.github.com/repos/${cfg.repo}/contents/${encodeURI(path)}`,H={Authorization:"Bearer "+cfg.token,Accept:"application/vnd.github+json"};
 const g=await fetch(`${base}?ref=${cfg.branch}&t=${Date.now()}`,{headers:H});let sha;if(g.ok)sha=(await g.json()).sha;else if(g.status!==404)throw new Error(`讀取 ${path} 失敗（${g.status}）`);
 const r=await fetch(base,{method:"PUT",headers:H,body:JSON.stringify({message:msg,content:b64,branch:cfg.branch,...(sha?{sha}:{})})});if(!r.ok)throw new Error(`寫入 ${path} 失敗（${r.status}）：${(await r.json()).message||""}`)}
async function save(){if(!cfg.token||!cfg.repo){S.tab="gh";render();return st("請先填寫 GitHub 專案和存取碼",1)}
 try{st("儲存中…請不要關閉視窗");const priv=await buildPriv(window.TRPG_PRIVATE.users),js=JSON.stringify(D);
  for(const[p,u]of Object.entries(PEND))if(js.includes(p))await put(p,u.split(",")[1],"更新圖片");
  await put("private.js",tob(te.encode("// 加密後的私人內容。沒有帳號密碼看不到\nwindow.TRPG_PRIVATE="+JSON.stringify(priv)+";\n")),"更新私人內容");
  await put("data.js",tob(te.encode(HEAD+"window.TRPG = "+JSON.stringify(D,null,1)+";\n")),"更新網站內容");
  window.TRPG_PRIVATE=priv;S.dirty=false;render();st("✓ 已儲存。網站約 1～2 分鐘後會更新")}catch(e){st("✗ "+e.message,1)}}

/* ---------- 樣式與啟動 ---------- */
const css=document.createElement("style");css.textContent=`#ec{width:min(980px,96vw);height:90vh;max-width:none;padding:0;border:0;border-radius:16px;background:var(--bg);color:var(--ink);overflow:hidden}#ec[open]{display:flex;flex-direction:column}
.eh{display:flex;align-items:center;gap:10px;padding:12px 18px;border-bottom:1px solid var(--line);background:var(--paper)}.eh b{font:900 18px var(--serif)}.eh #est{flex:1;font-size:13px;color:var(--mute)}
.ebody{flex:1;display:flex;min-height:0}.ebody nav{display:flex;flex-direction:column;gap:2px;padding:10px;border-right:1px solid var(--line);background:var(--paper);min-width:112px}
.ebody nav button{font:inherit;text-align:left;border:0;background:none;color:var(--ink);padding:6px 12px;border-radius:8px;cursor:pointer;white-space:nowrap}.ebody nav .on{background:var(--sun);color:var(--on-sun);font-weight:700}#epane{flex:1;overflow:auto;padding:18px 22px}
.eb{font:inherit;font-size:14px;padding:3px 14px;border-radius:99px;border:1px solid var(--line);background:var(--paper);color:var(--ink);cursor:pointer}.eb.pri{background:var(--ink);color:var(--paper);border-color:var(--ink)}
.emd{width:min(720px,94vw);max-height:90vh;overflow:auto;border:0;border-radius:16px;padding:20px 24px;background:var(--paper);color:var(--ink)}.emd::backdrop{background:rgba(10,14,35,.55)}
#ec input:not([type=checkbox]):not([type=range]):not([type=file]):not([type=hidden]),#ec textarea,#ec select,.emd input:not([type=checkbox]):not([type=range]):not([type=file]):not([type=hidden]),.emd textarea,.emd select{font:inherit;font-size:14px;padding:5px 10px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink);width:100%}
.tb{display:flex;gap:10px;margin-bottom:12px}.tb input{flex:1}.ls .li{display:flex;align-items:center;gap:8px;padding:8px 12px;background:var(--paper);border:1px solid var(--line);border-radius:10px;margin-bottom:6px}.li div{flex:1;min-width:0}.li b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.li small{color:var(--mute)}
.ff{display:grid;grid-template-columns:1fr 1fr;gap:10px 14px}.ef{display:flex;flex-direction:column;gap:3px;font-size:13px;color:var(--mute)}.ef.w{grid-column:1/-1}.ef.ck{flex-direction:row;align-items:center;gap:8px;color:var(--ink);font-size:14px}.tg2{display:flex;flex-wrap:wrap;gap:6px 14px;color:var(--ink);font-size:14px}.fa{display:flex;justify-content:flex-end;gap:10px;margin-top:16px}.ep{font-size:14px;color:var(--mute)}
.rb{display:flex;flex-direction:column;gap:6px;align-items:flex-start}.rr{display:flex;gap:6px;align-items:center;width:100%}#ec .rr{flex-wrap:nowrap}#ec .rr input:not([type=checkbox]){width:auto !important;flex:1 1 0 !important;min-width:0 !important}#ec .rr input[type=number]{flex:none !important;width:80px !important}#ec .rr select{width:auto !important;flex:none !important}#ec .rr .eb{flex:none}.mt{display:flex;flex-wrap:wrap;gap:6px;min-height:28px;margin-bottom:10px}.mt .chip{cursor:pointer}.mtc{display:flex;gap:8px}.mtc select{width:auto !important;flex:none}.rr label{font-size:13px;color:var(--ink);white-space:nowrap;display:flex;gap:4px;align-items:center}.ck2{flex-direction:row;gap:20px;align-items:center;align-self:end;padding-bottom:7px;color:var(--ink);font-size:14px;flex-wrap:wrap}.ck2 label{display:flex;gap:6px;align-items:center}
.mdt{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:4px}.mdt .eb{min-width:34px;padding:2px 10px}.mdsw{margin-left:auto;display:flex;gap:6px}.mdw[data-view=edit] .mdp{display:none}.mdw[data-view=view] textarea{display:none}.mdw[data-view=view] [data-mdi]{opacity:.35;pointer-events:none}.mdp{border:1px solid var(--line);border-radius:8px;padding:8px 14px;min-height:150px;max-height:340px;overflow:auto;background:var(--bg);color:var(--ink)}.pv.big{width:140px;aspect-ratio:5/7}.pv.big{cursor:grab;touch-action:none;user-select:none}.pv img{pointer-events:none}
.imgf{display:flex;gap:14px;align-items:flex-start}.pv{width:170px;aspect-ratio:16/10;border-radius:8px;background:var(--bg);overflow:hidden;display:grid;place-items:center;color:var(--mute);flex:none;position:relative}.pv.ph{width:110px;aspect-ratio:4/5}.pv img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.pv.ph img{object-fit:contain}.ic{display:flex;flex-direction:column;gap:6px;align-items:flex-start}
@media(max-width:700px){.ff{grid-template-columns:1fr}.ebody{flex-direction:column}.ebody nav{flex-direction:row;overflow-x:auto;border-right:0;border-bottom:1px solid var(--line)}}`;document.head.append(css);
window.addEventListener("beforeunload",e=>{if(S.dirty){e.preventDefault();e.returnValue=""}});
window.TRPG_EDIT={async open(){const p=window.APP.priv();W={links:structuredClone(p.links||{}),runs:structuredClone(p.runs||[]),cur:structuredClone(p.cur||[]),accts:structuredClone(p.accts||[])};
 S.me="";try{const c=JSON.parse(sessionStorage.getItem("cred")||"null");if(c){S.me=await idOf(c[0]);if(window.TRPG_PRIVATE.users.some(u=>u.id===S.me)&&!W.accts.some(x=>x.id===S.me))W.accts.push({id:S.me,name:c[0].trim().toLowerCase(),at:""})}}catch(e){}render()}};
})();
