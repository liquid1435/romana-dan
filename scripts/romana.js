'use strict';
const $=id=>document.getElementById(id);
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const two=n=>String(n).padStart(2,'0');
const subjects=['Matematică','Informatică','Fizică','Biologie'];
const art=i=>'<div aria-hidden="true" class="art a'+i+'"></div>';
const cover='<div class="cover" role="img" aria-label="Un compas, un calculator, un pendul și o plantă pentru cele patru discipline"></div>';
const pages=[
['Copertă','Româna dincolo de ora de română',10,'Sunt Dan. Vă propun să căutăm limba română în patru locuri în care, la prima vedere, ne așteptăm să găsim formule, experimente sau linii de cod.'],
['Viața mea școlară','Limba română: cheia învățării',20,'Ce facem prima dată când primim o problemă? Înainte de orice calcul, citim. Când reformulez cerința în cuvintele mele, îmi dau seama ce cunosc, ce trebuie să aflu și cum aș putea ajunge la răspuns. Așa îmi este mai ușor să rețin și metoda.'],
['Viața mea școlară','De ce avem nevoie de exprimare corectă?',20,'La un test, „cel mult cinci” și „mai puțin de cinci” par aproape identice. Dar numai în primul caz pot include valoarea cinci. O singură expresie schimbă soluția. La fizică, dacă uit să precizez direcția unei forțe, informația pe care o dau rămâne incompletă.','Comută între cele două expresii și urmărește ce se întâmplă cu valoarea 5.'],
['Viața mea școlară','Rolul limbii române în comunicarea școlară',20,'Dacă spun doar „nu înțeleg”, colegul meu trebuie să ghicească unde m-am blocat. Dacă întreb „de ce pornește contorul de la zero?”, el îmi poate răspunde imediat. Pentru mine, o întrebare precisă e uneori primul pas spre rezolvare.'],
['Harta disciplinelor','Harta celor patru discipline',15,'Am ales matematica, informatica, fizica și biologia. Încercați să anticipați ce fel de text aș avea de citit sau de scris la fiecare dintre aceste ore.','Selectează pe rând imaginile. Sub fiecare disciplină se ascunde o întrebare.'],
['Harta disciplinelor','Cum folosesc limba română la fiecare disciplină?',20,'O demonstrație trebuie să poată fi urmărită pas cu pas. La informatică, descriu algoritmul înainte să îl programez. La fizică explic relația dintre două mărimi, iar la biologie descriu un proces în ordinea în care se desfășoară.'],
['Harta disciplinelor','Situații concrete din activitatea școlară',25,'Ați observat că un pahar cu apă rece se udă și pe dinafară? Picăturile vin din aer. Când vaporii de apă ating sticla rece, se transformă în picături. La fizică, numim acest fenomen condensare. Așa pot explica un termen științific prin ceva ce vedem acasă.','Întreabă colegii de unde cred că vine apa de pe exteriorul paharului.'],
['12 termeni · 4 discipline','Dicționarul meu interdisciplinar',45,'Am ales trei termeni din fiecare domeniu. Din ipoteză pornesc atunci când construiesc o demonstrație. Într-un algoritm de numărare, contorul este o variabilă. În autobuz, simt efectul inerției când șoferul frânează. Iar dacă observ că tulpina unei plante se orientează spre lumină, pot identifica un tip de tropism. Un exemplu mă ajută să păstrez în minte sensul fiecărui termen.','Deschide cele patru file și alege câte un exemplu din fiecare.'],
['Dicționar interdisciplinar','Un cuvânt, mai multe sensuri',25,'Dacă spun „am găsit rădăcina”, la ce vă gândiți? Pot să fi rezolvat o ecuație, să fi analizat un cuvânt sau să fi examinat o plantă. Contextul este cel care ne ajută să alegem sensul potrivit. Același lucru se întâmplă cu „arbore” și „câmp”.','Treci prin toate cele trei cuvinte. Cere un exemplu înainte de a arăta sensurile.'],
['Detectivul limbajului','Laboratorul greșelilor',25,'Imaginați-vă că recitim proiectul înainte de a-l preda. În prima propoziție, ce am putea elimina? În a doua, cine a înțeles cerința? Iar în ultima, cum am descrie mai firesc o aplicație care funcționează bine?','„Majoritatea elevilor a înțeles cerința” ilustrează acordul gramatical la singular. „Majoritatea elevilor au înțeles cerința” ilustrează acordul după înțeles, la plural. În exemplul de pe ecran, subiectul „elevii” cere clar pluralul.'],
['Detectivul limbajului','Natura greșelilor',25,'Când recitesc un text, îmi pun trei întrebări. Repet fără rost o idee? Am acordat predicatul cu subiectul? Am ales expresia potrivită? De pildă, despre o aplicație spun că are performanțe bune, iar despre un sportiv pot spune că face performanță.'],
['Provocare interactivă','Ghicește disciplina!',40,'Fiecare set conține trei termeni. Alegeți împreună disciplina și explicați care a fost indiciul decisiv. De exemplu, cuvântul „vector” apare în mai multe domenii, așa că merită să citim tot setul înainte să votăm.','Cere un vot la fiecare rundă și selectează pe ecran răspunsul clasei.'],
['Provocare interactivă','Detectivii limbajului!',45,'Acum vă propun să fiți redactori. Citiți enunțul, spuneți cum l-ați corecta și abia apoi alegeți varianta potrivită. În ultimele două exemple fiți atenți la cuvântul sau cuvintele cu care se acordă verbul.','Invită câte un coleg să explice fiecare corectură. După vot apare și regula.'],
['Reflecție finală','Ce am descoperit?',25,'Am pornit de la o problemă pe care trebuie să o citesc și am ajuns la felul în care îmi prezint ideile. Mi-am dat seama că un cuvânt bine ales poate schimba un rezultat. Vreau să îmi recitesc mai atent răspunsurile și să verific dacă pot explica fiecare termen pe care îl folosesc. Vă mulțumesc!']
];
const dict=[
[['Ipoteză','Condiție de la care pornește o demonstrație.','Din ipoteză rezultă că unghiurile sunt egale.'],['Funcție','Corespondență care asociază fiecărui element din prima mulțime exact un element din a doua.','Am reprezentat grafic funcția.'],['Vector','Obiect matematic caracterizat prin direcție, sens și lungime.','Deplasarea poate fi reprezentată printr-un vector.']],
[['Algoritm','Succesiune finită de pași bine definiți pentru rezolvarea unei probleme.','Am creat un algoritm de căutare.'],['Variabilă','Element al unui program care poate lua valori diferite.','Variabila contor începe de la zero.'],['Recursivitate','Procedeu prin care o funcție se apelează pe ea însăși, direct sau indirect.','Am utilizat recursivitatea pentru rezolvarea problemei.']],
[['Inerție','Proprietatea corpurilor de a-și menține starea de repaus sau de mișcare rectilinie uniformă când rezultanta forțelor este nulă.','Inerția se observă la frânarea autobuzului.'],['Impuls','Mărime vectorială egală cu produsul dintre masa și viteza unui corp.','Impulsul depinde de masa corpului și de viteza sa.'],['Randament','Raportul dintre energia utilă și energia consumată.','Randamentul unui motor arată cât de eficient funcționează.']],
[['Tropism','Orientare a creșterii unei plante ca răspuns la un stimul.','Tulpina prezintă fototropism.'],['Osmoză','Trecerea netă a apei printr-o membrană semipermeabilă, din soluția mai diluată spre cea mai concentrată, la aceeași presiune.','Apa pătrunde în celulele vegetale prin osmoză.'],['Homeostazie','Menținerea unui echilibru dinamic al mediului intern.','Organismul își reglează temperatura pentru a menține homeostazia.']]
];
const senses=[
[['Matematică','Soluția unei ecuații.','3 este o rădăcină a ecuației x² = 9.'],['Biologie','Organ care absoarbe apă și fixează planta în sol.','Rădăcina fasolei pătrunde în sol.'],['Limba română','Partea comună a cuvintelor dintr-o familie lexicală, purtătoare a sensului de bază.','„Pădur-” apare în „pădure” și „pădurar”.']],
[['Informatică','Structură ierarhică de date alcătuită din noduri legate între ele.','Am organizat dosarele într-un arbore.'],['Biologie','Plantă lemnoasă cu trunchi și ramuri.','Stejarul este un arbore.']],
[['Fizică','Regiune în care se manifestă o interacțiune fizică.','Acul busolei se orientează în câmpul magnetic al Pământului.'],['Informatică','Unitate de date dintr-o înregistrare.','Câmpul „nume” conține numele elevului.']]
];
const mistakes=[
['Am ','finalizat la final','finalizat',' proiectul.','Pleonasm','Repetarea inutilă a aceleiași idei. Verbul „a finaliza” exprimă deja încheierea proiectului.'],
['Elevii clasei ','a înțeles','au înțeles',' cerința.','Dezacord gramatical','Predicatul nu se acordă cu subiectul. „Elevii” cere forma de plural „au înțeles”.'],
['Aplicația ','face performanță bună','are performanțe bune','.','Utilizarea improprie a termenilor','În acest context, formularea firească este „aplicația are performanțe bune”.']
];
const quizzes=[
[['Ecuație, vector, ipoteză',subjects,0,'Enunțul unei probleme poate conține o ecuație sau un vector, iar o demonstrație pornește de la o ipoteză.'],['Algoritm, variabilă, recursivitate',subjects,1,'Acești termeni descriu cum organizăm și executăm un program.'],['Inerție, accelerație, impuls',subjects,2,'Toți cei trei termeni apar în studiul mișcării corpurilor.']],
[['„Am urcat sus pe munte.”',['Am urcat sus, pe munte.','Am urcat pe munte.'],1,'Pleonasm. Verbul „a urca” exprimă deja direcția.'],['„Programul execută o serie de instrucțiuni care este necesare.”',['Programul execută o serie de instrucțiuni care sunt necesare.','Programul execută o serie de instrucțiuni care sunt necesară.'],0,'Dezacord gramatical. Ne referim la „instrucțiuni”, deci folosim pluralul „sunt necesare”.'],['„Forța și accelerația este mărimi fizice.”',['Forța și accelerația este o mărime fizică.','Forța și accelerația sunt mărimi fizice.'],1,'Dezacord gramatical. Subiectul multiplu „forța și accelerația” cere verbul la plural.']]
];
const state={2:0,4:0,7:0,8:0,9:0};
const games=[0,1].map(()=>({round:0,answers:[]}));
let page=0;
const tabs=labels=>'<div class="tabs">'+labels.map((label,i)=>`<button data-choice="${i}" aria-pressed="${i===state[page]}">${label}</button>`).join('')+'</div>';
const heading=(title=pages[page][1])=>`<div class="eyebrow">${pages[page][0]}</div><h1>${title}</h1>`;
const list=items=>'<ul>'+items.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
const byline='<p class="by">de <b>Dan</b></p>';
const glassExample=`<div class="demo glass-example">
 <div class="eyebrow">La fizică</div>
 <h3>De unde vin picăturile de pe exteriorul unui pahar rece?</h3>
 <svg class="glass-drawing" viewBox="0 0 260 120" role="img" aria-label="Pahar rece cu gheață și picături pe exterior">
  <ellipse cx="130" cy="110" rx="69" ry="5" fill="#1635d5" opacity=".12" stroke="none"/>
  <path d="M84 12H176L166 107Q130 114 94 107Z" fill="#fff" stroke-width="3"/>
  <path d="M91 47Q108 42 130 47T169 47L163 103Q130 109 97 103Z" fill="#adcaff" stroke="none"/>
  <g fill="#e8f2ff" stroke="#1635d5" stroke-width="2">
   <rect x="100" y="31" width="29" height="29" rx="6" transform="rotate(-16 114 45)"/>
   <rect x="132" y="38" width="27" height="27" rx="6" transform="rotate(19 145 51)"/>
   <path d="M91 47Q108 42 130 47T169 47" fill="none"/>
  </g>
  <g fill="#1635d5" stroke="none"><defs><path id="bead" d="M0 -9Q-13 7 0 8Q13 7 0 -9"/></defs><use href="#bead" x="91" y="68"/><use href="#bead" x="174" y="45"/><use href="#bead" transform="translate(170 84) scale(.76)"/><use href="#bead" transform="translate(102 87) scale(.62)"/><use href="#bead" transform="translate(160 69) scale(.54)"/></g>
  <path d="M60 56l-15 -7m14 21H41m21 12-12 8m147-55 15-8m-14 20h18m-21 12 13 8" stroke="#f34c1a" stroke-width="3.4"/>
 </svg>
 <p>Vaporii de apă din aer se răcesc la contactul cu paharul și se transformă în picături. Acest fenomen se numește <strong>condensare</strong>.</p>
</div>`;
function content(){
 const s=state[page];
 switch(page){
 case 0:return `<div><div class="eyebrow">Proiect individual &nbsp; / &nbsp; Clasa a X-a</div><h1>Româna<br><i>dincolo de ora</i><br>de română</h1>${byline}<button class="primary" data-page="1">${icon('play')}Începe prezentarea</button></div>${cover}`;
 case 1:return `<div>${heading()} ${byline}</div>${list(['Limba română este instrumentul prin care <strong>înțelegem, ordonăm și reținem</strong> informațiile.','La orice disciplină avem nevoie să citim, să interpretăm și să explicăm.','Înțelegerea corectă a cuvintelor ne ajută să evităm confuziile și să învățăm mai eficient.'])}`;
 case 2:return `<div>${heading()}${list(['Exprimarea clară demonstrează că am înțeles un concept, nu doar că l-am memorat.','La matematică și fizică, formulările ambigue pot schimba interpretarea unei probleme.','La științe, vocabularul precis ne ajută să explicăm corect fenomenele.'])}</div><div class="demo"><h3>Ce valori se potrivesc?</h3>${tabs(['Cel mult 5','Mai puțin de 5'])}<div class="numbers">${[3,4,5,6].map(n=>'<span class="'+(n<5||(!s&&n===5)?'yes':'')+'">'+n+'</span>').join('')}</div><p aria-live="polite">${s?'x &lt; 5 exclude valoarea 5.':'x ≤ 5 include și valoarea 5.'}</p></div>`;
 case 3:return `<div>${heading()}${list(['Limba română este legătura dintre elevi, profesori și informațiile studiate.','Ne ajută să punem întrebări, să lucrăm în echipă și să ne susținem opiniile.','Consider că o exprimare corectă ne ajută să fim mai încrezători și mai ușor de înțeles.'])}</div><div class="callout">${art(1)}<blockquote>„De ce pornește contorul de la zero?”</blockquote></div>`;
 case 4:return `${heading()}<div class="subjects">${subjects.map((t,i)=>`<button data-choice="${i}" aria-pressed="${s===i}">${art(i)}<span>${t}</span></button>`).join('')}</div><div class="prompt" aria-live="polite">${['Ce presupun adevărat când încep o demonstrație?','Cum explic un algoritm fără să arăt codul?','De ce tind să mă deplasez înainte când frânează autobuzul?','Cum răspunde o plantă la lumină?'][s]}</div>`;
 case 5:return `${heading()}<div class="usage">${['Interpretez enunțurile și explic pașii de rezolvare.','Analizez problemele și descriu algoritmii.','Explic fenomene și formulez concluzii.','Descriu organisme, structuri și procese biologice.'].map((t,i)=>`<div>${art(i)}<div><h3>${subjects[i]}</h3><p>${t}</p></div></div>`).join('')}</div>`;
 case 6:return `<div>${heading()}<div class="steps">${[['Citesc','enunțuri de probleme și texte științifice.'],['Scriu','rezolvări, comentarii în cod și observații.'],['Explic','funcționarea unui algoritm sau un fenomen fizic.'],['Argumentez','alegerea unei metode de rezolvare și concluziile unui experiment.']].map(([verb,txt])=>`<p><strong>${verb}</strong> ${txt}</p>`).join('')}</div></div>${glassExample}`;
 case 7:return `${heading()}${tabs(subjects)}<div class="dictionary">${art(s)}<div>${dict[s].map(([term,def,ex])=>`<section><h3>${term}</h3><div><p>${def}</p><p class="sample">„${ex}”</p></div></section>`).join('')}</div></div>`;
 case 8:return `${heading()}${tabs(['Rădăcină','Arbore','Câmp'])}<div class="meanings">${senses[s].map(([sub,def,ex])=>`<section><h3>${sub}</h3><p>${def}</p><p class="sample">„${ex}”</p></section>`).join('')}</div>`;
 case 9:return `${heading()}<div class="corrections">${mistakes.map(([a,b,c,d])=>`<section><div>${a}<del>${b}</del>${d}</div>${s?`<div>${a}<ins>${c}</ins>${d}</div>`:''}</section>`).join('')}</div><button data-choice="${1-s}" class="primary">${s?'Ascunde corecturile':'Arată corecturile'}</button>`;
case 10:return `${heading()}<div class="meanings">${mistakes.map(([a,b,c,d,t,e])=>`<section><h3>${t}</h3><p>${e}</p><del>${b}</del> <ins>${c}</ins></section>`).join('')}</div><p class="closing">Evitarea acestor greșeli face comunicarea mai clară și mai corectă.</p>`;
case 11:case 12:return quiz(page-11);
case 13:return `<div>${heading()}${list(['Limba română este prezentă în toate disciplinele, nu doar la ora de română.','Un vocabular bogat și precis mă ajută să înțeleg și să explic mai bine informațiile.','Doresc să îmi îmbunătățesc exprimarea, să evit pleonasmele și să folosesc corect termenii de specialitate.'])}<button class="plain" data-page="0">${icon('reset')}Înapoi la copertă</button></div><blockquote>Limba română este instrumentul prin care <i>învățăm, gândim și comunicăm</i> în orice domeniu.</blockquote>`;
 }}
function quiz(k){
 const g=games[k],q=quizzes[k],r=g.round,[question,options,key,why]=q[r],a=g.answers[r],answered=a!==undefined;
 const score=g.answers.filter((n,i)=>q[i][2]===n).length;
 return `<div class="intro">${heading()}<p class="detail">${k?'Corectați enunțul cu voce tare, apoi selectați varianta corectă.':'Ghiciți disciplina după cei trei termeni. Ce indiciu v-a ajutat cel mai mult?'}</p><div class="tally">Runda ${r+1} din 3 <b>✦</b> Scor ${score} / 3</div></div>
 <div class="game"><div class="eyebrow">${k?"Enunțul "+(r+1):"Setul "+"ABC"[r]}</div><h3 aria-live="polite">${question}</h3>
 <div class="options">${options.map((o,i)=>`<button data-answer="${i}" ${answered?'disabled':''} class="${answered?i===key?'correct':i===a?'wrong':'':''}"><span>${answered&&(i===key||a===i)?icon(i===key?'tick':'cross'):String.fromCharCode(65+i)}</span>${o}</button>`).join('')}</div>
 ${answered?`<div class="feedback" role="status"><p><strong>${a===key?'Corect!':'Răspunsul corect este '+String.fromCharCode(65+key)+'.'}</strong> ${why}</p>${r<2?'<button class="primary" id="advance">Runda următoare</button>':`<div class="endgame"><button class="primary" data-page="${page+1}">${k?'Reflecție finală':'Al doilea joc'}</button><button class="plain" id="again">${icon('reset')}Reia jocul</button></div>`}</div>`:''}</div>`;
}
const slide=$('stage'),panel=$('panel');
function render(keep=false){
 const y=slide.scrollTop;
 $('deck').dataset.p=page;
 
 slide.innerHTML='<article class="'+([0,1,2,3,6,11,12,13].includes(page)?'split':'stack')+(keep?'':' enter')+'">'+content()+'</article>';
 slide.scrollTop=keep?y:0;
 $('count').innerHTML=page?`<b>${two(page)}</b><span>/</span>13`:'<b>Copertă</b>';
 $('progress').innerHTML=pages.slice(1).map((t,i)=>`<button data-page="${i+1}" title="${i+1}. ${t[1]}" aria-label="${i+1}. ${t[1]}" class="${page>i?'done':''}" ${page===i+1?'aria-current="step"':''}></button>`).join('');
 $('prev').disabled=!page;$('next').disabled=page===13;
 if(!keep)$('status').textContent=(page?'Slide '+page+'. ':'')+pages[page][1];
}
function go(n){
 if(n<0||n>13)return;
 if(panel.open)panel.close();
 page=n;render();
}
function showNotes(){
 const [section,title,time,note,tip]=pages[page];
 $('heading').textContent='Notițe pentru prezentare';
 $('inside').innerHTML=`<div class="notes"><div class="timing">${page?'Slide '+page:'Copertă'} · ${time} secunde · Total 6 min</div><h3>${title}</h3><p>${note}</p>${tip?'<aside>'+tip+'</aside>':''}
 <details><summary>Ghid de prezentare</summary><p>Folosește tastele ← și → sau glisează pe ecran. C deschide cuprinsul, N deschide notițele, F activează ecranul complet. Tasta Esc închide fereastra.</p><p>La slide-ul 7, alege pe rând disciplinele. La jocuri, adună voturile colegilor înainte de a apăsa pe răspuns.</p></details>
 <details><summary>Surse și licențe</summary><p><a href="https://biblioteca-digitala.ro/reviste/carte/universitatea-bucuresti/dificultati-gramaticale-limbii-romane_2001.pdf#page=325" target="_blank" rel="noopener">Universitatea din București · Dificultăți gramaticale ale limbii române</a></p><a href="Manrope-OFL.txt" target="_blank" rel="noopener">Manrope · SIL Open Font License</a></details></div>`;
 openPanel();
}
function openPanel(){panel.showModal();panel.scrollTop=0;$('close').focus()}
function contents(){
 $('heading').textContent='Cuprins';
 $('inside').innerHTML='<div class="list">'+pages.map((p,i)=>`<button data-page="${i}" ${page===i?'aria-current="page"':''}><span>${i?two(i):icon('book')}</span>${i?p[1]:'Copertă'}</button>`).join('')+'</div>';openPanel();
}
$('toc').onclick=contents;$('notes').onclick=showNotes;
$('close').onclick=()=>panel.close();panel.onclick=e=>{if(e.target===panel){const b=panel.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)panel.close()}};
$('prev').onclick=()=>go(page-1);$('next').onclick=()=>go(page+1);
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;
 const {choice,page:n,answer}=b.dataset;
 if(n!==undefined)return go(+n);
 if(choice!==undefined){state[page]=+choice;render(true);slide.querySelector('[data-choice][aria-pressed="true"],[data-choice].primary')?.focus({preventScroll:true});return}
 const g=games[page-11];
 if(!g)return;
 if(answer!==undefined){g.answers.push(+answer);render(true);slide.querySelector('.feedback .primary').focus({preventScroll:true});slide.querySelector('.feedback').scrollIntoView({block:'nearest'})}
 if(b.id==='advance'||b.id==='again'){if(b.id==='advance')g.round++;else{g.round=0;g.answers=[]}render(true);slide.querySelector('.options button').focus();slide.querySelector('.game').scrollIntoView({block:'nearest'})}
});
const label=(id,txt,name)=>{const el=$(id);el.title=txt;el.setAttribute('aria-label',txt);el.innerHTML=icon(name)};
if(!document.fullscreenEnabled)$('full').hidden=true;
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('full').hidden=true}};
document.addEventListener('fullscreenchange',()=>document.fullscreenElement?label('full','Ieși din ecran complet (F)','shrink'):label('full','Ecran complet (F)','expand'));
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.target.tagName==='INPUT')return;
 const k=e.key.toLowerCase();
 if(panel.open){if(['n','c'].includes(k))panel.close();return}
 if(['arrowright','pagedown'].includes(k))go(page+1);
 else if(['arrowleft','pageup'].includes(k))go(page-1);
 else if(k==='home')go(0);else if(k==='end')go(13);
 else if(k==='c')contents();else if(k==='n')showNotes();else if(k==='f')$('full').click();
 else return;
 e.preventDefault();
});
let touch;
slide.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
slide.addEventListener('touchend',e=>{if(!touch)return;const x=touch.clientX-e.changedTouches[0].clientX,y=touch.clientY-e.changedTouches[0].clientY;if(Math.abs(x)>Math.max(60,Math.abs(y)*1.7))go(page+Math.sign(x));touch=null},{passive:true});

render();
