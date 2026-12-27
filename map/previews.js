import {createReplay} from './replay.js';
import fut from './fut-traces.js';
import ding from './ding-traces.js';

import tapete from './tapete-traces.js';
import caverna from './caverna-traces.js';

function preview(id,data,round,CT,TR,event,source,title='Batida forte meio CT',lanes=['Janela','Liga','Passagem','A','B']){
  const attack={
    fut:['Topo Meio','Rato','Primeiro contato','Topo Meio','Apoio e C4'],
    ding:['Smoke do Topo','AWP','Rato','Troca no Rato','Palácio'],
    tapete:['Tapete','Tapete','Rato','C4','Caverna'],
    caverna:['Caverna','Caverna','Apoio A','B','B']
  };
  const roles=[...attack[id],...lanes].map(lane=>[lane,'']);
  return {...createReplay(data,'CT',roles,roles.map(()=>[])),
    id,round,teams:{CT,TR},event,source,camera:{
      fut:{start:5.7,end:9.8,x:334,y:247,z:1.97},
      ding:{start:5,end:9,x:335,y:253,z:1.95},
      caverna:{start:4.6,end:8,x:385,y:400,z:1.86},
      tapete:{start:8,end:12,x:222,y:138,z:1.75}
    }[id],phases:[],
    title};
}

export const previews={
  fut:preview('fut',fut,15,'FUT','PARIVISION','PGL Bucharest 2026',
    'https://www.hltv.org/stats/matches/mapstatsid/226013/parivision-vs-fut'),
  ding:preview('ding',ding,21,'Ding Cuts','Time Waves','DFRAG Open Series 4',
    'https://www.hltv.org/matches/2393258/time-waves-vs-ding-cuts-dfrag-open-series-4'), 
  tapete:preview('tapete',tapete,16,'ex-RUBY','STATE','CCT Europe 20',
    'https://www.hltv.org/matches/2392396/ex-ruby-vs-state-cct-season-3-europe-series-20',
    'Domínio Tapete',['Tapete','Apoio B','Passagem','Janela','A']),
  caverna:preview('caverna',caverna,11,'UNiTY','ENCE Academy','ECL S51 · Europe Cup 3',
    'https://www.hltv.org/matches/2392785/unity-vs-ence-academy-esl-challenger-league-season-51-europe-cup-3',
    'Domínio Caverna',['Caverna','Apoio A','Rato','Rato','B'])
};
