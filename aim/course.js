// Intervalos absolutos, em segundos no vídeo original. A série avaliada continua em lessons.js.
const fallen = {video:'HUf6K8ybrgU', author:'FalleN', source:'fallenINSIDER'};
const taco = {video:'rwaukteFbFI', author:'TACO', source:'TACOCS'};
const aim = {video:'M5WngnP6Qfo', author:'h0nda', source:'h0nda'};
const move = {video:'7F9GT0gtcTc', author:'h0nda', source:'h0nda'};
const yas = {video:'Sg1c5fKbD0Y', author:'y4s', source:'y4s_fps'};

function clip(source, start, end, title, watch, text) {
  return {...source, start, end, title, watch, text};
}

export const course = {
  6: {
    topic:'Movimentação', title:'Frear antes do tiro',
    intro:'Se você soltar a tecla e clicar no mesmo instante, ainda pode estar em movimento e perder precisão com o rifle. Um toque na direção oposta encurta a freada. Essa técnica é o counter-strafe.',
    lead:clip(taco, 49, 81, 'O toque na tecla oposta',
      'Compare a distância que o jogador percorre quando só solta a tecla e quando dá um toque na direção oposta.'),
    points:[
      clip(taco, 135, 167, 'Coordene o teclado com o clique',
        'Siga uma saída para cada lado. Repare na ordem entre soltar, frear e atirar.',
        'Saia para a direita com <kbd>D</kbd>. Solte a tecla e dê um toque curto em <kbd>A</kbd>, só até parar. Dispare assim que estabilizar. Para sair à esquerda, inverta as teclas. Comece sem usar W ou S para sentir a freada em um único eixo.'),
      clip(move, 93, 129, 'Se a ideia é ver, mostre pouco',
        'Observe o quanto do corpo passa da quina antes da volta.',
        'Para buscar informação, mostre o ombro por um instante e volte à cobertura. Esse movimento curto, o jiggle, pode provocar um tiro. Se precisar enxergar o rival, abra um pouco mais. Ouviu o disparo? Avise o time e mude o ritmo antes de sair de novo.'),
      clip(fallen, 301, 338, 'Se decidiu duelar, escolha onde parar',
        'Veja de onde FalleN parte com D e onde ele planeja frear.',
        'No wide peek, você passa da linha onde o defensor espera sua cabeça. Imagine a posição dele, ganhe velocidade ainda protegido e faça uma saída lateral mais longa. Freie assim que a mira chegar ao alvo. Se a saída expõe você a dois ângulos, limpe o mais próximo primeiro.'),
      clip(move, 861, 906, 'Como segurar um ângulo',
        'Repare na diferença entre balançar de leve e dar um passo audível.',
        'Ao defender, escolha uma posição com saída para a cobertura. Se o rival já sabe onde você está, varie a posição com passos curtos e mantenha a mira na passagem. Se precisa de silêncio, confira o som e evite movimentos desnecessários. Freie para atirar.'),
      clip(fallen, 515, 562, 'Avançado · Voltar agachando',
        'Na visão do adversário, acompanhe a mira perto da parede. Quando ela alcança FalleN, ele já mudou de direção.',
        'Na retomada da Ancient, observe a diferença entre atravessar em linha reta e inverter a direção no contato. Para experimentar o slide, abra com D e, ao encontrar o alvo, volte com A enquanto agacha. Acompanhe a cabeça com o mouse. A volta é intencional aqui, diferente do toque curto da freada básica.'),
      clip(move, 437, 483, 'No ar, combine a tecla e o giro',
        'Compare o salto reto com a curva feita no ar.',
        'Para contornar um obstáculo, ganhe impulso, pule e solte <kbd>W</kbd>. No ar, segure <kbd>A</kbd> e gire suavemente o mouse à esquerda, ou combine <kbd>D</kbd> com o giro à direita. Treine pousar no mesmo lugar três vezes. Ao aterrissar, estabilize o rifle antes do duelo.')
    ],
    transfer:'No deathmatch, alterne uma saída curta para ver e uma longa para duelar. Antes de sair, diga onde quer parar. Na revisão, procure o primeiro tiro que escapou antes da freada.'
  },
  7: {
    topic:'Posicionamento', title:'Mira na altura da cabeça',
    intro:'Escolha onde a cabeça deve aparecer antes de virar a esquina. Quanto melhor a previsão, menor o caminho que o mouse precisa percorrer depois do contato.',
    lead:clip(aim, 132, 183, 'Uma referência para a cabeça',
      'Compare o ajuste diagonal com a correção horizontal. Procure uma linha do cenário que ajude a repetir a altura.'),
    points:[
      clip(taco, 628, 669, 'Prepare a próxima posição',
        'Acompanhe a mira antes de a Caverna aparecer na tela.',
        'Na Mirage, escolha uma referência na borda de uma caixa ou na parede e confira a altura com um bot. Repita a entrada olhando para a posição provável do adversário. Ao subir uma rampa, ajuste pela altura do piso onde ele está. Uma linha fixa só serve para o mesmo desnível.'),
      clip(yas, 30, 112, 'Quando acompanhar a quina ou pré-mirar',
        'Compare uma entrada sem informação com a situação em que o adversário já se mostrou.',
        'Se o rival pode aparecer a qualquer momento, acompanhe a borda visível enquanto revela um ângulo por vez. Com a posição confirmada, alinhe a mira através da parede antes de sair e use o passo lateral para terminar o encaixe. Pré-mirar prepara o disparo. Prefire é atirar por previsão e pode revelar sua posição.'),
      clip(yas, 246, 293, 'Deixe espaço para a passagem',
        'No exemplo de deathmatch, veja a distância entre a quina e a mira antes de o alvo cruzar.',
        'Ao segurar uma passagem, deixe mais espaço se espera alguém correndo e menos se espera uma abertura lenta. Se o alvo sempre passa da mira antes do clique, aumente a folga. Se você precisa voltar o mouse para a quina, diminua.'),
      clip(yas, 293, 365, 'Use a distância da parede',
        'Observe como muda a abertura quando o jogador se afasta da parede.',
        'Com espaço atrás de você, afaste-se da quina para checar posições aos poucos. Perto da parede, uma saída lenta pode mostrar seu corpo cedo demais. Reserve a saída colada e rápida para surpreender um rival cuja posição você conhece.'),
      clip(aim, 441, 490, 'Teste a sensibilidade com um alvo fixo',
        'Veja o exercício de andar em torno do bot sem tirar a mira dele.',
        'Com a mão relaxada, ande para os dois lados mantendo a mira na cabeça de um bot. Repita com seu rifle. Se você sempre ultrapassa ou fica para trás, teste uma mudança pequena na sensibilidade e compare séries iguais. Um erro isolado também pode ser tensão na mão ou falta de espaço no mousepad.'),
      clip(aim, 564, 601, 'Treine a correção rápida',
        'Observe onde a mira começa antes de cada troca de alvo.',
        'Alterne entre dois bots na altura da cabeça. Faça o movimento rápido do mouse, o flick, e confirme o ajuste fino antes de clicar. Diminua a distância entre os bots se precisar corrigir duas vezes. Depois acrescente um passo lateral e a freada entre alvos.')
    ],
    transfer:'No deathmatch, escolha uma rota e repita o caminho. A cada contato, identifique se errou a altura ou a distância da quina. Corrija só o erro mais frequente na próxima volta.'
  },
  8: {
    topic:'Rajadas e spray', title:'Controle os primeiros tiros',
    intro:'Com o rifle estabilizado, escolha entre um tiro, uma rajada ou fogo contínuo. A distância e o tempo que o alvo fica exposto mudam quanto recuo você precisa controlar.',
    lead:clip(taco, 338, 386, 'As primeiras balas da AK',
      'Observe a contagem do carregador e o agrupamento na parede quando TACO puxa o mouse levemente para baixo.'),
    points:[
      clip(taco, 487, 534, 'Escolha a sequência pela distância',
        'Compare o tamanho do alvo na tela e a pausa entre os tiros de longe.',
        'De longe, comece com um tiro por vez, o tap, ou uma rajada curta. Na média distância, tente dois ou três tiros e recupere o controle. De perto, se o alvo continua exposto, prolongue o spray. Se ele se esconder, solte o botão e volte a proteger seu corpo.'),
      clip(taco, 267, 315, 'Leia as marcas na parede',
        'Siga as marcas da AK na parede e depois observe a compensação com o mouse.',
        'Descarregue uma vez sem corrigir para ver o desenho do recuo. Na série seguinte, compense a subida puxando o mouse para baixo. Se os impactos caem abaixo do alvo, reduza a força. Passe de três para seis balas e só depois inclua as correções laterais, no sentido contrário às marcas. Refaça o teste ao trocar de arma.'),
      clip(yas, 365, 424, 'Mova-se entre as rajadas',
        'Repare nos instantes curtos em que a mudança de direção coincide com o disparo.',
        'Depois de agrupar parado, dê um passo lateral entre alvos. Freie, confirme a mira, dispare e solte o botão. Aproveite a pausa para sair da linha de tiro e estabilize de novo. Se a primeira rajada agrupa e a segunda abre, aumente a pausa e confira a freada separadamente.'),
      clip(yas, 431, 497, 'Decida quando agachar',
        'Compare segurar Ctrl até o fim da troca com um toque e a volta à posição em pé.',
        'Agachar durante o spray muda a altura da sua cabeça e reduz a mobilidade. Use quando decidir sustentar a troca. Se ainda precisa voltar para a cobertura, faça uma rajada em pé e recue. Para variar a altura, experimente um toque curto em <kbd>Ctrl</kbd> sem perder o alvo.'),
      clip(yas, 535, 583, 'Evite o disparo por susto',
        'Ouça a proposta de treino no deathmatch e observe quando sai o clique.',
        'Em dez contatos, priorize alinhar a mira antes do primeiro tiro. Mesmo se perder o duelo, avalie a sequência. Se começou fora do corpo, interrompa o spray, volte à cobertura e só então prepare a próxima saída.')
    ],
    transfer:'No deathmatch, jogue uma rodada só com rajadas curtas. Na seguinte, permita o spray de perto. Reveja um duelo perdido e separe o primeiro tiro fora do alvo dos erros de controle que vieram depois.'
  }
};
