import a from './exec-a-traces.js';
import b from './exec-b-traces.js';
import splitA from './exec-split-a-traces.js';
import splitB from './exec-split-b-traces.js';
import {splitA as lessonA,splitB as lessonB} from './split-lessons.js';
import {createReplay} from './replay.js';

import {lessons,players,purposes} from './exec-lessons.js';

function execution(data,round,teams,source,camera,utility,entry){
  const site=data.plant.site;
  const replay=createReplay(data,'TR',players[site].map(([role])=>[role,'']),data.paths.map(()=>[]));
  return {...replay,round,teams,source,event:'IEM Rio 2026',lesson:lessons[site],
    notes:players[site].map(([, ...note])=>note),purposes:purposes[site],camera,utility,entry,plant:data.plant,
    slug:site.toLowerCase(),id:'exec-'+site.toLowerCase(),title:'Exec '+site,phases:[],
    bomb:t=>t>=data.plant.time?null:replay.bomb(t)};
}

export const execs=[
  execution(a,11,{TR:'Falcons',CT:'Vitality'},
    'https://www.hltv.org/stats/matches/mapstatsid/226614/vitality-vs-falcons',
    {start:12,end:18,x:364,y:410,z:1.56,finish:{start:25,end:36,x:321,y:420,z:1.78}},11,23),
  execution(b,18,{TR:'FURIA',CT:'MOUZ'},
    'https://www.hltv.org/stats/matches/mapstatsid/226622/furia-vs-mouz',
    {start:14,end:20,x:222,y:164,z:1.56,finish:{start:23,end:30,x:173,y:174,z:1.96}},22,26)
];

function split(data,round,teams,event,source,camera,utility,entry){
  const site=data.plant.site,slug='split-'+site.toLowerCase();
  const {players,purposes,...lesson}=site==='A'?lessonA:lessonB;
  const replay=createReplay(data,'TR',players.map(([role])=>[role,'']),data.paths.map(()=>[]));
  return {...replay,slug,id:slug,title:'Split '+site,lesson,purposes,notes:players.map(([, ...note])=>note),round,teams,event,source,
    camera,utility,entry,plant:data.plant,phases:[],bomb:t=>t>=data.plant.time?null:replay.bomb(t)};
}

export const executions=[...execs,
  split(splitA,17,{TR:'UNiTY',CT:'ENCE Academy'},'ESL Challenger League S51 Europe Cup 3',
    'https://www.hltv.org/matches/2392785/unity-vs-ence-academy-esl-challenger-league-season-51-europe-cup-3',
    {start:6,end:11,x:335,y:313,z:1.46,finish:{start:14,end:23,x:322,y:395,z:1.83}},13,18),
  split(splitB,13,{TR:'The MongolZ',CT:'FUT'},'PGL Bucharest 2026',
    'https://www.hltv.org/matches/2393044/fut-vs-the-mongolz-pgl-bucharest-2026',
    {start:6,end:11,x:264,y:202,z:1.52,finish:{start:15,end:24,x:175,y:167,z:1.86}},18,23)
];
