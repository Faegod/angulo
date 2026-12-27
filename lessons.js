// Os IDs persistem no histórico do aluno. Mantenha a ordem ao publicar novas aulas.
const drills = [
  {
    name: 'Smoke do Janelão',
    focus: 'Fechar a visão do meio',
    exercise: 'Confira a passagem do ponto de vista da janela. Conte se a fumaça cobrir a travessia inteira quando o time passar.',
    steps: [
      'Na base TR, fique de frente para a lixeira. Compare a posição com a foto do guia.',
      'Alinhe a mira no alto do prédio e ande até a marca escura na parede.',
      'Dê um toque em W, pule e solte a smoke no salto. Repita cinco vezes, voltando à lixeira a cada lançamento.'
    ],
    mistake: 'Se a smoke passar da janela, confira quanto você avançou antes de mexer na mira.',
    match: 'Avise o time antes de fechar o Janelão. Anote o round e diga se a smoke abriu antes da primeira passagem pelo meio.',
    guide: 'smokes/window-from-t-spawn-50a0'
  },
  {
    name: 'Smoke da Escada',
    focus: 'Isolar a escada na entrada A',
    exercise: 'Do alto da escada do A, tente enxergar a saída da Caverna. Só conte quando essa linha estiver fechada.',
    steps: [
      'Encoste do lado direito da porta perto da Caverna.',
      'Ache a quina de cima do beiral. Use o guia para ajustar a pequena distância entre a mira e a quina.',
      'Pare, segure o botão esquerdo e solte no salto. Volte à porta antes de cada uma das cinco tentativas.'
    ],
    mistake: 'Conferir apenas de baixo pode esconder uma fresta visível do último degrau.',
    match: 'Combine a smoke com quem vai entrar pela Caverna. Guarde um round e confira se alguém na escada ainda enxergava a entrada.',
    guide: 'smokes/stairs-from-a-ramp-door-a722'
  },
  {
    name: 'Smoke do CT',
    focus: 'Cortar a visão da bilheteria',
    exercise: 'Observe da bilheteria se dá para ver a passagem da Caverna até o local de plant. Conte se toda a rota ficar coberta.',
    steps: [
      'Alinhe o corpo com o lado direito da porta da Caverna.',
      'Localize o tijolo de bordas escuras da foto e leve a mira até o canto inferior esquerdo dele.',
      'Sem andar, pule e solte a smoke com o botão esquerdo. Repita cinco vezes.'
    ],
    mistake: 'A saída é parecida com a da smoke da Escada. Antes de pular, confirme se você mirou no tijolo.',
    match: 'Chame a smoke do CT na entrada A. No replay, confira se a passagem até o plant já estava coberta.',
    guide: 'smokes/ticket-booth-from-a-ramp-door-55f0'
  },
  {
    name: 'Incendiária da Rampa',
    focus: 'Atrasar a entrada no A',
    exercise: 'Observe a saída da Caverna. Conte se o fogo cobrir a passagem combinada sem alcançar a posição do seu parceiro.',
    steps: [
      'Comece na bilheteria do A. Identifique no clipe o ponto de partida e o de soltura.',
      'Reproduza a mira mostrada no quadro de soltura. Corra para a frente e lance com o botão esquerdo enquanto corre.',
      'Volte à bilheteria para cada uma das cinco tentativas. Mantenha o mesmo trecho de corrida.'
    ],
    mistake: 'Se o fogo cair curto, reveja o momento em que você soltou a granada durante a corrida.',
    match: 'Use a incendiária ao perceber pressão na Caverna. Anote se deu tempo de reposicionar ou receber ajuda.',
    guide: 'molotovs/a-ramp-from-ticket-booth-1d9e'
  },
  {
    name: 'Flash do Tapete',
    focus: 'Apoiar a abertura no B',
    exercise: 'Treine em dupla. Conte quando a flash estourar no Tapete B e seu parceiro conseguir abrir logo depois sem ficar cego.',
    steps: [
      'Vá à janela do Mercado. Combine com o parceiro de onde ele vai abrir e qual será o sinal.',
      'Pare na posição do guia e confira a referência da mira. Avise antes de lançar com o botão esquerdo, sem andar.',
      'Peça ao parceiro para abrir logo após a explosão. Em cada uma das cinco tentativas, confirme se ele viu o corredor.'
    ],
    mistake: 'Se o parceiro ficar cego, revejam o instante da abertura e o ponto de explosão separadamente.',
    match: 'Combine a flash com o jogador do B. Anote o round e pergunte se ele conseguiu aproveitar o tempo da explosão.',
    guide: 'flashbangs/b-apts-from-market-window-5378'
  },
  {
    name: 'Smoke do Meio',
    focus: 'Bloquear o topo do meio',
    exercise: 'Confira o ângulo perto da Carroça. Conte se a fumaça fechar a linha de visão combinada com o jogador do meio.',
    steps: [
      'Na base CT, identifique no guia a quina de partida e a referência da mira.',
      'Ajuste a mira antes de sair. Faça a corrida curta do clipe, pule e solte a smoke no salto.',
      'Repita cinco vezes a partir da mesma quina. Confira de cima do meio se restou uma fresta.'
    ],
    mistake: 'Antes de lançar, confirme se a smoke não vai tirar a visão que o seu jogador da janela quer manter.',
    match: 'Combine o bloqueio do topo do meio com o jogador da janela. Registre se ele conseguiu usar o espaço que vocês planejaram.',
    guide: 'smokes/top-mid-from-ct-spawn-894e'
  },
  {
    name: 'Frear antes do tiro',
    focus: 'Movimentação',
    exercise: 'Reveja dez saídas em câmera lenta. Conte as que mostram a parada antes do primeiro tiro. Repita as que ficaram em dúvida.',
    steps: [
      'Escolha um canto com um alvo fixo adiante e grave a série. Faça duas saídas sem atirar para sentir a freada.',
      'Saia para a direita com D. Solte D e dê um toque curto em A para frear. Dispare uma vez quando parar.',
      'Inverta as teclas ao sair para a esquerda. Alterne até completar cinco saídas para cada lado.'
    ],
    mistake: 'Segurar a tecla oposta por tempo demais inicia o movimento de volta. Encurte o toque e reveja a saída.',
    match: 'Marque um duelo em que você abriu para o lado. No replay, compare o fim do deslocamento com o primeiro disparo.',
    minutes: 8,
    total: 10
  },
  {
    name: 'Altura da mira',
    focus: 'Posicionamento',
    exercise: 'Percorra cinco ângulos. Conte os que você abriu com a mira na altura da cabeça do alvo, sem precisar subir ou descer depois.',
    steps: [
      'Escolha uma rota de cinco ângulos. Com um parceiro ou bot parado em cada posição, memorize uma referência na parede.',
      'Volte à saída e faça a rota devagar. Em cada canto, ajuste a altura antes de enxergar o próximo alvo.',
      'Pare no primeiro instante de contato. Confira a altura e siga para o próximo ângulo sem disparar.'
    ],
    mistake: 'Uma linha horizontal funciona em piso plano. Em rampas ou degraus, antecipe o desnível do próximo alvo.',
    match: 'Separe um primeiro contato e pause o replay quando o adversário aparecer. Sua mira precisou subir ou descer?',
    minutes: 7
  },
  {
    name: 'Rajadas curtas',
    focus: 'Controle de disparo',
    exercise: 'Faça dez rajadas de três tiros. Cada rajada vale um acerto se os três impactos caírem dentro do alvo.',
    steps: [
      'Escolha um rifle, um alvo pequeno na parede e uma distância fixa. Repita essas condições na próxima série.',
      'Com o personagem parado, mire no centro, dispare três vezes em sequência e solte o botão.',
      'Confira os impactos, espere a mira estabilizar e volte ao centro. Se as marcas se misturarem, troque de alvo mantendo o tamanho.'
    ],
    mistake: 'Se a primeira rajada agrupar e as outras abrirem, aumente a pausa entre elas e compare os impactos.',
    match: 'Escolha uma troca de média distância. Observe se você recuperou o controle antes de começar a segunda rajada.',
    total: 10
  }
];

export const lessons = drills.map(({guide, ...drill}, id) => ({
  id, minutes: 5, total: 5, ...drill,
  area: guide ? 'Utilitários' : 'Mira',
  side: guide ? (id < 3 ? 'TR' : 'CT') : null,
  ...(guide ? {url: 'https://www.cs2tricks.com/nades/mirage/' + guide, source: 'CS2Tricks'} : {})
}));

// Diagramas vetoriais independentes da simulação do jogo. Medidas em unidades do SVG.
const crosshair = `<path d="M-34 0h24M10 0h24M0-34v24M0 10v24" stroke="#0c1b22" stroke-width="8"/>
  <path d="M-34 0h24M10 0h24M0-34v24M0 10v24" stroke="#c4fa55" stroke-width="4"/>
  <circle r="3" fill="#c4fa55"/>`;

function ticks(radius, count) {
  return Array.from({length: count}, (_, i) =>
    `<path transform="rotate(${360 * i / count})" d="M0 -${radius}v${i % 5 ? 5 : 11}"/>`
  ).join('');
}

function movement(prefix) {
  const steps = [['D', 'Saia'], ['A', 'Freie'], ['●', 'Atire']];
  return `
    <path fill="#07121d" opacity=".55" d="M0 146h324l22 19v47H0z"/>
    <path fill="#373f43" d="M0 170h326v25H0z"/>
    <path fill="url(#${prefix}wall)" stroke="#858f93" d="M-2 119H326v51H-2"/>
    <path stroke="#b1bdc1" d="M0 120h325v50H0" fill="url(#${prefix}hatch)"/>
    <path stroke="#30383c" d="M50 120v75m94 0v-75m94 0v75" />
    <path fill="none" stroke="#bdc9cb" stroke-dasharray="5 7" d="M129 254h333V100" />
    <path class="ad-route" stroke="#c4fa55" stroke-width="2" stroke-dasharray="332" d="M130 254H462"/>
    <g transform="translate(462 104)">
      <circle r="54" fill="#161a1c" stroke="#7d898d"/>
      <circle r="35" fill="#483a30" stroke="#e8ac71"/>
      <circle r="15" fill="#ffb563"/>
      <g stroke="#b5c1c3">${ticks(49, 40)}</g>
      <g class="ad-shot"><circle r="15" fill="#c4fa55"/>${crosshair}</g>
    </g>
    <g fill="none" stroke="#99b3bc">
      <circle cx="130" cy="254" r="24" stroke-dasharray="6 6"/>
      <path d="m218 247 7 7-7 7m21-14 7 7-7 7m21-14 7 7-7 7" stroke-width="3"/>
      <path d="M495 221h-16m16 0v16m0 50h-16m16 0v-16M429 221h16m-16 0v16m0 50h16m-16 0v-16" stroke-width="2"/>
    </g>
    <path class="ad-shot" d="M462 230V144" stroke="#c4fa55" stroke-width="3"/>
    <g class="ad-strafe">
      <circle cx="462" cy="254" r="27" fill="#c4fa55" opacity=".2"/>
      <circle cx="462" cy="254" r="20" fill="#c4fa55"/>
      <path d="m462 241 11 23-11-5-11 5z" fill="#122129"/>
    </g>
    ${steps.map(([key, label], i) => `<g transform="translate(${96 + 188*i} 336)">
      <rect x="0" y="-22" width="44" height="44" rx="5" stroke="#717d82" stroke-width="2" fill="#15191b"/>
      <text x="22" y="9" text-anchor="middle">${key}</text>
      <text x="59" y="9">${label}</text>
      <g class="ad-step ad-step-${i}">
        <rect y="-22" width="44" height="44" rx="5" fill="#c4fa55"/>
        <text x="22" y="9" fill="#132012" text-anchor="middle">${key}</text>
      </g>
    </g>`).join('')}`;
}

function height(prefix) {
  return `
    <g stroke="#6886a0" stroke-opacity=".42" fill="none">
      <path d="M0 68l360 99L720 68m0 230L360 167 0 298"/>
      ${Array.from({length: 13}, (_,i) => `<path d="M360 167L${-552+i*152} 400"/>`).join('')}
      <path d="M0 201H720M0 224H720M0 259H720M0 309H720M0 383H720"/>
    </g>
    ${[[355, .67], [554, .87], [153, 1.12]].map(([x,scale],i)=>`
    <g transform="translate(${x} 167) scale(${scale})">
      <ellipse cy="145" rx="71" ry="9" fill="#0a1924" opacity=".65"/>
      <path d="M-75-103H75v248H-75z" fill="url(#${prefix}panel)" stroke="#7692a5" stroke-width="2"/>
      <path d="M-64-103V145M64-103V145" stroke="#a7b6be" opacity=".45"/>
      <path d="M-6 80H6V145H-6z" fill="#243f52"/>
      <path d="M-53 40l38-17V11h30v12l38 17v27l-23 27h-60l-23-27z" fill="#223f54" stroke="#94bed1"/>
      <path d="M-17-16L-10-24H10L17-16V9L9 21H-9L-17 9z" fill="#bce3f1" stroke="#0b1b24" stroke-width="2"/>
      <circle r="8" fill="#3a6179"/>
      <text x="0" y="-65" fill="#d0e4f2" font-size="21" text-anchor="middle">0${[2,3,1][i]}</text>
    </g>`).join('')}
    <path d="M25 167H695" stroke="#c4fa55" stroke-width="2" stroke-dasharray="8 5"/>
    <g transform="translate(355 167)"><g class="ad-track">${crosshair}</g></g>
    <rect x="189" y="336" width="342" height="48" fill="#111d27" rx="8" stroke="#405e70"/>
    <text x="360" y="368" text-anchor="middle" fill="#c4fa55">Altura da cabeça</text>`;
}

function burst(prefix) {
  return `
    <g transform="translate(222 198)">
      <circle r="150" stroke="#405e70" fill="#0e1b25"/>
      <g stroke="#65839b" stroke-width="1.5">${ticks(142, 100)}</g>
      <g fill="url(#${prefix}panel)" stroke="#85a6b8">
        <circle r="121"/><circle r="94"/><circle r="66"/><circle r="38"/>
      </g>
      <path d="M-164 0H164M0-164V164" stroke="#b4d6e0" stroke-dasharray="3 8"/>
      <circle r="38" fill="#c4fa55" opacity=".24"/>
      ${[[12,12],[-15,-13],[13,-20]].map(([x,y], i) => `<circle cx="${x}" cy="${y}" r="6.5" fill="#0b171e" stroke="#dffb99" stroke-width="2" class="ad-hit ad-hit-${i}"/>`).join('')}
      <g class="ad-recover">${crosshair}</g>
    </g>
    <g transform="translate(422 151)">
      <text y="-18" font-size="32">3 tiros</text>
      ${[0,1,2].map(i => `<g transform="translate(${i*76} 0)">
        <rect width="62" height="14" rx="3" fill="#3f596d"/>
        <rect width="62" height="14" rx="3" fill="#c4fa55" class="ad-hit ad-hit-${i}"/>
      </g>`).join('')}
      <text y="100">Pausa</text>
      <rect y="117" width="214" height="9" fill="#3f596d" rx="3"/>
      <rect y="117" width="214" height="9" fill="#95d5ff" rx="3" class="ad-pause-bar"/>
    </g>`;
}

let count = 0;
export function aimGraphic(id) {
  const examples = {
    6: [movement, 'Saia com D, freie com um toque em A e atire depois da parada. Inverta as teclas para o outro lado.'],
    7: [height, 'Em terreno plano, leve a mira de uma cabeça à próxima mantendo a mesma altura.'],
    8: [burst, 'Três impactos no alvo. Faça uma pausa para estabilizar e volte ao centro.']
  };
  if (!examples[id]) return '';
  const [draw, description] = examples[id];
  const prefix = 'aim-' + ++count + '-';
  return `<div class="aim-diagram">
    <input class="ad-control" type="checkbox" id="${prefix}pause" aria-label="Pausar animação do exercício">
    <label for="${prefix}pause" class="ad-toggle" aria-hidden="true"></label>
    <svg role="img" aria-label="${description}" viewBox="0 0 720 400" fill="#ecf5fc" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="${prefix}grid" width="36" height="36" patternUnits="userSpaceOnUse">
          <path d="M36 0H0V36" stroke="#bccacb" opacity=".14" fill="none"/>
        </pattern>
        <pattern id="${prefix}hatch" width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M-1 1l3-3M-1 13L13-1M10 14l4-4" stroke="#23292b" stroke-width="3" opacity=".38"/>
        </pattern>
        <linearGradient id="${prefix}wall" x2="0" y2="1">
          <stop stop-color="#818e92"/><stop offset="1" stop-color="#586165"/>
        </linearGradient>
        <linearGradient id="${prefix}panel" x2="0" y2="1">
          <stop stop-color="#424e54"/><stop offset="1" stop-color="#1a1e22"/>
        </linearGradient>
      </defs>
      <rect x="-360" y="-300" width="1440" height="1000" fill="url(#${prefix}grid)"/>
      <path d="M65 72h14m-7-7v14m569-7h14m-7-7v14m-7 175h14m-7-7v14" stroke="#899598" fill="none"/>
      ${draw(prefix)}
    </svg>
  </div>`;
}
