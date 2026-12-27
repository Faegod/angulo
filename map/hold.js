import {flight,seconds,gun} from './replay.js';
import {drawBlindBadge,drawGrenadeEffect} from './grenade-effects.js';

function drawRound(ctx,project,time,width,height,focus,showOpponent,replay){
  const {roster,sample,look,activeThrows,duration,damage,shots,health,kills,side,bomb}=replay;
  const size=Math.min(1.15,Math.max(.77,width/690));
  const radius=10*size;
  const at=(i,t)=>{const [x,y,z]=sample(i,t);return project(x,y,z+5)};
  const line=(points,color,stroke)=>{
    ctx.beginPath();
    for(const pt of points)ctx.lineTo(...pt);
    ctx.strokeStyle=color;ctx.lineWidth=stroke;ctx.stroke();
  };
  function dot(x,y,r,fill){
    ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fillStyle=fill;ctx.fill();
  }
  function cloud(x,y,r,rgb,opacity){
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,'rgba('+rgb+','+opacity+')');
    g.addColorStop(1,'rgba('+rgb+',0)');
    dot(x,y,r,g);
  }
  const labels=[], effects=[], badges=[];
  const badgeRadius=Math.max(9,11*size);
  function callout(text,u,v,fill,offset){
    ctx.font='bold '+Math.round(12*size)+'px Segoe UI, sans-serif';
    const w=ctx.measureText(text).width+15;
    if(u<0||u>width||v<0||v>height)return;
    const blocked=(a,b)=>a<w/2+2||a>width-w/2-2||b<12||b>height-12
      ||(b<63&&(a-w/2<220||a+w/2>width-62))
      ||(width<=520&&b>height-62)
      ||labels.some(l=>Math.abs(a-l.x)<(w+l.w)/2+3&&Math.abs(b-l.y)<22)
      ||effects.some(([ex,ey])=>Math.abs(a-ex)<w/2+10&&Math.abs(b-ey)<20)
      ||badges.some(p=>Math.abs(a-p.x)<w/2+badgeRadius+3&&Math.abs(b-p.y)<badgeRadius+13)
      ||players.some(p=>Math.abs(a-p.x)<w/2+radius+4&&Math.abs(b-p.y)<radius+13);
    const side=u<width/2?-1:1,dx=side*(w/2+17);
    for(const [x,y] of [[u,v+offset],[u,v-offset],[u+dx,v],[u-dx,v],
        [u+dx,v+offset],[u-dx,v+offset],[u+dx,v-offset],[u-dx,v-offset],
        [u+2*dx,v],[u-2*dx,v],[u,v+offset*2],[u,v-offset*2]]){
      if(!blocked(x,y)){labels.push({x,y,w,text,fill,u,v});return}
    }
  }
  ctx.clearRect(0,0,width,height);
  ctx.lineCap='round';ctx.lineJoin='round';ctx.textAlign='center';ctx.textBaseline='middle';
  const players=roster.map((p,i)=>{
    const [x,y]=at(i,time);
    const [a,b]=look(i,time).direction;
    const [u,v]=project(a,b,sample(i,time)[2]+5);
    return {...p,i,x,y,dead:!health(p.name,time),angle:Math.atan2(v-y,u-x)};
  }).filter(p=>showOpponent||p.team===side);
  // Reserve espaço antes das legendas, sem encobrir números ou a C4.
  for(const p of players){
    if(p.dead||p.x<0||p.y<0||p.x>width||p.y>height)continue;
    const remaining=replay.flashRemaining(p.name,time);
    if(!remaining)continue;
    const distance=radius+badgeRadius+2;
    let best=null,clearance=-Infinity;
    for(const angle of [-2,-3,-1,2,3,1,4,0]){
      const x=p.x+distance*Math.cos(angle*Math.PI/4),y=p.y+distance*Math.sin(angle*Math.PI/4);
      if(x<badgeRadius||x>width-badgeRadius||y<badgeRadius||y>height-badgeRadius)continue;
      if(angle===-1&&p.name===bomb(time))continue;
      let space=Infinity;
      for(const q of players)if(q!==p)space=Math.min(space,Math.hypot(q.x-x,q.y-y)-distance);
      for(const q of badges)space=Math.min(space,Math.hypot(q.x-x,q.y-y)-2*badgeRadius-2);
      if(space>clearance){best={x,y,remaining};clearance=space}
      if(space>=0)break;
    }
    if(best)badges.push(best);
  }
  for(const p of players){
    const {i}=p;
    if(p.dead){
      dot(p.x,p.y,radius*.83,'#101a26ee');
      const d=radius*.43;
      for(const v of [-d,d])line([[p.x-d,p.y-v],[p.x+d,p.y+v]],p.color,2.3);
      continue;
    }
    const trail=[];
    for(let t=Math.max(0,time-(focus===i?duration:1.65));t<time;t+=.09)trail.push(at(i,t));
    trail.push([p.x,p.y]);
    line(trail,'#0a1422b5',4*size);
    line(trail,p.color,2*size);
  }
  // Projete também as alturas das trajetórias para manter a leitura ao girar a câmera.
  const active=activeThrows(time,showOpponent);
  for(const g of active)effects.push(project(...flight(g,time)));
  for(const [index,g] of active.entries()){
    const age=time-g.land;
    const ct=g.team==='CT',color=ct?'#70d6ff':'#ffbe63';
    const tag=g.team+' · '+(g.weapon==='incgrenade'?'Inc.':g.label);
    const [x,y]=effects[index];
    if(age<0){
      const points=[];
      for(const [tick,u,v,z] of g.path){
        if(tick>time)break;
        points.push(project(u,v,z));
      }
      points.push([x,y]);
      line(points,'#0d152795',3.5);
      ctx.setLineDash(ct?[7,3]:[2,4]);line(points,color,2.25);ctx.setLineDash([]);
      dot(x,y,6,'#0c1424');dot(x,y,4,color);
      callout(tag,x,y,color,g.name==='Liga'?23:-23);
      continue;
    }
    const r=drawGrenadeEffect(ctx,project,g,time,x,y);
    if(g.kind==='smoke'){
      const below=g.name==='Liga'||g.name==='Topo Meio';
      callout(g.team+' · '+g.name,x,y,color,(below?1:-1)*Math.max(24,r+14));
    }else{
      callout(tag,x,y,color,g.kind==='fire'?r+12:-r-14);
    }
    if(ct){
      ctx.beginPath();ctx.arc(x,y,r*.98,0,Math.PI*2);
      ctx.strokeStyle='#68ceff';ctx.lineWidth=1.7;ctx.setLineDash([4,2]);ctx.stroke();ctx.setLineDash([]);
    }
  }
  // O traço liga os dois marcadores do duelo, sem inferir trajetória de bala.
  if(showOpponent)for(const k of kills){
    const dt=time-k.time;
    if(dt<0||dt>.55)continue;
    const src=players.find(p=>p.name===k.owner),dst=players.find(p=>p.name===k.victim);
    ctx.save();ctx.globalAlpha=1-dt/.55;
    const pair=[at(src.i,k.time),at(dst.i,k.time)];
    line(pair,'#101a26',4*size);line(pair,src.color,2*size);
    ctx.beginPath();ctx.arc(dst.x,dst.y,radius*(1.1+dt*3),0,Math.PI*2);
    ctx.strokeStyle=src.color;ctx.stroke();ctx.restore();
  }
  for(const shot of shots){
    const dt=time-shot.time;
    if(dt<0||dt>.105)continue;
    const i=players.findIndex(p=>p.name===shot.owner);
    if(i<0)continue;
    const p=players[i],a=p.angle;
    const x=p.x+Math.cos(a)*radius*1.85,y=p.y+Math.sin(a)*radius*1.85;
    cloud(x,y,10,'255,185,77',.9);
    dot(x,y,3,'#fff5c9');
  }
  for(const p of players){
    const hit=showOpponent&&damage.findLast(h=>h.victim===p.name&&time>=h.time&&time<h.time+1.4);
    if(hit&&!p.dead)callout(hit.hp+' HP',p.x,p.y,'#ff9b87',-32);
  }
  for(const {x,y,u,v,fill} of labels){
    line([[u,v],[x,y]],'#10161a95',2.5);
    line([[u,v],[x,y]],fill,1);
  }
  for(const {x,y,w,text,fill} of labels){
    ctx.fillStyle='#0b121bec';
    ctx.beginPath();ctx.roundRect(x-w/2,y-10,w,20,5);ctx.fill();
    ctx.fillStyle=fill;ctx.fillText(text,x,y);
  }
  for(const p of players){
    if(p.dead)continue;
    const {x,y,color,angle,i}=p;
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);
    const arc=ctx.createLinearGradient(0,0,42*size,0);
    arc.addColorStop(0,color+'cc');arc.addColorStop(1,color+'00');
    ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,44*size,-.42,.42);ctx.closePath();ctx.fillStyle=arc;ctx.fill();
    ctx.restore();
    if(focus===i){dot(x,y,radius+7,'#fff9');dot(x,y,radius+5,color)}
  }
  // Ordem estável, sem separar por distância. O destaque só muda a ordem de desenho.
  const order=players.filter(p=>!p.dead).sort((a,b)=>(a.i===focus)-(b.i===focus));
  for(const p of order){
    const {x,y,i}=p;
    ctx.save();ctx.translate(x,y);ctx.rotate(p.angle);
    ctx.beginPath();ctx.moveTo(radius,-5);ctx.lineTo(radius+8,0);ctx.lineTo(radius,5);ctx.closePath();
    ctx.lineWidth=2;ctx.strokeStyle='#101a26';ctx.stroke();ctx.fillStyle=p.color;ctx.fill();ctx.restore();
    if(p.team==='CT'){
      ctx.beginPath();ctx.roundRect(x-radius,y-radius,radius*2,radius*2,4);
      ctx.lineWidth=3.5;ctx.strokeStyle='#101a26';ctx.stroke();ctx.fillStyle=p.color;ctx.fill();
    }else{
      dot(x,y,radius+2,'#101a26');dot(x,y,radius,p.color);
    }
    ctx.fillStyle='#10171a';ctx.font='bold '+Math.round(13*size)+'px Arial';ctx.fillText(i+1,x,y+.5);
    if(p.name===bomb(time)){
      ctx.fillStyle='#ff6852';ctx.fillRect(x+radius-5,y-radius-4,8,9);
      ctx.strokeStyle='#261215';ctx.lineWidth=1;ctx.strokeRect(x+radius-5,y-radius-4,8,9);
    }
  }
  for(const b of badges)drawBlindBadge(ctx,b.x,b.y,badgeRadius,b.remaining);
}

export function mountHold(el,map,playbook){
  const {duration,roster,look,throws,phases,title,damage,shots,health,side,opponent,bomb,kills}=playbook;
  const root=el.closest('.tactic'), $=q=>root.querySelector(q);
  const layer=document.createElement('canvas');
  layer.className='roundLayer';layer.setAttribute('aria-hidden','true');el.append(layer);
  const ctx=layer.getContext('2d');
  const countdown=$('.countdown'),seek=$('.transport input'),toggle=$('[data-toggle]'),hold=$('[data-hold]');
  const play=toggle.innerHTML, pause='<svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><path d="M3 2h4v14H3zM11 2h4v14h-4z"/></svg>';
  const jobs=[...root.querySelectorAll('[data-job]')];
  const events=new AbortController(),on=(el,event,fn)=>el.addEventListener(event,fn,{signal:events.signal});
  let time=0,started=false,playing=false,rate=1,last=0,frame=0,phase=null,focus=-1,pinned=-1,showOpponent=true;
  const clock=$('.matchClock b'),opponentSwitch=$('[data-ct]');
  function draw(){
    const w=el.clientWidth,h=el.clientHeight,dpr=Math.min(devicePixelRatio,2);
    if(layer.width!==Math.round(w*dpr)||layer.height!==Math.round(h*dpr)){
      layer.width=Math.round(w*dpr);layer.height=Math.round(h*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
    }
    drawRound(ctx,map.project,Math.max(0,time),w,h,view?.player??focus,showOpponent,playbook);
  }
  const camera=$('[data-camera]');
  const trackers=[...root.querySelectorAll('[data-follow]')];
  let view=playbook.camera;
  function setView(next){
    view=next;
    camera?.setAttribute('aria-pressed',String(view===playbook.camera));
    trackers.forEach((btn,i)=>{
      const active=view?.player===i;
      btn.setAttribute('aria-pressed',String(active));
      btn.title=(active?'Parar de seguir ':'Seguir ')+roster[i].name;
    });
    if(!view)map.frameRound(null);
  }
  function overview(){
    setView(null);
    map.reset();
  }
  on(el,'manualview',()=>setView(null));
  if(camera)on(camera,'click',()=>{
    if(view===playbook.camera)overview();
    else setView(playbook.camera);
    update();
  });
  trackers.forEach((btn,i)=>on(btn,'click',()=>{
    if(view?.player===i)overview();
    else setView({player:i,track:t=>playbook.sample(i,t)});
    update();
    $('.visual').scrollIntoView({block:'nearest'});
  }));
  const ticker=$('.latest');
  const hpNodes=[...root.querySelectorAll('[data-hp]')];
  const blindNodes=[...root.querySelectorAll('[data-blind]')];
  const feed=[...root.querySelectorAll('.killFeed button')];
  const counts=[...root.querySelectorAll('[data-alive]')];
  const c4=$('[data-bomb]');
  function combat(t){
    const carrier=bomb(t);
    const defused=playbook.result?.reason==='bomb_defused'&&t>=playbook.result.time;
    const bombText=defused?'C4 desarmada':playbook.plant&&t>=playbook.plant.time?'C4 plantada · '+playbook.plant.site:carrier?'C4 · '+carrier:'C4 no chão';
    if(c4.textContent!==bombText)c4.textContent=bombText;
    for(const node of counts){
      const count=String(roster.filter(p=>p.team===node.parentElement.dataset.team&&health(p.name,t)>0).length);
      if(node.textContent!==count)node.textContent=count;
    }
    for(const [i,btn] of feed.entries()){
      const dt=t-kills[i].time;
      const hide=!showOpponent||dt<0||dt>3.4;
      if(btn.hidden!==hide)btn.hidden=hide;
    }
    for(const [i,p] of roster.entries()){
      const blind=playbook.flashRemaining(p.name,t)>0;
      if(blindNodes[i].hidden===blind)blindNodes[i].hidden=!blind;
      const label=health(p.name,t)+' HP';
      if(hpNodes[i].textContent!==label){
        hpNodes[i].textContent=label;
        hpNodes[i].parentElement.classList.toggle('dead',label==='0 HP');
        trackers[i].disabled=label==='0 HP';
        if(trackers[i].disabled&&view?.player===i)overview();
      }
    }
    const kill=showOpponent&&kills.findLast(k=>t>=k.time&&t<k.time+1.25);
    const hit=showOpponent&&damage.findLast(h=>t>=h.time&&t<h.time+1.25);
    const g=throws.findLast(g=>g.launch<=t&&(showOpponent||g.team===side));
    const fire=shots.findLast(s=>s.time<=t&&(showOpponent||roster.find(p=>p.name===s.owner).team===side));
    let event,caption='Utilitários',detail='Aguardando o próximo lançamento';
    if(kill&&kill.time>=hit?.time){
      event=kill;caption='Eliminação';
      detail=kill.owner+' → '+kill.victim+' · '+gun(kill.weapon);
    }else if(hit&&hit.time>=(g?.launch??0)){
      const lost=health(hit.victim,hit.time-1/64)-hit.hp;
      event=hit;caption='Dano';
      detail=hit.owner+' → '+hit.victim+' · −'+lost+' HP';
    }else if(g&&t-g.launch<4.2&&(!fire||fire.time<=g.launch)){
      event=g;caption='Lançamento';detail=g.owner+' · '+g.label+' · '+g.name;
    }else if(fire&&t-fire.time<1.6){
      event=fire;caption='Disparo';detail=fire.owner+' · '+gun(fire.weapon);
    }
    const team=event?roster.find(p=>p.name===event.owner).team:'';
    if(ticker.lastElementChild.textContent!==detail){
      ticker.dataset.team=team;
      ticker.firstElementChild.textContent=caption+(team?' · '+team:'');
      ticker.lastElementChild.textContent=detail;
    }
  }
  function update(){
    countdown.hidden=time>=0;
    if(time<0&&countdown.dataset.count!==String(Math.ceil(-time))){
      countdown.dataset.count=Math.ceil(-time);
      countdown.innerHTML='<span>Round em</span><strong>'+Math.ceil(-time)+'</strong>';
    }
    const t=Math.max(time,0);
    seek.value=t;
    seek.style.setProperty('--played',t/duration*100+'%');
    const readout=t.toFixed(2).replace('.',',')+' / '+seconds(duration);
    const left=playbook.plant&&t>=playbook.plant.time?40-Math.floor(t-playbook.plant.time):115-Math.floor(t);
    const remaining=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');
    if(clock.textContent!==remaining)clock.textContent=remaining;
    if($('.elapsed').textContent!==readout)$('.elapsed').textContent=readout;
    combat(t);
    const current=phases.findLast(([start])=>t>=start);
    if(current&&current!==phase){
      phase=current;$('[data-phase]').textContent=current[1];$('[data-cue]').textContent=current[2];
    }
    jobs.forEach((el,i)=>{
      const action=look(i,t).job;
      if(el.textContent!==action)el.textContent=action;
    });
    if(!view||!map.frameRound(view,t))draw();
  }
  function step(now){
    if(!playing)return;
    const dt=Math.max(0,now-last)/1000;
    last=now;
    time=Math.min(duration,time+dt*(time<0?1:rate));
    update();
    if(time>=duration)setPlay(false);else frame=requestAnimationFrame(step);
  }
  function setPlay(on){
    cancelAnimationFrame(frame);playing=on;
    toggle.innerHTML=hold.querySelector('span').innerHTML=on?pause:play;
    const label=(on?'Pausar':time===duration?'Rever':started?'Continuar':'Iniciar')+' '+title;
    toggle.setAttribute('aria-label',label);hold.setAttribute('aria-label',label);
    if(on){last=performance.now();frame=requestAnimationFrame(step)}
  }
  function replay(){
    pinned=focus=-1;
    if(!view?.track){
      setView(playbook.camera);
      map.reset();
    }
    time=-2;started=true;update();setPlay(true);
  }
  const change=()=>!started||time===duration?replay():setPlay(!playing);
  on(hold,'click',change);on(toggle,'click',change);
  function syncSides(){
    opponentSwitch.setAttribute('aria-checked',String(showOpponent));
    for(const el of root.querySelectorAll(`.roles [data-team="${opponent}"],.duelBar [data-team="${opponent}"]`))el.hidden=!showOpponent;
    c4.hidden=!showOpponent&&opponent==='TR';
    focus=pinned;update();
  }
  on(opponentSwitch,'click',()=>{
    showOpponent=!showOpponent;
    syncSides();
  });
  for(const btn of root.querySelectorAll('[data-time]'))on(btn,'click',()=>{
    if(camera){
      const player=btn.closest('details[id^="player-"]');
      if(playbook.pistol){
        pinned=focus=player?Number(player.id.slice(7)):-1;
      }
      const kill=btn.closest('.killFeed')&&kills.find(k=>k.time===Number(btn.dataset.time));
      const index=player?Number(player.id.slice(7)):roster.findIndex(p=>p.name===kill?.owner);
      const {x,y,z}=playbook.camera;
      const [px,py]=btn.dataset.impact?throws[Number(btn.dataset.impact)].path.at(-1).slice(1):index>=0?playbook.sample(index,Number(btn.dataset.time)):[x,y];
      const wide=btn.hasAttribute('data-wide')||Math.abs(px-x)*z>220||Math.abs(py-y)*z>180;
      if(wide)overview();
      else setView(playbook.camera);
    }
    time=Number(btn.dataset.time);started=true;setPlay(false);update();
    seek.focus({preventScroll:true});
    $('.visual').scrollIntoView({block:'center'});
  });
  on($('[data-replay]'),'click',replay);
  on(seek,'input',()=>{started=true;time=+seek.value;setPlay(false);update()});
  on($('[data-rate]'),'click',e=>{
    rate=rate===1 ? .5 : rate===.5 ? 1.5 : 1;
    e.currentTarget.textContent=String(rate).replace('.',',')+'×';
  });
  on(document,'visibilitychange',()=>{if(document.hidden)setPlay(false)});
  const rows=[...root.querySelectorAll('[data-player]')];
  rows.forEach((row,i)=>{
    on(row,'click',()=>{
      setPlay(false);
      const detail=$('#player-'+i);
      detail.open=true;
      detail.querySelector('summary').focus({preventScroll:true});
      detail.scrollIntoView({block:'start'});
    });
    on(row,'pointerenter',()=>{focus=i;draw()});
    on(row,'pointerleave',()=>{focus=pinned;draw()});
  });
  map.onPaint(draw);syncSides();
  return ()=>{events.abort();cancelAnimationFrame(frame);map.onPaint(null);map.frameRound(null);map.reset();layer.remove()};
}
