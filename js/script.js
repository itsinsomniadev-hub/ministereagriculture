/* Logo : remplacez par le chemin de votre image, ex. 'assets/logo.png' */
const LOGO='assets/logo.png';
document.querySelectorAll('.logo img').forEach(i=>i.src=LOGO);
const ARROW='<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const STAR='<svg viewBox="0 0 24 24"><path d="M12 2.500l2.900 6 6.600.9-4.800 4.600 1.200 6.500L12 17.300 6.100 20.500l1.200-6.500L2.500 9.400l6.600-.9z"/></svg>';
const GR='https://www.gabonreview.com/', AA='https://fr.allafrica.com/stories/';
/* ---------- Contenu ---------- */
const NEWS=[
 {d:'19 nov. 2026',c:'Élevage',t:'Un premier lot de 37 600 poussins d’un jour réceptionné',p:'Le ministre Pacôme Kossy a réceptionné ce premier lot aux côtés du ministre de l’Intérieur, dans la dynamique de l’arrêt des importations de poulet de chair prévu en 2027.',u:AA+'202611210088.html'},
 {d:'11 nov. 2026',c:'Élevage',t:'Des kits vétérinaires pour 79 promoteurs avicoles',p:'',u:GR+'souverainete-alimentaire-des-kits-veterinaires-pour-79-promoteurs-avicoles/'},
 {d:'7 juil. 2026',c:'Agriculture',t:'Un programme de 5 millions de plants avec l’IITA',p:'',u:'https://www.capmad.com/article/gabon-pacome-kossy-lance-un-programme-de-5-millions-de-plants-pour-moderniser-lagriculture'},
 {d:'24 juin 2026',c:'Avis aux producteurs',t:'Mise en garde contre une fausse campagne de subventions',p:'',u:AA+'202606240177.html'}
];
const PAGES={
ministere:{t:'Le Ministère',d:'Mise en œuvre de la politique du Gouvernement en matière d’agriculture, d’élevage et de développement rural, au service de la souveraineté alimentaire du Gabon.',secs:[
 {id:'siege',t:'Siège',p:'Le siège du ministère est situé à Libreville. Le département déploie aussi des directions provinciales : celle de Gamba (département de Ndougou) fait l’objet d’un chantier de construction de son futur siège.',cards:[
  {h:'Cabinet du ministre',p:'Le ministre est Pacôme Kossy, en fonction depuis février 2026.'},
  {h:'Directions générales',p:'Dont la Direction générale de l’Élevage, dirigée par Jean-Jack Mouyabi.'},
  {h:'Organismes rattachés',p:'ADAG (Agence de Développement Agricole du Gabon), Agropag (Société agropastorale du Gabon) et ENDR (École Nationale de Développement Rural, à Oyem).'}],
  note:'Adresse postale, téléphone et e-mail officiels : à compléter avec les coordonnées du ministère.'},
 {id:'missions',t:'Missions',p:'Le ministère conduit la relance de la production nationale et pilote la stratégie de souveraineté alimentaire. Cinq grands axes ont structuré ses 100 premiers jours (5 février – 15 mai 2026).',cards:[
  {tag:'Axe 1',h:'Souveraineté alimentaire',p:'Relance de la filière avicole et préparation de l’arrêt des importations de poulet de chair.'},
  {tag:'Axe 2',h:'Filières et transformation',p:'Plan sectoriel agricole 2026-2030 et unités locales de transformation, dont le manioc.'},
  {tag:'Axe 3',h:'Développement rural',p:'Appui aux initiatives économiques des femmes et des jeunes en milieu rural et périurbain.'},
  {tag:'Axe 4',h:'Santé animale',p:'Renforcement vétérinaire, biosécurité et audit des fermes avicoles prioritaires.'},
  {tag:'Axe 5',h:'Formation et réformes',p:'Formation des producteurs et des agents publics, et chantier de réformes juridiques.'}],
  stats:[['98 %','taux de réalisation des 100 premiers jours'],['10','projets avicoles lancés avec 5 partenaires'],['150','fermes avicoles locales retenues'],['256','producteurs formés']]}]},
textes:{t:'Textes juridiques',d:'Les lois, ordonnances, décrets et études qui encadrent l’action du ministère.',secs:[
 {id:'lois',t:'Lois et arrêtés',p:'Principaux textes et réformes récents. Les archives officielles sont consultables sur la base FAOLEX.',cards:[
  {tag:'Loi',h:'Loi n° 032/2024 du 30 janvier 2025',p:'Ratifie l’ordonnance n° 0013/PT/MAEP du 31 août 2024 créant la SAEG.'},
  {tag:'Conseil des ministres · 26 février 2026',h:'Suppression de la SAEG, création d’Agropag',p:'Un décret supprime la SAEG, une ordonnance crée la Société agropastorale du Gabon et un décret approuve ses statuts.'},
  {tag:'Plan',h:'POUFA',p:'Le Plan Opérationnel d’Urgence de la Filière Avicole a été adopté en Conseil des ministres le 26 février 2026.'},
  {tag:'Réformes',h:'13 textes en préparation',p:'Foncier agricole, organisation des filières, biosécurité, financement agricole, politique semencière animale. Sept textes sont transmis au Secrétariat général du gouvernement.'},
  {tag:'Stratégie 2026-2030',h:'Chasse et commerce de viande de brousse',p:'Le Conseil des ministres a chargé les ministères sectoriels, dont l’Agriculture, de la traduire en actions concrètes.'}],
  link:['Consulter FAOLEX','https://faolex.fao.org']},
 {id:'etudes',t:'Études et sondages',p:'Données et documents de référence sur lesquels s’appuie la politique agricole.',cards:[
  {tag:'FAO · Ministère de l’Économie',h:'Enquête de Production Végétale et Animale (EPVA)',p:'54,85 % des ménages agricoles vivent en milieu urbain. Les femmes représentent 77,6 % des exploitants en agriculture vivrière. Sur 3 467 éleveurs, 30,82 % sont des femmes.'},
  {tag:'2026-2030',h:'Plan sectoriel agricole',p:'Fondé sur le principe « Produire ce que nous mangeons », avec quatre piliers : productions végétales, animales, maraîchères et horticoles.'},
  {tag:'Mai 2026',h:'Bilan des 100 premiers jours',p:'Rapport d’activité du ministère du 5 février au 15 mai 2026.',a:['Lire le rapport','https://directinfosgabon.com/wp-content/uploads/2026/05/Bilan-des-100-premiers-jours-2026_VF1-du-15-mai-2026.pdf']},
  {tag:'2024',h:'Laboratoires de sols et SIG de l’ADAG',p:'Inaugurés pour optimiser l’utilisation des terres agricoles.'}]}]},
agriculture:{t:'Agriculture',d:'Produire ce que nous mangeons : cultures vivrières, maraîchage, vergers et transformation locale.',secs:[
 {id:'secteurs',t:'Secteurs',p:'Le Plan sectoriel agricole 2026-2030 prévoit quatre agropoles régionaux et deux programmes structurants pour les fruits et le maraîchage.',cards:[
  {h:'Manioc, maïs et soja',p:'Dix coopératives accompagnées pour des unités de transformation du manioc ; formation aux cultures de maïs et soja. Le site d’Oyem est dédié notamment au manioc et au maïs.'},
  {h:'Maraîchage et horticulture',p:'Programme « Une Commune, Une Ceinture Verte » pour le maraîchage périurbain.'},
  {h:'Vergers',p:'Programme « Un Département, Un Verger » pour renforcer la production fruitière.'},
  {h:'Matériel végétal',p:'Programme de 5 millions de plants présenté le 7 juillet 2026 avec l’IITA. Le pôle de Ndendé couvre céréales, élevage et transformation.'}]},
 {id:'concours',t:'Concours',p:'Concours et appels à candidatures ouverts par le ministère.',cards:[
  {tag:'Formation',h:'Concours d’entrée à l’ENDR',p:'Épreuves écrites organisées simultanément dans les neuf capitales provinciales.',a:['Voir la page ENDR','#/rural/endr']},
  {tag:'Appel à manifestation d’intérêt',h:'150 fermes avicoles locales',p:'Sélection des exploitations bénéficiaires du POUFA dans les neuf provinces.',a:['Voir la page Élevage','#/elevage/concours']}]},
 {id:'aides',t:'Aides gouvernementales',p:'Appuis techniques, matériels et financiers aux producteurs, coopératives et jeunes entrepreneurs agricoles.',cards:[
  {h:'Programme IBSA – PNUD',p:'97 exploitations ont reçu équipements, semences améliorées et formations techniques (fonds Inde, Brésil, Afrique du Sud).'},
  {h:'Équipement des coopératives',p:'Équipements motorisés et appui à la commercialisation pour les unités de transformation du manioc.'},
  {h:'Appui financier à l’entrepreneuriat agricole',p:'Exemple : 360 millions de FCFA pour renforcer les capacités de production de la ferme BTF Farming.'}],
  note:'Attention aux fausses annonces : le ministère a mis en garde contre un faux document de subventions circulant sur les réseaux sociaux. Vérifiez toute information sur ses canaux officiels.'}]},
elevage:{t:'Élevage',d:'Relance des filières avicole, porcine et bovine, appui aux éleveurs et renforcement de la santé animale.',secs:[
 {id:'secteurs',t:'Secteurs',p:'Le Gabon prévoit l’arrêt des importations de poulet de chair à compter du 1er janvier 2027.',cards:[
  {tag:'Avicole',h:'Poulet de chair',p:'Dix projets lancés avec cinq partenaires, soit près de 775 milliards de FCFA d’investissements privés annoncés, pour environ 130 000 tonnes à terme et 100 000 emplois.'},
  {tag:'Porcin',h:'Filière porcine',p:'Un projet de 16 milliards de FCFA vise à structurer la production, la transformation et la distribution de viande porcine.'},
  {tag:'Bovin',h:'Cheptel bovin',p:'1 000 bœufs importés du Brésil sont accueillis au ranch de Ndendé pour relancer la filière.'},
  {tag:'Santé animale',h:'Vétérinaires et biosécurité',p:'Deux vétérinaires affectés (Estuaire, Haut-Ogooué) et audit de 30 fermes avicoles prioritaires.'}]},
 {id:'concours',t:'Concours',p:'L’appel à manifestation d’intérêt du POUFA a permis de retenir 150 fermes avicoles locales dans les neuf provinces, soit le double de l’objectif initial de 75.',cards:[
  {tag:'Appel à manifestation d’intérêt',h:'Sélection des 150 fermes',p:'Lancé en mars 2026 dans le cadre du POUFA, il fait émerger des champions nationaux de la filière.',a:['Lire l’annonce',AA+'202603190424.html']}]},
 {id:'aides',t:'Aides gouvernementales',p:'Les fermes sélectionnées bénéficient d’un appui de l’État.',cards:[
  {h:'Bâtiments d’élevage équipés',p:'Construction ou extension de bâtiments modernes accueillant jusqu’à 3 000 poulets de chair chacun.'},
  {h:'Kits vétérinaires',p:'Remis le 11 novembre 2026 à 79 éleveurs dans huit provinces (première phase).'},
  {h:'Intrants et poussins',p:'Cahier des charges signé le 6 août avec la CEAG pour approvisionner les éleveurs ; un premier lot de 37 600 poussins reçu le 19 novembre.'}]}]},
rural:{t:'Développement rural',d:'Former, équiper et accompagner les femmes, les jeunes et les coopératives du monde rural.',secs:[
 {id:'endr',t:'École Nationale de Développement Rural',p:'L’ENDR, située à Oyem, forme aux métiers de l’agriculture et de l’entrepreneuriat agricole. Son concours d’entrée se déroule simultanément dans les neuf capitales provinciales.',cards:[
  {h:'Admission',p:'Concours écrit national, avec une transparence d’évaluation exigée par le Gouvernement.'},
  {h:'Parité',p:'Le ministre a salué les jeunes filles candidates qui choisissent les métiers agricoles.'}]},
 {id:'avances',t:'Avancées',p:'Résultats des 100 premiers jours et chantiers en cours.',stats:[['97','exploitations équipées via IBSA'],['256','producteurs formés'],['72','agents publics formés'],['13','textes juridiques élaborés']],cards:[
  {h:'Agriculture urbaine et périurbaine',p:'Atelier de lancement de deux projets le 18 février 2026 : agriculture urbaine inclusive et échanges commerciaux de produits d’origine animale.'},
  {h:'Énergie solaire en zone rurale',p:'Des solutions solaires sont prévues pour les bassins de production, avec les ministères de l’Énergie et des Travaux publics.'}]}]}
};
const NAV=[['/','Accueil'],['/ministere','Ministère'],['/textes','Textes juridiques'],['/agriculture','Agriculture'],['/elevage','Élevage'],['/rural','Développement rural']];
const DOM=[
 {k:'Élevage',h:'Filière avicole',p:'Cap sur l’arrêt des importations de poulet en 2027',u:'/elevage'},
 {k:'Agriculture',h:'Cultures et maraîchage',p:'Manioc, maïs, vergers et ceintures vertes',u:'/agriculture'},
 {k:'Développement rural',h:'École Nationale de Développement Rural',p:'Oyem, concours dans les neuf provinces',u:'/rural/endr'},
 {k:'Textes juridiques',h:'Lois et réformes',p:'Agropag, POUFA et 13 textes en préparation',u:'/textes'}];

/* ---------- Rendu ---------- */
const $=s=>document.querySelector(s), app=$('#app'), nav=$('#nav');
const e=s=>s;
nav.innerHTML=NAV.map(([u,t])=>`<a href="#${u}" data-u="${u}">${t}</a>`).join('');
const link=(a,x)=>a?`<a href="${a[1]}"${a[1].startsWith('http')?' target="_blank" rel="noopener"':''}>${a[0]}${ARROW}</a>`:'';

function home(){
 const f=NEWS[0],rest=NEWS.slice(1);
 app.innerHTML=`
 <div class="w"><div class="hero">
  <div><h1>Cultiver la souveraineté alimentaire du <span>Gabon</span></h1>
  <p>Agriculture, élevage et développement rural : découvrez les actions, les aides et les textes du ministère pour produire ce que nous mangeons.</p>
  <a class="btn" href="#/ministere/missions">Nos missions</a></div>
  <div class="tiles"><img class="ph" src="assets/agri.jpg" alt=""><img class="ph" src="assets/ecole.jpg" alt=""><img class="ph" src="assets/rural.jpg" alt=""></div></div>
 <section class="s"><div class="sh"><h2>Nos domaines d’action</h2></div>
  <div class="tabs" id="tb">${['Tout','Agriculture','Élevage','Développement rural','Textes juridiques'].map((t,i)=>`<button class="${i?'':'on'}">${t}</button>`).join('')}</div>
  <div class="g4" id="dm"></div>
  <div style="text-align:center;margin-top:24px"><a class="btn o" href="#/agriculture">Explorer les rubriques</a></div></section>
 <section class="s"><div class="sh"><h2>Dernières actualités</h2><a class="btn o" href="#/rural/avances">Voir les avancées</a></div>
  <div class="news"><a class="feat" href="${f.u}" target="_blank" rel="noopener"><img class="ph" src="assets/logo.png" alt=""><div class="cat">${f.c}</div><h3>${f.t}</h3><p>${f.p}</p><div class="meta">${f.d}</div></a>
  <div class="side">${rest.map(n=>`<a class="it" href="${n.u}" target="_blank" rel="noopener"><img class="ph" src="assets/logo.png" alt=""><div><div class="cat">${n.c}</div><h3>${n.t}</h3><div class="meta">${n.d}</div></div></a>`).join('')}</div></div></section>
 <section class="s"><div class="sh"><h2>Les 100 premiers jours en chiffres</h2></div>
  <div class="hl"><div class="quote"><div class="who"><img class="ph" src="assets/logo.png" alt=""><div><b>Plan Sectoriel Agricole</b><div class="meta">2026-2030</div></div></div>
   <div class="stars" aria-label="5 étoiles">${STAR.repeat(5)}</div><h3>98 % de réalisation</h3><p style="font-size:.85rem;margin:8px 0 16px">Dix projets avicoles lancés, 150 fermes retenues, 256 producteurs formés et 13 textes juridiques élaborés entre le 5 février et le 15 mai 2026.</p><a class="btn o" href="#/rural/avances">Voir toutes les avancées</a></div>
  <img class="ph" src="assets/logo.png" alt=""><div class="play"><img class="ph" src="assets/logo.png" alt=""><span class="pb"><svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg></span></div></div></section></div>`;
 const dm=$('#dm');
 const draw=k=>{dm.innerHTML=DOM.filter(d=>k==='Tout'||d.k===k).map(d=>`<a class="dest" href="#${d.u}"><img class="ph" src="assets/logo.png" alt=""><h3>${d.h}</h3><p>${d.p}</p></a>`).join('')};
 draw('Tout');
 $('#tb').onclick=ev=>{const b=ev.target.closest('button');if(!b)return;$('#tb .on').classList.remove('on');b.classList.add('on');draw(b.textContent)};
}

function page(key,sec){
 const p=PAGES[key];
 app.innerHTML=`<div class="w"><div class="ph-head"><h1>${p.t}</h1><p>${p.d}</p>
 <div class="pills">${p.secs.map(s=>`<a href="#/${key}/${s.id}">${s.t}</a>`).join('')}</div></div>
 ${p.secs.map(s=>`<section class="sec" id="${s.id}"><h2>${s.t}</h2><p>${s.p}</p>
  ${s.stats?`<div class="g4" style="margin-bottom:18px">${s.stats.map(x=>`<div class="card stat"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>`:''}
  <div class="g3${(s.cards||[]).length<4?' static':''}">${(s.cards||[]).map(c=>`<div class="card">${c.tag?`<div class="tag">${c.tag}</div>`:''}<h3>${c.h}</h3><p>${c.p}</p>${link(c.a)}</div>`).join('')}</div>
  ${s.note?`<div class="note">${s.note}</div>`:''}
  ${s.link?`<p style="margin-top:16px"><a class="btn o" href="${s.link[1]}" target="_blank" rel="noopener">${s.link[0]}</a></p>`:''}</section>`).join('')}</div>`;
 if(sec){const el=document.getElementById(sec);if(el)setTimeout(()=>el.scrollIntoView(),30)}
}

function route(){
 const [,k,s]=(location.hash.slice(1)||'/').split('/');
 if(!k){home();}else if(PAGES[k]){page(k,s);}else{location.hash='#/';return}
 if(!s)window.scrollTo(0,0);
 nav.querySelectorAll('a').forEach(a=>a.classList.toggle('on',a.dataset.u==='/'+(k||'')||(!k&&a.dataset.u==='/')));
 nav.classList.remove('open');$('#bg').setAttribute('aria-expanded',false);
}
addEventListener('hashchange',route);route();

/* Menu mobile, recherche, newsletter */
$('#bg').onclick=()=>{const o=nav.classList.toggle('open');$('#bg').setAttribute('aria-expanded',o)};
$('#sb').onclick=()=>{$('#sr').classList.toggle('open');$('#si').focus()};
$('#si').addEventListener('keydown',ev=>{
 if(ev.key!=='Enter')return;
 const q=ev.target.value.trim().toLowerCase();if(!q)return;
 for(const k in PAGES)for(const s of PAGES[k].secs){
  const txt=(s.t+s.p+(s.cards||[]).map(c=>c.h+c.p).join('')).toLowerCase();
  if(txt.includes(q)){location.hash=`#/${k}/${s.id}`;$('#sr').classList.remove('open');return}
 }
 ev.target.value='';ev.target.placeholder='Aucun résultat. Essayez un autre mot.';
});
$('#nlf').onsubmit=ev=>{ev.preventDefault();$('#nlm').textContent='Merci ! Votre inscription est enregistrée (démonstration).';ev.target.reset()};
