import {seconds} from './round.js';
import {readingColumns} from './reading-sides.js';

const topics=[
  {
    title:'O que muda quando o CT perde a visão?',
    sides:'CT',
    cards:[
      ['Com informação, a defesa ganha liberdade',
       'Imagine que o Janelão acompanha a saída do Topo Meio e a Passagem está coberta. Se ninguém cruzou, o jogador do B pode dedicar a mira ao Tapete por mais tempo. O da Liga pode ajudar a Caverna sem precisar conferir as costas a cada passo.',
       'A informação tem prazo. Enquanto a visão é contínua, o CT consegue descartar a passagem que está vendo. Assim que a smoke abre, a call precisa mudar para “não cruzou até a smoke, perdi a visão”. Repetir “Meio limpo” pode fazer o companheiro virar de costas para um TR que já passou.',
       6.5,'Observar os ângulos dos CTs'],
      ['Sem visão, quem pode sair da posição?',
       'Quando a janela e a Liga fecham, a defesa perde a contagem. Passou um para a Passagem? Ficou alguém na Carroça? Tem outro encostado na Liga? O CT da Passagem precisa respeitar o avanço, e o da Liga corre risco se abandonar a entrada do A.',
       'Para voltar a ter certeza, a defesa pode gastar uma HE na smoke, pedir uma flash para abrir junto ou manter dois jogadores cobrindo saídas diferentes. Cada escolha custa uma granada, uma posição ou um jogador que poderia ajudar numa ponta.',
       9.609375,'Comparar com a Liga fechada']
    ]
  },
  {
    title:'Como a FURIA aproveita essa dúvida?',
    sides:'TR',
    cards:[
      ['A ordem das smokes importa',
       'Aos 6,50 s abre a smoke do Topo Meio. YEKINDAR chega aos 7,06 s. A do Janelão só abre aos 7,86 s e a da Liga aos 9,61 s. Se ele acelerar no primeiro sinal de fumaça, ainda pode dar um duelo para um ângulo que o time pretendia bloquear.',
       'Há outro risco. w0nderful já desceu da janela aos 6,81 s. Quando a fumaça abre, ele já está no Meio baixo. Antes de ganhar a Passagem, a dupla precisa considerar o Meio baixo. Quem limpa só a janela pode morrer para o CT que saiu dela.',
       7.859375,'Localizar w0nderful no Meio baixo'],
      ['Mostrar pressão sem entregar o destino',
       'FalleN lança a smoke do Janelão e vai para a Caverna. Molodoy lança duas smokes antes de alcançar o grupo. Três smokes no Meio, portanto, não dizem ao CT quantos jogadores chegaram ali. Contar granadas como se fossem jogadores pode provocar uma rotação cedo demais.',
       'O trio pode pressionar a Liga para dividir o A com a Caverna ou seguir pela Passagem para dividir o B com o Tapete. Aqui ele escolhe a Passagem. Enquanto isso, as granadas de FalleN no A ainda exigem atenção. Para o defensor do B, o problema é ter de olhar para duas entradas sem saber quando a ajuda vai chegar.',
       18.4375,'Ver o terceiro entrar na Passagem']
    ]
  },
  {
    title:'Onde o 1–3–1 fica vulnerável?',
    sides:['CT','TR'],
    cards:[
      ['O CT pode procurar um 2 × 1 na ponta',
       'Se a defesa identifica três TRs distintos no Meio, sobram no máximo dois fora dele. O histórico de rounds pode sugerir um na Caverna e outro no Tapete. Ainda existe a possibilidade de ambos estarem juntos. É isso que a dupla precisa testar antes de avançar fundo.',
       'Uma resposta possível no B é deixar a Passagem coberta e combinar uma flash com dois CTs entrando no Tapete em distância de troca. O primeiro força o TR a mostrar a posição e o segundo entra a tempo de trocar. Mesmo se o TR recuar, um CT pode segurar o espaço conquistado e liberar o outro para ajudar o Meio. Se a Passagem já estiver tomada, insistir nessa dupla pode entregar o B pelas costas.',
       12.6875,'Examinar o risco no Tapete'],
      ['A ponta precisa sobreviver e avisar cedo',
       'Sozinho, o TR escolhe um ângulo de onde consiga ver o avanço e sair. Ao tomar flash seguida de avanço, ele pode ceder o primeiro ângulo e frear a perseguição com uma granada. Vale separar “ouvi avanço” de “vi dois”. A segunda call dá ao trio uma contagem para decidir onde acelerar. Se morrer sem troca, a defesa ganha espaço e pode liberar um jogador.',
       'O trio precisa reagir a esse aviso. Se dois CTs apareceram no Tapete, vale conferir se a Passagem perdeu apoio e acelerar antes que um deles volte. Se a Passagem continua fechada e o companheiro está preso, uma flash de ajuda ou um recuo coordenado pode preservar o 5 × 5. Esperar parado deixa a defesa resolver um lado de cada vez.',
       19.8125,'Ver a distância até KSCERATO']
    ]
  }
];

export function reading(){
  return `<section class="panel reading" aria-labelledby="why-mid">
    <div class="eyebrow">Leitura tática · Mirage · 1–3–1</div>
    <h2 id="why-mid">Por que dominar o Meio?</h2>
    <p class="thesis">O que prende um CT no lugar é a possibilidade de um TR já ter passado. Com visão contínua, a NAVI pode deslocar jogadores de acordo com o que viu cruzar. Quando a FURIA bloqueia essa visão e ocupa o Meio, a defesa precisa decidir quem continua vigiando a Liga e a Passagem. Até descobrir por onde vem o ataque, cada defensor que gira cedo pode deixar um caminho aberto.</p>
    <p class="scope">A demo mostra as posições dos dez jogadores. O olho riscado indica quem está sob efeito de uma flash. Cada time só tem as informações que conseguiu durante o round. As decisões possíveis abaixo são leituras para treino. As chamadas internas das equipes não estão disponíveis.</p>
    ${topics.map(({title,sides,cards},i)=>`<section class="topic">
      <h3><span>0${i+1}</span> ${title}</h3>
      ${readingColumns(sides,cards.map(([name,first,second,t,action])=>`
        <h4>${name}</h4><p>${first}</p><p>${second}</p>
        <button class="jump" data-time="${t}" ${i===2?'data-wide':''}>▶ ${seconds(t)} · ${action}</button>
      `))}
    </section>`).join('')}
    <div class="counterRead"><strong>E se a agressão vier pela Caverna?</strong>
      <p>Pause quando FalleN prepara a smoke do A. Ele está sozinho e de granada na mão. Se os CTs reconheceram esse padrão em rounds anteriores, um pode jogar a flash para o outro avançar e entrar logo atrás para a troca. A condição é alguém continuar responsável pela Liga. Se os dois virarem para a Caverna enquanto o trio já pode subir a Liga, o ataque ganha o A pela lateral.</p>
      <p>Do lado TR, combine antes como responder à pressão. Se FalleN avisar que viu dois na Caverna, a primeira pergunta do trio é “quem está segurando a Liga agora?”. Se a resposta for incerta, uma flash e uma abertura com troca podem testar esse espaço. Sair correndo para ajudar FalleN pode devolver o Meio inteiro.</p>
      <button class="jump" data-time="14" data-wide>▶ 14,00 s · Ver a posição de FalleN</button>
    </div>
    <div class="lessonStop"><strong>Exercício de leitura · pause aos 15,77 s</strong>
      <p>A incendiária de makazze acabou de acender. Esconda os CTs. Você está de TR e viu fogo na Passagem. Dá para chamar que há dois no B? Se você é o apoio do Meio, o que falta saber antes de acelerar?</p>
      <button class="jump" data-time="15.765625">▶ 15,77 s · Pausar na incendiária</button>
      <details><summary>Conferir a leitura</summary><p>O fogo confirma que a defesa gastou um recurso na Passagem. Sozinho, ele não confirma dois CTs no B nem que o autor ficou ali. Pergunte ao jogador do Tapete se viu um avanço ou só recebeu utilitário. Confirme se a ponta consegue acompanhar a entrada e quem cobre a Liga enquanto o fogo limita a passagem do trio.</p>
      <p>Agora mostre os CTs. Na demo, makazze está voltado para a Passagem e Aleksib joga perto da Van. Eles cobrem acessos diferentes. O avanço em dupla no Tapete é uma alternativa para discutir, não uma jogada que a NAVI executou nesse trecho.</p></details>
    </div>
    <small>Referências · <a href="https://www.hltv.org/matches/2393228/natus-vincere-vs-furia-iem-rio-2026" target="_blank" rel="noopener noreferrer">NAVI × FURIA, IEM Rio</a> · <a href="https://dignitas.gg/articles/unraveling-de_mirage-1-defaults-and-variations-as-t-side" target="_blank" rel="noopener noreferrer">Defaults na Mirage</a> · <a href="https://dignitas.gg/articles/an-essential-mirage-utility-guide-for-cs2" target="_blank" rel="noopener noreferrer">Utilitários no CS2</a></small>
  </section>`;
}
