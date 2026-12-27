import {advance, key, shoot, newDuel, nextTarget, MAX_SPEED} from './strafe.js';
import {scene} from './scene.js';

export function rangeView(icon) {
  return `<div class="strafe" data-state="ready">
    <div class="rangeScore">
      <span class="rangeMode">Treino contínuo</span>
      <span class="hitCount">${icon('mira')} <b>0</b> <span>acertos</span></span>
      <button type="button" class="restart" title="Reiniciar treino" aria-label="Reiniciar treino">
        <svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/></svg>
      </button>
      <button aria-label="Ampliar" class="expand" data-action="expand">${icon('full',20)}</button>
    </div>
    <div class="rangeField">
      ${scene}
      <div class="rangeEnd" hidden>
        <h3></h3><p></p>
        <div><button class="primary" type="button">${icon('play',16)} Jogar de novo</button>
          <button class="outline" data-train="6" hidden>Registrar série</button></div>
      </div>
    </div>
    <div class="rangeHud">
      <div class="heldKeys" aria-hidden="true"><kbd>A</kbd><kbd>D</kbd></div>
      <strong role="status"></strong>
      <div class="speed"><span>0</span> u/s<div><i></i></div></div>
    </div>
  </div>`;
}

export const instructions = `<ol class="strafeGuide">
  <li>Segure <b>A</b> ou <b>D</b> para sair de lado.</li>
  <li>Solte e toque na tecla oposta para frear na hora.</li>
  <li>Quando a mira ficar <b>verde</b>, clique no círculo vermelho com o botão esquerdo.</li>
</ol><p>Faça uma nova freada a cada alvo. Se errar o tiro, o alvo revida e encerra a sequência.</p>`;

const messages = {
  aim:'Eliminado · Tiro fora do alvo',
  moving:'Eliminado · Atirou em movimento',
  coast:'Eliminado · Faltou frear',
  reverse:'Eliminado · Segurou demais a tecla oposta',
};

export function mountRange(root, seriesSize) {
  const find = selector => root.querySelector(selector);
  const field = find('.range'), register = find('.rangeEnd [data-train]');
  const keys = root.querySelectorAll('kbd'), status = find('[role=status]');
  const agent = find('.agent'), torso = find('.torso'), turret = find('.turret');
  const reticle = find('.rangeCrosshair'), boots = find('.boots');
  const tracer = find('.tracer'), line = find('line'), flash = find('.tracer circle');
  const speed = find('.speed span'), gauge = find('.speed i'), end = find('.rangeEnd');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const controller = new AbortController();
  const listen = (el, type, fn) => el.addEventListener(type, fn, {signal:controller.signal});
  const place = (el,x,y) => el.setAttribute('transform', `translate(${x} ${y})`);
  const label = text => { if (status.textContent !== text) status.textContent = text; };

  let duel, pointer, frame, hits, canRegister, flashUntil;
  function reset() {
    duel = newDuel();
    place(turret,duel.target.x,duel.target.y);
    flashUntil = 0;
    agent.style.opacity = '';
    hits = 0;
    register.disabled = false;
    register.textContent = 'Registrar série';
    find('.hitCount b').textContent = '0';
    find('.hitCount span').textContent = 'acertos';
    end.hidden = true;
    redraw();
  }
  function showRegistration() {
    register.hidden = !canRegister || hits + 1 < seriesSize;
    find('.rangeEnd p').textContent = register.hidden ? 'Fim da sequência' :
      `Registro da aula · Primeiros ${seriesSize} disparos`;
  }
  function aimAt(event) {
    const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(field.getScreenCTM().inverse());
    pointer = {x:p.x, y:p.y};
    place(reticle,p.x,p.y);
  }
  function aim() {
    const p = duel.result?.impact ?? pointer ?? duel.target;
    const angle = Math.atan2(p.x-duel.x,339-p.y);
    torso.setAttribute('transform',`rotate(${angle*180/Math.PI})`);
    return angle;
  }
  function fire(from, to, color) {
    line.setAttribute('x1', from.x);
    line.setAttribute('y1', from.y);
    line.setAttribute('x2', to.x);
    line.setAttribute('y2', to.y);
    line.setAttribute('stroke', color);
    place(flash, to.x, to.y);
    tracer.style.display = '';
  }
  function shot() {
    const {reason,at,impact} = duel.result;
    const angle = aim();
    const length = Math.min(75,Math.hypot(impact.x-duel.x,impact.y-339));
    fire({x:duel.x+Math.sin(angle)*length, y:339-Math.cos(angle)*length},impact,'#fff3b4');
    flashUntil = at + 130;
    if (reason !== 'hit') return;
    find('.hitCount b').textContent = ++hits;
    find('.hitCount span').textContent = hits === 1 ? 'acerto' : 'acertos';
    nextTarget(duel);
    place(turret,duel.target.x,duel.target.y);
  }
  function defeat(now) {
    const elapsed = now - duel.result.at;
    root.dataset.state = 'lost';
    label(messages[duel.result.reason]);
    if (elapsed >= 130) {
      agent.style.opacity = '.32';
      if (elapsed < 340) fire(duel.target,{x:duel.x,y:339}, '#ff7358');
      else tracer.style.display = 'none';
    }
    if (elapsed < 650) frame = requestAnimationFrame(draw);
    else {
      find('.rangeEnd h3').textContent = hits === 1 ? '1 acerto' : `${hits} acertos seguidos`;
      showRegistration();
      end.hidden = false;
    }
  }
  function hint() {
    if (duel.brake) return 'Atire!';
    if (duel.a && duel.d) return 'Solte uma das teclas';
    if (!duel.velocity && !duel.a && !duel.d) return hits ? 'Próximo alvo · Mova com A ou D' : 'Segure A ou D para começar';
    if (!duel.velocity) return duel.a ? 'Movendo para a esquerda' : 'Movendo para a direita';
    if (duel.velocity > 0) return duel.d ? 'Solte D e toque em A' : 'Freie com A';
    return duel.a ? 'Solte A e toque em D' : 'Freie com D';
  }
  function draw(now) {
    advance(duel, now);
    place(agent,duel.x,339);
    aim();
    const spread = 1 + Math.abs(duel.velocity)/MAX_SPEED * .6;
    reticle.firstElementChild.setAttribute('transform',`scale(${spread})`);
    keys[0].classList.toggle('down',duel.a);
    keys[1].classList.toggle('down',duel.d);
    const reading = String(Math.round(Math.abs(duel.velocity)));
    if (speed.textContent !== reading) speed.textContent = reading;
    gauge.style.transform = `scaleX(${Math.abs(duel.velocity)/MAX_SPEED})`;
    const step = reduce.matches || duel.result ? 0 : Math.sin(duel.x/13)*duel.velocity/MAX_SPEED*18;
    boots.setAttribute('transform',`rotate(${step})`);
    if (duel.result) return defeat(now);
    if (now >= flashUntil) tracer.style.display = 'none';
    label(hint());
    const moving = duel.velocity || duel.a || duel.d;
    root.dataset.state = duel.brake ? 'precise' : moving || hits ? 'running' : 'ready';
    if (moving || now < flashUntil) {
      frame = requestAnimationFrame(draw);
    }
  }
  function redraw() {
    cancelAnimationFrame(frame);
    draw(performance.now());
  }
  function handleKey(e) {
    if (duel.result || !['KeyA','KeyD'].includes(e.code) || e.repeat ||
        document.querySelector('dialog[open]') || e.target.closest?.('input,select,textarea,[contenteditable]') ||
        (e.type==='keydown' && (e.ctrlKey || e.altKey || e.metaKey))) return;
    e.preventDefault();
    key(duel, e.code==='KeyA'?'a':'d', e.type==='keydown', performance.now());
    redraw();
  }
  function interrupt() {
    if (duel.result) return;
    duel = {...newDuel(duel.target), x:duel.x};
    redraw();
  }
  listen(document,'keydown',handleKey);
  listen(document,'keyup',handleKey);
  listen(window,'blur',interrupt);
  listen(document,'visibilitychange',()=>{ if (document.hidden) interrupt(); });
  listen(document,'focusin',e=>{ if (e.target.closest('dialog')) interrupt(); });
  listen(field,'pointerenter',aimAt);
  listen(field,'pointermove',e=>{ aimAt(e); if (!duel.result) aim(); });
  listen(field,'pointerleave',()=>{ pointer=null; if (!duel.result) aim(); });
  listen(field,'pointerdown',e=>{
    if (duel.result || e.button !== 0) return;
    aimAt(e);
    shoot(duel, pointer, performance.now());
    shot();
    redraw();
  });
  listen(find('.restart'),'click',reset);
  listen(find('.rangeEnd button'),'click',reset);
  reset();
  return {
    setStudent(student){canRegister = student; showRegistration();},
    score:()=>end.hidden || register.hidden || register.disabled ? null : Math.min(hits,seriesSize),
    markRecorded(){
      register.disabled = true;
      register.textContent = 'Série registrada';
    },
    destroy(){ controller.abort(); cancelAnimationFrame(frame); }
  };
}
