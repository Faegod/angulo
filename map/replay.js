export const seconds=t=>t.toFixed(2).replace('.',',')+' s';
export const gun=w=>({elite:'Dual Berettas',hkp2000:'P2000',p250:'P250',mp9:'MP9',glock:'Glock-18',awp:'AWP',m4a1_silencer:'M4A1-S',m4a1:'M4A4',ak47:'AK-47',galilar:'Galil AR',tec9:'Tec-9',deagle:'Desert Eagle',usp_silencer:'USP-S'}[w]||w);
function interpolate(x,y,t){return x+(y-x)*t}
export function flight(g,time){
  const i=g.path.findIndex(p=>p[0]>=time);
  if(i<0)return g.path.at(-1).slice(1);
  if(i===0||g.path[i][0]===time)return g.path[i].slice(1);
  const a=g.path[i-1],b=g.path[i],u=(time-a[0])/(b[0]-a[0]);
  return [1,2,3].map(j=>interpolate(a[j],b[j],u));
}

export function createReplay(data,side,roles,jobs){
  const duration=data.seconds;
  const {damage,shots}=data;
  function health(name,t){
    return damage.findLast(h=>h.victim===name&&h.time<=t)?.hp??100;
  }
  // Fração do tempo restante, não uma medida da intensidade na tela do jogador.
  function flashRemaining(name,t){
    const hit=data.blinds.findLast(e=>e.player===name&&e.start<=t);
    if(!hit||t>=hit.end||!health(name,t))return 0;
    return (hit.end-t)/(hit.end-hit.start);
  }
  const roster=data.teams.flat().map((name,i)=>({
    name, role:roles[i][0], job:roles[i][1], team:i<5?'TR':'CT',color:i<5?'#ffbe63':'#70d6ff'
  }));
  const throws=data.grenades.map(g=>({
    ...g,team:roster.find(p=>p.name===g.owner).team,launch:g.path[0][0],land:g.path.at(-1)[0],
    label:{smokegrenade:'Smoke',hegrenade:'HE',incgrenade:'Incendiária',molotov:'Molotov',flashbang:'Flash'}[g.weapon]
  }));
  function activeThrows(time,showOpponent=true){
    return throws.filter(g=>(showOpponent||g.team===side)&&time>=g.launch&&
      time<(g.expire??(g.kind==='flash'||g.kind==='he'?g.land+.68:Infinity)));
  }

  function pose(i,time){
    const track=data.paths[i];
    const end=track.length-1;
    const pos=Math.max(0,Math.min(end,time*data.hz));
    const k=Math.floor(pos),a=track[k],b=track[k+1]||a;
    const t=end===k?0:(pos-k)/Math.min(1,end-k);
    const yaw=a[3]+((b[3]-a[3]+540)%360-180)*t;
    return [interpolate(a[0],b[0],t),interpolate(a[1],b[1],t),interpolate(a[2],b[2],t),yaw];
  }
  function sample(i,time){
    return pose(i,time).slice(0,3);
  }

  function look(i,time){
    const [x,y,,yaw]=pose(i,time),angle=yaw*Math.PI/180;
    const job=health(roster[i].name,time)===0?'Eliminado':jobs[i].findLast(([at])=>time>=at)?.[1]||roster[i].job;
    return {direction:[x+45*Math.cos(angle),y-45*Math.sin(angle)],job};
  }
  const bomb=t=>data.bomb?data.bomb.findLast(([at])=>t>=at)?.[1]:'YEKINDAR';
  return {duration,roster,damage,shots,health,flashRemaining,throws,activeThrows,sample,look,bomb,side,
    opponent:side==='CT'?'TR':'CT',kills:data.kills||[]};
}
