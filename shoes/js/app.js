// Diez-Shoes : interface (filtres, panier, favoris, fiche produit, animations)
{
const $=id=>document.getElementById(id);
// Photos des produits (js/images.js) : si une photo existe, on l'affiche à la place du dessin
const IMG=window.IMAGES||{};
P.forEach(p=>{const im=IMG[p.id];if(im){p.img=im;p.v=[p.v[0]]}});
const pic=(p,k)=>p.img?`<img src="${esc(p.img.file)}" alt="${esc(p.b+' '+p.n)}" loading="lazy">`:art(p.t,p.v[k][0],p.v[k][1]);

// Bannière : 3 paires qui défilent
const SLIDES=[{t:'run',a:'#ffffff',b:'#e10600',l:'Running · blanc et rouge'},{t:'high',a:'#111111',b:'#d4ff3f',l:'Montante · noir et citron'},{t:'low',a:'#1f3bff',b:'#ffffff',l:'Basse · bleu et blanc'}];
let si=0;
const heroDraw=()=>{const s=SLIDES[si];$('heroShoe').innerHTML=`<g transform="translate(70 90) scale(2.45) rotate(-8 120 70)">${shape(s.t,s.a,s.b)}</g>`;$('heroName').textContent=s.l;$('heroDots').innerHTML=SLIDES.map((x,j)=>`<button data-slide="${j}" aria-pressed="${j===si}" aria-label="Modèle ${j+1}"></button>`).join('')};
const heroGo=j=>{const g=$('heroShoe');g.classList.add('out');setTimeout(()=>{si=j;heroDraw();g.classList.remove('out')},350)};
heroDraw();
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let heroT=calm?0:setInterval(()=>heroGo((si+1)%SLIDES.length),4500);
$('heroDots').addEventListener('click',e=>{const b=e.target.closest('[data-slide]');if(!b)return;clearInterval(heroT);heroGo(+b.dataset.slide)});

// Bandeau défilant des marques (doublé pour boucler sans saut)
$('ticker').innerHTML=[...BRANDS,...BRANDS].map(b=>`<span>${esc(b)}</span>`).join('');

// Compte à rebours jusqu'au prochain samedi 10 h
const drop=new Date();drop.setHours(10,0,0,0);drop.setDate(drop.getDate()+((6-drop.getDay()+7)%7||7));
const tick=()=>{let s=Math.max(0,Math.floor((drop-new Date())/1000));const d=Math.floor(s/86400);s%=86400;const h=Math.floor(s/3600);s%=3600;$('cd-d').textContent=d;$('cd-h').textContent=String(h).padStart(2,'0');$('cd-m').textContent=String(Math.floor(s/60)).padStart(2,'0');$('cd-s').textContent=String(s%60).padStart(2,'0')};
tick();setInterval(tick,1000);


$('campRun').innerHTML=`<rect width="600" height="440" fill="#1f3bff"/><path d="M0 330 L600 250 L600 440 L0 440Z" fill="#1630d6"/><g transform="translate(120 60) scale(1.7) rotate(-12 120 70)">${shape('run','#d4ff3f','#111111')}</g><rect width="600" height="440" fill="url(#shadeR)"/><defs><linearGradient id="shadeR" x1="0" x2="0" y1="0" y2="1"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient></defs>`;
$('campSlide').innerHTML=`<rect width="600" height="440" fill="#e86a2c"/><circle cx="470" cy="90" r="64" fill="#ffc94a"/><path d="M0 300 Q300 260 600 300 L600 440 L0 440Z" fill="#c7531c"/><g transform="translate(150 40) scale(1.6) rotate(8 120 70)">${shape('slide','#111111','#ffffff')}</g><rect width="600" height="440" fill="url(#shadeS)"/><defs><linearGradient id="shadeS" x1="0" x2="0" y1="0" y2="1"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient></defs>`;

const st={cat:'',gen:[],brand:[],size:'',pmax:230,promo:false,fav:false,q:'',sort:'pop',special:'',limit:12};
const vsel={};let cart=[],favs=[];
try{cart=JSON.parse(localStorage.getItem('diez-cart')||'[]');favs=JSON.parse(localStorage.getItem('diez-fav')||'[]')}catch(e){}

const flag=p=>p.o?`<span class="flag red">−${Math.round((1-p.p/p.o)*100)} %</span>`:p.tag?`<span class="flag">${p.tag}</span>`:'';
const price=p=>p.o?`<span class="r">${eur(p.p)}</span><s>${eur(p.o)}</s>`:eur(p.p);
const heart=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>`;
function card(p){
 const k=vsel[p.id]||0,c=p.v[k];
 return `<article class="card">${flag(p)}<button class="ph${p.img?' photo':''}" data-open="${p.id}" aria-label="Voir ${esc(p.n)}">${pic(p,k)}</button><button class="heart" data-fav="${p.id}" aria-pressed="${favs.includes(p.id)}" aria-label="Favori">${heart}</button><div class="sw">${p.v.length>1?p.v.map((x,j)=>`<button data-v="${p.id}:${j}" aria-pressed="${j===k}" aria-label="Couleur ${j+1}" style="background:linear-gradient(135deg,${x[0]} 50%,${x[1]} 50%)"></button>`).join(''):''}</div><div class="nm">${esc(p.b)} ${esc(p.n)}</div><div class="meta">${CATS.find(x=>x.id===p.c).n} · ${p.v.length} couleur${p.v.length>1?'s':''}</div><div class="pr">${price(p)}</div></article>`;
}

$('brandBar').innerHTML=BRANDS.map(b=>`<button class="bw" data-brandgo="${esc(b)}">${esc(b)}</button>`).join('');
$('footBrands').innerHTML=BRANDS.slice(0,7).map(b=>`<li><a href="#boutique" data-brandgo="${esc(b)}">${esc(b)}</a></li>`).join('');
$('tiles').innerHTML=CATS.map(c=>`<button class="tile" data-go="${c.id}" style="background:${c.bg};color:#111">${art(c.t,c.c[0],c.c[1])}<span>${c.n}</span><small>${c.d} · ${P.filter(p=>p.c===c.id).length} articles</small></button>`).join('');
const railItems=[0,4,7,5,2,27,8,1,25,11,9,24].map(i=>P[i]);
const drawRail=()=>{$('rail').innerHTML=railItems.map(card).join('')};
$('prev').onclick=()=>$('rail').scrollBy({left:-$('rail').clientWidth*.8,behavior:'smooth'});
$('next').onclick=()=>$('rail').scrollBy({left:$('rail').clientWidth*.8,behavior:'smooth'});
$('rail').addEventListener('keydown',e=>{if(e.key==='ArrowRight')$('next').click();if(e.key==='ArrowLeft')$('prev').click()});

const opt=(name,id,label)=>`<label><input type="checkbox" data-f="${name}" value="${esc(id)}"> ${esc(label)}</label>`;
$('fCat').innerHTML=CATS.map(c=>`<label><input type="radio" name="cat" data-f="cat" value="${c.id}"> ${c.n}</label>`).join('')+`<label><input type="radio" name="cat" data-f="cat" value="" checked> Tout</label>`;
$('fGen').innerHTML=['Homme','Femme','Enfant'].map(g=>opt('gen',g,g)).join('');
$('fBrand').innerHTML=BRANDS.map(b=>opt('brand',b,b)).join('');
$('fSize').innerHTML=SHOE.map(s=>`<button data-sz="${s}" aria-pressed="false">${s}</button>`).join('');

const sizeRows=[[22.5,36,3.5,4.5,5.5],[23,37,4,5,6],[23.5,38,5,6,7],[24,38.5,5.5,6.5,7.5],[24.5,39,6,7,8],[25,40,6.5,7.5,8.5],[25.5,40.5,7,8,9],[26,41,7.5,8.5,9.5],[26.5,42,8,9,10],[27,42.5,8.5,9.5,10.5],[27.5,43,9,10,11],[28,44,9.5,10.5,11.5],[28.5,44.5,10,11,12],[29,45,10.5,11.5,12.5],[29.5,46,11,12,13],[30,47,12,13,14]];
const fr=v=>String(v).replace('.',',');
$('sizeTable').innerHTML=sizeRows.map(r=>`<tr><td>${fr(r[0])} cm</td>${r.slice(1).map(v=>`<td>${fr(v)}</td>`).join('')}</tr>`).join('');

function list(){
 let L=P.filter(p=>(!st.cat||p.c===st.cat)&&(!st.brand.length||st.brand.includes(p.b))&&(!st.gen.length||st.gen.some(g=>p.g.includes(g)))&&p.p<=st.pmax&&(!st.promo||p.o)&&(!st.fav||favs.includes(p.id))&&(!st.size||SIZES[p.c]===SHOE));
 if(st.special==='nouveau')L=L.filter(p=>p.tag==='Nouveau');
 if(st.special==='running')L=L.filter(p=>p.run);
 const q=st.q.trim().toLowerCase();
 if(q)L=L.filter(p=>(p.n+' '+p.b+' '+p.c+' '+p.d).toLowerCase().includes(q));
 const s={asc:(a,b)=>a.p-b.p,desc:(a,b)=>b.p-a.p,new:(a,b)=>(b.tag==='Nouveau')-(a.tag==='Nouveau'),pop:(a,b)=>(!!b.img-!!a.img)||(b.tag==='Best-seller')-(a.tag==='Best-seller')||b.pop-a.pop};
 return L.sort(s[st.sort]);
}
function render(){
 const L=list();
 $('grid').innerHTML=L.length?L.slice(0,st.limit).map(card).join(''):`<div class="empty"><p style="margin:0 0 12px">Aucun article ne correspond à ta recherche.</p><button class="btn dark" data-clear>Effacer les filtres</button></div>`;
 $('moreBtn').parentElement.hidden=L.length<=st.limit;
 $('moreBtn').textContent=`Voir plus d'articles (${L.length-st.limit} restants)`;
 $('count').textContent=`${L.length} article${L.length>1?'s':''}`;
 const tit=st.special==='nouveau'?'Nouveautés':st.special==='running'?'Running':st.promo?'Promos':st.fav?'Mes favoris':st.cat?CATS.find(c=>c.id===st.cat).n:'Tous les articles';
 $('hs').textContent=tit+(st.brand.length===1?' '+st.brand[0]:'');
 const act=[...(st.cat?[['cat',CATS.find(c=>c.id===st.cat).n]]:[]),...st.gen.map(g=>['gen:'+g,g]),...st.brand.map(b=>['brand:'+b,b]),...(st.size?[['size','Pointure '+st.size]]:[]),...(st.pmax<230?[['pmax','≤ '+st.pmax+' €']]:[]),...(st.promo?[['promo','Promos']]:[]),...(st.fav?[['fav','Favoris']]:[]),...(st.special?[['special',st.special==='nouveau'?'Nouveautés':'Running']]:[]),...(st.q?[['q','« '+st.q+' »']]:[])];
 $('active').innerHTML=act.map(([k,l])=>`<button class="chip" aria-pressed="true" data-rm="${esc(k)}">${esc(l)} ×</button>`).join('');
 document.querySelectorAll('[data-f=cat]').forEach(i=>i.checked=i.value===st.cat);
 document.querySelectorAll('[data-f=gen]').forEach(i=>i.checked=st.gen.includes(i.value));
 document.querySelectorAll('[data-f=brand]').forEach(i=>i.checked=st.brand.includes(i.value));
 document.querySelectorAll('[data-sz]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sz===st.size));
 document.querySelectorAll('[data-brandgo]').forEach(b=>b.setAttribute('aria-pressed',st.brand.length===1&&st.brand[0]===b.dataset.brandgo));
 $('pmax').value=st.pmax;$('pv').textContent=st.pmax>=230?'tous':st.pmax+' €';$('fPromo').checked=st.promo;$('fFav').checked=st.fav;
 drawRail();
}
function reset(){Object.assign(st,{cat:'',gen:[],brand:[],size:'',pmax:230,promo:false,fav:false,q:'',special:'',limit:12});$('q').value=''}
const toShop=()=>$('boutique').scrollIntoView({behavior:'smooth'});

document.addEventListener('click',e=>{
 const t=e.target;
 const g=t.closest('[data-go]');
 if(g){e.preventDefault();reset();const v=g.dataset.go;if(v==='nouveau'||v==='running')st.special=v;else if(v==='promos')st.promo=true;else st.cat=v;render();toShop();return}
 const bg=t.closest('[data-brandgo]');
 if(bg){e.preventDefault();const b=bg.dataset.brandgo;reset();st.brand=[b];render();toShop();return}
 const v=t.closest('[data-v]');if(v){const [id,j]=v.dataset.v.split(':');vsel[id]=+j;render();return}
 const f=t.closest('[data-fav]');if(f){toggleFav(+f.dataset.fav);return}
 const o=t.closest('[data-open]');if(o){openModal(+o.dataset.open);return}
 const sz=t.closest('[data-sz]');if(sz){st.size=st.size===sz.dataset.sz?'':sz.dataset.sz;st.limit=12;render();return}
 const rm=t.closest('[data-rm]');
 if(rm){const k=rm.dataset.rm;if(k.startsWith('gen:'))st.gen=st.gen.filter(x=>x!==k.slice(4));else if(k.startsWith('brand:'))st.brand=st.brand.filter(x=>x!==k.slice(6));else if(k==='pmax')st.pmax=230;else if(k==='q'){st.q='';$('q').value=''}else st[k]=k==='promo'||k==='fav'?false:'';render();return}
 if(t.closest('[data-clear]')){reset();render()}
});
$('filters').addEventListener('change',e=>{
 const i=e.target,f=i.dataset.f;st.limit=12;
 if(f==='cat'){st.cat=i.value}
 else if(f==='gen'||f==='brand'){st[f]=i.checked?[...st[f],i.value]:st[f].filter(x=>x!==i.value)}
 else if(i.id==='fPromo')st.promo=i.checked;else if(i.id==='fFav')st.fav=i.checked;
 render();
});
$('pmax').addEventListener('input',e=>{st.pmax=+e.target.value;render()});
$('clear').onclick=()=>{reset();render()};
$('fToggle').onclick=()=>{const o=$('filters').classList.toggle('open');$('fToggle').setAttribute('aria-expanded',o)};
$('sort').onchange=e=>{st.sort=e.target.value;render()};
$('q').addEventListener('input',e=>{st.q=e.target.value;st.limit=12;render()});
$('q').addEventListener('keydown',e=>{if(e.key==='Enter')toShop()});
$('moreBtn').onclick=()=>{st.limit+=12;render()};
$('favBtn').onclick=()=>{reset();st.fav=true;render();toShop()};

function toggleFav(id){
 const i=favs.indexOf(id);if(i>=0)favs.splice(i,1);else{favs.push(id);toast('Ajouté à tes favoris')}
 save();render();if(cur&&cur.id===id)$('mFav').textContent=favs.includes(id)?'Retirer des favoris':'Ajouter aux favoris';
}

let cur=null,cs=null,cv=0;
function openModal(id){
 cur=P[id];cv=vsel[id]||0;const S=SIZES[cur.c];cs=S.length===1?S[0]:null;
 $('mMeta').textContent=`${cur.b} · ${CATS.find(c=>c.id===cur.c).n} · ${cur.g.join(', ')}`;
 $('mName').textContent=cur.n;$('mPrice').innerHTML=price(cur);$('mDesc').textContent=cur.d;
 $('mSz').innerHTML=S.map(s=>`<button data-ms="${s}" aria-pressed="${S.length===1}">${cur.c==='chaussures'||cur.c==='sandales'?'EU ':''}${s}</button>`).join('');
 $('mFit').textContent=cur.c==='chaussures'?(cur.b==='Converse'?'Converse taille grand : prends une demi-pointure en dessous.':cur.b==='ASICS'||cur.b==='Nike'||cur.b==='Jordan'?'Ce modèle taille un peu petit : prends une demi-pointure au-dessus si tu es entre deux tailles.':'Taille normalement : prends ta pointure habituelle.'):'Consulte le guide des tailles plus bas sur la page.';
 $('mFav').textContent=favs.includes(cur.id)?'Retirer des favoris':'Ajouter aux favoris';
 drawM();$('modal').classList.add('open');$('veil').classList.add('open');$('closeModal').focus();
}
function drawM(){
 const c=cur.v[cv];$('mPh').className='mph'+(cur.img?' photo':'');$('mPh').innerHTML=pic(cur,cv)+(cur.img?`<p class="credit">Photo : ${esc(cur.img.credit)}</p>`:'');
 $('mSw').innerHTML=cur.v.length>1?cur.v.map((x,j)=>`<button data-mv="${j}" aria-pressed="${j===cv}" aria-label="Couleur ${j+1}" style="width:34px;height:34px;background:linear-gradient(135deg,${x[0]} 50%,${x[1]} 50%)"></button>`).join(''):'';
 $('mCol').textContent='Coloris : '+(CN[c[0]]||'Original')+' / '+(CN[c[1]]||'Original');
}
$('mSw').addEventListener('click',e=>{const b=e.target.closest('[data-mv]');if(b){cv=+b.dataset.mv;drawM()}});
$('mSz').addEventListener('click',e=>{const b=e.target.closest('[data-ms]');if(!b)return;cs=b.dataset.ms;$('mSz').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))});
$('mAdd').onclick=()=>{
 if(!cs){toast('Sélectionne une taille');return}
 const k=`${cur.id}|${cs}|${cv}`,f=cart.find(i=>i.k===k);
 if(f)f.q++;else cart.push({k,id:cur.id,s:cs,v:cv,q:1});
 save();closeModal();openCart();const cb=$('openCart');cb.classList.remove('bump');void cb.offsetWidth;cb.classList.add('bump');
};
$('mFav').onclick=()=>toggleFav(cur.id);
function closeModal(){$('modal').classList.remove('open');if(!$('drawer').classList.contains('open'))$('veil').classList.remove('open')}
$('closeModal').onclick=closeModal;
$('modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});

function save(){try{localStorage.setItem('diez-cart',JSON.stringify(cart));localStorage.setItem('diez-fav',JSON.stringify(favs))}catch(e){}drawCart()}
function drawCart(){
 const n=cart.reduce((s,i)=>s+i.q,0),sub=cart.reduce((s,i)=>s+i.q*P[i.id].p,0),ship=sub===0||sub>=60?0:4.99;
 $('cc').textContent=n;$('cc').hidden=!n;$('fc').textContent=favs.length;$('fc').hidden=!favs.length;
 $('items').innerHTML=cart.length?cart.map((i,x)=>{const p=P[i.id],c=p.v[i.v]||p.v[0];return `<div class="it"><div class="ph">${pic(p,p.v[i.v]?i.v:0)}</div><div><strong>${esc(p.b)} ${esc(p.n)}</strong><small>Taille ${esc(i.s)} · ${CN[c[0]]||'Original'}</small><small style="color:var(--ink);font-weight:600">${eur(p.p*i.q)}</small><div class="qty"><button data-q="${x}" data-d="-1" aria-label="Retirer un">−</button><span>${i.q}</span><button data-q="${x}" data-d="1" aria-label="Ajouter un">+</button></div></div></div>`}).join(''):'<div class="empty">Ton panier est vide.<br><br><a class="btn dark" href="#boutique" data-go="chaussures">Découvrir les chaussures</a></div>';
 $('shipMsg').textContent=sub===0?'Livraison offerte dès 60 €.':sub<60?`Plus que ${eur(60-sub)} pour la livraison offerte.`:'Tu bénéficies de la livraison offerte.';
 $('shipBar').style.width=Math.min(100,sub/60*100)+'%';
 $('ship').textContent=ship?eur(ship):'Offerte';$('tot').textContent=eur(sub+ship);$('checkout').disabled=!cart.length;
}
$('items').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b)return;const i=cart[+b.dataset.q];i.q+=+b.dataset.d;if(i.q<1)cart.splice(+b.dataset.q,1);save()});
function openCart(){$('drawer').classList.add('open');$('veil').classList.add('open')}
function closeCart(){$('drawer').classList.remove('open');$('veil').classList.remove('open')}
$('openCart').onclick=openCart;$('closeCart').onclick=closeCart;
$('items').addEventListener('click',e=>{if(e.target.closest('[data-go]'))closeCart()});
$('veil').onclick=()=>{closeCart();closeModal()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();closeCart()}});
$('checkout').onclick=()=>toast('Site de démonstration : le paiement n\'est pas encore branché. Ton panier reste enregistré.');
$('nl').addEventListener('submit',e=>{e.preventDefault();toast('Merci ! (démo : aucun e-mail n\'est envoyé)');e.target.reset()});

const msgs=['Livraison offerte dès 60 € · <a href="#boutique" data-go="promos">Jusqu\'à −30 % sur une sélection</a>','Retours gratuits pendant 30 jours','Membres : −10 % sur la première commande · <a href="#news">S\'inscrire</a>','Nouveautés Jordan, Adidas et ASICS · <a href="#boutique" data-go="nouveau">Voir</a>'];
let mi=0;if(!calm)setInterval(()=>{mi=(mi+1)%msgs.length;$('promo').innerHTML=msgs[mi]},4500);

let tt;function toast(m){const t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),2800)}
render();drawCart();
}
