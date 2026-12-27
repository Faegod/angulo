import {seconds} from './round.js';
import {teamLogo} from './team-logos.js';

// Os fatos usam somente posições, equipamento e eventos do R16. A interpretação fica separada.
const furiaNotes=[
  [
    'FalleN lança a smoke do Janelão aos 0,25 s e segue para o lado do A. Fica recuado na entrada da Caverna, de onde solta outra smoke aos 15,53 s e uma molotov aos 16,97 s. Lança duas flashes enquanto avança. Aos 22 s, a segunda flash e a smoke ainda estão no ar.',
    'A primeira smoke ajuda o trio do Meio sem exigir que um dos dois jogadores da frente pare para lançá-la. No A, a sequência de granadas cria pressão enquanto o trio ganha a Passagem. Isso pode prender a atenção da defesa, mas a gravação não revela se o plano era entrar no A ou simular uma entrada.',
    15.53125,'Ver a sequência no A'
  ],
  [
    'KSCERATO sai pelo TV, cruza a parte de trás dos apartamentos e freia antes do Tapete. Aos 14,19 s, equipa a Tec-9 e vira a mira para trás. Por volta dos 18 s, volta a olhar para o B. Entra na região do Tapete aos 19,63 s e equipa a molotov aos 20,31 s, que ainda está na mão no fim da abertura.',
    'KSCERATO é a única fonte de informação da FURIA sobre o Tapete. Se ele perder o primeiro duelo, ninguém está perto para trocar. Repare que a HE tira 51 de vida dele antes que o trio possa ajudá-lo. A decisão é até onde avançar para manter a ameaça do B sem ficar preso se vierem dois CTs.',
    19.8125,'Rever a chegada ao Tapete'
  ],
  [
    'YEKINDAR é o primeiro do trio a chegar ao Topo Meio, aos 7,06 s. Já está de Galil. Ele reduz o ritmo junto à parede enquanto abrem as smokes. A partir de cerca de 13 s, começa a ganhar o ângulo. Chega à Passagem aos 15,94 s e vira a mira na direção do B no fim do trecho.',
    'YEKINDAR carrega a C4. Além de abrir espaço, precisa considerar se o segundo consegue recuperar a bomba caso ele caia. Se cruzasse assim que chegasse, o Janelão e a Liga ainda estariam sem as duas smokes da FURIA. A pausa também dá tempo para yuurih se aproximar. Veja como YEKINDAR muda a direção da mira antes de o companheiro chegar ao mesmo ponto.',
    13.25,'Ver o primeiro ângulo'
  ],
  [
    'yuurih chega ao Topo Meio aos 8,19 s e equipa a AK-47 aos 8,44 s. Para um pouco atrás de YEKINDAR. Entra na Passagem aos 16,94 s, um segundo depois dele. Mantém a mira ao longo do caminho enquanto o primeiro começa a virar para o B.',
    'Essa distância permite que o segundo veja o mesmo duelo logo depois do primeiro e tenha chance de responder se ele cair. É a posição de troca. O intervalo de um segundo foi medido neste lance e varia com o ângulo e a velocidade da dupla. Observe a posição de yuurih aos 22 s, logo antes do primeiro duelo.',
    16.9375,'Comparar a distância da dupla'
  ],
  [
    'Molodoy lança a smoke do Topo Meio aos 0,36 s, muda de posição na Base TR e solta a da Liga aos 3,98 s. Elas abrem aos 6,50 s e 9,61 s. Depois ele percorre o corredor de acesso e chega ao Topo Meio aos 14,81 s. É o terceiro a entrar na Passagem, aos 18,44 s.',
    'Concentrar os dois lançamentos em um jogador libera os dois rifles para ganhar terreno. O custo aparece na animação. Quando a primeira dupla já está junto à parede, o apoio ainda vem pelo corredor. Por isso, a troca imediata depende primeiro de yuurih.',
    3.984375,'Ver o segundo lançamento'
  ],
  [
    'b1t segue da Base CT ao A. A molotov sai aos 4,56 s e acende na Caverna aos 6,58 s. Uma flash estoura sobre o Meio aos 7,64 s. Ele ainda lança uma HE para o lado da Caverna e uma smoke na região do Palácio. Aos 15,50 s está de AK-47 na estrutura de madeira junto à saída do Palácio.',
    'O fogo restringe a passagem pela Caverna enquanto ele ganha posição. A flash alcança o Meio sem que ele precise sair do A. O ponto de explosão por si só não confirma quem ficou cego. Compare o fim do fogo, aos 13,59 s, com o momento em que FalleN começa a avançar.',
    7.640625,'Ver a flash sobre o Meio'
  ],
  [
    'w0nderful passa pela janela aos 6,19 s e já está no Meio aos 6,81 s, antes de a smoke do Janelão abrir. Aos 9,97 s, lança uma smoke que abre aos 11,61 s, perto da boca da Liga. Sobe pela Liga e chega à Escada do A aos 12,69 s.',
    'A passagem rápida pela janela cria um ângulo baixo no Meio antes do bloqueio. Ao sair pela Liga, ele troca esse ângulo por uma posição elevada no A. A smoke azul fica ao lado da smoke dos TRs. Essa sobreposição dificulta ver a transição de um lado para o outro.',
    11.609375,'Comparar as duas smokes'
  ],
  [
    'iM lança uma HE aos 7,06 s. Ela explode na janela aos 8,69 s, depois de a smoke da FURIA abrir. Da região do Janelão, ele dispara de M4A1-S entre 8,81 s e 11,97 s. Em seguida recua para o lado da Base CT. A demo não registra dano desses tiros nos TRs.',
    'A explosão de uma HE pode abrir uma brecha temporária na fumaça. A ordem dos eventos é compatível com uma tentativa de recuperar visão e disparar pelo Meio. A animação não reconstrói a abertura da fumaça nem o que iM enxergou.',
    8.6875,'Ver a HE na janela'
  ],
  [
    'makazze passa pelo Mercado, atravessa o B e chega à Passagem aos 11,75 s. Aos 14,97 s lança uma incendiária. O fogo acende aos 15,77 s e termina aos 21,27 s. Ele permanece do lado do B, de mira voltada para o acesso do Meio. Aos 21,69 s lança uma HE que continua no ar aos 22 s.',
    'A incendiária ocupa parte do caminho de aproximação. Observe que YEKINDAR já vinha avançando antes do fogo e que o trio continua andando. A granada limita o espaço disponível, mas não há dano de fogo registrado nesses três jogadores durante a abertura.',
    15.765625,'Ver o fogo na Passagem'
  ],
  [
    'Aleksib cruza o Mercado e se aproxima da Van. Lança uma incendiária para o Tapete aos 11,16 s, uma smoke aos 16,78 s e uma HE aos 18,19 s. A HE explode primeiro, aos 19,81 s. Tira 51 de vida de KSCERATO, que fica com 49. A smoke abre aos 20,19 s. Aleksib equipa a AK-47 e se aproxima dos apartamentos.',
    'A sequência cobre momentos diferentes do avanço. Primeiro o fogo dificulta a passagem pelo corredor. Depois a HE alcança KSCERATO quando ele retoma o caminho, e a fumaça reduz a visão entre os dois lados. Veja como a ordem de chegada das últimas granadas inverte a ordem de lançamento.',
    19.8125,'Ver o dano da HE'
  ]
];

function grenadeNotes(throws,nades,purposes,duration){
  return `<div class="grenadeNotes">${nades.map(g=>{
    const action={smoke:'Abre',fire:'Acende',flash:'Estoura',he:'Explode'}[g.kind];
    const impact=`${action} · ${seconds(g.land)}`;
    return `<article>
      <strong>${g.label} · ${g.name}</strong>
      <div class="throwList">
        <button data-time="${g.launch}">Lança · ${seconds(g.launch)}</button>
        ${g.land<=duration?`<button data-time="${g.land}" data-impact="${throws.indexOf(g)}">${impact}</button>`:`<span>${impact} · Fora do recorte</span>`}
      </div>
      <p>${purposes[g.launch*64]}</p>
    </article>`;
  }).join('')}</div>`;
}

export function rolesPanel({roster,throws,teams,side,opponent,purposes,duration},notes=furiaNotes){
  return `<section class="roles panel" aria-labelledby="roles-heading">
    <h2 id="roles-heading">Função de cada jogador</h2>
    <p>Os movimentos e tempos vêm da demo. A leitura tática explica o que cada ação permite fazer. As conversas dos times não estão disponíveis.${purposes?' Abra cada nome para comparar o lançamento com o momento do efeito e entender o que a granada pode resolver.':''}</p>
    <div class="roleTeams">${[side,opponent].map((team)=>`<section data-team="${team}">
      <h3>${teamLogo(teams[team])}${teams[team]} · ${team}</h3>
      ${notes.map(([observed,why,time,caption],i)=>{
        const p=roster[i];
        if(p.team!==team)return '';
        const nades=throws.filter(g=>g.owner===p.name);
        return `<details id="player-${i}" ${i%5===0?'open':''}>
          <summary><b class="unit">${i+1}</b><strong>${p.name}</strong><span>${p.role}</span></summary>
          <div class="roleText"><h4>Na demo</h4><p>${observed}</p>
            <h4>Leitura tática</h4><p>${why}</p>
            <button class="jump" data-time="${time}">▶ ${seconds(time)} · ${caption}</button>
            ${nades.length?`<h4>Lançamentos · ${team}</h4>${purposes?grenadeNotes(throws,nades,purposes,duration):`<div class="throwList">${nades.map(g=>`<button data-time="${g.launch}" title="Ir ao lançamento"><span>${seconds(g.launch)}</span> ${g.label} · ${g.name}</button>`).join('')}</div>`}`:''}
          </div></details>`;
      }).join('')}
    </section>`).join('')}</div></section>`;
}
