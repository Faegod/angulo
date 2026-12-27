import {smokeGallery,showSmoke,filters,filterUtilities,utilityIcons} from './map/smokes.js';
import { lessons, aimGraphic } from './lessons.js';
import {rangeView, mountRange, instructions} from './aim/range.js';
import {aimHeader, guide, playClip} from './aim/guide.js';
import { modalContent } from './dialogs.js';
import {pistols} from './map/pistols.js';
import {executions} from './map/execs.js';
import {gallery, mapHeader, tactical, plays} from './map/gallery.js';
import {mountHold} from './map/hold.js';

const $ = q => document.querySelector(q);
const safe = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const pad = n => String(n).padStart(2,'0');
const icons = {
  smoke:'<path d="M8 8h8v13H8zM8 12h8m-8 5h8M10 8V4h5l4 4v6M10 4H7a2 2 0 1 0 0 4"/>',
  strafe:'<path d="M2 12h20M7 7l-5 5 5 5M17 7l5 5-5 5"/>',
  burst:'<path d="M3 19V8l2-4 2 4v11zm7 0V8l2-4 2 4v11zm7 0V8l2-4 2 4v11z"/>',
  game:'<path d="M8 6h8c3 0 4 2 5 7l1 5c0 3-3 3-5 1l-2-3H9l-2 3c-2 2-5 2-5-1l1-5c1-5 2-7 5-7Z"/><path d="M6 11h4m-2-2v4m7-1h.1m2-2h.1"/>',
  hoje: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4M17 3v4M3 10h18M8 15l3 3 5-5"/>',
  mira: '<circle cx="12" cy="12" r="8"/><path d="M12 1v5m0 12v5M1 12h5m12 0h5"/><circle cx="12" cy="12" r="1"/>',
  mapas: '<path d="m3 5 6-2 6 3 6-2v15l-6 2-6-3-6 2zM9 3v15m6-12v15"/>',
  roadmap: '<circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M9 6h8a3 3 0 0 1 0 6H7a3 3 0 0 0 0 6h8"/>',
  evolucao: '<path d="M4 19v-5m5 5V9m5 10v-7m5 7V4"/>',
  coach: '<path d="M5 17H3V4h18v13h-9l-6 4v-4zM8 9h8m-8 4h4"/>',
  next:'<path d="M4 12h16m-6-6 6 6-6 6"/>', right:'<path d="m9 5 7 7-7 7"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  check:'<path stroke-width="2.6" d="m5 12 5 5L20 6"/>',
  close:'<path d="m5 5 14 14M19 5 5 19"/>',
  flag:'<path d="M5 22V4m0 0c4-5 9 4 15 0v10c-6 4-11-5-15 0"/>',
  play:'<path fill="currentColor" stroke="none" d="M6 3v18l15-9z"/>',
  full:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
  medal:'<path d="m4 2 4 7m12-7-4 7M9 2l3 5 3-5"/><circle cx="12" cy="15" r="7"/><path d="m9 15 2 2 4-4"/>',
};
const icon = (name, size=18) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
const visitor = document.documentElement.hasAttribute('data-visitor');
const pages = {hoje:'Hoje', mira:'Mira', mapas:'Mapas', roadmap:'Roadmap'};
if(!visitor)pages.evolucao='Evolução';
const utilIds = [0,1,2,3,4,5], aimIds = [6,7,8];
const drillIcons = ['smoke','smoke','smoke','fire','flash','smoke','strafe','mira','burst'];
const drillIcon = id => utilityIcons[drillIcons[id]] || icon(drillIcons[id],19);
const subset = side => utilIds.filter(i=>lessons[i].side===side);

const blank = () => ({
  role:null, plan:[6,7,0],done:[],goal:0, runs:[], waiting:{}, review:{}, approved:{}, feedback:{}, clips:{}, xp:0,
  visitor,
  note:visitor?'Escolha um exercício e confira a meta. No modo visitante, o progresso não fica salvo.':
    'Escolha um exercício e confira a meta. Entre na sua conta para registrar séries e rever os rounds com o treinador.'
});
let state=blank(), active=0, selected=0, aim=6, timer, map, writing=false;
const coach=()=>state.role==='coach';
const homeChoice=()=>state.role==='student'?(state.plan.find(id=>!state.done.includes(id))??state.plan[2]):state.plan[2];
const page=()=>{
  const key=location.hash.slice(1).split('/')[0];
  return key==='utilitarios'?'mapas':Object.hasOwn(pages,key)?key:'hoje';
};
function mapPath(){
  const [,name,team,mode,site]=location.hash.split('/');
  const side=team==='ct'?'CT':'TR';
  const options=mode==='pistol'?pistols[side]:mode==='execs'&&side==='TR'?executions:null;
  const play=options?(options.find(p=>p.slug===site)??options[0]):side==='CT'&&plays[mode]?.side==='CT'?plays[mode]:plays[side];
  return {inside:page()==='mapas'&&name==='mirage',side,utility:mode==='utilitarios',play};
}
const mapLink=(side,utility)=>'mapas/mirage/'+side.toLowerCase()+(utility?'/utilitarios':'');
const target = id => lessons[id].total * .8;
const historyFor = id => state.runs.filter(r=>r.id===id);
function rank(id) {
  const runs=historyFor(id);
  if (state.approved[id]) return 3;
  if (runs.some(r=>r.alone && r.hits>=target(id))) return 2;
  return runs.length ? 1 : 0;
}
const labels = ['Pendente','Em treino','Consigo sozinho','Aplicado em jogo'];
const learned = ids=>ids.filter(i=>rank(i)>=2).length;
const xp=()=>state.xp;
const level = () => Math.floor(xp()/100)+1;
const unit = id=> id<6 ? 'Mirage · '+lessons[id].side : lessons[id].focus;
const meta = id=> `Acerte ${target(id)} de ${lessons[id].total} ${id<6?'tentativas':'repetições'} sem ajuda.`;
const meter = (value,total) => `<div class="meter" aria-hidden="true"><i style="width:${value*100/total}%"></i></div>`;
const notice = (title,body='')=>{
  clearTimeout(timer);
  $('#notice').innerHTML=`<div class="toast">${icon(body?'medal':'check',26)}<div><b>${title}</b>${body?'<small>'+body+'</small>':''}</div></div>`;
  timer=setTimeout(()=>$('#notice').replaceChildren(),4500);
};
function celebrate(){
  const shield=$('#level .shield');
  shield.classList.remove('levelUp');
  requestAnimationFrame(()=>shield.classList.add('levelUp'));
}

function renderHeader(){
  $('nav').innerHTML=Object.entries(pages).map(([id,title])=>`<a href="#${id}" ${page()===id?'aria-current="page"':''}>${icon(id)}${title}</a>`).join('');
  if(visitor){
    $('#mode').textContent='Modo visitante · Treino sem registro';
    return;
  }
  const button=$('.coach');
  button.innerHTML=coach()?icon('coach')+'Treinador'+(Object.keys(state.waiting).length?' <i class="dot"></i>':''):
    state.role?'Minha conta':state.setup?'Configurar dupla':'Entrar';
  $('#level').innerHTML=`<span class="shield">${pad(level())}</span><span class="lvText">Nível ${pad(level())}${meter(xp()%100,100)}</span>`;
  $('#level').setAttribute('aria-label',`Roadmap, nível ${level()}, ${xp()%100} de 100 XP`);
  $('#mode').textContent=state.role?
    (coach()?'Treinador · '+state.username+'  /  '+(state.studentName||'Aguardando aluno'):'Aluno · '+state.username)
    :'Acesso de visitante · Treino sem registro';
  $('[data-action="access"]').textContent=state.role?'Minha conta':state.setup?'Criar conta do treinador':'Entrar ou usar convite';
}
const heading=(title,description,extra='')=>`<div class="intro"><div><h1>${title}</h1><p>${description}</p></div>${extra}</div>`;

function minigame() {
  return `<section class="panel feature">
    <div class="visual shooting">
      ${rangeView(icon)}
    </div>
    <div class="actionrow">
      <div><div class="eyebrow">Minigame <span>/</span> Counter-strafe</div>
        <h2>${lessons[6].name}</h2><p>Acerte o máximo de alvos seguidos. Um erro encerra o treino.</p></div>
      <button class="outline" data-train="6">${state.role==='student'?'Aula e registro':'Ver aula'} ${icon('next',17)}</button>
    </div></section>`;
}
function feature(id) {
  const l=lessons[id];
  const preview=id<6&&page()==='hoje';
  return `<section class="panel feature">
    ${preview?`<a class="todayCover" href="#${mapLink(l.side,true)}" data-preview="${id}">
      <img src="./photos/drill-${id}.webp" alt="" fetchpriority="high">
      <svg class="pin" aria-hidden="true" viewBox="-30 -30 60 60" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M-22-11v-11h11m22 0h11v11m0 22v11H11m-22 0h-11V11"/>
        <circle r="4" fill="currentColor"/>
      </svg>
      <span>Mirage · Ver no mapa ${icon('next')}</span>
    </a>`:`<div class="visual">${id<6?'<div class="mapArea"><span class="loading" role="status">Abrindo Mirage…</span></div><button class="mapLesson" data-action="lesson">Abrir aula '+icon('next',16)+'</button>':'<div class="aimArea">'+aimGraphic(id)+'</div>'}
      <button aria-label="Ampliar" class="expand" data-action="expand">${icon('full',20)}</button>
    </div>`}
    <div class="actionrow"><div><div class="eyebrow">${l.area} <span>/</span> ${l.minutes} min</div><h2>${l.name}</h2><p>${meta(id)}</p></div>
      <button class="primary" data-train="${id}">${icon('play',17)} ${coach()?'Ver aula':state.done.includes(id)?'Treinar de novo':'Treinar agora'}</button>
    </div></section>`;
}
function row(id,i,current,mode) {
  const l=lessons[id], today=mode==='today', done=today?state.done.includes(id):rank(id)>=2;
  return `<button class="row ${current===id?'current':''}" data-${mode}="${id}" aria-pressed="${current===id}">
    <span class="row-index ${done?'checked':''}">${done?icon('check',17):pad(i+1)}</span>
    <span class="grow"><strong>${l.name}</strong><small>${today?l.area+' · '+l.minutes+' min':labels[rank(id)]}</small></span>
    ${icon('right',16)}
    </button>`;
}
function session() {
  const n=state.plan.filter(i=>state.done.includes(i)).length;
  return `<aside class="panel session">
    <div class="spread"><h2>${coach()?'Sessão do aluno':'Sua sessão'}</h2><span class="mono">${n} / 3</span></div>
    <div class="segments">${state.plan.map(id=>`<i class="${state.done.includes(id)?'ok':''}"></i>`).join('')}</div>
    ${state.plan.map((id,i)=>row(id,i,active,'today')).join('')}
    ${n===3?'<p class="finished">Sessão feita! Leve o foco para a partida.</p>':''}
    <div class="note"><h3>${icon('coach',18)} ${state.role?'Recado do treinador':'Treino guiado'}</h3><p>${safe(state.note || 'Nenhum recado para esta sessão.')}</p>${coach()?'<button class="link" data-action="plan">Editar sessão →</button>':''}</div>
  </aside>`;
}
function matchGoal() {
  const id=state.goal, waiting=state.waiting[id], approved=state.approved[id];
  return `<section class="panel assignment"><span class="flag">${icon('flag',23)}</span><div class="grow"><h2>${waiting?'Round enviado para revisão':approved?'Aplicado em partida':state.review[id]?'Rever na próxima partida':'Na próxima partida'}</h2>
    <p>${safe(waiting||approved||lessons[id].match)}</p>${state.feedback[id]?`<p class="feedback">Treinador · ${safe(state.feedback[id])}</p>`:""}</div>
    ${visitor?'':`<button class="outline" data-round="${id}">${coach()?(waiting?'Revisar':'Ver objetivo'):waiting?'Editar round':approved?'Ver registro':'Anotar round'} ${icon('next',17)}</button>`}
  </section>`;
}
function today() {
  const title=['Controle do meio','Entrada no A','Entrada no A','Defesa do A','Defesa do B','Defesa do meio'][state.plan[2]];
  return heading('Treino de hoje',title+' na Mirage',`<div class="summary">${icon('clock',17)} ${state.plan.reduce((sum,i)=>sum+lessons[i].minutes,0)} min <span>•</span> 3 exercícios</div>`)+
    `<div class="grid">${feature(active)}${session()}</div>`+matchGoal();
}
function utilities() {
  const side=lessons[selected].side, ids=subset(side);
  return mapHeader(side,true)+smokeGallery(icon,side)+
    '<div class="smokeTraining">'+track(visitor?'Exercícios':'Treinos com progresso',ids,true)+'</div>'+
    (ids.includes(state.goal)?matchGoal():'');
}
function aimPage() {
  const game=location.hash==='#mira/minigames', id=game?6:aim;
  const content=game?`<div class="grid">${minigame()}<aside class="panel session">
      <h2>Como jogar</h2>${instructions}
      <div class="note"><h3>${icon('mira')} No CS2</h3>
        <p>Use teclado e mouse. Aqui, o toque contrário freia na hora e a mira fica verde. No jogo, confira a parada pelo movimento e pelos impactos do rifle.</p></div>
      </aside></div>`:guide(id,{
        ids:aimIds,icon,meta,status:n=>state.role?labels[rank(n)]:lessons[n].minutes+' min',
        action:coach()?'Ver aula do aluno':state.role?'Treinar e registrar':'Abrir exercício'
      });
  return aimHeader(game,icon)+content+
    (id===state.goal?matchGoal():state.role!=='student'?'':`<div class="footAction"><button class="link" data-setgoal="${id}">Usar como foco da partida ${icon('next')}</button></div>`);
}
function track(title,ids,withGoals=false) {
  return `<section class="panel track"><div class="spread"><h2>${title}</h2><span class="mono">${learned(ids)} / ${ids.length}</span></div>${meter(learned(ids),ids.length)}
    ${ids.map(id=>`<div class="skill">
      <button class="row" data-train="${id}"><span class="row-index ${rank(id)>=2?'checked':''}">${rank(id)>=2?icon('check'):drillIcon(id)}</span><span class="grow"><strong>${lessons[id].name}</strong><small>${visitor?lessons[id].minutes+' min':state.waiting[id]?'Round em revisão':state.review[id]?'Repetir na próxima partida':labels[rank(id)]}</small></span>${icon('right',16)}</button>
      ${withGoals&&state.role==='student'&&state.goal!==id?`<button class="link" data-setgoal="${id}">Usar como foco da partida</button>`:''}
      ${(rank(id)===2||state.feedback[id]||state.waiting[id])?`<button class="link" data-round="${id}">${coach()?'Ver revisão':state.waiting[id]?'Editar round':state.feedback[id]?'Ver retorno':'Anotar round'}</button>`:''}
    </div>`).join('')}</section>`;
}
function roadmap() {
  if(visitor)return heading('Roadmap','Escolha uma das nove habilidades para abrir a aula.')+
    `<div class="tracks">${track('Mira',aimIds)}${track('Mirage · TR',subset('TR'))}${track('Mirage · CT',subset('CT'))}</div>`;
  return heading('Roadmap','Execução autônoma · '+learned(lessons.map(l=>l.id))+' de 9 habilidades.')+
    `<div class="panel milestone"><span class="shield">${pad(level())}</span><div class="grow"><div class="spread"><h2>Nível ${pad(level())} da trilha</h2><strong>${xp()%100} / 100 XP</strong></div>${meter(xp()%100,100)}
    <p>Ganhe 20 XP ao bater a meta sozinho e mais 20 XP na validação em jogo. Cada conquista vale uma vez por habilidade.</p></div></div>
    <div class="tracks">${track('Mira',aimIds)}${track('Mirage · TR',subset('TR'))}${track('Mirage · CT',subset('CT'))}</div>
    <p class="all">Utilitários essenciais da Mirage · ${learned(utilIds)} / 6 sem ajuda</p>`;
}
function evolution() {
  const ids=[...new Set(state.runs.map(r=>r.id))];
  return heading('Evolução','Histórico do aluno, na ordem dos treinos.')+
    `<div class="grid"><section class="panel records"><h2>Últimas séries</h2>
    ${ids.length?'<p>Até cinco séries por exercício. A linha marca a meta de acertos.</p>':''}
    ${ids.length?ids.map(id=>{
      const attempts=historyFor(id).slice(-5),l=lessons[id];
      return `<article><div><h3>${l.name}</h3><small>${labels[rank(id)]} · Meta ${target(id)}/${l.total}</small><small>${formatDate(attempts.at(-1).at)}</small></div>
        <div class="chart">${attempts.map(r=>`<span class="bar" title="${formatDate(r.at)} · ${r.alone?'Sem ajuda':'Com ajuda'}" role="img" style="--value:${r.hits*100/l.total}%;--bar:${r.alone && r.hits>=target(id)?'var(--lime)':'#88b3cf'}" aria-label="${r.hits} de ${l.total}${r.alone?' sem ajuda':' com ajuda'}">${r.hits}/${l.total}</span>`).join('')}</div></article>`;
    }).join(''):`<div class="empty"><p>Nenhuma série ainda. Comece pelo treino de hoje.</p><button data-nav="hoje" class="primary">Ir para o treino</button></div>`}
    </section><aside class="panel records"><h2>Partidas</h2><p>Rounds revisados pelo treinador.</p>
    <div class="note"><h3>${icon('medal')} ${Object.keys(state.approved).length} com validação</h3>${Object.keys(state.approved).map(id=>`<p><strong>${lessons[id].name}</strong><br>${safe(state.approved[id])}</p>`).join('') || '<p>Quando o treinador aprovar um round, ele aparece aqui.</p>'}</div>
    <button class="link" data-nav="roadmap">Abrir roadmap ${icon('next')}</button></aside></div>`;
}

const dialog=$('dialog');
const formatDate=at=>new Date(at).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'});
const current=()=>page()==='hoje'?active:page()==='mira'?aim:selected;
function expand(on) {
  const area=$('.visual');
  if(!area)return;
  area.classList.toggle('expanded',on);
  const btn=area.querySelector('.expand');
  btn.innerHTML=icon(on?'close':'full',20);
  btn.setAttribute('aria-label',on?'Fechar ampliação':'Ampliar');
  document.querySelectorAll('header,footer,.intro,.session,.actionrow,.assignment,.footAction,.modes,.strategy,.roles,.reading,.domains,.smokeTraining').forEach(el=>el.inert=on);
}
let stopHold,sceneKey,range;
async function ensureMap(el) {
  try{
    const {mountMap}=await import('./map/mirage.js');
    if(el.isConnected && !map){
      el.replaceChildren();
      const {play,utility,side}=mapPath();
      map=mountMap(el,{selected:side==='CT'?0:current(),utilities:utility,smokeSide:utility?side:null,
        onSelect:id=>showSmoke(dialog,id,icon,side)});
      if(utility)filterUtilities($('.smokeGrid'),map);
      if(!utility)stopHold=mountHold(el,map,play);
    }
  }catch(error){
    console.error(error);
    el.innerHTML='<img class="planFallback" src="./map/mirage-top.webp" alt="Vista superior do modelo da Mirage"><p class="failure">3D indisponível. Selecione o destino na lista.</p>';
  }
}
function render(zoom=false){
  const {inside,side,utility,play}=mapPath();
  const key=inside?side+(utility?'-utility':play.id||'-default'):null;
  if(key && !utility && $('.tactic') && sceneKey===key){
    renderHeader();return
  }
  if(inside&&lessons[selected].side!==side)selected=side==='TR'?0:3;
  const previous=$('.mapArea'), wasExpanded=!!$('.expanded');
  if(wasExpanded)expand(false);
  const template=document.createElement('template');
  const maps=()=>!inside?gallery(icon):utility?utilities():tactical(side,icon,play);
  template.innerHTML=({hoje:today,mira:aimPage,mapas:maps,roadmap,evolucao:evolution})[page()]();
  const nextRange=template.content.querySelector('.strafe');
  if(nextRange && range)nextRange.replaceWith($('.strafe'));
  else if(range){range.destroy();range=null}
  const area=template.content.querySelector('.mapArea');
  const swap=inside&&!utility&&!!$('.tactic')&&!!map;
  if(swap){stopHold?.();stopHold=null}
  if(previous&&area&&(sceneKey===key||swap))area.replaceWith(previous);
  else {
    stopHold?.();stopHold=null;
    map?.();map=null;
  }
  sceneKey=key;
  $('#main').replaceChildren(template.content);
  if(nextRange){
    range ??= mountRange(nextRange,lessons[6].total);
    range.setStudent(state.role==='student');
  }
  if(area){
    if(swap){
      stopHold=mountHold(previous,map,play);
    }else if(map){
      if(!utility)map.select(current(),zoom);
      if(zoom)$('.visual').classList.add('zoomed');
    }
    else ensureMap($('.mapArea'));
  }
  renderHeader();
  if(inside&&utility)filterUtilities($('.smokeGrid'),map);
  if(wasExpanded&&(area||nextRange))expand(true);
  document.title=pages[page()]+' • Ângulo';
}
function open(view,id){
  const [title,content]=modalContent(view,id,{state,safe,rank,meta,unit,icon});
  dialog.innerHTML=`<div class="dialogTop"><h2 id="dialog-title">${title}</h2><button class="x" aria-label="Fechar" data-action="close">${icon('close',21)}</button></div>
    ${content}<div role="alert" class="problem"></div>`;
  if(view==='train' && id===6 && range?.score()!=null && $('#score'))$('#score').value=range.score();
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
  dialog.querySelector('input:not([type="file"]),select,textarea,.dialogTop .x')?.focus({preventScroll:true});
  dialog.querySelector('video')?.addEventListener('error',()=>warn('Este navegador não abriu o clipe. Tente um MP4 ou WebM compatível.'));
}
function warn(message){
  const output=dialog.open?$('.problem'):$('#storage');
  output.textContent=message;
  if(dialog.open)output.scrollIntoView({block:'nearest'});
}
function go(section){
  if(dialog.open)dialog.close();
  if(page()!==section)location.hash=section;
  else render();
  window.scrollTo(0,0);
}
function access(){
  open(state.role?'account':state.setup?'setup':'login');
}
let revision=0;
async function request(path='state',body,method=body===undefined?'GET':'POST'){
  const file=body instanceof File;
  const response=await fetch('/api/'+path,{
    method,cache:'no-store',
    headers:body===undefined?{}:{'Content-Type':file?body.type:'application/json'},
    body:file?body:JSON.stringify(body)
  }).catch(()=>{throw new Error('Sem conexão com o servidor. Confira se o Ângulo está em execução e tente novamente.')});
  const data=await response.json();
  if(!response.ok){
    if(response.status===401 && state.role){
      state=blank();dialog.close();render();
    }
    throw new Error(data.error||'Falha ao salvar. Tente novamente.');
  }
  return {...blank(),...data};
}
async function sync(first=false){
  if(writing||dialog.open||document.hidden&&!first)return;
  const generation=++revision;
  try{
    const fresh=await request();
    if(generation!==revision||dialog.open)return;
    $('#storage').textContent='';
    if(!first && JSON.stringify(fresh)===JSON.stringify(state))return;
    const prior=level();
    const changed=!first&&state.role===fresh.role&&fresh.xp>state.xp;
    state=fresh;
    active=homeChoice();
    render();
    if(changed){
      notice(level()>prior?'Nível '+pad(level())+' alcançado!':'Nova conquista',coach()?'O aluno avançou na trilha.':'Seu progresso foi atualizado.');
      if(level()>prior)celebrate();
    }
  }catch(err){
    if(first)render();
    warn(err.message);
  }
}
async function submit(path,body,message,method){
  if(writing)return;
  writing=true;revision++;
  const previous=xp(), oldLevel=level();
  const controls=Array.from(dialog.querySelectorAll('button:not(:disabled)'));
  controls.forEach(b=>b.disabled=true);
  if(dialog.open)$('.problem').textContent='Salvando…';
  try{
    const result=await request(path,body,method);
    state=result;
    if(path==='train' && body.id===6 && range?.score()===body.hits)range.markRecorded();
    if(dialog.open)dialog.close();
    $('#storage').textContent='';
    if(['setup','join','login','logout','plan','train'].includes(path))active=homeChoice();
    if(['plan','goal','logout','setup','join','login'].includes(path))go('hoje');
    else render();
    if(path==='setup')open('panel');
    else if(path.startsWith('clips/'))open('train',Number(path.split('/')[1]));
    else if(['train','review'].includes(path)&&xp()>previous){
      const gain='+'+(xp()-previous)+' XP';
      notice(level()>oldLevel?'Nível '+pad(level())+' alcançado!':message,gain+' · '+lessons[body.id].name);
      if(level()>oldLevel)celebrate();
    }else notice(message);
  }catch(error){warn(error.message)}
  finally{writing=false;controls.forEach(b=>b.disabled=false)}
}
dialog.addEventListener('cancel',e=>{if(writing)e.preventDefault()});
dialog.addEventListener('close',()=>{if(!dialog.open)dialog.replaceChildren()});
dialog.addEventListener('submit',e=>{
  e.preventDefault();
  const form=e.target, id=Number(form.dataset.id);
  const fields=Object.fromEntries(new FormData(form));
  switch(form.id){
    case 'train':{
      const hits=Number(fields.hits),alone=!!fields.alone;
      form.dataset.key ||= Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');
      submit('train',{id,hits,alone,key:form.dataset.key},alone&&hits>=target(id)?'Meta atingida sem ajuda':'Série registrada');
      break;
    }
    case 'setup':case 'join':case 'login':
      if(fields.invite)fields.invite=fields.invite.trim().toUpperCase();
      submit(form.id,fields,'Conta conectada');
      break;
    case 'round':
      if(fields.text)submit('round',{id,text:fields.text},'Round enviado ao treinador');
      break;
    case 'review':{
      const approve=e.submitter?.value==='approve';
      submit('review',{id,approve,feedback:fields.feedback,expectedText:state.waiting[id]},approve?'Round validado':'Revisão solicitada');
      break;
    }
    case 'plan':
      submit('plan',{plan:[+fields.first,+fields.second,+fields.utility],goal:+fields.goal,note:fields.note,fresh:!!fields.fresh},'Plano atualizado');
      break;
    case 'clip':
      if(fields.video.size>64*1024*1024)return warn('O vídeo supera 64 MB. Envie um clipe menor.');
      submit('clips/'+id,fields.video,'Clipe disponível','PUT');
  }
});
document.addEventListener('change',e=>{
  const kind=e.target.dataset.filter;
  if(Object.hasOwn(filters,kind)){
    filters[kind]=e.target.checked;
    filterUtilities($('.smokeGrid'),map);
  }
});
document.addEventListener('click',async e=>{
  const preview=e.target.closest('[data-preview]');
  if(preview)selected=+preview.dataset.preview;
  const el=e.target.closest('button');
  if(!el||writing)return;
  const d=el.dataset;
  if(d.watch!=null){playClip(dialog,aim,+d.watch,icon);return}
  if(d.action==='practice'){
    $('.aimPractice').focus({preventScroll:true});
    $('.aimPractice').scrollIntoView({block:'start'});
    return;
  }
  if(d.nextLesson||d.action==='chapters'){
    if(d.nextLesson){aim=Number(d.nextLesson);render()}
    $(`[data-lesson="${aim}"]`).focus({preventScroll:true});
    window.scrollTo(0,0);
    return;
  }
  if(d.op==='reset')$('.visual').classList.remove('zoomed');
  if(d.smoke!=null){map?.select(+d.smoke,false);showSmoke(dialog,+d.smoke,icon,mapPath().side);return}
  if(d.nav)go(d.nav);
  if(d.action==='access')access();
  if(d.action==='coach')coach()?open('panel'):access();
  if(['panel','plan','login','account','join','setup'].includes(d.action))open(d.action);
  if(d.action==='logout')submit('logout',{},'Você saiu da conta');
  if(d.action==='close')dialog.close();
  if(d.action==='expand'){expand(!$('.expanded'));el.focus()}
  if(d.action==='speed'){
    const video=$('video');
    video.playbackRate=video.playbackRate===1 ? 0.5 : 1;
    el.textContent=video.playbackRate===1?'1×':'0,5×';
  }
  if(d.action==='copy'){
    try{await navigator.clipboard.writeText(state.invite);el.textContent='Copiado'}
    catch{warn('Selecione e copie o código do convite acima.')}
  }
  if(d.delete && confirm('Remover o clipe desta aula para a dupla?'))submit('clips/'+d.delete,undefined,'Clipe removido','DELETE');
  if(d.round)open('round',+d.round);
  if(d.train){
    if(el.closest('.rangeEnd') && $('.expanded'))expand(false);
    open('train',+d.train);
  }
  if(d.action==='lesson')open('train',current());
  if(d.setgoal)submit('goal',{id:+d.setgoal},'Foco atualizado');
  if(d.side){
    const {side,play,utility}=mapPath();
    if(side!==d.side)location.hash=play.pistol?mapLink(d.side)+'/pistol/'+(play.slug.endsWith('b')?'b':'a'):mapLink(d.side,utility);
  }
  if(d.mode&&el.getAttribute('aria-pressed')!=='true'){
    location.hash=d.mode==='pistol'?mapLink(mapPath().side)+'/pistol/a':d.mode==='execs'?'mapas/mirage/tr/execs/a':mapLink(mapPath().side,d.mode==='utilitarios');
  }
  if(d.lesson||d.today){
    const id=Number(d.lesson??d.today);
    if(current()===id){if(d.today)open('train',id);return}
    if(d.today)active=id;
    else if(id<6)selected=id;
    else aim=id;
    render(true);
    $(`[data-${d.lesson?'lesson':'today'}="${id}"]`).focus({preventScroll:true});
    if(innerWidth<741)$(d.lesson?'.aimChapters':'.feature').scrollIntoView({block:'start'});
  }
});
window.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!dialog.open&&$('.expanded'))expand(false);
});
window.addEventListener('hashchange',()=>{
  if(dialog.open)dialog.close();
  render(true);$('#main').focus({preventScroll:true});window.scrollTo(0,0);
});
if(visitor){
  active=homeChoice();
  render();
}else{
  window.addEventListener('focus',()=>sync());
  setInterval(()=>sync(),15000);
  sync(true);
}

