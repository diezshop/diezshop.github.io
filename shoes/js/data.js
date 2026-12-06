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
["Air Force 1 '07", "Nike", "chaussures", 119.99, 0, "low", "#ffffff", "#ffffff", "Best-seller", "La basket blanche iconique, cuir pleine fleur."],
["Air Max 90", "Nike", "chaussures", 149.99, 0, "low", "#f2f2f2", "#e10600", "", "Amorti Air visible, look rétro running."],
["Victori One", "Nike", "sandales", 35, 0, "slide", "#111111", "#ffffff", "", "Claquette mousse douce."],
["Casquette Dri-FIT Fly", "Nike", "casquettes", 30, 0, "cap", "#ffffff", "#1f3bff", "", "Running, très légère."],
["Air Jordan 1 Mid", "Jordan", "chaussures", 129.99, 0, "high", "#ffffff", "#c8102e", "Best-seller", "La montante qui a tout commencé."],
["Air Jordan 1 Low", "Jordan", "chaussures", 139.99, 159.99, "low", "#ffffff", "#3a6ea5", "", "La Jordan 1 en version basse."],
["Samba OG", "Adidas", "chaussures", 120, 0, "low", "#ffffff", "#111111", "Best-seller", "Semelle gomme, trois bandes en daim."],
["Stan Smith", "Adidas", "chaussures", 110, 0, "low", "#ffffff", "#1a7f4b", "", "Le tennis minimaliste en cuir blanc."],
["Gazelle", "Adidas", "chaussures", 110, 0, "low", "#1f3bff", "#ffffff", "", "Daim souple, profil bas."],
["Ultraboost", "Adidas", "chaussures", 190, 0, "run", "#111111", "#ffffff", "", "Amorti Boost, tige tricotée."],
["Campus 00s", "Adidas", "chaussures", 120, 0, "low", "#2b2b2b", "#ffffff", "Nouveau", "Daim épais, look skate."],
["Adilette Aqua", "Adidas", "sandales", 25, 0, "slide", "#1f3bff", "#ffffff", "Best-seller", "La savate de piscine, séchage rapide."],
["Adilette 22", "Adidas", "sandales", 60, 0, "slide", "#e7e3dc", "#e7e3dc", "", "Inspirée des cartes topographiques."],
["Adilette Comfort", "Adidas", "sandales", 32, 40, "slide", "#111111", "#ffffff", "", "Footbed Cloudfoam très confortable."],
["Air Max 1", "Nike", "chaussures", 149.99, 0, "run", "#ffffff", "#e10600", "Best-seller", "L'originale : la première bulle Air visible."],
["Air Max 97", "Nike", "chaussures", 189.99, 0, "run", "#c9c4bb", "#e10600", "", "Lignes argent inspirées des trains japonais."],
["Air Max 95", "Nike", "chaussures", 189.99, 0, "run", "#7a7f8c", "#d4ff3f", "", "Dégradé de gris et touches fluo, un classique."],
["Air Max Plus", "Nike", "chaussures", 189.99, 0, "run", "#7a7f8c", "#111111", "Nouveau", "La TN : amorti Tuned Air et lignes ondulées."],
["Air Max 270", "Nike", "chaussures", 159.99, 0, "run", "#1f3bff", "#d4ff3f", "", "La plus grande bulle Air au talon."],
["Cortez", "Nike", "chaussures", 89.99, 0, "low", "#ffffff", "#e10600", "", "La première running Nike, devenue culte."],
["Zoom Vomero 5", "Nike", "chaussures", 169.99, 0, "run", "#c9c4bb", "#ffffff", "Nouveau", "Mesh technique et look running des années 2000."],
["Air Huarache", "Nike", "chaussures", 139.99, 0, "run", "#111111", "#ffffff", "", "Néoprène et coque au talon, très confortable."],
["Free Run", "Nike", "chaussures", 99.99, 119.99, "run", "#1f3bff", "#c9c4bb", "", "Ultra souple, comme courir pieds nus."],
["Blazer Mid", "Nike", "chaussures", 99.99, 0, "high", "#1f3bff", "#ffffff", "", "La montante basket vintage en daim."],
["Air Jordan 1 High", "Jordan", "chaussures", 179.99, 0, "high", "#e10600", "#ffffff", "Best-seller", "La légende de 1985, version montante."],
["Air Jordan 4 Retro", "Jordan", "chaussures", 219.99, 0, "high", "#ffffff", "#7a7f8c", "Best-seller", "Mesh latéral et Air visible, coloris White Cement."],
["Air Jordan 4 Retro Seafoam", "Jordan", "chaussures", 219.99, 0, "high", "#ffffff", "#1a7f4b", "Nouveau", "La Jordan 4 en blanc et vert sauge."],
["Air Jordan 5 Retro", "Jordan", "chaussures", 209.99, 0, "high", "#ffffff", "#1f3bff", "", "Languette réfléchissante et semelle translucide."],
["Air Jordan 8 Retro", "Jordan", "chaussures", 209.99, 0, "high", "#111111", "#e10600", "", "Sangles croisées et maintien maximal."],
["Air Jordan 9 Retro", "Jordan", "chaussures", 199.99, 0, "high", "#ffffff", "#1f3bff", "", "Inspirée des voyages de Michael Jordan."],
["Air Jordan 12 Retro", "Jordan", "chaussures", 209.99, 229.99, "high", "#ffffff", "#111111", "", "Cuir texturé et finitions dorées."],
["Forum Low", "Adidas", "chaussures", 110, 0, "low", "#ffffff", "#ffffff", "", "La basket de basket de 1984, sangle à la cheville."],
["Handball Spezial", "Adidas", "chaussures", 110, 0, "low", "#111111", "#ffffff", "Nouveau", "Daim noir, trois bandes blanches, semelle gomme."],
["NMD_R1", "Adidas", "chaussures", 150, 0, "run", "#1f2a44", "#e10600", "", "Amorti Boost et blocs EVA au talon."],
["Superstar", "Adidas", "chaussures", 100, 0, "low", "#ffffff", "#111111", "Best-seller", "Le célèbre bout coquillage."],
["Adizero Boston 12", "Adidas", "chaussures", 160, 0, "run", "#ffffff", "#e10600", "", "Running rapide pour l'entraînement et la course."],
["Casquette Featherlight", "Nike", "casquettes", 28, 0, "cap", "#ffffff", "#c0c0c0", "Nouveau", "Légère et respirante, swoosh métal."],
["Casquette Running AEROREADY", "Adidas", "casquettes", 25, 0, "cap", "#333333", "#cfe3f0", "", "Séchage rapide, bandes réfléchissantes."],
["Casquette Snapback College", "Adidas", "casquettes", 32, 0, "cap", "#6b1d2a", "#ffffff", "", "Visière plate, fermeture snapback."],
["Casquette Fédération Pays-Bas", "Adidas", "casquettes", 22, 30, "cap", "#ff8a00", "#ffffff", "Promo", "Orange supporters, logo brodé."],
["Victori One Noir", "Nike", "sandales", 35, 0, "slide", "#111111", "#ffffff", "", "La claquette Nike en noir et blanc."]
];
const PAL=[['#111111','#ffffff'],['#ffffff','#111111'],['#e10600','#ffffff'],['#1f3bff','#ffffff'],['#c9c4bb','#5b4b3a'],['#1a7f4b','#f4efe3'],['#f4efe3','#e10600'],['#7a7f8c','#d4ff3f']];
const CN={'#111111':'Noir','#ffffff':'Blanc','#e10600':'Rouge','#1f3bff':'Bleu','#c9c4bb':'Beige','#1a7f4b':'Vert','#f4efe3':'Crème','#7a7f8c':'Gris'};
const P=RAW.map((r,i)=>{
 const v=[[r[6],r[7]]];for(let k=1;k<=i%3;k++){const c=PAL[(i*3+k*5)%PAL.length];if(c[0]!==r[6])v.push(c)}
 const g=r[2]==='chaussures'||r[2]==='sandales'?(i%4===0?['Homme','Femme','Enfant']:['Homme','Femme']):['Homme','Femme','Enfant'];
 return {id:i,n:r[0],b:r[1],c:r[2],p:r[3],o:r[4],t:r[5],v,tag:r[8],d:r[9],g,pop:(i*37)%71,run:r[5]==='run'};
});
const BRANDS=['Nike','Jordan','Adidas','Under Armour'];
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
// --- Vitrine ---
// Photos de la bannière d'accueil, des rayons, des campagnes et des tendances (par nom d'article)
const HERO=['Air Max 1','Air Jordan 4 Retro','Air Max Plus','Air Jordan 1 High'];
const TILE={chaussures:'Air Jordan 5 Retro',sandales:'Victori One',casquettes:'Casquette Snapback College'};
const CAMP={run:'Air Max 270',slide:'Adilette Comfort'};
const RAIL=['Air Max 1','Air Jordan 4 Retro','Samba OG','Air Max 97','Air Jordan 1 High','Cortez','Air Huarache','Handball Spezial','Zoom Vomero 5','Air Jordan 1 Low','Air Max Plus','Superstar'];
// --- fin vitrine ---
