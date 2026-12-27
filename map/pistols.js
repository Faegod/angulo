import {attacks} from './pistol-attacks.js';
import {splits} from './pistol-splits.js';
import {defenses} from './pistol-defenses.js';
import {createReplay} from './replay.js';
import a from './pistol-tr-a-traces.js';
import b from './pistol-tr-b-traces.js';
import splitA from './pistol-tr-split-a-traces.js';
import splitB from './pistol-tr-split-b-traces.js';
import ctA from './pistol-ct-a-traces.js';
import ctB from './pistol-ct-b-traces.js';
import mid from './pistol-ct-meio-traces.js';

function pistol(data,side,slug,title,round,TR,CT,event,match,first,last,steps){
  const {players,purposes,...lesson}=side==='CT'?defenses[slug]:attacks[slug]??splits[slug];
  const lineup=data.teams.flat().map(name=>players[name]);
  const replay=createReplay(data,side,lineup.map(([role])=>[role,'']),data.paths.map(()=>[]));
  const notes=lineup.map(([,observed,why,time],i)=>[observed,why,time,'Ver '+replay.roster[i].name+' no mapa']);
  const frame=([start,end,x,y,z])=>({start,end,x,y,z});
  return {...replay,lesson,notes,purposes,slug,id:'pistol-'+side.toLowerCase()+'-'+slug,pistol:true,title,round,
    teams:{TR,CT},event,source:'https://www.hltv.org/'+match,steps,phases:[],
    camera:{...frame(first),finish:frame(last)},plant:data.plant,result:data.result,
    bomb:t=>data.plant&&t>=data.plant.time?null:replay.bomb(t)};
}

export const pistols={
 TR:[
  pistol(a,'TR','a','Pistol A',1,'NAVI','FURIA','IEM Rio 2026','matches/2393228/natus-vincere-vs-furia-iem-rio-2026',
    [8,14,365,403,1.53],[17,24,322,416,1.84],[[13,'Granadas'],[17,'Caverna'],[25,'Plant']]),
  pistol(b,'TR','b','Pistol B',13,'Vitality','Falcons','IEM Rio 2026','stats/matches/mapstatsid/226614/vitality-vs-falcons',
    [12,19,212,155,1.6],[22,28,149,165,1.87],[[18,'Granadas'],[24,'Tapete'],[32,'Plant']]),
  pistol(splitA,'TR','split-a','Split A',1,'Ding Cuts','Time Waves','DFRAG Open Series 4','matches/2393258/time-waves-vs-ding-cuts-dfrag-open-series-4',
    [18,25,327,298,1.31],[37,46,323,393,1.68],[[23,'Meio'],[41,'Liga'],[48,'Entrada'],[60,'Plant']]),
  pistol(splitB,'TR','split-b','Split B',1,'ENCE Academy','UNiTY','ESL Challenger League S51 Europe Cup 3','matches/2392785/unity-vs-ence-academy-esl-challenger-league-season-51-europe-cup-3',
    [19,26,314,322,1.14],[51,64,185,175,1.61],[[22,'Rato'],[48,'Jungle'],[62,'Passagem'],[72,'Plant']])
 ],
 CT:[
  pistol(ctA,'CT','a','Pistol A',13,'CSDIILIT','ENCE','Elisa Open Finland Season 12','matches/2393223/ence-vs-csdiilit-elisa-open-finland-season-12',
    [4,9,359,415,1.55],[9,12,351,416,1.94],[[8,'Posições'],[11,'Flash'],[12.5,'Palácio'],[16,'Caverna']]),
  pistol(ctB,'CT','b','Pistol B',1,'regain','Zomblers','CCT Season 3 North America Series 4','matches/2393129/zomblers-vs-regain-cct-season-3-north-america-series-4',
    [6,11,174,152,1.55],[11,16,146,158,1.95],[[11,'Posições'],[13,'Flashes'],[16,'Tapete'],[19,'Bomb B']]),
  pistol(mid,'CT','meio','Pistol Meio',13,'Astralis','EYEBALLERS','PGL Bucharest 2026','matches/2393040/astralis-vs-eyeballers-pgl-bucharest-2026',
    [6,12,277,187,1.8],[19,29,302,246,1.53],[[10,'Rato'],[15,'Contato'],[29,'Meio']])
 ]
};
