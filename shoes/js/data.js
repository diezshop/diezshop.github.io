// Diez-Shoes : catalogue, couleurs et dessins des produits
// Pour ajouter un article : ajoute une ligne dans RAW (même ordre de champs).
const CATS=[
 {id:'chaussures',n:'Chaussures',d:'Baskets, running, montantes',t:'low',c:['#ffffff','#111111'],bg:'#e8e6e1'},
 {id:'sandales',n:'Sandales & savates',d:'Claquettes et tongs',t:'slide',c:['#111111','#e10600'],bg:'#f1d9c4'},
 {id:'chaussettes',n:'Chaussettes',d:'Mi-mollet et invisibles',t:'sock',c:['#ffffff','#e10600'],bg:'#d9e2ec'},
 {id:'gants',n:'Gants',d:'Running, training, gardien',t:'glove',c:['#222222','#e10600'],bg:'#dcdcdc'},
 {id:'casquettes',n:'Casquettes',d:'Réglables et sport',t:'cap',c:['#1f3bff','#ffffff'],bg:'#e5e1f0'}
];
// nom, marque, rayon, prix, ancien prix, dessin, couleur1, couleur2, badge, description
const RAW=[
['Air Force 1 \'07','Nike','chaussures',119.99,0,'low','#ffffff','#ffffff','Best-seller','La basket blanche iconique, cuir pleine fleur.'],
['Air Max 90','Nike','chaussures',149.99,0,'low','#f2f2f2','#e10600','','Amorti Air visible, look rétro running.'],
['Dunk Low Retro','Nike','chaussures',119.99,0,'low','#ffffff','#1a7f4b','Nouveau','Panneaux contrastés, semelle plate.'],
['Pegasus','Nike','chaussures',139.99,0,'run','#1f3bff','#d4ff3f','','Running quotidien, mousse ReactX.'],
['Air Jordan 1 Mid','Jordan','chaussures',129.99,0,'high','#ffffff','#c8102e','Best-seller','La montante qui a tout commencé.'],
['Jordan 4 Retro','Jordan','chaussures',219.99,0,'high','#e7e3dc','#111111','Nouveau','Mesh latéral et unité Air visible.'],
['Air Jordan 1 Low','Jordan','chaussures',139.99,159.99,'low','#ffffff','#3a6ea5','','La Jordan 1 en version basse.'],
['Samba OG','Adidas','chaussures',120,0,'low','#ffffff','#111111','Best-seller','Semelle gomme, trois bandes en daim.'],
['Stan Smith','Adidas','chaussures',110,0,'low','#ffffff','#1a7f4b','','Le tennis minimaliste en cuir blanc.'],
['Gazelle','Adidas','chaussures',110,0,'low','#1f3bff','#ffffff','','Daim souple, profil bas.'],
['Ultraboost','Adidas','chaussures',190,0,'run','#111111','#ffffff','','Amorti Boost, tige tricotée.'],
['Campus 00s','Adidas','chaussures',120,0,'low','#2b2b2b','#ffffff','Nouveau','Daim épais, look skate.'],
['Chuck 70 Hi','Converse','chaussures',95,0,'high','#111111','#f4efe3','','Toile épaisse, semelle vintage crème.'],
['Chuck Taylor All Star Ox','Converse','chaussures',70,0,'canvas','#c8102e','#ffffff','','La basse en toile de toujours.'],
['Run Star Hike','Converse','chaussures',115,0,'high','#ffffff','#111111','','Plateforme crantée, tige montante.'],
['Princess','Reebok','chaussures',100,0,'low','#f6f3ea','#1a7f4b','','Tennis vintage en cuir blanc.'],
['Classic Leather','Reebok','chaussures',75,99.99,'low','#ffffff','#9aa1b5','','Le classique running des années 80.'],
['Nano','Reebok','chaussures',150,0,'run','#222833','#e10600','','Pour le training et la salle.'],
['HOVR Phantom 3','Under Armour','chaussures',150,0,'run','#111111','#d4ff3f','','Running, amorti HOVR.'],
['Charged Assert 10','Under Armour','chaussures',75,0,'run','#2b2f3a','#e10600','','Petit prix, amorti Charged.'],
['Curry 11','Under Armour','chaussures',160,0,'high','#ffd21f','#1f3bff','Nouveau','Chaussure de basket légère et réactive.'],
['Gel-Kayano','ASICS','chaussures',180,0,'run','#ffffff','#1f3bff','','Stabilité et amorti pour longues distances.'],
['Gel-Nimbus 26','ASICS','chaussures',190,0,'run','#d4ff3f','#111111','Nouveau','Amorti maximal, très doux.'],
['GT-2000 13','ASICS','chaussures',150,0,'run','#3a6ea5','#ff7a2e','','Polyvalente et stable.'],
['Gel-1130','ASICS','chaussures',110,0,'run','#ffffff','#9aa1b5','','Look running des années 2000.'],
['Suede Classic','Puma','chaussures',85,0,'low','#c8102e','#ffffff','','Daim et formstrip.'],
['Palermo','Puma','chaussures',100,0,'low','#1a7f4b','#f4efe3','','Look terrace, semelle gomme.'],
['550','New Balance','chaussures',130,0,'low','#ffffff','#1a7f4b','','Basket de basket rétro en cuir.'],
['2002R','New Balance','chaussures',170,0,'run','#c9c4bb','#7a7f8c','Best-seller','Volume et lignes Y2K.'],
['Old Skool','Vans','chaussures',80,0,'canvas','#111111','#ffffff','','La Sidestripe en toile et daim.'],
['Titanium Runner','Hugo Boss','chaussures',229,0,'run','#111111','#c9c4bb','','Running chic en matières mixtes.'],
['Baskets Clint en cuir','Hugo Boss','chaussures',199,0,'low','#ffffff','#111111','','Basket cuir élégante, logo discret.'],
['Carnaby Pro','Lacoste','chaussures',120,0,'low','#ffffff','#1a7f4b','','Tennis cuir, crocodile brodé.'],
['L001','Lacoste','chaussures',105,149,'run','#1f2a44','#ffffff','','Esprit running des années 90.'],
['Victori One','Nike','sandales',35,0,'slide','#111111','#ffffff','','Claquette mousse douce.'],
['Calm Slide','Nike','sandales',55,0,'slide','#c9c4bb','#c9c4bb','Nouveau','Savate monobloc en mousse.'],
['Jumpman Slide','Jordan','sandales',45,0,'slide','#c8102e','#111111','','Bride rembourrée Jumpman.'],
['Adilette Aqua','Adidas','sandales',25,0,'slide','#1f3bff','#ffffff','Best-seller','La savate de piscine, séchage rapide.'],
['Adilette 22','Adidas','sandales',60,0,'slide','#e7e3dc','#e7e3dc','','Inspirée des cartes topographiques.'],
['Adilette Comfort','Adidas','sandales',32,40,'slide','#111111','#ffffff','','Footbed Cloudfoam très confortable.'],
['Locker IV','Under Armour','sandales',30,0,'slide','#111111','#e10600','','Claquette vestiaire antidérapante.'],
['Ignite Select','Under Armour','sandales',40,0,'slide','#2b2f3a','#ffffff','','Bride rembourrée, mousse 4D.'],
['Leadcat 2.0','Puma','sandales',30,0,'slide','#111111','#ffffff','','Claquette logo, bride rembourrée.'],
['Croco Slide','Lacoste','sandales',50,0,'slide','#1a7f4b','#ffffff','','Croco en relief.'],
['Claquettes Bay','Hugo Boss','sandales',69,0,'slide','#111111','#c9c4bb','','Logo sur la bride.'],
['Gel-Lyte Slide','ASICS','sandales',45,0,'slide','#ffffff','#1f3bff','','Bride rembourrée, semelle GEL.'],
['Tong Classic','Converse','sandales',30,0,'flip','#111111','#ffffff','','Tong légère, semelle mousse.'],
['Everyday Cushioned ×3','Nike','chaussettes',18,0,'sock','#ffffff','#111111','Best-seller','Lot de 3 paires mi-mollet.'],
['Everyday Plus No-Show ×6','Nike','chaussettes',22,0,'ankle','#111111','#ffffff','','Invisibles, lot de 6.'],
['Everyday Crew Jordan ×3','Jordan','chaussettes',20,0,'sock','#111111','#c8102e','','Jumpman tissé, lot de 3.'],
['Trefoil Crew ×3','Adidas','chaussettes',15,0,'sock','#ffffff','#111111','','Chaussettes Originals, lot de 3.'],
['Cushioned Sportswear ×6','Adidas','chaussettes',20,0,'ankle','#ffffff','#1f3bff','','Basses, lot de 6.'],
['Heatgear Crew ×3','Under Armour','chaussettes',18,0,'sock','#2b2f3a','#ffffff','','Respirantes, sèchent vite.'],
['Run Performance ×2','ASICS','chaussettes',16,0,'ankle','#1f3bff','#d4ff3f','','Running, anti-ampoules.'],
['Crew Sport ×3','Puma','chaussettes',12,0,'sock','#111111','#ffffff','','Lot de 3, coton.'],
['Mi-chaussettes coton ×3','Lacoste','chaussettes',25,0,'sock','#1a7f4b','#ffffff','','Croco brodé, lot de 3.'],
['Chaussettes RS ×2','Hugo Boss','chaussettes',19,0,'sock','#111111','#c9c4bb','','Coton peigné, lot de 2.'],
['Classic Crew ×3','Reebok','chaussettes',14,0,'sock','#ffffff','#c8102e','','Lot de 3.'],
['Gants Fleece','Nike','gants',30,0,'glove','#111111','#ffffff','','Polaire chaude, compatibles tactile.'],
['Gants Accelerate Running','Nike','gants',25,0,'glove','#1f3bff','#d4ff3f','','Légers, bandes réfléchissantes.'],
['Gants gardien Predator','Adidas','gants',70,0,'glove','#d4ff3f','#111111','Nouveau','Paume latex haute adhérence.'],
['Gants Essentials','Adidas','gants',22,0,'glove','#2b2f3a','#ffffff','','Gants tricotés pour l\'hiver.'],
['Gants Training','Under Armour','gants',28,0,'glove','#111111','#e10600','','Musculation, paume renforcée.'],
['Gants Storm Run','Under Armour','gants',24,35,'glove','#2b2f3a','#d4ff3f','','Running par temps froid.'],
['Gants Running Lite','ASICS','gants',20,0,'glove','#111111','#1f3bff','','Légers et respirants.'],
['Casquette Club','Nike','casquettes',25,0,'cap','#111111','#ffffff','Best-seller','Réglable, coton.'],
['Casquette Dri-FIT Fly','Nike','casquettes',30,0,'cap','#ffffff','#1f3bff','','Running, très légère.'],
['Casquette Jumpman','Jordan','casquettes',30,0,'cap','#c8102e','#111111','','Jumpman brodé, réglable.'],
['Casquette Baseball 3 bandes','Adidas','casquettes',22,0,'cap','#1f3bff','#ffffff','','Coton, fermeture réglable.'],
['Casquette Blitzing','Under Armour','casquettes',28,0,'cap','#2b2f3a','#d4ff3f','','Stretch fit, sport.'],
['Casquette Sport','Lacoste','casquettes',45,0,'cap','#1a7f4b','#ffffff','','Croco brodé, réglable.'],
['Casquette logo BOSS','Hugo Boss','casquettes',55,0,'cap','#111111','#c9c4bb','','Sergé de coton, logo brodé.'],
['Casquette 6 Panel','New Balance','casquettes',25,0,'cap','#9aa1b5','#ffffff','','Coton, logo NB.'],
['Casquette Woven Patch','Converse','casquettes',20,25,'cap','#f4efe3','#c8102e','','Patch étoile tissé.']
];
const PAL=[['#111111','#ffffff'],['#ffffff','#111111'],['#e10600','#ffffff'],['#1f3bff','#ffffff'],['#c9c4bb','#5b4b3a'],['#1a7f4b','#f4efe3'],['#f4efe3','#e10600'],['#7a7f8c','#d4ff3f']];
const CN={'#111111':'Noir','#ffffff':'Blanc','#e10600':'Rouge','#1f3bff':'Bleu','#c9c4bb':'Beige','#1a7f4b':'Vert','#f4efe3':'Crème','#7a7f8c':'Gris'};
const P=RAW.map((r,i)=>{
 const v=[[r[6],r[7]]];for(let k=1;k<=i%3;k++){const c=PAL[(i*3+k*5)%PAL.length];if(c[0]!==r[6])v.push(c)}
 const g=r[2]==='chaussures'||r[2]==='sandales'?(i%4===0?['Homme','Femme','Enfant']:['Homme','Femme']):['Homme','Femme','Enfant'];
 return {id:i,n:r[0],b:r[1],c:r[2],p:r[3],o:r[4],t:r[5],v,tag:r[8],d:r[9],g,pop:(i*37)%71,run:r[5]==='run'};
});
const BRANDS=['Nike','Jordan','Adidas','Converse','Reebok','Under Armour','ASICS','Puma','New Balance','Vans','Hugo Boss','Lacoste'];
const SHOE=['36','37','38','39','40','41','42','43','44','45','46','47'];
const SIZES={chaussures:SHOE,sandales:SHOE,chaussettes:['S','M','L','XL'],gants:['S','M','L','XL'],casquettes:['Unique']};
const eur=v=>v.toLocaleString('fr-FR',{style:'currency',currency:'EUR'});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// Dessins : profil de basket (viewBox 240x140) et accessoires
function shape(t,a,b){
 const dk='#00000026',lt=a==='#ffffff'||a==='#f2f2f2'||a==='#f6f3ea'||a==='#e7e3dc'||a==='#f4efe3';
 if(t==='low'||t==='high'||t==='run'||t==='canvas'){
  const hi=t==='high',run=t==='run',cv=t==='canvas';
  const collar=hi?'M24 92 Q18 40 30 18 Q46 12 60 20 L74 46':'M24 92 Q20 62 34 50 Q46 42 60 48 L74 54';
  const upper=hi?'M24 92 Q18 40 30 18 Q46 12 60 20 L78 50 Q96 54 112 52 Q146 60 176 72 Q214 76 222 86 Q226 96 216 96 L24 96Z':'M24 92 Q20 62 34 50 Q46 42 60 48 L78 56 Q96 58 112 54 Q146 62 176 72 Q214 76 222 86 Q226 96 216 96 L24 96Z';
  const tongue=hi?'M76 50 Q80 22 96 20 Q106 24 100 52Z':'M78 56 Q82 36 96 34 Q106 38 100 56Z';
  const mid=run?`<path d="M14 96 L228 96 Q234 104 226 110 Q170 116 120 112 Q60 118 20 112 Q10 106 14 96Z" fill="#f7f7f4" stroke="${dk}"/><path d="M40 104 Q90 98 140 104 Q180 108 210 102" stroke="${b}" stroke-width="3" fill="none"/>`:`<path d="M16 96 L226 96 Q232 98 230 106 L230 108 L18 108 Q12 104 16 96Z" fill="${cv?'#f4efe3':'#f7f7f4'}" stroke="${dk}"/>${cv?`<path d="M16 102 L230 102" stroke="#111" stroke-width="1.5"/><path d="M196 96 Q228 92 230 102 L196 102Z" fill="#f4efe3" stroke="${dk}"/>`:''}`;
  const out=`<path d="M18 108 L230 108 Q232 116 222 118 L28 118 Q16 118 18 108Z" fill="${cv?'#f4efe3':'#2a2a2a'}" opacity="${cv?1:.9}"/>`;
  const laces=[0,1,2,3,4].map(i=>`<path d="M${100+i*12} ${(hi?54:58)+i*3.4} l9 -8" stroke="${lt?'#cfcfcf':'#ffffff'}" stroke-width="3" stroke-linecap="round"/>`).join('');
  const eye=`<path d="M96 ${hi?58:60} Q140 64 168 78 L160 84 Q130 72 98 70Z" fill="${b}" opacity="${b===a?0.25:0.95}"/>`;
  const stripe=cv?'':`<path d="M70 86 Q120 70 176 80" stroke="${b}" stroke-width="7" fill="none" stroke-linecap="round" opacity="${b===a?0.2:1}"/>`;
  const heel=`<path d="${hi?'M24 92 Q18 40 30 18 Q40 15 46 18 Q40 60 52 96 L24 96Z':'M24 92 Q20 62 34 50 Q40 46 46 48 Q42 72 52 96 L24 96Z'}" fill="${b}" opacity="${b===a?0.25:0.95}"/>`;
  const toe=`<path d="M176 72 Q214 76 222 86 Q226 96 216 96 L172 96 Q168 80 176 72Z" fill="${cv?'#f4efe3':'#00000014'}"/>`;
  return `<ellipse cx="122" cy="124" rx="104" ry="7" fill="#000" opacity=".12"/><path d="${upper}" fill="${a}" stroke="${dk}" stroke-width="1.5"/>${toe}${heel}<path d="${tongue}" fill="${a}" stroke="${dk}" stroke-width="1.5"/>${eye}${stripe}${laces}<path d="${collar}" stroke="#00000040" stroke-width="2" fill="none"/>${mid}${out}<path d="M40 70 Q60 58 80 64" stroke="#ffffff70" stroke-width="3" fill="none"/>`;
 }
 let s='';
 if(t==='slide'||t==='flip'){
  s=`<path d="M24 92 Q24 74 60 74 L170 74 Q184 76 184 92 Q184 104 168 104 L40 104 Q24 104 24 92Z" fill="${a}" stroke="${dk}" stroke-width="1.5"/><path d="M24 98 Q30 112 48 112 L166 112 Q186 110 184 98 L184 102 Q180 106 168 106 L40 106 Q26 106 24 98Z" fill="#00000040"/>`+(t==='slide'?`<path d="M74 78 Q78 40 120 38 Q156 40 160 78Z" fill="${a}" stroke="${dk}" stroke-width="1.5"/><path d="M90 60 Q118 48 146 60" stroke="${b}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M80 66 Q90 46 116 42" stroke="#ffffff55" stroke-width="3" fill="none"/>`:`<path d="M86 78 L112 50 L150 76" stroke="${b}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="112" cy="50" r="5" fill="${b}"/>`);
 }else if(t==='sock'||t==='ankle'){
  const tall=t==='sock';
  s=`<path d="${tall?'M78 10 L118 10 L118 72 Q118 82 128 86 L160 96 Q178 102 172 116 Q166 124 150 120 L84 106 Q70 100 74 86 Z':'M74 60 L114 60 L118 76 Q124 84 134 86 L162 96 Q178 102 172 116 Q166 124 150 120 L84 106 Q68 100 72 84 Z'}" fill="${a}" stroke="${dk}" stroke-width="1.5"/>${tall?`<rect x="78" y="10" width="40" height="18" fill="${b}"/><rect x="78" y="32" width="40" height="5" fill="${b}"/>`:`<path d="M74 60 L114 60 L115 68 L74 68Z" fill="${b}"/>`}<path d="M150 120 Q170 120 172 108 Q160 100 150 104 Z" fill="${b}"/><path d="M84 106 Q72 100 74 88 Q84 94 96 92 L94 108Z" fill="${b}"/>`;
 }else if(t==='glove'){
  s=[[64,40,20],[86,22,20],[108,20,20],[130,30,19]].map(([x,y,w])=>`<rect x="${x}" y="${y}" width="${w}" height="${78-y}" rx="10" fill="${a}" stroke="${dk}" stroke-width="1.5"/>`).join('')+`<path d="M62 60 L150 60 L150 98 Q150 112 136 112 L76 112 Q62 112 62 98Z" fill="${a}" stroke="${dk}" stroke-width="1.5"/><path d="M150 72 Q174 66 178 82 Q180 92 168 94 L150 96Z" fill="${a}" stroke="${dk}" stroke-width="1.5"/><rect x="62" y="100" width="88" height="12" rx="4" fill="${b}"/><path d="M80 76 L132 76" stroke="${b}" stroke-width="5" stroke-linecap="round"/>`;
 }else{
  s=`<path d="M120 96 Q170 92 188 106 Q178 114 140 112 L112 108Z" fill="${b}" stroke="${dk}" stroke-width="1.5"/><path d="M30 98 Q30 32 92 28 Q140 28 144 98Z" fill="${a}" stroke="${dk}" stroke-width="1.5"/><path d="M92 28 Q110 50 112 98" stroke="#00000033" stroke-width="2" fill="none"/><path d="M92 28 Q62 46 60 98" stroke="#00000033" stroke-width="2" fill="none"/><circle cx="92" cy="30" r="5" fill="${b}"/><path d="M28 98 Q86 92 146 98 L146 104 Q86 98 28 104Z" fill="#00000033"/><path d="M44 66 Q52 44 76 38" stroke="#ffffff55" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="66" y="62" width="30" height="16" rx="3" fill="${b}" opacity=".9"/>`;
 }
 return `<ellipse cx="122" cy="126" rx="80" ry="6" fill="#000" opacity=".1"/><g transform="translate(18 4)">${s}</g>`;
}
const art=(t,a,b)=>`<svg viewBox="0 0 240 140" aria-hidden="true">${shape(t,a,b)}</svg>`;
