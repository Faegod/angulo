import {utilitySets,utilityName,utilityIcons} from './smokes.js';
import * as T from 'three';
import {loadLocalModel,disposeModel} from './modelo.js';
import {outline} from './contorno.js';

// Máscara da área de treino no sistema da planta. A vista completa ignora o recorte.
function terrainMask(){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=1200;
  const ctx=canvas.getContext('2d');
  ctx.scale(2,2);
  ctx.lineWidth=15;
  ctx.lineJoin='round';
  ctx.fillStyle=ctx.strokeStyle='#fff';
  ctx.beginPath();
  for(let i=0;i<outline.length;i+=2)ctx.lineTo(outline[i],outline[i+1]);
  ctx.closePath();ctx.fill();ctx.stroke();
  const texture=new T.CanvasTexture(canvas);
  texture.flipY=false;
  return texture;
}

function clipOutline(mesh,mask,enabled){
  for(const mat of [mesh.material].flat()){
    mat.onBeforeCompile=shader=>{
      shader.uniforms.mapMask={value:mask};
      shader.uniforms.useMask=enabled;
      shader.vertexShader='varying vec2 mapUV;\n'+shader.vertexShader.replace(
        '#include <project_vertex>',
        '#include <project_vertex>\nmapUV=(modelMatrix*vec4(transformed,1.0)).xy/vec2(600.,-600.);');
      shader.fragmentShader='varying vec2 mapUV; uniform sampler2D mapMask; uniform bool useMask;\n'+shader.fragmentShader.replace(
        '#include <clipping_planes_fragment>',
        '#include <clipping_planes_fragment>\nif(useMask && texture2D(mapMask,mapUV).a<.5) discard;');
    };
  }
}

const lessonTargets = [
  ['Janelão',251,274,9],['Escada',315,377,7],['CT',268,467,5],
  ['Rampa',409,387,8],['Tapete B',190,116,6],['Meio',410,281,6]
];
const icons = {
  plus: 'M5 12h14M12 5v14', minus:'M5 12h14',
  reset:'M4 8a9 9 0 1 1 0 8M3 3v6h6',
  rotate:'M19 6h-5v5M14 6c4 0 8 3 8 6s-5 6-10 6S2 15 2 12c0-2 2-4 6-5',
};
const icon = s=>`<svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="${icons[s]}"/></svg>`;
const clamp=T.MathUtils.clamp;
const home=()=>({x:304,y:302,a:.07,p:.45,z:1});
// Azimute, inclinação e aproximação orientados à abertura de cada posição.
const focusAngles=[
  [1.52,.99,4.7],[-.68,.87,4.4],[.57,.63,4.0],
  [-1.37,.96,4.5],[-.3,.74,4.0],[-1.18,.85,4.3]
];

// Se dois tipos caem no mesmo lugar, desloque os controles em pixels, sem
// alterar as coordenadas da granada. Uma haste indica o ponto de queda.
function layoutPins(points,w,h){
  const gap=w<540?24:32;
  for(let step=0;step<8;step++){
    for(let i=0;i<points.length;i++){
      const a=points[i];
      for(let j=0;j<i;j++){
        const b=points[j],dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy);
        if(d>=gap)continue;
        const push=(gap-d)/2,ux=d?dx/d:1,uy=d?dy/d:0;
        a.x+=ux*push;a.y+=uy*push;
        b.x-=ux*push;b.y-=uy*push;
      }
    }
  }
  const pad=gap/2;
  const occupied=points.map(({x,y})=>[x-pad,y-pad,x+pad,y+pad]);
  occupied.push([0,0,210,58],[w-56,0,w,58],w<520?[0,h-60,174,h]:[w-60,h/2-106,w,h/2+106]);
  for(const {pin,x,y,u,v,size} of points){
    pin.style.left=x+'px';pin.style.top=y+'px';
    const len=Math.hypot(u-x,v-y);
    pin.style.setProperty('--stem',(len>5?len:0)+'px');
    pin.style.setProperty('--angle',Math.atan2(v-y,u-x)+'rad');
    const [width,height]=size;
    const label=pin.querySelector('span');
    const offset=pad+2;
    const choices={
      left:[-width-offset,-height/2],right:[offset,-height/2],
      top:[-width/2,-height-offset],bottom:[-width/2,offset],
      tr:[offset,-height-offset],tl:[-width-offset,-height-offset],
      br:[offset,offset],bl:[-width-offset,offset]
    };
    let placed=false;
    for(const key of [pin.dataset.label,...Object.keys(choices)]){
      const [dx,dy]=choices[key],l=x+dx,t=y+dy,r=l+width,b=t+height;
      if(l<2||t<2||r>w-2||b>h-2||occupied.some(([x1,y1,x2,y2])=>l<x2&&r>x1&&t<y2&&b>y1))continue;
      label.style.transform='translate('+dx+'px,'+dy+'px)';
      occupied.push([l-2,t-2,r+2,b+2]);placed=true;break;
    }
    pin.classList.toggle('compact',!placed);
  }
}

export function mountMap(el,{selected=0,onSelect=()=>{},utilities=true,smokeSide=null}={}){
  const smokes=utilitySets[smokeSide]?.destinations,smokeMode=!!smokes;
  const targets=smokeMode?smokes.map(s=>[s.short||s.name,...s.point]):lessonTargets;
  const view=document.createElement('div');
  view.className=smokeMode?'mg-view mg-smokes':'mg-view';
  view.classList.toggle('mg-ct',smokeSide==='CT');
  view.setAttribute('aria-label',utilities?'Mirage · destinos de utilitários':'Mirage · posicionamento tático');
  view.setAttribute('role','group');
  view.innerHTML=`
    <div class="mg-surface" tabindex="0" role="group" aria-label="Arraste para girar. Use Shift e arraste para mover, ou use as setas.">
      <img alt="Vista superior do modelo da Mirage" src="./map/mirage-top.webp" draggable="false">
      <canvas aria-label="Modelo da Mirage fornecido pelo treinador"></canvas>
    </div>
    <div class="mg-points">${targets.map(([name],i)=>`
      <button type="button" class="mg-pin" data-dest="${i}" ${smokeMode?`data-kind="${smokes[i].kind}" data-label="${smokes[i].label}" aria-haspopup="dialog" aria-label="Ver ${utilityName(smokes[i],smokeSide)} · ${smokes[i].name}"`:`aria-label="Selecionar ${name}"`}><span>${name}</span><i>${utilityIcons[smokes?.[i].kind]||''}</i></button>`).join('')}
    </div>
    <div class="mg-mode"><button type="button" data-op="gl">3D</button><button type="button" data-op="flat">Planta</button></div>
    <button type="button" class="mg-cut" data-op="cut" aria-pressed="true" title="Ocultar a parte superior das construções"><svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" aria-hidden="true"><path d="M2 9 12 3 22 9 12 15z M2 14l10 6 10-6"/></svg>Corte</button>
    <div class="mg-tools">${[['plus','Aproximar'],['minus','Afastar'],['rotate','Girar 45°'],['reset','Vista geral']].map(([op,label])=>`<button type="button" data-op="${op}" title="${label}" aria-label="${label}">${icon(op)}</button>`).join('')}</div>
    <div class="mg-hint"></div><div class="mg-busy" role="status">Abrindo o modelo 3D…</div>`;
  el.append(view);
  const find=s=>view.querySelector(s),canvas=find('canvas'),surface=find('.mg-surface'),img=find('img');
  const pins=[...view.querySelectorAll('.mg-pin')];
  find('.mg-points').hidden=!utilities;
  let redraw;
  const camera=new T.OrthographicCamera(-1,1,1,-1,1,3000),scene=new T.Scene();
  const light=new T.DirectionalLight(0xfff1dc,2.45),projection=new T.Vector3();
  light.position.set(-20,-90,520);
  light.target.position.set(300,-300,0);
  light.castShadow=true;
  Object.assign(light.shadow.camera,{left:-350,right:350,top:350,bottom:-350,near:30,far:1150});
  light.shadow.camera.updateProjectionMatrix();
  light.shadow.mapSize.set(2048,2048);
  light.shadow.normalBias=.32;light.shadow.bias=-.00045;light.shadow.radius=2;
  const fill=new T.DirectionalLight(0xc7f1ff,.7);
  fill.position.set(490,-480,90);
  let renderer=null,model=null;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const request=new AbortController();
  let pending=true,wants3D=true,fallback=true,contextLost=false,coords=[];
  let w=0,h=0,unit=1,flat=false,frame=0,disposed=false;
  const pos=home();
  let cut=true,autoView=null;
  function manual(){
    if(!autoView)return;
    autoView=null;
    el.dispatchEvent(new Event('manualview'));
  }
  function frameRound(plan,t){
    if(plan?.track){
      const point=plan.track(t);
      if(!autoView?.point){
        cancelAnimationFrame(frame);
        Object.assign(pos,{p:.18,a:0,z:2.65});
      }else if(point.every((n,i)=>n===autoView.point[i]))return false;
      autoView={plan,t,point};
      paint();return true;
    }
    autoView=plan?{plan,t}:null;
    if(!plan)return false;
    cancelAnimationFrame(frame);
    const u=clamp((t-plan.start)/(plan.end-plan.start),0,1);
    const progress=motion.matches?Number(u>=.5):u*u*u*(10+u*(-15+6*u));
    const base=home(),target={x:plan.x,y:plan.y,a:0,p:.12,z:plan.z};
    const finish=plan.finish;
    if(finish&&t>finish.start){
      const f=motion.matches?Number(t>=(finish.start+finish.end)/2):T.MathUtils.smootherstep(t,finish.start,finish.end);
      for(const key of ['x','y','z'])target[key]=T.MathUtils.lerp(plan[key],finish[key],f);
    }
    const before={...pos};
    // Interpolar o centro em coordenadas de tela mantém o alvo no quadro.
    pos.z=target.z**progress;
    for(const key of ['x','y','a','p']){
      const f=key==='x'||key==='y'?progress*target.z/(1-progress+progress*target.z):progress;
      pos[key]=T.MathUtils.lerp(base[key],target[key],f);
    }
    if(Object.keys(pos).every(key=>before[key]===pos[key]))return false;
    paint();return true;
  }
  const showMask={value:true};
  let mask;
  const section=[new T.Plane(new T.Vector3(0,0,-1),20)];
  function applyCut(){
    // Na planta, os telhados nunca devem encobrir as rotas.
    const enabled=flat||cut;
    find('.mg-cut').setAttribute('aria-pressed',String(enabled));
    showMask.value=enabled;
    // As sombras ignoram o plano global, por isso o material recebe o mesmo corte.
    model.traverse(item=>{
      if(!item.isMesh)return;
      for(const material of [item.material].flat()){
        material.clippingPlanes=enabled?section:null;
        material.clipShadows=enabled;
      }
    });
    renderer.shadowMap.needsUpdate=true;
  }
  const initGL=()=>{
    const gl=canvas.getContext('webgl2',{antialias:true,alpha:true});
    if(!gl)return;
    renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true});
    renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
    renderer.shadowMap.enabled=true;
    renderer.localClippingEnabled=true;
    renderer.shadowMap.type=T.PCFShadowMap;
    renderer.shadowMap.autoUpdate=false;
    renderer.shadowMap.needsUpdate=true;
    scene.add(light,light.target,fill,new T.HemisphereLight(0xe0f3ff,0xbacde5,1.42));
  };
  try {initGL()} catch(err) {renderer?.dispose();renderer=null;console.warn('Mirage disponível na planta.',err)}
  function project(x,y,z=0){
    if(fallback)return [w/2+unit*(x-pos.x),h/2+unit*(y-pos.y)];
    projection.set(x,-y,z).project(camera);
    return [w*(projection.x+1)/2,h*(1-projection.y)/2];
  }
  let labelSizes=[];
  function paint(){
    if(disposed||!w||!h)return;
    if(autoView?.point){
      // Projete a altura do jogador nos dois eixos, inclusive durante o giro.
      const [x,y,height]=autoView.point;
      const offset=flat?0:height*Math.tan(pos.p);
      pos.x=x-offset*Math.sin(pos.a);
      pos.y=y-offset*Math.cos(pos.a);
    }
    // Mesma projeção ortográfica nas duas vistas. Na planta, o norte fica para cima.
    const a=flat?0:pos.a,p=flat?0:pos.p;
    const b=Math.abs(Math.cos(a)),s=Math.abs(Math.sin(a));
    const d=flat||cut?0:133;
    unit=pos.z*Math.min((w-26)/((501+d)*b+(445+d)*s),(h-42)/(((445+d)*b+(501+d)*s)*Math.cos(p)+(36+d*.55)*Math.sin(p)));
    if(fallback){
      img.style.transform=`translate(${w/2-pos.x*unit}px,${h/2-pos.y*unit}px) scale(${unit})`;
    }else{
      Object.assign(camera,{left:-w/2/unit,right:w/2/unit,top:h/2/unit,bottom:-h/2/unit});
      camera.up.set(-Math.sin(a),Math.cos(a),0);
      camera.position.set(pos.x+1000*Math.sin(a)*Math.sin(p),-pos.y-1000*Math.cos(a)*Math.sin(p),1000*Math.cos(p)+5);
      camera.lookAt(pos.x,-pos.y,5);
      camera.updateProjectionMatrix();
      renderer.render(scene,camera);
    }
    redraw?.();
    if(!utilities)return;
    const points=[];
    targets.forEach(([,x,y,z],i)=>{
      if(!smokeMode&&(selected<3)!==(i<3))return;
      if(coords[i])[x,y,z]=coords[i];
      const [u,v]=project(x,y,z);
      const pin=pins[i];
      if(pin.hidden)return;
      const outside=u<5||u>w-5||v<2||v>h-3;
      pin.style.visibility=outside?'hidden':'';
      if(outside)return;
      if(smokeMode){
        const label=pin.querySelector('span');
        const size=labelSizes[i]??=[label.offsetWidth,label.offsetHeight];
        points.push({pin,x:u,y:v,u,v,size});
      }else{
        pin.style.left=u+'px';pin.style.top=v+'px';
        pin.classList.toggle('mg-below',v<91);
      }
    });
    if(smokeMode)layoutPins(points,w,h);
  }
  function move(goal){
    cancelAnimationFrame(frame);
    if(Object.keys(goal).every(key=>pos[key]===goal[key]))return;
    if(motion.matches){Object.assign(pos,goal);paint();return}
    const start={...pos},t0=performance.now();
    const loop=now=>{
      const progress=clamp((now-t0)/640,0,1),f=1-(1-progress)**4;
      for(const key in goal)pos[key]=T.MathUtils.lerp(start[key],goal[key],f);
      paint();
      if(progress<1&&!disposed)frame=requestAnimationFrame(loop);
    };
    frame=requestAnimationFrame(loop);
  }
  function select(id,zoom=true){
    if(!targets[id])return;
    selected=+id;
    if(smokeMode){
      pins.forEach((p,i)=>p.setAttribute('aria-pressed',i===selected?'true':'false'));
      paint();return;
    }
    view.classList.toggle('mg-ct',selected>=3);
    pins.forEach((pin,i)=>{
      pin.hidden=(selected<3)!==(i<3);
      pin.setAttribute('aria-pressed',i===selected?'true':'false');
    });
    const [tx,ty]=coords[id]||targets[id].slice(1);
    const [angle,p,z]=focusAngles[id];
    const a=pos.a+Math.atan2(Math.sin(angle-pos.a),Math.cos(angle-pos.a));
    if(zoom)move({x:tx,y:ty,z:flat?2.25:z,...(flat?{}:{p,a})});
    else paint();
  }
  function mode(plane){
    fallback=!renderer||!model||contextLost;
    flat=plane||fallback;
    canvas.hidden=fallback;
    img.hidden=!fallback;
    canvas.setAttribute('aria-label',flat?'Mirage · vista superior do modelo 3D':'Mirage · modelo 3D');
    find('.mg-hint').textContent=flat?'Vista superior · arraste para mover':'Arraste para girar';
    if(!fallback&&showMask.value!==(flat||cut))applyCut();
    find('[data-op="rotate"]').hidden=flat;
    find('.mg-cut').hidden=flat;
    find('[data-op="flat"]').setAttribute('aria-pressed',String(flat));
    find('[data-op="gl"]').setAttribute('aria-pressed',String(!flat));
    find('[data-op="gl"]').disabled=fallback;
    find('.mg-busy').hidden=!pending;
    surface.setAttribute('aria-label',flat?'Arraste ou use as setas para mover a planta.':'Arraste ou use as setas para girar. Segure Shift ao arrastar para mover.');
    cancelAnimationFrame(frame);
    if(autoView?.point){paint();return}
    Object.assign(pos,home());
    if(!autoView||!frameRound(autoView.plan,autoView.t))paint();
  }
  function zoom(factor){
    if(!autoView?.point){manual();cancelAnimationFrame(frame)}
    pos.z=clamp(pos.z*factor,.72,5);
    paint();
  }
  view.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b)return;
    if(b.dataset.dest!==undefined){
      const id=+b.dataset.dest;
      select(id);onSelect(id);return;
    }
    if(b.dataset.op==='reset'||(b.dataset.op==='rotate'&&!autoView?.point))manual();
    switch(b.dataset.op){
      case 'flat':wants3D=false;mode(true);break;
      case 'gl':wants3D=true;mode(false);break;
      case 'cut':cut=!cut;applyCut();paint();break;
      case 'reset':move(home());break;
      case 'plus':zoom(1.32);break;
      case 'minus':zoom(1/1.32);break;
      case 'rotate':move({a:pos.a+Math.PI/4});break;
    }
  });
  const points=new Map();
  function drag(dx,dy,pan){
    if(flat||pan||!autoView?.point)manual();
    cancelAnimationFrame(frame);
    if(flat||pan){
      const a=flat?0:pos.a,c=flat?1:Math.cos(pos.p);
      pos.x=clamp(pos.x-(dx*Math.cos(a)+dy*Math.sin(a)/c)/unit,50,550);
      pos.y=clamp(pos.y-(-dx*Math.sin(a)+dy*Math.cos(a)/c)/unit,70,540);
    }else{
      pos.a-=dx*.007;
      pos.p=clamp(pos.p-dy*.005,.01,1.23);
    }
    paint();
  }
  surface.addEventListener('pointerdown',e=>{
    surface.setPointerCapture(e.pointerId);
    points.set(e.pointerId,e);
  });
  surface.addEventListener('pointermove',e=>{
    const prev=points.get(e.pointerId);
    if(!prev)return;
    const pinch=points.size===2;
    if(pinch){
      const other=[...points.values()].find(p=>p.pointerId!==e.pointerId);
      const distance=p=>Math.max(2,Math.hypot(p.clientX-other.clientX,p.clientY-other.clientY));
      const factor=distance(e)/distance(prev);
      if(autoView?.point){
        points.set(e.pointerId,e);
        zoom(factor);
        return;
      }
      pos.z=clamp(pos.z*factor,.72,5);
    }
    const scale=pinch ? 0.5 : 1;
    drag((e.clientX-prev.clientX)*scale,(e.clientY-prev.clientY)*scale,e.shiftKey||e.buttons===2||pinch);
    points.set(e.pointerId,e);
  });
  surface.addEventListener('lostpointercapture',e=>points.delete(e.pointerId));
  surface.addEventListener('contextmenu',e=>e.preventDefault());
  surface.addEventListener('wheel',e=>{
    if(e.ctrlKey)return;
    e.preventDefault();zoom(Math.exp(-e.deltaY*.001));
  },{passive:false});
  surface.addEventListener('keydown',e=>{
    const xy={ArrowUp:[0,-40],ArrowDown:[0,40],ArrowRight:[40,0],ArrowLeft:[-40,0]}[e.key];
    if(xy){e.preventDefault();drag(...xy,e.shiftKey)}
  });
  canvas.addEventListener('webglcontextlost',e=>{
    if(disposed)return;
    e.preventDefault();contextLost=true;mode(true);
  });
  canvas.addEventListener('webglcontextrestored',()=>{
    if(disposed||!renderer)return;
    renderer.shadowMap.needsUpdate=true;
    contextLost=false;mode(!wants3D);
  });
  const resize=()=>{
    labelSizes=[];
    w=view.clientWidth;h=view.clientHeight;
    renderer?.setSize(w,h,false);paint();
  };
  const observer=new ResizeObserver(resize);
  observer.observe(view);
  pending=!!renderer;
  mode(true);
  select(selected,false);
  resize();
  if(renderer)loadLocalModel(request.signal,percent=>{
    if(!disposed)find('.mg-busy').textContent=percent<100?'Carregando 3D · '+percent+'%':'Preparando a cena…';
  }).then(replacement=>{
    pending=false;
    if(disposed){disposeModel(replacement?.base);return}
    if(!replacement){mode(true);return}
    model=replacement.base;
    mask=terrainMask();
    model.traverse(item=>{if(item.isMesh)clipOutline(item,mask,showMask)});
    coords=smokeMode?[]:replacement.targets;
    scene.add(model);
    applyCut();
    mode(!wants3D);
  }).catch(error=>{
    if(disposed)return;
    pending=false;
    disposeModel(model);model=null;
    mode(true);
    console.warn('Falha ao abrir a Mirage.',error);
  });
  function cleanup(){
    disposed=true;cancelAnimationFrame(frame);observer.disconnect();
    request.abort();
    disposeModel(model);
    mask?.dispose();
    light.shadow.dispose();renderer?.dispose();renderer?.forceContextLoss();
    view.remove();
  }
  cleanup.filterPins=filters=>{
    for(const pin of pins)pin.hidden=!filters[pin.dataset.kind];
    paint();
  };
  cleanup.select=select;
  cleanup.project=project;
  cleanup.onPaint=fn=>{redraw=fn};
  cleanup.frameRound=frameRound;
  cleanup.reset=()=>move(home());
  cleanup.resize=resize;
  return cleanup;
}
