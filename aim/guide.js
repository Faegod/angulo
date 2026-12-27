import {aimGraphic, lessons} from '../lessons.js';
import {course} from './course.js';

const time = seconds => Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2,'0');
const interval = c => time(c.start) + '–' + time(c.end);
const playerOrigin = 'https://www.youtube-nocookie.com';

export function aimHeader(game, icon) {
  return `<div class="intro aimHeader"><h1>Mira e movimentação</h1>
    <div class="aimTabs switch" role="navigation" aria-label="Seções de Mira">
      <a href="#mira" ${game?'':'aria-current="page"'}>${icon('mira',17)} Fundamentos</a>
      <a href="#mira/minigames" ${game?'aria-current="page"':''}>${icon('game',19)} Minigames</a>
    </div></div>`;
}

function videoButton(c, index, icon) {
  return `<p class="aimCue">${c.watch}</p><div class="aimWatch">
    <button data-watch="${index}" aria-haspopup="dialog" aria-label="Assistir a ${c.title} com ${c.author}, ${interval(c)}">
      ${icon('play',15)} Assistir · ${c.author} <span>${interval(c)}</span>
    </button>
  </div>`;
}

export function guide(id, {ids, icon, status, meta, action}) {
  const {topic, title, intro, lead, points, transfer} = course[id];
  const l = lessons[id];
  return `<div class="aimChapters" role="group" aria-label="Fundamentos">
      ${ids.map((n,i)=>`<button data-lesson="${n}" aria-pressed="${id===n}">
        <span class="mono">0${i+1}</span> ${course[n].topic}
        <small>${status(n)}</small></button>`).join('')}
    </div>
    <section class="aimIntro panel" aria-labelledby="aimTitle">
      <div class="aimStart">
        <div class="eyebrow">${topic} <span>/</span> ${points.length+1} trechos</div>
        <h2 id="aimTitle">${title}</h2><p>${intro}</p>
      </div>
      <div class="aimDemo">${aimGraphic(id)}</div>
      <div class="aimLead">${videoButton(lead, 0, icon)}</div>
      <button class="jumpPractice link" data-action="practice">${icon('clock',17)} Ir ao treino de ${l.minutes} min ${icon('next',16)}</button>
    </section>
    <div class="aimBody">
      <section class="aimNotes"><h2>Como jogar</h2>
        ${points.map((c,i)=>`<article><h3>${c.title}</h3><p>${c.text}</p>
          ${videoButton(c, i+1, icon)}</article>`).join('')}
      </section>
      <aside class="aimPractice panel" tabindex="-1" aria-label="Treino de ${topic}">
        <div class="spread"><h2>Como treinar</h2><span class="mono">${icon('clock',16)} ${l.minutes} min</span></div>
        <ol>${l.steps.map(s=>`<li>${s}</li>`).join('')}</ol>
        <h3>${icon('mira',17)} ${meta(id)}</h3>
        <p>${l.exercise}</p>
        <button class="primary" data-train="${id}">${action} ${icon('next')}</button>
        <div class="note"><h3>${icon('flag',16)} No deathmatch</h3><p>${transfer}</p></div>
      </aside>
    </div>
    <div class="aimContinue">
      <button class="link" data-action="chapters">Voltar aos fundamentos</button>
      ${id===ids.at(-1)?`<a class="link" href="#mira/minigames">Minigames ${icon('game')}</a>`:
        `<button class="link" data-next-lesson="${id+1}">${course[id+1].topic} ${icon('next')}</button>`}
    </div>`;
}

export function playClip(dialog, id, index, icon) {
  const {lead, points} = course[id];
  const c = index === 0 ? lead : points[index-1];
  dialog.innerHTML = `<div class="dialogTop"><h2 id="dialog-title">${c.title}</h2>
      <button class="x" aria-label="Fechar" data-action="close">${icon('close',21)}</button></div>
    <div class="aimPlayer"></div>
    <div class="aimObserve">
      <div class="grow"><div class="eyebrow">${c.source} <span>/</span> ${interval(c)}</div>
        <p>${c.watch}</p><p role="status"></p></div>
      <button type="button" class="outline">Repetir trecho</button>
    </div>`;
  const host = dialog.querySelector('.aimPlayer');
  const status = dialog.querySelector('[role="status"]');
  const replay = dialog.querySelector('.aimObserve button');
  const lifetime = new AbortController();
  const {signal} = lifetime;
  let timeout;
  function start() {
    clearTimeout(timeout);
    status.textContent='Carregando trecho…';
    replay.textContent='Recarregar';
    const frame = document.createElement('iframe');
    frame.title=c.title+' · '+c.author;
    frame.referrerPolicy='strict-origin-when-cross-origin';
    frame.allow='autoplay; fullscreen; encrypted-media; picture-in-picture';
    frame.allowFullscreen=true;
    const params = new URLSearchParams({
      start:c.start, end:c.end, autoplay:1, playsinline:1, rel:0, enablejsapi:1, origin:location.origin
    });
    frame.src=playerOrigin+'/embed/'+c.video+'?'+params;
    // O evento load confirma só o documento. O player sinaliza o início da mídia depois.
    frame.addEventListener('load',()=>{
      frame.contentWindow?.postMessage(JSON.stringify({event:'listening',id:1,channel:'widget'}),playerOrigin);
    },{once:true});
    host.replaceChildren(frame);
    timeout=setTimeout(()=>{
      status.textContent='Se o trecho não iniciar, use o play do vídeo ou recarregue.';
    },12000);
  }
  window.addEventListener('message',event=>{
    if(event.origin!==playerOrigin || event.source!==host.firstElementChild?.contentWindow)return;
    let message;
    try { message=JSON.parse(event.data) } catch { return }
    if(message?.event==='onError'){
      clearTimeout(timeout);
      status.textContent='Não foi possível carregar o trecho. Tente recarregar.';
      return;
    }
    if(message?.event!=='infoDelivery')return;
    const state=message.info?.playerState;
    if(state===1 || state===2 || state===0){
      clearTimeout(timeout);
      replay.textContent='Repetir trecho';
      status.textContent=state===0?'Fim do trecho.':'';
    }
  },{signal});
  document.addEventListener('securitypolicyviolation',event=>{
    if(event.effectiveDirective!=='frame-src')return;
    clearTimeout(timeout);
    host.replaceChildren();
    status.textContent='Este servidor bloqueou o player. Reinicie o Ângulo com a versão atualizada e recarregue a página.';
  },{signal});
  replay.addEventListener('click',start,{signal});
  dialog.addEventListener('close',()=>{
    clearTimeout(timeout);
    lifetime.abort();
    host.replaceChildren();
  },{once:true});
  dialog.showModal();
  dialog.scrollTop=0;
  start();
}
