document.addEventListener('DOMContentLoaded',function(){
const CATOPTS=["Cleanser","Toner","Serum","Moisturiser","Sunscreen","Eye Care","Exfoliant","Face Oil","Essence","Lip Care"];
const ST={active:{lbl:"Active",c:"#6B7D6E",bg:"#EEF1EE"},expiring:{lbl:"Expiring Soon",c:"#8B6914",bg:"#F5EDD4"},expired:{lbl:"Expired",c:"#8B3A3A",bg:"#F5E4E4"},low:{lbl:"Low Stock",c:"#4A6B8A",bg:"#E4EDF5"}};
const PRI={High:{c:"#8B3A3A",bg:"#F5E4E4",bar:"#C97878"},Medium:{c:"#8B6914",bg:"#F5EDD4",bar:"#C9A96E"},Low:{c:"#5A6B5A",bg:"#E8EEE8",bar:"#8FAF90"}};
const KEY="skincare_v5",BKEY="skincare_lastExport",DEF_TABS=["inventory","shopping","routine","journal"];
const DEF_PRODS=[
  {id:1,name:"Vitamin C Brightening Serum",brand:"Minimalist",category:"Serum",step:"Step 3 – AM",size:30,pdate:"2025-01-10",edate:"2026-01-10",odate:"",pao:12,qty:1,price:699,notes:"Use within 3 months of opening",photo:""},
  {id:2,name:"Niacinamide 10% + Zinc 1%",brand:"Minimalist",category:"Serum",step:"Step 3 – AM/PM",size:30,pdate:"2025-02-05",edate:"2026-08-05",odate:"",pao:12,qty:2,price:599,notes:"Helps with pores & sebum",photo:""},
  {id:3,name:"Ceramide Moisturiser",brand:"CeraVe",category:"Moisturiser",step:"Step 4 – PM",size:88,pdate:"2024-11-15",edate:"2026-11-15",odate:"",pao:12,qty:1,price:899,notes:"Fragrance-free, gentle",photo:""},
  {id:4,name:"SPF 50+ Sunscreen PA++++",brand:"Re'equil",category:"Sunscreen",step:"Step 5 – AM",size:80,pdate:"2025-03-01",edate:"2026-03-01",odate:"",pao:12,qty:2,price:545,notes:"Reapply every 2 hrs outdoors",photo:""},
  {id:5,name:"Gentle Foaming Cleanser",brand:"Cetaphil",category:"Cleanser",step:"Step 1 – AM/PM",size:250,pdate:"2025-01-20",edate:"2027-01-20",odate:"",pao:24,qty:1,price:425,notes:"Low pH, suitable daily use",photo:""},
  {id:6,name:"Retinol 0.3% Serum",brand:"Minimalist",category:"Serum",step:"Step 3 – PM",size:30,pdate:"2024-12-01",edate:"2025-12-01",odate:"",pao:12,qty:1,price:649,notes:"Introduce slowly",photo:""},
  {id:7,name:"Rose Water Toner",brand:"Forest Essentials",category:"Toner",step:"Step 2 – AM/PM",size:200,pdate:"2025-04-10",edate:"2026-04-10",odate:"",pao:12,qty:1,price:850,notes:"Hydrating & soothing",photo:""},
  {id:8,name:"AHA 25% + BHA 2% Peeling Solution",brand:"The Ordinary",category:"Exfoliant",step:"Weekly",size:30,pdate:"2025-02-14",edate:"2026-02-14",odate:"",pao:12,qty:1,price:799,notes:"Max 10 min; PM only",photo:""},
  {id:9,name:"Eye Cream SPF",brand:"Kiehl's",category:"Eye Care",step:"Step 4 – AM",size:14,pdate:"2025-03-20",edate:"2026-09-20",odate:"",pao:12,qty:1,price:3200,notes:"Pat gently around orbital bone",photo:""},
  {id:10,name:"Hyaluronic Acid 2% + B5",brand:"The Ordinary",category:"Serum",step:"Step 2 – AM/PM",size:30,pdate:"2025-04-01",edate:"2026-10-01",odate:"",pao:12,qty:3,price:379,notes:"Apply on damp skin",photo:""},
  {id:11,name:"Face Oil (Rosehip)",brand:"Plum",category:"Face Oil",step:"Step 5 – PM",size:30,pdate:"2024-10-01",edate:"2025-10-01",odate:"",pao:12,qty:1,price:595,notes:"Speeds up skin repair",photo:""},
  {id:12,name:"Micellar Cleansing Water",brand:"Simple",category:"Cleanser",step:"Step 1 – AM",size:400,pdate:"2025-01-05",edate:"2027-07-05",odate:"",pao:24,qty:1,price:365,notes:"No-rinse; great for lazy mornings",photo:""},
];
const DEF_SHOP=[
  {id:1,name:"Snail Mucin Essence",brand:"COSRX",category:"Essence",priority:"High",price:1299,where:"Nykaa / Amazon",notes:"96% Snail Secretion Filtrate",purchased:false},
  {id:2,name:"Barrier Repair Moisturiser",brand:"Dr. G",category:"Moisturiser",priority:"Medium",price:1800,where:"MyGlamm",notes:"For compromised skin days",purchased:false},
  {id:3,name:"Azelaic Acid 10%",brand:"Paula's Choice",category:"Serum",priority:"Low",price:2200,where:"Paula's Choice IN",notes:"For PIH & redness",purchased:false},
  {id:4,name:"Lip SPF Balm",brand:"dot & key",category:"Lip Care",priority:"High",price:349,where:"Nykaa",notes:"Tinted + SPF 30",purchased:false},
  {id:5,name:"Enzyme Powder Cleanser",brand:"Hanskin",category:"Cleanser",priority:"Low",price:950,where:"Amazon",notes:"Once-weekly deep cleanse",purchased:false},
];
const DEF_ROUT=[
  {id:1,step:"01",name:"Cleanser",category:"",am:"Cetaphil Gentle Foaming Cleanser",pm:"Simple Micellar Cleansing Water"},
  {id:2,step:"02",name:"Toner",category:"",am:"Rose Water Toner",pm:"HA 2% + B5 on damp skin"},
  {id:3,step:"03",name:"Serum",category:"",am:"Vitamin C Serum",pm:"Retinol 0.3% OR Niacinamide"},
  {id:4,step:"04",name:"Eye Care",category:"",am:"Kiehl's Eye Cream SPF",pm:"Kiehl's Eye Cream SPF"},
  {id:5,step:"05",name:"Moisturiser",category:"",am:"CeraVe Ceramide Moisturiser",pm:"CeraVe + Rosehip Oil"},
  {id:6,step:"06",name:"Sunscreen",category:"",am:"Re'equil SPF 50+ PA++++",pm:"—"},
];
const DEF_WEEK=[{id:1,freq:"Weekly",name:"AHA/BHA Exfoliant",note:"The Ordinary Peeling Solution – max 10 min, PM only"},{id:2,freq:"Monthly",name:"Face Mask",note:"Clay mask or hydrating sheet mask"}];

function ld(){try{const d=localStorage.getItem(KEY);return d?JSON.parse(d):null;}catch(e){return null;}}
function sd(){try{localStorage.setItem(KEY,JSON.stringify({prods,shop,rout,week,tabOrder,shopCatOrder,budget,journal,darkMode,cIC,cSC,cRC}));}catch(e){}}
function gle(){try{return Number(localStorage.getItem(BKEY)||0);}catch(e){return 0;}}
function sle(){try{localStorage.setItem(BKEY,Date.now());}catch(e){}}
const st=ld();
let prods=st?.prods||JSON.parse(JSON.stringify(DEF_PRODS));
let shop=st?.shop||JSON.parse(JSON.stringify(DEF_SHOP));
let rout=st?.rout||JSON.parse(JSON.stringify(DEF_ROUT));
let week=st?.week||JSON.parse(JSON.stringify(DEF_WEEK));
let tabOrder=st?.tabOrder||[...DEF_TABS];
let shopCatOrder=st?.shopCatOrder||[];
let budget=st?.budget||0;
let journal=st?.journal||[];
let darkMode=st?.darkMode||false;
let cIC=st?.cIC||[];let cSC=st?.cSC||[];let cRC=st?.cRC||[];
prods=prods.map(p=>({odate:"",pao:12,photo:"",...p}));
shop=shop.map(s=>({purchased:false,...s}));
rout=rout.map(r=>({category:"",...r}));
let curTab=tabOrder[0]||"inventory";
let srch="",catF="All",shopSrch="",routSrch="",jSrch="";
let invSort="none",shopSort="none";
let epId=null,esId=null,erId=null,ewId=null,ejId=null;
const coll=new Set();
let batchMode=false;
const batchSel=new Set();
let cse=0,bda=0,_ccb=null,_cpc=null,_cpb64="",_jmood="";
const TODAY=new Date().toISOString().slice(0,10);
function lc(){try{return JSON.parse(localStorage.getItem("sk_comp")||"{}");}catch(e){return{};}}
function sc(c){try{localStorage.setItem("sk_comp",JSON.stringify(c));}catch(e){}}
let comp=lc();
function lstr(){try{return JSON.parse(localStorage.getItem("sk_streak")||"{}");}catch(e){return{};}}
function sstr(s){try{localStorage.setItem("sk_streak",JSON.stringify(s));}catch(e){}}
function calcStreak(){
  const s=lstr();const tot=rout.length*2;
  const done=rout.reduce((a,r)=>{if(comp[`${TODAY}_${r.id}_am`])a++;if(comp[`${TODAY}_${r.id}_pm`])a++;return a;},0);
  if(tot>0&&done===tot&&s.last!==TODAY){
    const yest=new Date();yest.setDate(yest.getDate()-1);const ys=yest.toISOString().slice(0,10);
    const ns=s.last===ys?(s.n||0)+1:1;sstr({n:ns,last:TODAY});return ns;
  }
  return s.n||0;
}
const $=id=>document.getElementById(id);
const fmt=n=>"₹"+Number(n).toLocaleString("en-IN");
const dl=d=>Math.floor((new Date(d)-new Date())/86400000);
const so=(d,q)=>d<0?"expired":d<90?"expiring":q<=1?"low":"active";
function pe(od,pao){if(!od||!pao)return null;const d=new Date(od);d.setMonth(d.getMonth()+Number(pao));return d.toISOString().slice(0,10);}
function ee(p){const x=pe(p.odate,p.pao);if(!x)return p.edate;if(!p.edate)return x;return x<p.edate?x:p.edate;}
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2000);}
function sov(id){$(id).classList.remove("hi");}function hov(id){$(id).classList.add("hi");}
function save(){sd();cse++;clearTimeout(save._t);save._t=setTimeout(checkBR,1500);}
function checkBR(){
  if(Date.now()-bda<600000)return;
  const last=gle(),days=(Date.now()-last)/86400000,never=last===0;
  let msg=null;
  if(never&&cse>=5)msg="You haven't backed up yet.";
  else if(!never&&days>3)msg="Last backup was "+Math.floor(days)+" days ago.";
  else if(cse>=5)msg=cse+" changes since last backup.";
  if(msg){$("backupMsg").textContent=msg;$("backupBanner").classList.remove("hi");}
}
function applyDark(){document.documentElement.setAttribute("data-theme",darkMode?"dark":"light");}
applyDark();

/* DRAG ENGINE */
const D={el:null,con:null,gd:null,sd:null,cb:null,si:-1,di:-1,oy:0,sc:null};
function mg(item,ty){const g=document.getElementById("_g");if(g)g.remove();const r=item.getBoundingClientRect();D.oy=ty-r.top;const c=item.cloneNode(true);c.id="_g";c.style.cssText=`position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;z-index:9999;pointer-events:none;opacity:.9;box-shadow:0 8px 28px rgba(0,0,0,.2);transform:scale(1.02);border-radius:7px;background:var(--wh)`;document.body.appendChild(c);}
function rg(){const g=document.getElementById("_g");if(g)g.remove();}
function mvg(ty){const g=document.getElementById("_g");if(g)g.style.top=(ty-D.oy)+"px";}
function gl(){let l=document.getElementById("_dl");if(!l){l=document.createElement("div");l.id="_dl";l.style.cssText="position:fixed;left:14px;right:14px;height:3px;background:#8C7B75;border-radius:2px;z-index:9998;pointer-events:none;display:none";document.body.appendChild(l);}return l;}
function sl(y){const l=gl();l.style.display="block";l.style.top=(y-1)+"px";}
function hl(){const l=gl();if(l)l.style.display="none";}
function cd(ty){const items=Array.from(D.con.querySelectorAll(":scope > .di"));let idx=items.length,ly=null;for(let i=0;i<items.length;i++){if(items[i]===D.el)continue;const r=items[i].getBoundingClientRect();if(ty<r.top+r.height/2){idx=i;ly=r.top;break;}else ly=r.bottom;}if(ly!==null)sl(Math.max(60,Math.min(window.innerHeight-10,ly)));return idx;}
function ed(){if(!D.el)return;D.el.classList.remove("dragging");rg();hl();const data=D.gd();const mv=data.splice(D.si,1)[0];let fi=D.di>D.si?D.di-1:D.di;fi=Math.max(0,Math.min(fi,data.length));data.splice(fi,0,mv);D.sd(data);const cb=D.cb;D.el=null;D.con=null;cb();}
document.addEventListener("touchmove",e=>{if(!D.el)return;e.preventDefault();const y=e.touches[0].clientY;mvg(y);D.di=cd(y);if(D.sc){const sr=D.sc.getBoundingClientRect();if(y>sr.bottom-70)D.sc.scrollTop+=10;else if(y<sr.top+70)D.sc.scrollTop-=10;}},{passive:false});
document.addEventListener("touchend",ed);document.addEventListener("touchcancel",ed);
function mdr(con,gd,sd,cb){con.addEventListener("touchstart",e=>{const h=e.target.closest(".dh");if(!h)return;const item=h.closest(".di");if(!item||!con.contains(item))return;e.preventDefault();D.el=item;D.con=con;D.gd=gd;D.sd=sd;D.cb=cb;D.sc=$("scrollArea");D.si=Array.from(con.querySelectorAll(":scope > .di")).indexOf(item);D.di=D.si;item.classList.add("dragging");mg(item,e.touches[0].clientY);},{passive:false});}

/* NAV */
function ac(){return prods.filter(p=>{const d=dl(ee(p));return["expiring","expired","low"].includes(so(d,p.qty));}).length;}
function rp(){const tot=rout.length*2;const done=rout.reduce((a,r)=>{if(comp[`${TODAY}_${r.id}_am`])a++;if(comp[`${TODAY}_${r.id}_pm`])a++;return a;},0);return{done,tot};}
function renderNav(){
  const lbl={inventory:"Inventory",shopping:"Shopping",routine:"Routine",journal:"Journal"};
  const alrt=ac();const{done,tot}=rp();
  $("navBar").innerHTML=tabOrder.map(t=>{
    let dot="";
    if(t==="inventory"&&alrt>0)dot=`<span class="ntab-dot"></span>`;
    if(t==="routine"&&done<tot)dot=`<span class="ntab-dot" style="background:rgba(255,255,255,.35)"></span>`;
    return `<button class="nbtn ${curTab===t?"on":""}" data-tab="${t}">${lbl[t]||t}${dot}</button>`;
  }).join("");
  $("navBar").querySelectorAll(".nbtn").forEach(b=>b.addEventListener("click",()=>switchTab(b.dataset.tab)));
}
function switchTab(t){
  curTab=t;
  ["inventory","shopping","routine","journal"].forEach(x=>$("tab-"+x).classList.toggle("hi",x!==t));
  $("btnExport").classList.toggle("hi",t!=="inventory");
  $("btnImport").classList.toggle("hi",t!=="inventory");
  $("btnBatch").classList.toggle("hi",t!=="inventory");
  $("scrollArea").scrollTop=0;renderNav();
  if(t==="shopping")renderShop();
  if(t==="routine")renderRout();
  if(t==="journal")renderJournal();
}

/* INVENTORY */
function renderStats(){
  const vs=prods.map(p=>so(dl(ee(p)),p.qty));
  const val=prods.reduce((s,p)=>s+p.qty*p.price,0);
  const alrt=vs.filter(s=>["expiring","expired","low"].includes(s)).length;
  $("statsRow").innerHTML=[
    {lbl:"Products",val:prods.length,dot:"#3C3C3C"},
    {lbl:"Value",val:fmt(val),dot:"#6B7D6E"},
    {lbl:"Expiring",val:vs.filter(s=>s==="expiring").length,dot:"#8B6914"},
    {lbl:"⚠ Alerts",val:alrt,dot:"#8B3A3A"},
  ].map(r=>`<div class="stat"><div class="sdot" style="background:${r.dot}"></div><div class="sval">${r.val}</div><div class="slbl">${r.lbl}</div></div>`).join("");
}
function renderCats(){
  const used=[...new Set(prods.map(p=>p.category).filter(Boolean))].sort();
  const all=["All",...used];
  if(catF!=="All"&&!used.includes(catF))catF="All";
  $("catsRow").innerHTML=all.map(c=>`<button class="pill ${catF===c?"on":""}" data-cat="${c}">${c}</button>`).join("");
}
const IS=[{key:"name",lbl:"Name A–Z"},{key:"expiry",lbl:"Expiry ↑"},{key:"price",lbl:"Price ↑"},{key:"category",lbl:"Category"},{key:"status",lbl:"Expiring first"}];
function renderISB(){$("invSortBar").innerHTML=`<span class="sortbar-lbl">Sort</span>`+IS.map(s=>`<button class="spill ${invSort===s.key?"on":""}" data-isort="${s.key}">${s.lbl}</button>`).join("");$("invDragHint").style.display=invSort==="none"?"":"none";}
function sP(list){if(invSort==="none")return list;const s=[...list];if(invSort==="name")s.sort((a,b)=>a.name.localeCompare(b.name));if(invSort==="expiry")s.sort((a,b)=>new Date(ee(a))-new Date(ee(b)));if(invSort==="price")s.sort((a,b)=>a.price-b.price);if(invSort==="category")s.sort((a,b)=>(a.category||"").localeCompare(b.category||""));if(invSort==="status"){const o={expired:0,expiring:1,low:2,active:3};s.sort((a,b)=>o[so(dl(ee(a)),a.qty)]-o[so(dl(ee(b)),b.qty)]);}return s;}
function renderProds(){
  renderISB();
  let list=prods.filter(p=>{const q=srch.toLowerCase();return(p.name.toLowerCase().includes(q)||p.brand.toLowerCase().includes(q))&&(catF==="All"||p.category===catF);});
  list=sP(list);const con=$("productList");
  if(!list.length){con.innerHTML=`<div class="empty">No products found</div>`;return;}
  con.innerHTML=list.map(p=>{
    const ed2=ee(p),d=dl(ed2),s=ST[so(d,p.qty)];
    const dc=d<0?"dexp":d<90?"dwarn":"dok";
    const sk=so(d,p.qty);
    const bc=sk==="expiring"?" expiring-card":sk==="expired"?" expired-card":sk==="low"?" lowstock-card":"";
    const sel=batchSel.has(p.id)?" selected-card":"";
    const paoi=p.odate&&p.pao?`<span class="chip" style="background:#EEF1EE;color:#6B7D6E">PAO ${p.pao}m</span>`:"";
    return `<div class="di card${bc}${sel}" data-id="${p.id}" onclick="hCC(${p.id},event)">
      <div class="card-img">${p.photo?`<img src="${p.photo}" alt=""/>`:`<div class="card-img-ph">🧴</div>`}</div>
      <div class="card-body">
        <div class="ctop"><div><div class="cname">${p.name}</div><div class="cbrand">${p.brand}</div></div><span class="badge" style="color:${s.c};background:${s.bg}">${s.lbl}</span></div>
        <div class="cmeta"><span class="chip">${p.category}</span>${p.step?`<span class="chip">${p.step}</span>`:""}${p.size?`<span class="chip">${p.size}ml</span>`:""}${paoi}<span class="${dc}">${d<0?Math.abs(d)+"d ago":d+"d left"}</span></div>
        <div class="cbot"><div class="cprice">${fmt(p.qty*p.price)} <span style="font-size:11px;color:var(--tl);font-family:'DM Sans',sans-serif">×${p.qty}</span></div>
          <div class="cacts" onclick="event.stopPropagation()">
            <button class="abtn dup" onclick="dupP(${p.id})" title="Duplicate">⊕</button>
            <button class="abtn" onclick="editProd(${p.id})">Edit</button>
            <button class="abtn del" onclick="delProd(${p.id})">×</button>
          </div>
        </div>
      </div>
      ${invSort==="none"?`<div class="dh" onclick="event.stopPropagation()"><span></span><span></span><span></span></div>`:""}
    </div>`;
  }).join("");
  if(invSort==="none")mdr(con,()=>prods,v=>{prods=v;},()=>{save();renderStats();renderProds();}); setTimeout(attachProdSwipes,60);
}
function hCC(id,event){if(batchMode){batchSel.has(id)?batchSel.delete(id):batchSel.add(id);$("batchCount").textContent=batchSel.size;renderProds();}else viewProd(id);}

/* SHOPPING */
const SS=[{key:"name",lbl:"Name A–Z"},{key:"price",lbl:"Price ↑"},{key:"priority",lbl:"Priority"},{key:"category",lbl:"Category A–Z"}];
function renderSSB(){$("shopSortBar").innerHTML=`<span class="sortbar-lbl">Sort</span>`+SS.map(s=>`<button class="spill ${shopSort===s.key?"on":""}" data-ssort="${s.key}">${s.lbl}</button>`).join("")+`<button class="spill" id="budgetBtn" style="margin-left:6px">💰 Budget</button>`;$("budgetBtn").onclick=()=>{$("bAmount").value=budget||"";sov("budgetOv");};}
function gSCO(){const all=[...new Set(shop.map(i=>i.category||"Other"))];const kn=shopCatOrder.filter(c=>all.includes(c));shopCatOrder=[...kn,...all.filter(c=>!kn.includes(c))];return shopCatOrder;}
function sSh(list){if(shopSort==="none")return list;const s=[...list];if(shopSort==="name")s.sort((a,b)=>a.name.localeCompare(b.name));if(shopSort==="price")s.sort((a,b)=>a.price-b.price);if(shopSort==="priority"){const o={High:0,Medium:1,Low:2};s.sort((a,b)=>(o[a.priority]||1)-(o[b.priority]||1));}if(shopSort==="category")s.sort((a,b)=>(a.category||"").localeCompare(b.category||""));return s;}
function renderShop(){
  renderSSB();
  if(budget>0){const tot=shop.reduce((s,i)=>s+i.price,0);const pct=Math.min(100,(tot/budget)*100);const col=pct>100?"#C97878":pct>80?"#C9A030":"#6B7D6E";$("budgetWrap").classList.remove("hi");$("budgetAmt").textContent=fmt(tot)+" / "+fmt(budget);$("budgetFill").style.width=pct+"%";$("budgetFill").style.background=col;}else{$("budgetWrap").classList.add("hi");}
  const wrap=$("shopSections");const q=shopSrch.toLowerCase();
  let filt=q?shop.filter(i=>i.name.toLowerCase().includes(q)||i.brand.toLowerCase().includes(q)):shop;
  if(!filt.length){wrap.innerHTML=`<div class="empty">No items — tap + to add</div>`;$("shopTotal").textContent=fmt(0);return;}
  const co=gSCO();const cm=new Map();
  filt.forEach(item=>{const c=item.category||"Other";if(!cm.has(c))cm.set(c,[]);cm.get(c).push(item);});
  wrap.innerHTML="";
  co.filter(cat=>cm.has(cat)).forEach(cat=>{
    let items=cm.get(cat);if(shopSort!=="none")items=sSh(items);
    const isC=coll.has(cat);const sub=items.reduce((s,i)=>s+i.price,0);const pc=items.filter(i=>i.purchased).length;
    const sec=document.createElement("div");sec.className="sec di"+(isC?" col":"");sec.dataset.id=cat;
    sec.innerHTML=`
      <div class="sechdr">
        <div class="secl" onclick="tSec('${cat}')"><span class="secname">${cat}</span><span class="seccnt">${items.length}${pc?" · "+pc+" ✓":""}</span></div>
        <div class="secr" onclick="tSec('${cat}')"><span class="secsub">${fmt(sub)}</span><span class="secchev">▾</span></div>
      </div>
      <div class="secbody">
        ${shopSort==="none"?'<div class="sechint">Hold ≡ to reorder</div>':""}
        ${items.map(item=>{
          const p=PRI[item.priority]||PRI.Medium;
          return `<div class="di scard ${item.purchased?"purchased":""}" data-id="${item.id}">
            <div class="pribar" style="background:${p.bar}"></div>
            <div class="purch-check ${item.purchased?"done":""}" onclick="tPurch(${item.id})">${item.purchased?"✓":""}</div>
            ${shopSort==="none"?`<div class="dh" style="opacity:.2" onclick="event.stopPropagation()"><span></span><span></span><span></span></div>`:""}
            <div class="scinner" onclick="viewShop(${item.id})">
              <div class="sctop"><div><div class="scname">${item.name}</div><div class="scbrand">${item.brand}</div></div><div class="scprice">${fmt(item.price)}</div></div>
              <div class="scmeta"><span class="badge" style="color:${p.c};background:${p.bg};font-size:10px;padding:2px 7px">${item.priority}</span>${item.where?`<span class="scwhere">${item.where}</span>`:""}</div>
              ${item.notes?`<div class="scnote">${item.notes}</div>`:""}
              <div class="scbot" onclick="event.stopPropagation()">
                ${item.purchased?`<button class="abtn" onclick="mToInv(${item.id})" style="color:#6B7D6E;font-size:10px">→ Inventory</button>`:""}
                <button class="abtn" onclick="editShop(${item.id})">Edit</button>
                <button class="abtn del" onclick="delShop(${item.id})">×</button>
              </div>
            </div>
          </div>`;
        }).join("")}
      </div>`;
    wrap.appendChild(sec);
    if(shopSort==="none"){const body=sec.querySelector(".secbody");mdr(body,()=>shop.filter(i=>(i.category||"Other")===cat),rv=>{shop=rbSh(cat,rv);},()=>{save();renderShop();});}
  });
  $("shopTotal").textContent=fmt(shop.reduce((s,i)=>s+i.price,0));
}
function rbSh(cat,rv){let ri=0;return shop.map(item=>(item.category||"Other")===cat?rv[ri++]:item);}
function tSec(cat){coll.has(cat)?coll.delete(cat):coll.add(cat);renderShop();}
function tPurch(id){shop=shop.map(i=>i.id===id?{...i,purchased:!i.purchased}:i);save();renderShop();}
function mToInv(id){
  const item=shop.find(i=>i.id===id);if(!item)return;
  prods.push({id:Date.now(),name:item.name,brand:item.brand,category:item.category,step:"",size:0,pdate:TODAY,edate:"",odate:TODAY,pao:12,qty:1,price:item.price,notes:"",photo:""});
  shop=shop.filter(i=>i.id!==id);save();renderStats();renderCats();renderProds();renderShop();toast(item.name+" moved to Inventory ✓");
}

/* ROUTINE */
function renderRout(){
  const streak=calcStreak();const{done,tot}=rp();const allD=done===tot&&tot>0;
  $("streakBanner").innerHTML=`<div class="streak-banner"><div class="streak-fire">${allD?"🔥":"☀️"}</div><div><div class="streak-count">${streak}</div><div class="streak-lbl">Day Streak</div><div class="streak-today">${allD?"Today complete! 🎉":"Today: "+done+"/"+tot+" steps done"}</div></div></div>`;
  const q=routSrch.toLowerCase();
  let fr=q?rout.filter(r=>r.name.toLowerCase().includes(q)||r.am.toLowerCase().includes(q)||r.pm.toLowerCase().includes(q)):rout;
  const rc=$("routineList");const cm=new Map();const unc=[];
  fr.forEach(r=>{const c=(r.category||"").trim();if(c){if(!cm.has(c))cm.set(c,[]);cm.get(c).push(r);}else unc.push(r);});
  function sc2(r){
    const am=!!comp[`${TODAY}_${r.id}_am`],pm=!!comp[`${TODAY}_${r.id}_pm`];
    return `<div class="di rcard" data-id="${r.id}"><div class="rdragcol"><div class="dh"><span></span><span></span><span></span></div></div><div class="rbody" onclick="viewRout(${r.id})" style="cursor:pointer"><div class="rchdr"><div class="rnum">${r.step}</div><div class="rname">${r.name}</div><div class="racts" onclick="event.stopPropagation()"><button class="sbtn" onclick="editRout(${r.id})">Edit</button><button class="sbtn del" onclick="delRout(${r.id})">×</button></div></div><div class="rslots"><div class="rslot"><div class="rslbl">Morning <span class="rcheck ${am?"done":""}" onclick="tCheck(${r.id},'am',event)">${am?"✓":""}</span></div><div class="rsval">${r.am}</div></div><div class="rslot"><div class="rslbl">Evening <span class="rcheck ${pm?"done":""}" onclick="tCheck(${r.id},'pm',event)">${pm?"✓":""}</span></div><div class="rsval">${r.pm}</div></div></div></div></div>`;
  }
  let html="";
  cm.forEach((items,cat)=>{html+=`<div class="rcat-group"><div class="rcat-hdr">${cat}</div><div class="rcat-body" data-rcat="${cat}">${items.map(sc2).join("")}</div></div>`;});
  html+=unc.map(sc2).join("");rc.innerHTML=html;
  cm.forEach((items,cat)=>{const body=rc.querySelector(`.rcat-body[data-rcat="${cat}"]`);if(body)mdr(body,()=>rout.filter(r=>(r.category||"").trim()===cat),rv=>{rout=rbRt(cat,rv);},()=>{save();renderRout();});});
  mdr(rc,()=>rout,v=>{rout=v;},()=>{save();renderRout();});
  const wc=$("weeklyList");
  wc.innerHTML=week.map(w=>`<div class="di wcard" data-id="${w.id}"><div class="wdragcol"><div class="dh"><span></span><span></span><span></span></div></div><div class="winner" onclick="viewWeek(${w.id})"><div><div class="wfreq">${w.freq}</div><div class="wname">${w.name}</div><div class="wnote">${w.note}</div></div><div class="sacts" onclick="event.stopPropagation()"><button class="sbtn" onclick="editWeek(${w.id})">Edit</button><button class="sbtn del" onclick="delWeek(${w.id})">×</button></div></div></div>`).join("");
  mdr(wc,()=>week,v=>{week=v;},()=>{save();renderRout();});
  renderNav();
}
function rbRt(cat,rv){let ri=0;return rout.map(r=>(r.category||"").trim()===cat?rv[ri++]:r);}
function tCheck(rid,slot,ev){ev.stopPropagation();const k=`${TODAY}_${rid}_${slot}`;if(comp[k])delete comp[k];else comp[k]=true;sc(comp);renderRout();}

/* JOURNAL */
function renderJournal(){
  const q=jSrch.toLowerCase();
  const list=q?journal.filter(e=>e.text.toLowerCase().includes(q)||(e.tags||[]).join(" ").toLowerCase().includes(q)):journal;
  const jl=$("journalList");
  if(!list.length){jl.innerHTML=`<div class="empty">No entries yet — tap + to start</div>`;return;}
  jl.innerHTML=[...list].sort((a,b)=>b.date.localeCompare(a.date)).map(e=>`<div class="jcard" onclick="viewJournal(${e.id})"><div class="jdate">${e.date}</div>${e.mood?`<div class="jmood">${e.mood}</div>`:""}<div class="jtext">${e.text.slice(0,160)}${e.text.length>160?"…":""}</div>${e.tags&&e.tags.length?`<div class="jtags">${e.tags.map(t=>`<span class="jtag">${t}</span>`).join("")}</div>`:""}</div>`).join("");
}

/* VIEW */
function viewProd(id){
  const p=prods.find(x=>x.id===id);const ed2=ee(p);const d=dl(ed2),s=ST[so(d,p.qty)];const pei=pe(p.odate,p.pao);
  $("viewEye").textContent=p.category;$("viewTitle").textContent=p.name;
  $("viewBody").innerHTML=`${p.photo?`<img src="${p.photo}" style="width:100%;max-height:180px;object-fit:cover;border-radius:6px;margin-bottom:8px" alt=""/>`:""}<div class="vrow"><span class="vlbl">Brand</span><span class="vval">${p.brand}</span></div><div class="vrow"><span class="vlbl">Status</span><span class="vval"><span class="badge" style="color:${s.c};background:${s.bg}">${s.lbl}</span></span></div><div class="vrow"><span class="vlbl">Step</span><span class="vval">${p.step||"—"}</span></div><div class="vrow"><span class="vlbl">Size</span><span class="vval">${p.size?p.size+"ml":"—"}</span></div><div class="vrow"><span class="vlbl">Quantity</span><span class="vval">${p.qty}</span></div><div class="vrow"><span class="vlbl">Price</span><span class="vval vbig">${fmt(p.price)}</span></div><div class="vrow"><span class="vlbl">Total Value</span><span class="vval">${fmt(p.qty*p.price)}</span></div><div class="vrow"><span class="vlbl">Purchased</span><span class="vval">${p.pdate||"—"}</span></div><div class="vrow"><span class="vlbl">Expires</span><span class="vval" style="color:${d<0?"var(--red)":d<90?"var(--amber)":"inherit"}">${ed2||"—"} ${ed2?"("+( d<0?Math.abs(d)+"d ago":d+"d left")+")":""}</span></div>${p.odate&&p.pao?`<div class="vrow"><span class="vlbl">Opened</span><span class="vval">${p.odate} · PAO ${p.pao}m</span></div><div class="vrow"><span class="vlbl">PAO Expiry</span><span class="vval" style="color:${pei&&dl(pei)<90?"var(--amber)":"inherit"}">${pei||"—"}</span></div>`:""}${p.notes?`<div class="vrow"><span class="vlbl">Notes</span><span class="vval vnote">${p.notes}</span></div>`:""}`;
  $("viewEdit").onclick=()=>{hov("viewOv");editProd(id);};$("viewDel").onclick=()=>{hov("viewOv");delProd(id);};sov("viewOv");
}
function viewShop(id){
  const item=shop.find(x=>x.id===id);const p=PRI[item.priority]||PRI.Medium;
  $("viewEye").textContent=item.category;$("viewTitle").textContent=item.name;
  $("viewBody").innerHTML=`<div class="vrow"><span class="vlbl">Brand</span><span class="vval">${item.brand||"—"}</span></div><div class="vrow"><span class="vlbl">Priority</span><span class="vval"><span class="badge" style="color:${p.c};background:${p.bg}">${item.priority}</span></span></div><div class="vrow"><span class="vlbl">Price</span><span class="vval vbig">${fmt(item.price)}</span></div><div class="vrow"><span class="vlbl">Where to Buy</span><span class="vval">${item.where||"—"}</span></div><div class="vrow"><span class="vlbl">Status</span><span class="vval">${item.purchased?"✓ Purchased":"Not yet purchased"}</span></div>${item.notes?`<div class="vrow"><span class="vlbl">Notes</span><span class="vval vnote">${item.notes}</span></div>`:""}`;
  $("viewEdit").onclick=()=>{hov("viewOv");editShop(id);};$("viewDel").onclick=()=>{hov("viewOv");delShop(id);};sov("viewOv");
}
function viewRout(id){
  const r=rout.find(x=>x.id===id);const am=!!comp[`${TODAY}_${r.id}_am`],pm=!!comp[`${TODAY}_${r.id}_pm`];
  $("viewEye").textContent="Routine Step";$("viewTitle").textContent=r.name;
  $("viewBody").innerHTML=`<div class="vrow"><span class="vlbl">Step No.</span><span class="vval">${r.step}</span></div><div class="vrow"><span class="vlbl">Morning</span><span class="vval">${r.am||"—"} ${am?"✓":""}</span></div><div class="vrow"><span class="vlbl">Evening</span><span class="vval">${r.pm||"—"} ${pm?"✓":""}</span></div>${r.category?`<div class="vrow"><span class="vlbl">Category</span><span class="vval">${r.category}</span></div>`:""}`;
  $("viewEdit").onclick=()=>{hov("viewOv");editRout(id);};$("viewDel").onclick=()=>{hov("viewOv");delRout(id);};sov("viewOv");
}
function viewWeek(id){
  const w=week.find(x=>x.id===id);
  $("viewEye").textContent="Weekly Treatment";$("viewTitle").textContent=w.name;
  $("viewBody").innerHTML=`<div class="vrow"><span class="vlbl">Frequency</span><span class="vval">${w.freq||"—"}</span></div><div class="vrow"><span class="vlbl">Notes</span><span class="vval vnote">${w.note||"—"}</span></div>`;
  $("viewEdit").onclick=()=>{hov("viewOv");editWeek(id);};$("viewDel").onclick=()=>{hov("viewOv");delWeek(id);};sov("viewOv");
}
function viewJournal(id){
  const e=journal.find(x=>x.id===id);
  $("viewEye").textContent="Journal Entry";$("viewTitle").textContent=e.date;
  $("viewBody").innerHTML=`${e.mood?`<div class="vrow"><span class="vlbl">Mood</span><span class="vval" style="font-size:20px">${e.mood}</span></div>`:""}<div class="vrow"><span class="vlbl">Notes</span><span class="vval vnote" style="text-align:left">${e.text||"—"}</span></div>${e.tags&&e.tags.length?`<div class="vrow"><span class="vlbl">Tags</span><span class="vval">${e.tags.join(", ")}</span></div>`:""}`;
  $("viewEdit").onclick=()=>{hov("viewOv");openJournal(id);};$("viewDel").onclick=()=>{hov("viewOv");delJournal(id);};sov("viewOv");
}

/* PRODUCT CRUD */
function setCB(btnId,val,ph){const b=$(btnId);b.textContent=val||ph;b.classList.toggle("selected",!!val);}
function openProd(id){
  epId=id;$("prodTitle").textContent=id?"Edit Product":"Add Product";_cpb64="";
  if(id){const p=prods.find(x=>x.id===id);$("fName").value=p.name;$("fBrand").value=p.brand;$("fCat").value=p.category||"";setCB("fCatBtn",p.category,"Select");$("fStep").value=p.step;$("fSize").value=p.size;$("fPdate").value=p.pdate;$("fEdate").value=p.edate;$("fOdate").value=p.odate||"";$("fPao").value=p.pao||"";$("fQty").value=p.qty;$("fPrice").value=p.price;$("fNotes").value=p.notes;_cpb64=p.photo||"";}
  else{["fName","fBrand","fStep","fSize","fPdate","fEdate","fOdate","fPao","fPrice","fNotes"].forEach(f=>$(f).value="");$("fCat").value="";setCB("fCatBtn","","Select");$("fQty").value=1;}
  uPhUI();sov("prodOv");
}
function editProd(id){openProd(id);}
function saveProd(){
  const name=$("fName").value.trim(),brand=$("fBrand").value.trim();
  if(!name||!brand){toast("Name and brand required");return;}
  const p={id:epId||Date.now(),name,brand,category:$("fCat").value,step:$("fStep").value,size:Number($("fSize").value)||0,pdate:$("fPdate").value,edate:$("fEdate").value,odate:$("fOdate").value,pao:Number($("fPao").value)||0,qty:Number($("fQty").value)||1,price:Number($("fPrice").value)||0,notes:$("fNotes").value,photo:_cpb64};
  if(epId)prods=prods.map(x=>x.id===epId?p:x);else prods.push(p);
  hov("prodOv");save();renderStats();renderCats();renderProds();toast("Saved ✓");
}
function dupP(id){const p=prods.find(x=>x.id===id);const dup={...p,id:Date.now(),name:p.name+" (copy)"};prods.splice(prods.indexOf(p)+1,0,dup);save();renderStats();renderProds();toast("Duplicated ✓");}
function delProd(id){askConf("Remove this product?","",()=>{prods=prods.filter(x=>x.id!==id);save();renderStats();renderCats();renderProds();toast("Removed");});}
function uPhUI(){const has=!!_cpb64;$("fPhotoPreview").classList.toggle("hi",!has);$("fPhotoBtn").classList.toggle("hi",has);if(has)$("fPhotoPreview").src=_cpb64;}
$("fPhotoBtn").onclick=()=>$("fPhotoInput").click();
$("fPhotoPreview").onclick=()=>$("fPhotoInput").click();
$("fPhotoInput").onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=ev=>{_cpb64=ev.target.result;uPhUI();};r.readAsDataURL(f);};

/* SHOPPING CRUD */
function openShop(id){esId=id;$("shopTitle").textContent=id?"Edit Item":"Add Item";if(id){const i=shop.find(x=>x.id===id);$("sName").value=i.name;$("sBrand").value=i.brand;$("sCat").value=i.category||"";setCB("sCatBtn",i.category,"Select");$("sPri").value=i.priority;$("sPrice").value=i.price;$("sWhere").value=i.where;$("sNotes").value=i.notes;}else{["sName","sBrand","sWhere","sNotes","sPrice"].forEach(f=>$(f).value="");$("sCat").value="";setCB("sCatBtn","","Select");$("sPri").value="Medium";}sov("shopOv");}
function editShop(id){openShop(id);}
function saveShop(){const name=$("sName").value.trim();if(!name){toast("Name required");return;}const cat=$("sCat").value.trim()||"Other";const item={id:esId||Date.now(),name,brand:$("sBrand").value,category:cat,priority:$("sPri").value,price:Number($("sPrice").value)||0,where:$("sWhere").value,notes:$("sNotes").value,purchased:false};if(esId)shop=shop.map(x=>x.id===esId?{...item,purchased:shop.find(s=>s.id===esId)?.purchased||false}:x);else shop.push(item);hov("shopOv");save();renderShop();toast("Saved ✓");}
function delShop(id){askConf("Remove this item?","",()=>{shop=shop.filter(x=>x.id!==id);save();renderShop();toast("Removed");});}

/* ROUTINE CRUD */
function openRout(id){erId=id;$("routTitle").textContent=id?"Edit Step":"Add Step";if(id){const r=rout.find(x=>x.id===id);$("rStep").value=r.step;$("rName").value=r.name;$("rCat").value=r.category||"";setCB("rCatBtn",r.category,"None");$("rAm").value=r.am;$("rPm").value=r.pm;}else{["rStep","rName","rAm","rPm"].forEach(f=>$(f).value="");$("rCat").value="";setCB("rCatBtn","","None");}sov("routOv");}
function editRout(id){openRout(id);}
function saveRout(){const name=$("rName").value.trim();if(!name){toast("Step name required");return;}const r={id:erId||Date.now(),step:$("rStep").value,name,category:$("rCat").value.trim(),am:$("rAm").value,pm:$("rPm").value};if(erId)rout=rout.map(x=>x.id===erId?r:x);else rout.push(r);hov("routOv");save();renderRout();toast("Saved ✓");}
function delRout(id){askConf("Remove this step?","",()=>{rout=rout.filter(x=>x.id!==id);save();renderRout();toast("Removed");});}

/* WEEKLY CRUD */
function openWeek(id){ewId=id;$("weekTitle").textContent=id?"Edit Treatment":"Add Treatment";if(id){const w=week.find(x=>x.id===id);$("wFreq").value=w.freq;$("wName").value=w.name;$("wNote").value=w.note;}else{["wFreq","wName","wNote"].forEach(f=>$(f).value="");}sov("weekOv");}
function editWeek(id){openWeek(id);}
function saveWeek(){const name=$("wName").value.trim();if(!name){toast("Name required");return;}const w={id:ewId||Date.now(),freq:$("wFreq").value,name,note:$("wNote").value};if(ewId)week=week.map(x=>x.id===ewId?w:x);else week.push(w);hov("weekOv");save();renderRout();toast("Saved ✓");}
function delWeek(id){askConf("Remove?","",()=>{week=week.filter(x=>x.id!==id);save();renderRout();toast("Removed");});}

/* JOURNAL CRUD */
function openJournal(id){ejId=id;$("journalTitle").textContent=id?"Edit Entry":"New Entry";_jmood="";if(id){const e=journal.find(x=>x.id===id);$("jDate").value=e.date;$("jText").value=e.text;$("jTags").value=(e.tags||[]).join(", ");_jmood=e.mood||"";}else{$("jDate").value=TODAY;$("jText").value="";$("jTags").value="";}$("jMood").value=_jmood;document.querySelectorAll("#moodPicker .cpchip").forEach(b=>b.classList.toggle("on",b.dataset.mood===_jmood));sov("journalOv");}
function pickMood(m){_jmood=_jmood===m?"":m;$("jMood").value=_jmood;document.querySelectorAll("#moodPicker .cpchip").forEach(b=>b.classList.toggle("on",b.dataset.mood===_jmood));}
function saveJournal(){const text=$("jText").value.trim();if(!text){toast("Write something first");return;}const e={id:ejId||Date.now(),date:$("jDate").value||TODAY,mood:_jmood,text,tags:$("jTags").value.split(",").map(t=>t.trim()).filter(Boolean)};if(ejId)journal=journal.map(x=>x.id===ejId?e:x);else journal.push(e);hov("journalOv");save();renderJournal();toast("Saved ✓");}
function delJournal(id){askConf("Delete this entry?","",()=>{journal=journal.filter(x=>x.id!==id);save();renderJournal();toast("Deleted");});}

/* BATCH */
function enterBatch(){batchMode=true;batchSel.clear();$("batchBar").classList.remove("hi");$("btnBatch").textContent="✕";renderProds();}
function exitBatch(){batchMode=false;batchSel.clear();$("batchBar").classList.add("hi");$("btnBatch").textContent="☐";renderProds();}
$("batchCancelBtn").onclick=exitBatch;
$("batchDelBtn").onclick=()=>{if(!batchSel.size)return;askConf("Remove "+batchSel.size+" product"+(batchSel.size>1?"s":"")+"?","",()=>{prods=prods.filter(p=>!batchSel.has(p.id));exitBatch();save();renderStats();renderCats();renderProds();toast("Removed");});};
$("batchCatBtn").onclick=()=>{
  if(!batchSel.size)return;
  const cats=gCats("prod");
  $("batchCatGrid").innerHTML=cats.map(c=>`<button class="cpchip" onclick="applyBC('${c.replace(/'/g,"\\'")}')">${c}</button>`).join("");
  sov("batchCatOv");
};
$("batchCatClose").onclick=()=>hov("batchCatOv");
function applyBC(cat){prods=prods.map(p=>batchSel.has(p.id)?{...p,category:cat}:p);hov("batchCatOv");exitBatch();save();renderStats();renderCats();renderProds();toast("Category updated ✓");}

/* CAT PICKER */
function gCats(ctx){
  if(ctx==="prod")return[...new Set([...CATOPTS,...prods.map(p=>p.category).filter(Boolean),...cIC])];
  if(ctx==="shop")return[...new Set([...CATOPTS,...shop.map(i=>i.category).filter(Boolean),...cSC])];
  if(ctx==="rout")return[...new Set([...rout.map(r=>r.category).filter(Boolean),...cRC])];
  return[];
}
function openCatPicker(ctx){_cpc=ctx;renderCP();sov("catPickerOv");}
function renderCP(){
  const ctx=_cpc;const cats=gCats(ctx);
  const hidId=ctx==="prod"?"fCat":ctx==="shop"?"sCat":"rCat";
  const cur=$(hidId).value;const showNone=ctx==="rout";
  $("catPickerGrid").innerHTML=(showNone?`<button class="cpchip ${cur===""?"on":""}" onclick="pickCat('')">None</button>`:"")+cats.map(c=>`<button class="cpchip ${cur===c?"on":""}" onclick="pickCat('${c.replace(/'/g,"\\'")}')">${c}</button>`).join("");
  $("catPickerNew").value="";
}
function pickCat(val){
  const ctx=_cpc;
  const hidId=ctx==="prod"?"fCat":ctx==="shop"?"sCat":"rCat";
  const btnId=ctx==="prod"?"fCatBtn":ctx==="shop"?"sCatBtn":"rCatBtn";
  const ph=ctx==="rout"?"None":"Select";
  $(hidId).value=val;setCB(btnId,val,ph);hov("catPickerOv");
}
function addNC(){
  const ctx=_cpc;const val=$("catPickerNew").value.trim();if(!val)return;
  if(ctx==="prod")cIC=[...new Set([...cIC,val])];
  if(ctx==="shop")cSC=[...new Set([...cSC,val])];
  if(ctx==="rout")cRC=[...new Set([...cRC,val])];
  renderCP();pickCat(val);
}
$("catPickerClose").onclick=()=>hov("catPickerOv");
$("catPickerOv").onclick=e=>{if(e.target===$("catPickerOv"))hov("catPickerOv");};
$("catPickerAdd").onclick=addNC;
$("catPickerNew").onkeydown=e=>{if(e.key==="Enter")addNC();};

/* MANAGE CATS */
function openMC(){
  const co=gSCO();const cm=new Map();shop.forEach(i=>{const c=i.category||"Other";cm.set(c,(cm.get(c)||0)+1);});
  const list=$("mancatList");
  list.innerHTML=co.map(cat=>`<div class="di mcitem" data-id="${cat}"><div class="dh"><span></span><span></span><span></span></div><span class="mcname">${cat}</span><span class="mccnt">${cm.get(cat)||0} item${(cm.get(cat)||0)===1?"":"s"}</span></div>`).join("");
  mdr(list,()=>shopCatOrder,v=>{shopCatOrder=v;},()=>{save();openMC();renderShop();});
  sov("mancatOv");
}
$("mancatClose").onclick=()=>hov("mancatOv");$("mancatOv").onclick=e=>{if(e.target===$("mancatOv"))hov("mancatOv");};

/* BUDGET */
$("budgetClose").onclick=$("budgetCancel").onclick=()=>hov("budgetOv");
$("budgetSave").onclick=()=>{budget=Number($("bAmount").value)||0;hov("budgetOv");save();renderShop();toast(budget?"Budget set ✓":"Budget removed");};

/* CONFIRM */
function askConf(msg,sub,cb){$("confirmMsg").textContent=msg;$("confirmSub").textContent=sub||"";_ccb=cb;sov("confirmOv");}
$("confirmNo").onclick=()=>hov("confirmOv");
$("confirmYes").onclick=()=>{hov("confirmOv");if(_ccb){_ccb();_ccb=null;}};
$("confirmOv").onclick=e=>{if(e.target===$("confirmOv"))hov("confirmOv");};

/* EXPORT / IMPORT */
function exportData(){
  const blob=new Blob([JSON.stringify({prods,shop,rout,week,tabOrder,shopCatOrder,budget,journal,cIC,cSC,cRC},null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download="skincare-"+TODAY+".json";a.click();URL.revokeObjectURL(url);
  sle();cse=0;$("backupBanner").classList.add("hi");toast("Exported ✓");
}
function importData(file){
  const reader=new FileReader();
  reader.onload=e=>{
    try{
      const d=JSON.parse(e.target.result);if(!d.prods)throw 0;
      prods=d.prods.map(p=>({odate:"",pao:12,photo:"",...p}));
      shop=(d.shop||[]).map(s=>({purchased:false,...s}));
      rout=(d.rout||[]).map(r=>({category:"",...r}));
      week=d.week||[];tabOrder=d.tabOrder||[...DEF_TABS];shopCatOrder=d.shopCatOrder||[];
      budget=d.budget||0;journal=d.journal||[];cIC=d.cIC||[];cSC=d.cSC||[];cRC=d.cRC||[];
      save();renderNav();renderStats();renderCats();renderProds();toast("Imported ✓");
    }catch{toast("Invalid file");}
  };
  reader.readAsText(file);
}

/* ONBOARDING */
function checkOB(){if(!localStorage.getItem("sk_ob"))sov("onboard");else hov("onboard");}
$("obStart").onclick=()=>{localStorage.setItem("sk_ob","1");hov("onboard");};

/* EVENT LISTENERS */
$("btnAdd").onclick=()=>{if(curTab==="inventory")openProd(null);else if(curTab==="shopping")openShop(null);else if(curTab==="routine")openRout(null);else if(curTab==="journal")openJournal(null);};
$("btnExport").onclick=exportData;
$("btnImport").onclick=()=>$("importFile").click();
$("importFile").onchange=e=>{if(e.target.files[0]){importData(e.target.files[0]);e.target.value="";}};
$("btnBatch").onclick=()=>{if(batchMode)exitBatch();else enterBatch();};
$("btnDark").onclick=()=>{darkMode=!darkMode;applyDark();sd();};
$("btnAddWeekly").onclick=()=>openWeek(null);
$("btnManageCats").onclick=openMC;
$("backupNow").onclick=exportData;
$("backupDismiss").onclick=()=>{bda=Date.now();$("backupBanner").classList.add("hi");};
$("viewClose").onclick=()=>hov("viewOv");$("viewOv").onclick=e=>{if(e.target===$("viewOv"))hov("viewOv");};
$("prodClose").onclick=$("prodCancel").onclick=()=>hov("prodOv");$("prodSave").onclick=saveProd;$("prodOv").onclick=e=>{if(e.target===$("prodOv"))hov("prodOv");};
$("shopClose").onclick=$("shopCancel").onclick=()=>hov("shopOv");$("shopSave").onclick=saveShop;$("shopOv").onclick=e=>{if(e.target===$("shopOv"))hov("shopOv");};
$("routClose").onclick=$("routCancel").onclick=()=>hov("routOv");$("routSave").onclick=saveRout;$("routOv").onclick=e=>{if(e.target===$("routOv"))hov("routOv");};
$("weekClose").onclick=$("weekCancel").onclick=()=>hov("weekOv");$("weekSave").onclick=saveWeek;$("weekOv").onclick=e=>{if(e.target===$("weekOv"))hov("weekOv");};
$("journalClose").onclick=$("journalCancel").onclick=()=>hov("journalOv");$("journalSave").onclick=saveJournal;$("journalOv").onclick=e=>{if(e.target===$("journalOv"))hov("journalOv");};
$("searchInput").oninput=e=>{srch=e.target.value;renderProds();};
$("shopSearchInput").oninput=e=>{shopSrch=e.target.value;renderShop();};
$("routSearchInput").oninput=e=>{routSrch=e.target.value;renderRout();};
$("journalSearchInput").oninput=e=>{jSrch=e.target.value;renderJournal();};
$("catsRow").onclick=e=>{if(e.target.dataset.cat){catF=e.target.dataset.cat;renderCats();renderProds();}};
$("invSortBar").onclick=e=>{const k=e.target.dataset.isort;if(!k)return;invSort=invSort===k?"none":k;renderProds();};
$("shopSortBar").onclick=e=>{const k=e.target.dataset.ssort;if(!k)return;shopSort=shopSort===k?"none":k;renderShop();};

/* EXPOSE GLOBALS */
window.hCC=hCC;window.viewProd=viewProd;window.editProd=editProd;window.delProd=delProd;window.dupP=dupP;
window.viewShop=viewShop;window.editShop=editShop;window.delShop=delShop;window.tPurch=tPurch;window.mToInv=mToInv;window.tSec=tSec;
window.viewRout=viewRout;window.editRout=editRout;window.delRout=delRout;window.tCheck=tCheck;
window.viewWeek=viewWeek;window.editWeek=editWeek;window.delWeek=delWeek;
window.viewJournal=viewJournal;window.openJournal=openJournal;window.delJournal=delJournal;
window.openCatPicker=openCatPicker;window.pickCat=pickCat;window.pickMood=pickMood;window.applyBC=applyBC; window.openProgress=openProgress; window.pgSwitch=pgSwitch; window.savePGPhoto=savePGPhoto; window.deletePGPhoto=deletePGPhoto; window.clearPG=clearPG;

/* INIT */
$("btnExport").classList.remove("hi");$("btnImport").classList.remove("hi");
checkOB();renderNav();renderStats();renderCats();renderProds();
setTimeout(checkBR,2500); setupValidation(); setTimeout(checkBKModal,4000); if(!localStorage.getItem('sk_fu'))localStorage.setItem('sk_fu',Date.now());

/* SWIPE ACTIONS */
const SW_THRESH = 80, SW_MAX = 120;
function makeSwipeable(el, onLeft, onRight) {
  if (!el || el.closest('.swipeable')) return;
  const wrapper = document.createElement('div');
  wrapper.className = 'swipeable';
  el.parentNode.insertBefore(wrapper, el);
  const bgR = document.createElement('div');
  bgR.className = 'swipe-bg swipe-bg-right';
  bgR.innerHTML = '<span class="swipe-icon">🗑 Delete</span>';
  const bgL = document.createElement('div');
  bgL.className = 'swipe-bg swipe-bg-left';
  bgL.innerHTML = '<span class="swipe-icon">✓ Purchased</span>';
  const content = document.createElement('div');
  content.className = 'swipe-content';
  wrapper.appendChild(bgL); wrapper.appendChild(bgR); wrapper.appendChild(content); content.appendChild(el);
  let sx=0,sy=0,dx=0,tracking=false,axis=null;
  content.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY;dx=0;tracking=true;axis=null;content.classList.add('swiping');},{passive:true});
  content.addEventListener('touchmove',e=>{
    if(!tracking)return;
    const cx=e.touches[0].clientX-sx,cy=e.touches[0].clientY-sy;
    if(!axis){if(Math.abs(cx)>8||Math.abs(cy)>8)axis=Math.abs(cx)>Math.abs(cy)?'x':'y';}
    if(axis!=='x')return;
    e.preventDefault();
    dx=Math.max(-SW_MAX,Math.min(SW_MAX,cx));
    content.style.transform='translateX('+dx+'px)';
    bgR.style.opacity=dx<0?Math.min(1,Math.abs(dx)/SW_THRESH):0;
    bgL.style.opacity=dx>0?Math.min(1,dx/SW_THRESH):0;
  },{passive:false});
  content.addEventListener('touchend',()=>{
    if(!tracking)return;
    tracking=false;axis=null;content.classList.remove('swiping');
    content.style.transform='';bgR.style.opacity=0;bgL.style.opacity=0;
    if(dx<-SW_THRESH&&onLeft)onLeft();
    else if(dx>SW_THRESH&&onRight)onRight();
    dx=0;
  });
}
function attachProdSwipes(){
  document.querySelectorAll('#productList .card').forEach(card=>{
    if(card.closest('.swipeable'))return;
    const id=Number(card.dataset.id);
    makeSwipeable(card,
      ()=>askConf('Remove this product?','',()=>{prods=prods.filter(x=>x.id!==id);save();renderStats();renderCats();renderProds();toast('Removed');}),
      null
    );
  });
}
function attachShopSwipes(){
  document.querySelectorAll('#shopSections .scard').forEach(card=>{
    if(card.closest('.swipeable'))return;
    const id=Number(card.dataset.id);
    const item=shop.find(x=>x.id===id);if(!item)return;
    makeSwipeable(card,
      ()=>askConf('Remove this item?','',()=>{shop=shop.filter(x=>x.id!==id);save();renderShop();toast('Removed');}),
      item.purchased?null:()=>askConf('Mark as purchased?','You can move it to Inventory after.',()=>{shop=shop.map(x=>x.id===id?{...x,purchased:true}:x);save();renderShop();toast('Marked as purchased ✓');})
    );
  });
}

/* INPUT VALIDATION */
function setupValidation(){
  const rules=[
    {id:'fSize',min:0,max:2000,label:'Size',hint:'ml or g (e.g. 30)'},
    {id:'fPao',min:1,max:36,label:'PAO',hint:'Months after opening (1-36)'},
    {id:'fQty',min:0,max:999,label:'Qty',hint:''},
    {id:'fPrice',min:0,max:99999,label:'Price',hint:''},
    {id:'sPrice',min:0,max:99999,label:'Price',hint:''},
    {id:'bAmount',min:0,max:999999,label:'Budget',hint:''},
  ];
  rules.forEach(({id,min,max,label,hint})=>{
    const inp=document.getElementById(id);if(!inp)return;
    if(hint){let h=inp.parentNode.querySelector('.field-hint');if(!h){h=document.createElement('span');h.className='field-hint';inp.parentNode.appendChild(h);}h.textContent=hint;}
    inp.addEventListener('keypress',e=>{if(!/[\d.]/.test(e.key)&&e.key!=='Backspace'&&e.key!=='Delete'&&e.key!=='ArrowLeft'&&e.key!=='ArrowRight'&&e.key!=='Tab')e.preventDefault();});
    inp.addEventListener('input',()=>{
      const val=Number(inp.value);
      let errEl=inp.parentNode.querySelector('.field-error');
      if(!errEl){errEl=document.createElement('span');errEl.className='field-error';inp.parentNode.appendChild(errEl);}
      if(inp.value===''){inp.classList.remove('invalid','valid');errEl.textContent='';return;}
      if(isNaN(val)||val<min){inp.classList.add('invalid');inp.classList.remove('valid');errEl.textContent=label+' must be at least '+min;}
      else if(val>max){inp.classList.add('invalid');inp.classList.remove('valid');errEl.textContent=label+' max is '+max;}
      else{inp.classList.remove('invalid');inp.classList.add('valid');errEl.textContent='';}
    });
    inp.addEventListener('blur',()=>{if(inp.value==='')return;let v=Number(inp.value);if(isNaN(v)){inp.value='';return;}v=Math.max(min,Math.min(max,v));inp.value=v;inp.dispatchEvent(new Event('input'));});
  });
  ['fName','fBrand','sName','rName','wName'].forEach(id=>{
    const inp=document.getElementById(id);if(!inp)return;
    inp.addEventListener('blur',()=>{if(inp.value.trim()==='')inp.classList.add('invalid');else inp.classList.remove('invalid');});
    inp.addEventListener('input',()=>{if(inp.value.trim()!=='')inp.classList.remove('invalid');});
  });
}

/* PHOTO PROGRESS */
const PG_KEY='skincare_progress';
function loadPG(){try{return JSON.parse(localStorage.getItem(PG_KEY)||'[]');}catch(e){return[];}}
function savePG(p){try{localStorage.setItem(PG_KEY,JSON.stringify(p));}catch(e){}}
let pgPhotos=loadPG();
let pgMode='view';
let _pgPhoto='';

function openProgress(){pgMode='view';pgSwitch('view');document.getElementById('progressOv').classList.remove('hi');}
function pgSwitch(mode){
  pgMode=mode;
  document.getElementById('pbView').classList.toggle('on',mode==='view');
  document.getElementById('pbAdd').classList.toggle('on',mode==='add');
  renderPG();
}
function renderPG(){
  const body=document.getElementById('progressBody');
  if(pgMode==='add'){
    _pgPhoto='';
    body.innerHTML=`<div style="padding:14px 18px;display:flex;flex-direction:column;gap:12px">
      <div class="fld full"><label>Photo</label>
        <input type="file" id="pgPhotoIn" accept="image/*" style="display:none"/>
        <div id="pgPhotoArea" onclick="document.getElementById('pgPhotoIn').click()" style="width:100%;height:170px;border:2px dashed var(--bdr);border-radius:8px;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;background:var(--ln);overflow:hidden;position:relative">
          <div id="pgPhPH" style="display:flex;flex-direction:column;align-items:center;gap:6px;color:var(--tl)"><span style="font-size:28px">📸</span><span style="font-size:12px">Tap to add photo</span></div>
          <img id="pgPhPV" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:none" alt=""/>
        </div>
      </div>
      <div class="drow">
        <div class="fld"><label>Date</label><input id="pgDate" type="date" value="${new Date().toISOString().slice(0,10)}"/></div>
        <div class="fld"><label>Label</label><input id="pgLabel" placeholder="e.g. Week 4"/></div>
      </div>
      <div class="fld full"><label>Note</label><textarea id="pgNote" placeholder="Any observations…" style="min-height:56px"></textarea></div>
      <div style="display:flex;gap:8px;padding-bottom:8px">
        <button class="bcancel" onclick="pgSwitch('view')">Cancel</button>
        <button class="bsave" onclick="savePGPhoto()">Save Photo</button>
      </div>
    </div>`;
    document.getElementById('pgPhotoIn').addEventListener('change',e=>{
      const f=e.target.files[0];if(!f)return;
      const r=new FileReader();r.onload=ev=>{_pgPhoto=ev.target.result;document.getElementById('pgPhPV').src=_pgPhoto;document.getElementById('pgPhPV').style.display='block';document.getElementById('pgPhPH').style.display='none';};r.readAsDataURL(f);
    });
  } else {
    if(!pgPhotos.length){body.innerHTML=`<div class="empty" style="padding:40px 20px">No progress photos yet.<br/>Tap + Add Photo to start.</div>`;return;}
    let html=`<div style="padding:8px 15px 4px;display:flex;justify-content:space-between;align-items:center"><span style="font-size:11px;color:var(--tl)">${pgPhotos.length} photo${pgPhotos.length===1?'':'s'}</span><button class="sbtn del" onclick="clearPG()">Clear all</button></div>`;
    if(pgPhotos.length>=2){
      const f=pgPhotos[0],l=pgPhotos[pgPhotos.length-1];
      html+=`<div class="ba-pair" style="margin:4px 15px 10px"><div class="ba-pair-hdr"><span class="ba-pair-title">Progress Comparison</span></div><div class="ba-pair-imgs"><div class="ba-img-wrap"><img src="${f.photo}" alt=""/><span class="ba-img-lbl">${f.label||f.date}</span></div><div class="ba-img-wrap"><img src="${l.photo}" alt=""/><span class="ba-img-lbl">${l.label||l.date}</span></div></div></div>`;
    }
    html+=`<div style="padding:0 15px 12px">`+pgPhotos.map(p=>`<div class="ba-pair"><div class="ba-pair-hdr"><span class="ba-pair-title">${p.label||p.date}</span><button class="sbtn del" onclick="deletePGPhoto(${p.id})">×</button></div><div style="position:relative"><img src="${p.photo}" style="width:100%;max-height:220px;object-fit:cover;display:block" alt=""/><div style="position:absolute;bottom:0;left:0;right:0;padding:7px 10px;background:linear-gradient(transparent,rgba(0,0,0,.5));color:#fff;font-size:11px">${p.date}${p.note?' · '+p.note:''}</div></div></div>`).join('')+`</div>`;
    body.innerHTML=html;
  }
}
function savePGPhoto(){
  if(!_pgPhoto){toast('Please add a photo first');return;}
  pgPhotos.push({id:Date.now(),date:document.getElementById('pgDate').value||new Date().toISOString().slice(0,10),label:document.getElementById('pgLabel').value,note:document.getElementById('pgNote').value,photo:_pgPhoto});
  savePG(pgPhotos);pgSwitch('view');toast('Progress photo saved');
}
function deletePGPhoto(id){pgPhotos=pgPhotos.filter(p=>p.id!==id);savePG(pgPhotos);renderPG();}
function clearPG(){askConf('Clear all progress photos?','This cannot be undone.',()=>{pgPhotos=[];savePG(pgPhotos);renderPG();toast('Cleared');});}

/* SMART BACKUP MODAL */
const BK_SNOOZE='skincare_bk_snooze';
function checkBKModal(){
  const snooze=Number(localStorage.getItem(BK_SNOOZE)||0);
  if(Date.now()<snooze)return;
  const last=gle(),days=(Date.now()-last)/86400000,never=last===0;
  const fu=Number(localStorage.getItem('sk_fu')||Date.now());
  if(!localStorage.getItem('sk_fu'))localStorage.setItem('sk_fu',Date.now());
  let show=false,msg='';
  if(never&&(Date.now()-fu)>3*86400000){show=true;msg="You haven't backed up yet. Export to keep your data safe if you clear your browser.";}
  else if(!never&&days>=14){show=true;msg="Your last backup was "+Math.floor(days)+" days ago. Export regularly so you don't lose your data.";}
  if(show){document.getElementById('bkMsg').textContent=msg;document.getElementById('bkModal').classList.remove('hi');}
}

});
