import {lessons} from './lessons.js';

export function modalContent(view,id,{state:s,safe,rank,icon,meta,unit}){
  const l=lessons[id], coach=s.role==='coach';
  const primary=text=>`<button class="primary block">${text}</button>`;
  const action=(name,text)=>`<button class="link" type="button" data-action="${name}">${text}</button>`;
  const account=()=>s.setup?'setup':'login';
  const access=()=>s.visitor?'':action(account(),s.setup?'Configurar treinador':'Entrar para registrar');
  const choices=(ids,current)=>ids.map(i=>`<option value="${i}" ${current===i?'selected':''}>${i<6?lessons[i].side+' · ':''}${lessons[i].name}</option>`).join('');
  const invitation=()=>s.invite?`<p>Compartilhe este convite de uso único com o aluno em particular. Ele deve escolher “Tenho um convite” no mesmo site.</p>
    <div class="invitation"><code>${safe(s.invite)}</code>${action('copy','Copiar')}</div>`:`<p>Aluno · ${safe(s.studentName||'Aguardando vínculo')}</p>`;
  switch(view){
    case 'setup':
    case 'join':
    case 'login': {
      const joining=view==='join',login=view==='login';
      const title=login?'Entrar':joining?'Cadastrar aluno':'Criar conta do treinador';
      return [title,`<form id="${view}">
        <p>${login?'Acesse seu treino ou o painel do treinador.':joining?'Use o código recebido do treinador e crie seu próprio acesso.':'O primeiro acesso reserva o painel para você e gera um convite para o aluno.'}</p>
        ${joining?'<label for="invite">Convite</label><input id="invite" name="invite" maxlength="80" required autocomplete="off">':''}
        <label for="username">Apelido</label><input id="username" name="username" minlength="3" maxlength="30" required autocomplete="username" placeholder="3 a 30 caracteres">
        <label for="password">Senha</label><input id="password" name="password" minlength="8" maxlength="128" required type="password" autocomplete="${login?'current':'new'}-password" placeholder="Pelo menos 8 caracteres">
        ${primary(title)}
        ${s.setup?'':login?action('join','Tenho um convite'):action('login','Já tenho uma conta')}
      </form>`];
    }
    case 'account':
      return ['Minha conta',`<div class="review"><h3>${safe(s.username)} · ${coach?'Treinador':'Aluno'}</h3>
        ${coach?invitation()+action('panel','Painel do treinador'):'<p>As séries e as anotações ficam disponíveis para seu treinador.</p>'}
        <button class="outline block" data-action="logout">Sair da conta</button></div>`];
    case 'panel':
      return ['Painel do treinador',`<div class="review">
        ${invitation()}
        <button class="primary block" data-action="plan">Editar sessão ${icon('next')}</button>
        <p>Abra qualquer aula para incluir um clipe de demonstração.</p>
        </div><div class="review"><h3>Rounds para revisar</h3>
        ${Object.keys(s.waiting).map(i=>`<button class="row" data-round="${i}"><span class="grow"><strong>${lessons[i].name}</strong><small>${safe(s.waiting[i])}</small></span>${icon('right')}</button>`).join('')||'<p>Sem rounds pendentes.</p>'}
        ${action('account','Minha conta')}</div>`];
    case 'plan':{
      const aim=[6,7,8];
      return ['Editar sessão',`<form id="plan">
        <label for="first">Primeiro fundamento</label><select id="first" name="first">${choices(aim,s.plan[0])}</select>
        <label for="second">Segundo fundamento</label><select id="second" name="second">${choices(aim,s.plan[1])}</select>
        <label for="utility">Utilitário da Mirage</label><select id="utility" name="utility">${choices([0,1,2,3,4,5],s.plan[2])}</select>
        <label for="goal">Foco na partida</label><select id="goal" name="goal">${choices(lessons.map(i=>i.id),s.goal)}</select>
        <label for="note">Recado para o aluno</label><textarea id="note" name="note" maxlength="500" rows="3" required>${safe(s.note)}</textarea>
        <label class="checkbox"><input name="fresh" type="checkbox">Iniciar outra sessão, mantendo o histórico e o XP</label>
        ${primary('Salvar plano')}</form>`];
    }
    case 'round':{
      const text=s.waiting[id]||s.review[id]||s.approved[id]||'';
      const canReview=coach && s.waiting[id];
      return [l.name,`<form id="${canReview?'review':'round'}" data-id="${id}">
        <h3>${s.approved[id]?'Aplicado em jogo':canReview?'Revisar round':'Na partida'}</h3><p>${l.match}</p>
        ${s.feedback[id]?`<p class="feedback">Treinador · ${safe(s.feedback[id])}</p>`:''}
        ${coach||s.approved[id]?`<p class="message">${safe(text||'Aguardando a anotação do aluno.')}</p>`:!s.role?access():`
          <label for="roundText">Partida, round e o que aconteceu</label>
          <textarea name="text" id="roundText" rows="4" maxlength="500" required placeholder="Mirage, R7. Avisei a smoke, mas entrei antes de abrir.">${safe(text)}</textarea>
          ${primary('Enviar para revisão')}`}
        ${canReview?`
          <label for="reply">Retorno para o aluno</label>
          <textarea name="feedback" id="reply" rows="3" maxlength="500" placeholder="O que manter ou corrigir no próximo round?"></textarea>
          ${rank(id)<2?'<p>Para validar, o aluno precisa atingir a meta sem ajuda.</p>':''}
          <div class="actions"><button class="outline" value="repeat">Repetir</button><button class="primary" value="approve" ${rank(id)<2?'disabled':''}>Validar round</button></div>`:''}
      </form>`];
    }
    case 'train':{
      const url=s.clips[id];
      return [l.name,`
      ${url?`<div class="clipPanel"><video src="${safe(url)}" controls playsinline loop preload="metadata" aria-label="Aula de ${l.name}"></video>
        <div class="clipActions"><span>Clipe do treinador</span>${action('speed','1×')}</div></div>`:''}
      <div class="guide">
        <div class="eyebrow">${unit(id)} <span>/</span> ${l.minutes} min</div>
        <ol>${l.steps.map(step=>`<li>${step}</li>`).join('')}</ol>
        <p><strong>Como conferir</strong> · ${l.exercise}</p>
        <p><strong>Erro comum</strong> · ${l.mistake}</p>
        ${l.url?`<a class="reference" href="${safe(l.url)}" target="_blank" rel="noopener noreferrer">Ver lançamento em ${safe(l.source)} ↗</a>`:''}
      </div>
      ${coach?`<form id="clip" data-id="${id}">
        <label for="video">${url?'Substituir':'Adicionar'} clipe · MP4 ou WebM</label>
        <p class="muted">Até 64 MB. O aluno terá acesso a este vídeo.</p>
        <input id="video" name="video" type="file" accept="video/mp4,video/webm" required>
        ${primary('Salvar vídeo')}${url?`<button data-delete="${id}" type="button" class="link">Remover clipe</button>`:''}
      </form>`:s.role?`<form id="train" data-id="${id}">
        <h3>Registrar série</h3><p>${meta(id)}</p>
        <label for="score">Acertos</label>
        <select id="score" name="hits" required><option value="">Selecione a contagem</option>
        ${Array.from({length:l.total+1},(_,i)=>`<option value="${i}">${i} de ${l.total}</option>`).join('')}</select>
        <label class="checkbox"><input name="alone" type="checkbox">Fiz a série sem ajuda</label>
        ${primary('Registrar série')}${rank(id)===2?`<button type="button" class="link" data-round="${id}">Anotar round</button>`:''}</form>`:`
        <div class="review"><h3>${meta(id)}</h3>${access()}</div>`}`];
    }
  }
}
