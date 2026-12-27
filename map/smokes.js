// Referências públicas do CSNADES.gg. A posição de cada destino usa a escala local de 600 unidades.
// Cada alternativa tem origem, slug, id do vídeo e gesto. A mídia permanece no servidor do autor.
const jump='Parado · clique esquerdo + salto';
const left='Parado · clique esquerdo';
export const smokes=[
 {name:'Janelão',point:[238,276,6],label:'left',lesson:0,variants:[
  ['Base TR · agachado','mid-window-from-t-spawn-a','bbb2QFbxcW','Ande agachado · clique esquerdo + salto'],
  ['Base TR · corrida','mid-window-from-t-spawn-b','3sRuAaqnas','Corra · clique esquerdo + salto'],
  ['Telhado TR','mid-window-from-t-roof','JCgKV8frFW',jump]]},
 {name:'Escada',point:[320,382,14],label:'right',lesson:1,variants:[
  ['Caverna · parado','stairs-from-a-ramp','FmNaL1KYD4',left],
  ['Caverna · salto','stairs-from-a-ramp-b','vYlJ81oc4t',jump],
  ['Base TR','stairs-from-t-spawn','HM7RUQkS6z',jump]]},
 {name:'CT',point:[267,475,3],label:'right',lesson:2,variants:[
  ['Caverna','ticket-booth-from-a-ramp','6UrrcOsJSD',jump],
  ['Grade da base TR','ticket-booth-from-t-spawn-fence','EG0cY5l7c4',jump]]},
 {name:'Jungle',point:[287,386,1],label:'left',variants:[
  ['Telhado TR','jungle-and-connector-from-t-roof-a','azNiRzhJVG',left],
  ['Caverna','jungle-from-a-ramp','IDOx7cwRPw',jump]]},
 {name:'Topo Meio',point:[381,256,-2],label:'top',variants:[
  ['Base TR','top-mid-from-t-spawn','wsMc7skGQh',left]]},
 {name:'Liga',point:[304,307,-6],label:'right',variants:[
  ['Base TR','connector-from-t-spawn','gix2YshKRu',jump],
  ['Rampa do TV','bottom-connector-from-apts-ramp','gb1XEv9QbE',jump]]},
 {name:'Janela Mercado',short:'Janela',point:[147,238,5],label:'top',variants:[
  ['Fundos do B','market-window-from-back-alley','I60PpERA4N',jump],
  ['Dentro do B','market-window-from-default-b','appaxk5bAM',jump]]},
 {name:'Porta Mercado',short:'Porta',point:[106,244,0],label:'bottom',variants:[
  ['Fundos do B · 1','market-door-from-back-alley','UJiXtqvbkb',jump],
  ['Fundos do B · 2','market-door-from-back-alley-b','yn5F5QAbd6',jump]]},
 {name:'Passagem',point:[223,175,0],label:'right',variants:[
  ['Fundos do B','b-short-from-back-alley','GUXzZRmfWN',left]]}
];

const run='Corra · clique esquerdo + salto';
const ctSmokes=[
 {name:'Caverna',point:[389,373,-1],label:'right',variants:[
  ['Base CT','a-ramp-from-ct-spawn','wHtbiQvVAh',jump]]},
 {name:'Palácio',point:[388,462,15],label:'right',variants:[
  ['Base CT','palace-from-ct-spawn','RiIimkK4X7',jump],
  ['Fora do Mercado','palace-from-outside-market','mYfgVqLmrE',jump]]},
 {name:'Passagem',point:[311,247,0],label:'right',variants:[
  ['Curto do B','catwalk-from-b-short','EcLXg7YIUo',left]]},
 {name:'Janelas do Tapete',short:'Janelas',point:[174,116,14],label:'left',variants:[
  ['Base CT','apts-from-ct-spawn','nek37t1584',run],
  ['Mercado','apts-from-market','Llilne2qVw',run]]},
 {name:'Tapete B',point:[205,111,11],label:'bottom',variants:[
  ['Lixeira do B','b-apts-from-trash','Sskz7Ye3wy',left],
  ['Janela do Mercado','b-apts-from-market-window','n2xmh8j5FQ',left]]},
 {name:'Fundos do Tapete',short:'Fundos',point:[272,134,10],label:'right',variants:[
  ['Bomb B','back-apts-from-b-site','gZA9I2y25z',run]]}
];

const running='Corra · clique esquerdo';
const trFire=[
 {name:'Janelão',point:[238,276,6],label:'top',variants:[
  ['Caixas do Topo Meio','window-from-top-mid-boxes','Ss3bxBr2bu',running]]},
 {name:'Escadinha',point:[245,214,2],label:'right',variants:[
  ['Embaixo da Cadeira','top-ladder-from-under-chair','2TiDvPkWw8',run]]},
 {name:'Sob o Palácio',short:'Sombra',point:[381,443,0],label:'right',variants:[
  ['Tetris','dark-from-tetris','hwMqiUfdqF','Agachado e parado · clique esquerdo'],
  ['Palácio · correndo','dark-from-palace-safe','ehD3l6gVG7',running],
  ['Palácio · parado','dark-from-palace-unsafe','I4e8vg1k7p',left]]},
 {name:'Caixa tripla',short:'Tripla',point:[287,447,1],label:'left',variants:[
  ['Tetris','triple-box-from-tetris','f2dLqvxDDE',left]]},
 {name:'Default A',point:[330,432,0],label:'bottom',variants:[
  ['Caverna','default-a-from-ramp','0fG2FlhoXX',left]]},
 {name:'Van',point:[123,116,2],label:'top',variants:[
  ['Tapete B','van-from-b-apts','vDmQZouxb7',running]]},
 {name:'Banco',point:[79,166,0],label:'bottom',variants:[
  ['Tapete B','bench-from-b-apts','nCipQZneLZ',running]]},
 {name:'Pilar do B',short:'Pilar',point:[119,212,0],label:'left',variants:[
  ['Tapete B','empty-pillar-from-b-apts','g4fPXXnA0E',running]]},
 {name:'Mercado',point:[147,251,0],label:'bottom',variants:[
  ['Default B','market-from-default-b','PQce9EAroD','Parado · dois botões do mouse + salto']]}
];
const ctFire=[
 {name:'Caverna',point:[395,376,-1],label:'bottom',lesson:3,variants:[
  ['Caixa tripla','a-ramp-from-triple-box','wEIQIthxov',running]]},
 {name:'Tetris',point:[365,376,2],label:'top',variants:[
  ['Atrás da tripla','tetris-from-behind-triple','Wj1YfphDfX',left]]},
 {name:'Default A',point:[330,432,0],label:'left',variants:[
  ['Topo da Liga','a-default-from-top-connector','wbwk3p2r1y',left]]},
 {name:'Firebox',point:[342,462,0],label:'bottom',variants:[
  ['Escada','firebox-from-stairs','10RFP68gSt',left]]},
 {name:'Rato',point:[258,247,-15],label:'left',variants:[
  ['Passagem','underpass-from-catwalk','ruCVc0mPaC',running],
  ['Jungle','underpass-from-jungle','M3FCsIAjvI',left]]},
 {name:'Cadeira',point:[343,302,-9],label:'bottom',variants:[
  ['Curto do B','chair-from-b-short','JH37CQ9bB2','Caminhe · clique esquerdo']]},
 {name:'Caixas do Topo Meio',short:'Caixas Meio',point:[415,269,0],label:'top',variants:[
  ['Janelão','top-mid-boxes-from-window-blind','CW6iMDLwWM',running]]},
 {name:'Tapete B',point:[210,114,11],label:'bottom',variants:[
  ['Bomb B','b-apts-from-b-site','m50JGuV379',left]]}
];

const tunnelFlash={name:'Saída do Rato',short:'Rato',point:[258,247,-12],label:'left',variants:[
 ['Liga','underpass-from-connector','FC2Nw5F8R2','Parado · dois botões do mouse']]};
const trFlashes=[
 {name:'Janelão',point:[238,276,6],label:'bottom',variants:[
  ['Caixas do Topo Meio','window-from-top-mid-boxes','MvaMZHo60D',running]]},
 {name:'Liga',point:[304,302,0],label:'right',variants:[
  ['Caixas do Topo Meio','connector-from-top-mid-boxes','cHsD4mVZQV',left]]},
 {name:'Topo Meio',point:[381,251,5],label:'top',variants:[
  ['Fora dos apartamentos TR','mid-from-outside-t-apts','Ddqz27USlF',jump]]},
 tunnelFlash,
 {name:'Entrada do Rato',short:'Entrada Rato',point:[265,154,-14],label:'right',variants:[
  ['Escada dos fundos','underpass-from-back-alley-stairs','5xHexgp9TP','Caminhe · clique direito']]},
 {name:'Saída da Caverna',short:'Caverna',point:[379,377,4],label:'right',variants:[
  ['Caverna','a-ramp-from-a-ramp','xMEDBlgTNj',left],
  ['Base TR','a-ramp-from-t-spawn','eCFe2nCBck',run]]},
 {name:'Varanda do Palácio',short:'Palácio',point:[379,455,15],label:'right',variants:[
  ['Palácio','balcony-from-palace','P0Tq9UObMI',left]]},
 {name:'Entrada do B',short:'Bomb B',point:[175,139,12],label:'top',variants:[
  ['Fundos do B','b-site-from-back-alley','KBVOguqRaI',run],
  ['Fundo do Tapete','b-site-from-back-apts','4eQvQjgKMY',running],
  ['Tapete B','b-site-from-apts','bTqKSd1Y7e',left]]},
 {name:'Passagem',point:[276,191,3],label:'right',variants:[
  ['Passarela do Meio','b-short-from-catwalk','wwK0j3NQA5',running]]}
];
const ctFlashes=[
 {name:'Tetris',point:[364,399,7],label:'right',variants:[
  ['Sob o Palácio','tetris-from-under-balcony','L9E11Vay0O',jump]]},
 {name:'Caverna',point:[395,379,1],label:'right',variants:[
  ['Jungle','a-ramp-from-jungle','tvqlMSnsX4','Caminhe · clique esquerdo']]},
 {name:'Escada',point:[320,382,14],label:'left',variants:[
  ['Escada','stairs-from-stairs','zVUPtFxwSz',jump]]},
 {name:'Meio',point:[298,241,7],label:'top',variants:[
  ['Curto do B','mid-from-b-short','mwvPZhhegV',left]]},
 {name:'Janelão',point:[243,281,6],label:'left',variants:[
  ['Jungle','mid-window-from-jungle','fIl9Flydas',left]]},
 {name:'Topo Meio',point:[391,293,4],label:'right',variants:[
  ['Caixa tripla','top-mid-from-triple','PJ2w6dA0vs',run]]},
 tunnelFlash
];
const trHE=[
 {name:'Janelão',point:[238,276,6],label:'left',variants:[
  ['Caixas do Topo Meio','window-from-top-mid-boxes','bCbx9FqC6S',running]]},
 {name:'Jungle',point:[236,374,1],label:'left',variants:[
  ['Rato','jungle-from-underpass','FJqkwWyLA5',jump]]}
];
const ctHE=[
 {name:'Caverna',point:[398,374,0],label:'right',variants:[
  ['Jungle','a-ramp-from-jungle','RgzNejG52Q',running],
  ['Default A','a-main-from-default','cl9wAJAtKf',running]]},
 {name:'Default A',point:[330,432,0],label:'left',variants:[
  ['Topo da Liga','default-from-top-connector','CBLj5YX4ZJ',left]]},
 {name:'Tetris',point:[365,376,2],label:'top',variants:[
  ['Jungle','tetris-from-jungle','XFC82mmqKR',left]]},
 {name:'Caixas do Topo Meio',short:'Caixas Meio',point:[415,269,0],label:'right',variants:[
  ['Janelão','top-mid-boxes-from-window','qwyobfLj4Q',running]]},
 {name:'Rato',point:[258,247,-15],label:'left',variants:[
  ['Passagem','underpass-from-catwalk','ToXxYwPFQF',running]]},
 {name:'Cadeira',point:[343,302,-9],label:'bottom',variants:[
  ['Curto do B','chair-from-b-short','XUVDuPnuUe',running]]},
 {name:'Fundo do Tapete',short:'Fundos',point:[252,119,10],label:'top',variants:[
  ['Van','deep-apts-from-van','ap4OIILW9P',running]]}
];

function catalog(types,groups){
 const destinations=Object.entries(types).flatMap(([kind,list])=>list.map(item=>({...item,kind})));
 return {destinations,groups};
}
export const utilitySets={
 TR:catalog({smoke:smokes,fire:trFire,flash:trFlashes,he:trHE},[
  ['Meio',[0,4,5,9,10,18,19,20,21,22,27]],['Bomb A',[1,3,2,11,12,13,23,24,28]],['Bomb B',[8,6,7,14,15,16,17,25,26]]]),
 CT:catalog({smoke:ctSmokes,fire:ctFire,flash:ctFlashes,he:ctHE},[
  ['Bomb A',[0,1,6,7,8,9,14,15,16,21,22,23]],['Meio',[2,10,11,12,17,18,19,20,24,25,26]],['Bomb B',[3,4,5,13,27]]])
};

const media={
 smoke:['Smoke','smokes','smoke'],fire:['Molotov','molotovs','molotov'],
 flash:['Bang','flashbangs','flashbang'],he:['HE','hegrenades','he']
};
export const utilityName=({kind},side)=>kind==='fire'&&side==='CT'?'Incendiária':media[kind][0];
const fireIcon='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1c2 6-5 8-3 13-2-1-3-3-3-5C0 17 7 23 12 23s11-5 7-13c0 2-1 3-2 4 2-5-1-10-5-13Z"/></svg>';
export const utilityIcons={
 smoke:'',fire:fireIcon,
 flash:'<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M14 1 3 14h7l-1 9 12-14h-8z"/></svg>',
 he:'<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 2h9l5 4-1.5 2L16 5h-2v2H8zM10 8h3a7 7 0 1 1-3 0Z"/></svg>'
};
export const filters={smoke:true,fire:true,flash:true,he:true};

export function filterUtilities(root,map){
 const rows=root.querySelectorAll('[data-smoke]');
 let count=0;
 for(const row of rows){
   row.hidden=!filters[row.dataset.kind];
   if(!row.hidden)count++;
 }
 for(const group of root.querySelectorAll('.smokeMenu section'))group.hidden=!group.querySelector('[data-smoke]:not([hidden])');
 root.querySelector('[data-count]').textContent=count+' destinos';
 root.querySelector('.smokeMenu p').textContent=count?'Escolha o destino no mapa ou na lista para ver o lançamento.':'Marque um tipo de granada para ver os lançamentos.';
 map?.filterPins(filters);
}

export function smokeGallery(icon,side){
 const {destinations,groups}=utilitySets[side];
 return `<div class="grid smokeGrid" data-smoke-side="${side}"><section class="panel feature"><div class="visual">
   <div class="nadeFilters" role="group" aria-label="Utilitários visíveis">
    ${Object.entries(filters).map(([kind,on])=>`<label data-kind="${kind}"><input type="checkbox" data-filter="${kind}" ${on?'checked':''}>${utilityIcons[kind]||'<i></i>'}${utilityName({kind},side)}s</label>`).join('')}
   </div>
   <div class="mapArea"><span class="loading" role="status">Abrindo Mirage…</span></div>
   <button aria-label="Ampliar" class="expand" data-action="expand">${icon('full',20)}</button>
 </div></section>
 <aside class="panel session smokeMenu">
  <div class="spread"><h2>Utilitários de ${side}</h2><span class="mono" data-count aria-live="polite">${destinations.length} destinos</span></div>
  <p>Escolha o destino no mapa ou na lista para ver o lançamento.</p>
  ${groups.map(([region,ids])=>`<section><h3>${region}</h3>${ids.map(i=>{
    const item=destinations[i],{name,variants,kind}=item;
    const from=side==='CT'?`<span class="smokeFrom">${variants.map(([origin])=>origin).join(' · ')}</span>`:'';
    return `<button data-smoke="${i}" data-kind="${kind}" aria-label="${utilityName(item,side)} · ${name}" aria-haspopup="dialog">${utilityIcons[kind]||'<i></i>'}<span><strong>${name}</strong>${from}</span><small>${variants.length===1?'1 vídeo':variants.length+' vídeos'}</small></button>`;
  }).join('')}</section>`).join('')}
 </aside></div>`;
}

export function showSmoke(dialog,id,icon,side){
 const item=utilitySets[side].destinations[id],{name,variants,lesson,kind}=item;
 const [,category,assetType]=media[kind];
 dialog.innerHTML=`<div class="dialogTop"><h2 id="dialog-title">${utilityName(item,side)} · ${name}</h2>
   <button class="x" aria-label="Fechar" data-action="close">${icon('close',21)}</button></div>
   <section class="smokeGuide">
    <div class="smokeOrigins" role="group" aria-label="De onde lançar"><span>Origem</span>
     ${variants.map(([from],i)=>`<button data-origin="${i}">${from}</button>`).join('')}
    </div>
    <div class="smokeScreen"></div>
    <div class="smokeControls"><button data-view-clip="video">Vídeo</button><button data-view-clip="aim">Mira</button>
      <button data-zoom-aim hidden aria-pressed="false">Ampliar 3×</button>
      <button data-rewind aria-label="Rever posicionamento">↺ Início</button><button data-speed aria-label="Alternar velocidade">1×</button></div>
    <p class="smokeThrow"></p>
    ${kind==='fire'&&side==='CT'?'<p class="fireNote">O vídeo usa uma molotov para mostrar o alinhamento CT. Confira a área de fogo com a incendiária no servidor de treino.</p>':''}<p class="smokeError" role="status"></p>
    <div class="smokeCredit"><a target="_blank" rel="noopener noreferrer">Guia no CSNADES.gg ↗</a>
      ${lesson==null?'':`<button class="link" data-train="${lesson}">Abrir treino ${icon('next',16)}</button>`}</div>
   </section>`;
 const root=dialog.querySelector('.smokeGuide');
 const screen=root.querySelector('.smokeScreen'),error=root.querySelector('.smokeError');
 const speed=root.querySelector('[data-speed]'),rewind=root.querySelector('[data-rewind]');
 const zoom=root.querySelector('[data-zoom-aim]');
 let video,aim;
 function unload(){
   if(!video)return;
   video.onerror=video.onplaying=video.onratechange=null;
   video.pause();
   video.replaceChildren();
   video.load();video=null;
 }
 dialog.addEventListener('close',unload,{once:true});
 function enlarge(on){
   zoom.setAttribute('aria-pressed',on);
   zoom.textContent=on?'Reduzir':'Ampliar 3×';
   aim.style.transform=on?'scale(3)':'';
 }
 const view=mode=>{
   const still=mode==='aim';
   for(const b of root.querySelectorAll('[data-view-clip]'))b.setAttribute('aria-pressed',b.dataset.viewClip===mode);
   video.hidden=still;aim.hidden=!still;
   speed.hidden=still;zoom.hidden=!still;enlarge(false);
   if(still){video.pause();if(!aim.src)aim.src=aim.dataset.src}
   else if(!matchMedia('(prefers-reduced-motion: reduce)').matches)video.play().catch(()=>{});
 };
 function load(i){
   const [origin,slug,asset,technique]=variants[i];
   const base='https://assets.csnades.gg/nades/mirage-'+assetType+'-'+asset+'/';
   for(const b of root.querySelectorAll('[data-origin]'))b.setAttribute('aria-pressed',+b.dataset.origin===i);
   root.querySelector('a').href='https://csnades.gg/mirage/'+category+'/'+slug;
   root.querySelector('.smokeThrow').textContent=technique;
   error.textContent='';speed.textContent='1×';
   unload();
   screen.innerHTML=`<video controls playsinline loop muted preload="none" aria-label="${origin} para ${name}">
     <source src="${base}hq.webm" type="video/webm"><source src="${base}hq.mp4" type="video/mp4"></video>
     <img hidden alt="Referência da mira de ${origin} para ${name}" data-src="${base}lineup.webp">`;
   video=screen.querySelector('video');aim=screen.querySelector('img');
   const fail=e=>{if(root.contains(e.target))error.textContent='Não foi possível carregar a mídia. Confira a conexão ou abra o guia original abaixo.'};
   video.lastElementChild.onerror=fail;video.onerror=fail;aim.onerror=fail;
   video.onplaying=()=>{error.textContent=''};
   aim.onload=e=>{e.target.classList.add('ready');error.textContent=''};
   video.onratechange=()=>{speed.textContent=String(video.playbackRate).replace('.',',')+'×'};
   view('video');
 }
 root.onclick=e=>{
   const b=e.target.closest('button');
   if(!b)return;
   if(b.dataset.train!=null)unload();
   if(b.dataset.origin!=null)load(+b.dataset.origin);
   if(b.dataset.viewClip)view(b.dataset.viewClip);
   if(b===zoom)enlarge(zoom.getAttribute('aria-pressed')!=='true');
   if(b===speed)video.playbackRate=video.playbackRate===1 ? .5 : 1;
   if(b===rewind){video.currentTime=0;view('video');video.play().catch(()=>{})}
 };
 dialog.showModal();dialog.scrollTop=0;
 load(0);
}
