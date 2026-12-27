import {furia,seconds,gun} from './round.js';
import {previews} from './previews.js';
import {analysis,notes} from './ct-analysis.js';
import {pistols} from './pistols.js';
import {executions} from './execs.js';
export const plays={TR:furia,CT:previews.fut,...previews};
import { reading } from './reading.js';
import {rolesPanel} from './roles.js';
import {teamLogo} from './team-logos.js';
import {blindIcon} from './grenade-effects.js';

const maps=['Mirage','Ancient','Anubis','Cache','Dust II','Inferno','Nuke'];
const cameraIcon='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="6" width="13" height="12" rx="2"/><path d="M15 10l7-4v12l-7-4z"/></svg>';

export function gallery(icon){
  return `<div class="intro">
    <div><h1>Mapas</h1><p>Rotação profissional de CS2</p></div>
    <span class="summary">${icon('mapas')} 7 mapas</span>
  </div>
  <div class="pool">
    ${maps.map((name,i)=>{
      const photo=name==='Dust II'?'dust2':name.toLowerCase();
      const image=`<img src="./photos/${photo}.webp" alt="">`;
      if(i===0)return `<a href="#mapas/mirage" class="cover live">${image}
        <span class="available"><i class="dot"></i> Disponível</span>
        <span class="coverName">Mirage<span class="enter">${icon('next',24)}</span></span></a>`;
      return `<button type="button" class="cover" disabled>${image}<span class="coverName">${name}</span><span class="soon">Em breve</span></button>`;
    }).join('')}
  </div>
  <p class="photoCredit">Imagens de <a href="https://csnades.gg/" target="_blank" rel="noopener noreferrer">CSNADES.gg ↗</a></p>`;
}

export function mapHeader(side,utility,exec=false,pistol=false){
  return `<div class="intro sceneTitle"><div><a href="#mapas">‹ Mapas</a><h1>Mirage</h1></div>
    <div class="switch factions" role="group" aria-label="Lado">${['TR','CT'].map(team=>`<button data-side="${team}" aria-pressed="${side===team}"><img alt="" src="./map/${team.toLowerCase()}.svg">${team}</button>`).join('')}</div></div>
    <div class="modes" role="group" aria-label="Modo da Mirage">
      <button data-mode="default" aria-pressed="${!utility&&!exec&&!pistol}">${side==='CT'?'Domínios':'Default'}</button>
      ${side==='TR'?`<button data-mode="execs" aria-pressed="${exec}">Execs</button>`:''}
      <button data-mode="pistol" aria-pressed="${pistol}">Pistol</button>
      <button data-mode="utilitarios" aria-pressed="${utility}">Utilitários</button>
    </div>`;
}

export function tactical(side,icon,play=plays[side]){
  const {roster,duration,title,opponent,teams,round,source,kills,bomb}=play;
  const pistol=!!play.pistol;
  const exec=!pistol&&!!play.plant;
  const mid=play.id==='fut'||play.id==='ding';
  const domains=!pistol&&side==='CT'?`<nav class="domains" aria-label="Domínios CT">${[['fut','Meio'],['tapete','Tapete'],['caverna','Caverna']].map(([id,label])=>`<a href="#mapas/mirage/ct/${id}" ${(mid?'fut':play.id)===id?'aria-current="page"':''}>${label}</a>`).join('')}</nav>`:'';
  const start=play.id==='tapete'?15:play.id==='caverna'?13:7;
  const contact=play.id==='caverna'?15:Math.floor(kills[0]?.time)-1;
  const flash=side==='CT'&&!mid?play.throws.find(g=>g.kind==='flash'&&g.team==='CT'&&g.land>12):null;
  return `${mapHeader(side,false,exec,pistol)}${domains}<div class="grid tactic" data-view="${side}" ${mid||exec||pistol?`data-preview-id="${play.id}"`:''}>
    <section class="panel feature">
      <div class="visual">
        ${pistol?`<div class="pickRound pistolPick" role="group" aria-label="Pistols ${side}">
          ${pistols[side].map(option=>`<a href="#mapas/mirage/${side.toLowerCase()}/pistol/${option.slug}" ${option===play?'aria-current="true"':''}>${option.title} <span>${option.teams[side]} · R${option.round}</span></a>`).join('')}
        </div>`:''}
        ${exec?`<div class="pickRound" role="group" aria-label="Execuções TR">
          ${executions.map(option=>`<a href="#mapas/mirage/tr/execs/${option.slug}" ${option===play?'aria-current="true"':''}>${option.title} <span>${option.teams.TR} · R${option.round}</span></a>`).join('')}
        </div>`:''}
        ${mid?`<div class="pickRound" role="group" aria-label="Domínio do Meio">
          ${[previews.fut,previews.ding].map((option,i)=>`<a href="#mapas/mirage/ct/${option.id}" ${option===play?'aria-current="true"':''}><small>0${i+1}</small> ${option.teams.CT} <span>R${option.round}</span></a>`).join('')}
        </div>`:''}
        <div class="duelBar">
          ${[side,opponent].map(team=>`<span data-team="${team}">${teamLogo(teams[team])||'<i></i>'}${teams[team]} <em>${team}</em>${kills.length?'<b data-alive>5</b>':''}</span>`).join('')}
          <button data-ct role="switch" aria-checked="true" aria-label="Mostrar ${opponent}s e utilitários da ${teams[opponent]}">Mostrar ${opponent}s <i></i></button>
        </div>
        <div class="mapArea"><span class="loading">Abrindo Mirage…</span></div>
        <button aria-label="Ampliar" class="expand" data-action="expand">${icon('full',20)}</button>
        <div class="countdown" role="status" hidden></div>
        <div class="matchClock" aria-label="Tempo restante do round"><span>R${round}</span><b>1:55</b><small data-bomb>${bomb(0)?'C4 · '+bomb(0):'C4 no chão'}</small></div>
        ${kills.length?`<div class="killFeed" aria-label="Eliminações">${kills.map(k=>{
          const team=roster.find(p=>p.name===k.owner).team;
          return `<button hidden data-time="${k.time}" data-team="${team}" title="Rever aos ${seconds(k.time)}"><b>${k.owner}</b><span>${gun(k.weapon)}${k.smoke?' · smoke':''} ›</span><b>${k.victim}</b></button>`;
        }).join('')}</div>`:''}
        <div class="transport">
          <button data-toggle aria-label="Iniciar ${title}">${icon('play')}</button>
          ${play.camera?`<button data-camera aria-label="Câmera automática" title="Câmera automática" aria-pressed="true">${cameraIcon}</button>`:''}
          <button data-replay aria-label="Reiniciar jogada" title="Reiniciar jogada">↺</button>
          <input type="range" min="0" max="${duration}" value="0" step="any" aria-label="Tempo da jogada">
          <span class="elapsed">0,00 / ${seconds(duration)}</span>
          <button data-rate aria-label="Velocidade da reprodução">1×</button>
        </div>
      </div>
    </section>
    <aside class="panel strategy">
      <div class="eyebrow">${pistol?'Pistol':exec?'Execs':side==='CT'?'Domínios':'Default'} &nbsp; / &nbsp; Mirage &nbsp; / &nbsp; R${round}</div>
      <button data-hold aria-label="Iniciar ${title}"><strong>${title}</strong><span>${icon('play')}</span></button>
      <a class="matchSource" href="${source}" target="_blank" rel="noopener noreferrer">${teams[side]} × ${teams[opponent]} · ${play.event||'IEM Rio 2026'} ↗</a>
      <div class="roster">
        ${roster.map(({name,role,team,job},i)=>`<div class="playerRow" data-team="${team}" ${team===side?'':'hidden'}>
          <button data-player="${i}" aria-controls="player-${i}">
            <b class="unit">${i+1}<span data-blind="${i}" hidden role="img" aria-label="Cego por flash" title="Cego por flash"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2.5" aria-hidden="true"><path d="${blindIcon}"/></svg></span></b><span><strong>${name} ${role?`<em>· ${role}</em>`:''}</strong>${pistol||exec||side==='CT'?'':`<small data-job="${i}">${job}</small>`}</span>
            <span data-hp="${i}">100 HP</span>
          </button>
          <button data-follow="${i}" aria-label="Seguir ${name}" title="Seguir ${name}" aria-pressed="false">${cameraIcon}</button>
        </div>`).join('')}
      </div>
      <div class="latest"><span></span><strong></strong></div>
      ${pistol?`<div class="replaySteps">${play.steps.map(([time,label])=>`<button data-time="${time}">▶ ${label}</button>`).join('')}</div><p class="tacticHint">Selecione um jogador para ver sua função e suas granadas.</p>`:exec?`<div class="replaySteps">
        <button data-time="${play.throws.find(g=>g.team==='TR'&&g.name==='Janelão').land}">▶ Meio</button>
        <button data-time="${play.utility}">▶ Granadas</button>
        <button data-time="${play.entry}">▶ Entrada</button>
        <button data-time="${play.plant.time-4}">▶ Plant</button>
      </div><p class="tacticHint">Selecione um jogador para ver sua função e suas granadas.</p>`:side==='CT'?`<div class="replaySteps">
        <button data-time="${start}">▶ ${start} s · ${mid?'Saída da janela':'Avanço'}</button>
        <button data-time="${contact}">▶ ${contact} s · Confrontos</button>
        ${flash?`<button data-time="${flash.launch}">▶ ${seconds(flash.launch)} · Flash</button>`:''}
      </div><p class="tacticHint">Selecione um jogador para ler sua função abaixo.</p>`:`<div class="note" aria-live="polite"><h3 data-phase></h3><p data-cue></p></div>
      <p class="tacticHint">Selecione um jogador para ler sua função abaixo.</p>`}
    </aside>
    ${pistol||exec||side==='CT'?analysis(play)+rolesPanel(play,play.notes??notes[play.id]):reading()+rolesPanel(play)}
  </div>`;
}
