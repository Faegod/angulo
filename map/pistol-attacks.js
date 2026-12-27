// Eventos em segundos após o freeze. Granadas indexadas pelo tick relativo do lançamento.
export const attacks={
 a:{
 title:'Pistol A · Como atravessar a Caverna antes da rotação?',
 thesis:'A NAVI coloca quatro jogadores na Caverna e deixa b1t no Palácio. A decisão que abre o A acontece na Escada. Se yuurih segura a primeira Glock ali, os três seguintes podem ficar presos na rampa. Se ele cai, a ponta já pode ameaçar a Jungle enquanto a C4 cruza atrás.',
 topics:[
 ['Quando a ponta deve abrir?','TR',
 ['Uma flash para ganhar a saída','A flash de Aleksib estoura aos 15,28 s. O fogo de w0nderful chega à Jungle aos 17,67 s. Durante esses 2,39 s, makazze encurta a distância pela Caverna.','A primeira flash pode ajudar a ganhar a boca da rampa. Quem for até a Escada contando com a mesma flash ainda pode encontrar uma segunda mira na Jungle. Combine até onde correr antes de conferir o fogo.',15.28125,'Localizar a ponta'],
 ['A smoke chega no duelo','yuurih acerta makazze aos 17,58 s, antes de a Jungle pegar fogo. Aos 18,39 s a Liga fecha no mesmo tick em que makazze mata yuurih. A flash de iM só estoura aos 19,73 s.','A baixa abre a passagem para o segundo grupo. Atribuir o primeiro abate à última flash inverteria a ordem dos fatos. Treine a ponta para limpar a posição elevada antes de pedir a flash de continuação.',18.390625,'Comparar a smoke e a baixa']],
 ['Onde o ataque ganha e onde fica exposto?',['TR','CT'],
 ['Dois planos de entrada','Enquanto os quatro pressionam pela rampa, b1t permanece alto no Palácio. Aos 26 s ele ainda está lá. A defesa que olha para a Jungle pode perder a descida às costas.','A diferença de altura também separa as trocas. Se b1t cair cedo do lado da base CT, a Caverna pode não ter ângulo para responder. Use a posição da bomba como referência para descer.',26,'Comparar b1t e Aleksib'],
 ['O tiro atravessa a fumaça','molodoy elimina makazze aos 21,02 s da região da Passagem. A demo marca o abate através da fumaça.','O CT pode atirar na travessia provável mesmo sem visão confirmada. Não dá para deduzir uma fresta só pela baixa. Evite repetir a trajetória de quem acabou de cair. Avise de onde veio o tiro antes de cruzar com a bomba.',21.015625,'Ver a linha de molodoy',true]],
 ['Como punir a ocupação do A?','CT',
 ['Recuperar informação pelo Meio','A NAVI não manda ninguém disputar o Topo. A defesa pode manter uma mira de longe e usar o segundo jogador para confirmar se há alguém chegando pela Liga.','Uma vez confirmada a C4, a dupla pode convergir pela janela e Jungle. Se os dois correrem pelo mesmo corredor, uma única Glock avançada pode pegar os dois de lado.',22,'Ver os caminhos de retorno',true],
 ['Cobrar o avanço após o fogo','O fogo termina aos 24,69 s. w0nderful e iM avançam em direção à Jungle. Aleksib planta aos 29,30 s e iM mata FalleN aos 31,83 s.','A defesa pode segurar a saída do fogo de longe e aguardar o parceiro do Mercado antes de abrir. O risco de esperar demais é encontrar duas Glocks já perto da janela quando o plant terminar.',31.828125,'Rever a chegada de FalleN',true]]
 ],
 stop:[21.015625,'Você carrega a C4 e a ponta caiu. A Liga fumada basta para cruzar pela Escada?','Revele a defesa e localize molodoy. Peça a origem do tiro e confira se o segundo já cortou a linha. A bomba pode seguir para o bomb enquanto o companheiro pressiona a Jungle. Perseguir o CT distante com a C4 atrasa o plant.'],
 players:{
 w0nderful:['Apoio da rampa','Passa a C4 adiante, queima a Jungle e avança para lá após a entrada.','Acompanhe a ponta com a Glock pronta. Quando o fogo terminar, confira o retorno da janela antes de avançar outra vez.',24.6875],
 b1t:['Palácio','Mantém a altura enquanto o grupo sai da Caverna. Aos 30 s já está no chão.','Pode segurar a mira que vira para a rampa. Se a defesa não aparecer, sincronize a queda com a cobertura do plant.',26],
 Aleksib:['Flash e C4','Recolhe a C4 aos 4,83 s, lança a primeira flash e planta aos 29,30 s.','Deixe a ponta chamar a posição da Escada. Se ela morrer, procure a linha mais protegida para a bomba antes de buscar a troca.',29.296875],
 makazze:['Primeiro contato','Ganha o duelo com yuurih e morre 2,63 s depois para molodoy.','O primeiro abate libera a rampa. Informe ao segundo se vai parar na cobertura ou cruzar de novo para ele ajustar a distância.',18.390625],
 iM:['Liga e segunda flash','Lança duas granadas da retaguarda e elimina FalleN depois do plant.','A flash tardia ajuda o grupo a ganhar profundidade. Depois, proteja a volta da janela para o portador não ter de cancelar o plant.',31.828125],
 yuurih:['Escada','Enfrenta a rampa com as Dual Berettas e cai para makazze.','Jogar perto encurta o duelo. Sem troca ao lado, uma alternativa é mostrar pouco do corpo, avisar quantos saem e recuar para o segundo contato.',18],
 KSCERATO:['Retorno do B','Sai da extremidade do B e chega ao Mercado. Não atira no recorte.','A rotação demora. Diga quanto falta para chegar para quem está na Jungle decidir se aceita o duelo ou espera.',26],
 YEKINDAR:['Janela e Jungle','Transita entre janela e Jungle e volta para a janela antes do plant.','Preservar a janela mantém uma segunda rota. Antes de virar para o bomb, confirme se alguém já passou pelo fogo.',23],
 FalleN:['Rotação pelo Mercado','Vem da região da Van e cai para iM aos 31,83 s.','Peça ao jogador da janela que abra junto. Se a Glock já ganhou a Jungle, sair isolado do corredor oferece um alvo de cada vez.',31.828125],
 molodoy:['Passagem','Da Passagem elimina makazze pela fumaça com a USP-S e depois se aproxima da janela.','A distância permite punir a travessia. Diferencie o tiro pela fumaça de uma contagem visual para o parceiro não confiar numa linha que você perdeu.',21.015625]
 },
 purposes:{
 848:'Corta a visão da Liga durante a passagem da C4. molodoy ainda consegue matar makazze através da fumaça a partir da Passagem.',
 874:'Estoura sobre o A para que o primeiro jogador ganhe a boca da rampa. Quem vem atrás precisa avisar a ponta antes de lançar para ela desviar a mira.',
 1002:'Ocupa a Jungle e dificulta o apoio imediato à Escada. O fogo acaba antes do plant, deixando para a segunda linha a tarefa de tomar esse espaço.',
 1159:'Estoura perto da Escada depois da baixa de yuurih. Pode proteger quem vem da rampa enquanto os defensores tentam recuperar visão do bomb.'
 }
 },
 b:{
 title:'Pistol B · Como cinco Glocks passam pela mesma saída?',
 thesis:'A Vitality reúne os cinco no Tapete. Isso permite trocar rápido, mas uma única HE ou uma queda travada pode atingir a fila inteira. A entrada funciona quando os primeiros a saltar se separam no chão e conseguem atirar no mesmo defensor de posições diferentes.',
 topics:[
 ['Como preparar a queda?','TR',
 ['O apoio começa atrás da fila','mezii lança a smoke do Mercado aos 18,23 s. Ela só abre aos 23,34 s. Antes disso, sua primeira flash estoura aos 22,27 s e a HE de TeSeS tira 4 HP de ZywOo aos 22,80 s.','Na prática, quem lança precisa chamar a abertura da fumaça. Saltar ao ouvir o lançamento pode deixar a ponta exposta ao Mercado por quase cinco segundos.',22.796875,'Comparar a HE e a smoke em voo'],
 ['As flashes cobrem deslocamentos diferentes','A molotov da Van acende aos 23,11 s. As próximas flashes estouram aos 23,81, 24,22 e 25,11 s. Aos 26 s flameZ e ZywOo já estão no chão.','A sequência permite ganhar a janela, saltar e depois voltar a mirar. Treine quem olha para fora em cada intervalo. Se todos virarem para evitar a mesma flash, ninguém protege a primeira queda.',25.109375,'Ver a última flash TR']],
 ['Por que a segunda Glock decide?','TR',
 ['Duas miras para o mesmo CT','kyousuke mata ZywOo aos 27,80 s. flameZ já está deslocado para o lado e mata kyousuke aos 28,33 s. Aos 29,19 s elimina também TeSeS.','A troca leva 0,53 s. apEX também acerta TeSeS aos 28,70 s, antes do segundo abate de flameZ. Se flameZ ainda estivesse procurando uma saída no alto, kyousuke poderia voltar à cobertura e impor outro duelo limpo.',27.796875,'Conferir a posição de flameZ'],
 ['A bomba chega pela outra linha','apEX passa pelo lado da Van, elimina NiKo pela fumaça aos 30,30 s e volta para plantar aos 36,41 s. ropz ocupa a parte baixa do bomb e mezii permanece nos apartamentos.','O ganho é ter uma mira na volta do Mercado e outra para o flanco. O custo é que, se apEX cair avançado, alguém terá de sair da cobertura para buscar a bomba.',30.296875,'Localizar a C4 antes do plant']],
 ['Como a defesa pode quebrar a fila?','CT',
 ['Punir a preparação','TeSeS lança HE e depois smoke. A HE alcança a ponta, mas a smoke só abre aos 25,25 s, já dentro do B. O corredor continua entregando jogadores.','O defensor pode guardar o segundo bloqueio para a boca do Tapete depois da primeira queda. Assim isola a primeira Glock sem precisar disputar o corredor contra cinco. O parceiro mira onde ela aterrissa.',25.25,'Ver onde a smoke CT abriu'],
 ['Evitar a rotação em fila','A flash de kyxsan estoura no Mercado aos 27,88 s. Nessa altura kyousuke já caiu. NiKo chega pelo fundo com os outros CTs ainda a caminho.','Se o bomb perdeu a dupla, a próxima decisão é esperar uma segunda mira ou contestar o plant. Uma flash de retorno precisa coincidir com quem realmente pode sair. Atrás da smoke, anuncie quem vai primeiro e quem confere a Van.',28,'Medir a distância dos reforços',true]]
 ],
 stop:[27.796875,'Você é flameZ. ZywOo caiu e o Mercado está fumado. Procura outra ameaça ou abre no defensor que acabou de atirar?','Confira a distância para kyousuke. flameZ pode abrir de lado imediatamente. A troca vem em 0,53 s. Depois dela, a ameaça seguinte está no próprio bomb, onde TeSeS ainda joga perto de outra smoke.'],
 players:{
 mezii:['Suporte do Tapete','Lança smoke e duas flashes. Permanece no alto quando apEX se prepara para plantar.','Da retaguarda, proteja o flanco e avise se ainda consegue cobrir a queda. A distância dificulta recuperar a bomba no fundo.',23.34375],
 ZywOo:['Primeira linha','Toma 4 de HE, desce com flameZ e cai para kyousuke.','Ao cair, abra espaço lateral para a segunda Glock. A posição do primeiro CT vale mais para a troca do que um pedido genérico de ajuda.',27.796875],
 apEX:['Van e C4','Leva a bomba, queima a Van, mata NiKo e planta.','Antes de ir ao fundo, confirme quem protege a C4 se você perder o duelo. Depois da baixa, volte para o plant sem perseguir outro CT.',36.40625],
 flameZ:['Troca no bomb','Lança flash antes de descer e elimina kyousuke e TeSeS em 0,86 s.','Chegue ao chão com espaço para abrir de lado. Depois da troca, verifique o defensor próximo antes de virar para a rotação.',28.328125],
 ropz:['Última flash e cobertura','Joga a última flash TR e se instala no lado do Mercado dentro do B.','Acompanhe o portador de uma posição que também permita ouvir a retomada. Se os dois avançarem, ninguém cobre o plant.',34],
 kyousuke:['Reforço do bomb','Vem da região da janela, mata ZywOo e cai para flameZ.','Depois da primeira baixa, sair da linha do segundo pode comprar o tempo que falta para a rotação.',27.796875],
 NiKo:['Rotação pelo fundo','Sai da região do Meio, chega pelo Mercado e morre para apEX.','Peça uma mira na Van antes de cruzar. A dupla que caiu no bomb já não pode chamar o avanço da C4.',30.296875],
 kyxsan:['Flash de retorno','Vem da base CT e lança a flash que estoura no Mercado.','Confirme a posição do parceiro antes do lançamento. A flash é mais útil se alguém já estiver pronto para atravessar.',27.875],
 TeSeS:['Defesa próxima','Joga HE no Tapete, recua, solta smoke no B e cai para flameZ.','Escolha entre separar a fila e criar cobertura pessoal. Se fechar a própria mira, avise qual saída o companheiro precisa vigiar.',25.25],
 m0NESY:['Volta da Liga','Deixa a região da Liga e acompanha a rotação para o Mercado.','Evite ocupar a mesma linha do primeiro CT. Prepare uma segunda abertura para punir quem avançar atrás dele.',30]
 },
 purposes:{
 1167:'Limita a visão do Mercado durante a queda. O tempo de voo permite lançar de trás e se aproximar antes de ela abrir.',
 1321:'Primeiro estouro na região da saída. Pode forçar a defesa a desviar a mira enquanto a ponta procura a posição de salto.',
 1355:'Busca dano onde a fila fica estreita antes de saltar. Só ZywOo perde vida, 4 HP. Não há motivo para presumir que o grupo inteiro ficou fraco.',
 1393:'Queima a região da Van para dificultar uma defesa colada à saída. TeSeS já recua e o fogo não dá dano. O canto seguinte ainda precisa ser limpo.',
 1420:'Renova a pressão perto da saída depois que Mercado e Van já receberam utilitários. Permite aproximar a segunda dupla.',
 1446:'Estoura junto à saída pouco depois da segunda de mezii. Pode proteger a passagem da altura para o chão, mas exige que os primeiros saibam quando virar.',
 1479:'Cria cobertura dentro do bomb para TeSeS mudar de posição. Também pode esconder a aproximação de flameZ para o duelo curto.',
 1503:'Estoura mais fundo no B. Pode desviar a mira de quem acompanha a aterrissagem em vez de olhar para o Tapete.',
 1680:'Apoia a volta pelo Mercado. Chega após a queda de kyousuke e antes da troca de flameZ. A defesa precisa atualizar quem ainda consegue aproveitar o efeito.'
 }
 }
};
