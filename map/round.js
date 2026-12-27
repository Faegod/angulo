import data from './traces.js';
import {createReplay} from './replay.js';
export {seconds,gun,flight} from './replay.js';

export const title='Dominio meio Furia';
const roles=[
  ['Caverna A','Alinha a smoke do Janelão'],
  ['Tapete B','Sai de faca em direção ao TV'],
  ['Ponta do Meio','Puxa o caminho do Meio'],
  ['Segundo do Meio','Segue a entrada do 3'],
  ['Apoio do Meio','Prepara a smoke do Topo Meio'],
  ['Defesa do A','Segue da base CT para o A'],
  ['Janela e Liga','Corre para o Janelão'],
  ['Janelão','Segue para a região da janela'],
  ['Passagem','Segue ao B pelo Mercado'],
  ['Defesa do B','Segue para o Mercado']
];

export const phases=[
  [0,'Saída da base','FalleN lança a smoke do Janelão. Molodoy solta a do Topo Meio e se desloca para a segunda smoke.'],
  [3.984375,'Segunda smoke do apoio','Molodoy lança a smoke da Liga. YEKINDAR e yuurih seguem pelo Meio. KSCERATO passa pelo TV.'],
  [6.5,'Topo Meio fechado','YEKINDAR equipa a Galil e yuurih se aproxima. A smoke do Janelão abre aos 7,86 s. A dupla ainda não cruza.'],
  [9.609375,'Espera na cobertura','A smoke da Liga abre. A dupla anda pouco junto à parede, enquanto molodoy ainda está no corredor.'],
  [13.25,'Abertura da FURIA','YEKINDAR ganha o ângulo e yuurih acompanha. A FURIA entra sem lançar molotov ou flash no Meio.'],
  [15.53125,'Pressão no A','O trio chega à Passagem. FalleN lança smoke e molotov no A enquanto KSCERATO retoma o ângulo do Tapete.'],
  [19.109375,'Duas flashes no A','FalleN avança com duas flashes no A. O trio já está na Passagem. Aos 22 s, a segunda flash e a smoke do A ainda estão no ar.'],
];
const jobs=[
  [[.25,'Lança a smoke do Janelão'],[2,'Segue em direção ao A'],[8.75,'Alinha a smoke recuado'],[15.53125,'Smoke no A'],[16.96875,'Molotov no A'],[19.109375,'Primeira flash no A'],[20.515625,'Segunda flash e avanço']],
  [[3.5,'Passa pelo TV'],[7.5,'Segue para a Cozinha'],[12.25,'Recua antes do Tapete'],[14.25,'Vira a mira para trás'],[18,'Retoma o ângulo do Tapete'],[20.3125,'Equipa a molotov no Tapete']],
  [[5,'Entra no corredor do Meio'],[6.625,'Equipa a Galil'],[7.5,'Espera junto à parede'],[13.25,'Abre o primeiro ângulo'],[15.9375,'Avança pela Passagem'],[21.25,'Vira a mira em direção ao B']],
  [[6,'Acompanha a ponta'],[8.4375,'Equipa a AK-47'],[14,'Abre atrás do 3'],[16.9375,'Segue o 3 pela Passagem']],
  [[.359375,'Lança a smoke do Topo Meio'],[2.75,'Alinha a smoke da Liga'],[3.984375,'Lança a segunda smoke'],[4.5,'Corre para alcançar a dupla'],[10,'Espera atrás da dupla'],[14.8125,'Chega ao Topo Meio'],[18.4375,'Entra na Passagem']],
  [[4.5625,'Molotov na Caverna'],[6.015625,'Flash sobre o Meio'],[9.59375,'HE na Caverna'],[10.84375,'Smoke no Palácio'],[12.8125,'Sobe de AK-47'],[15.5,'Segura a saída do Palácio']],
  [[6.1875,'Chega à janela'],[6.8125,'Desce para o Meio'],[9.96875,'Lança smoke no Meio'],[10.375,'Sobe pela Liga'],[12.6875,'Ocupa a Escada do A']],
  [[4.875,'Equipa a HE'],[7.0625,'HE junto à janela'],[8.8125,'Dispara de M4A1-S'],[12,'Deixa a janela'],[14.9375,'Recua para a região CT']],
  [[7.75,'Atravessa o B'],[11.75,'Chega à Passagem'],[14.96875,'Incendiária na Passagem'],[16,'Mantém a mira para o Meio'],[21.6875,'Lança HE na direção da Liga']],
  [[5.6875,'Passa pelo Mercado'],[8.0625,'Cruza o B'],[11.15625,'Incendiária no Tapete'],[12.3125,'Joga junto à Van'],[16.78125,'Smoke no Tapete'],[18.1875,'HE no Tapete'],[21.25,'Equipa a AK-47 perto do Tapete']]
];

export const furia={
  ...createReplay(data,'TR',roles,jobs),title,phases,round:16,
  camera:{start:4.25,end:8.25,x:345,y:244,z:1.87},
  teams:{TR:'FURIA',CT:'NAVI'},
  source:'https://www.hltv.org/matches/2393228/natus-vincere-vs-furia-iem-rio-2026'
};
export const {duration,roster,damage,shots,health,throws,activeThrows,sample,look}=furia;
