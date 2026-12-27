import * as T from 'three';

// O aplicativo usa X para a direita, Y para o norte e Z para cima.
// No arquivo GLB, +Y sobe e +Z corresponde ao sul da planta.
function triple(v){
  return Array.isArray(v)&&v.length===3&&v.every(Number.isFinite);
}

export function disposeModel(root){
  const materials=new Set(),textures=new Set(),geometries=new Set();
  root?.traverse(obj=>{
    if(obj.geometry)geometries.add(obj.geometry);
    if(obj.material)for(const m of [obj.material].flat())materials.add(m);
    if(obj.skeleton)obj.skeleton.dispose();
  });
  for(const g of geometries)g.dispose();
  for(const m of materials){
    for(const v of Object.values(m))if(v?.isTexture)textures.add(v);
    m.dispose();
  }
  for(const t of textures){
    t.dispose();
    t.image?.close?.();
  }
}

async function download(asset,onProgress) {
  const size=Number(asset.headers.get('content-length'));
  if(!size||!asset.body||asset.headers.has('content-encoding'))return asset.arrayBuffer();
  const result=new Uint8Array(size),reader=asset.body.getReader();
  let offset=0;
  while(true){
    const {done,value}=await reader.read();
    if(done)break;
    result.set(value,offset);
    offset+=value.byteLength;
    onProgress(Math.floor(offset/size*100));
  }
  if(offset!==size)throw new Error('Modelo incompleto.');
  return result.buffer;
}

export async function loadLocalModel(signal,onProgress){
  const response=await fetch('./map/model.json',{signal});
  if(response.status===404)return null;
  if(!response.ok)throw new Error('Configuração do mapa indisponível.');
  const options=await response.json();
  if(!options.file)return null;
  const {file,rotation=0,offset=[0,0,0],center}=options;
  if(!/^\/map\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_.-]+\.glb$/i.test(file)||
      !triple(offset)||!Number.isFinite(rotation)||(center!=null&&!triple(center))){
    throw new Error('Confira o endereço e os eixos em model.json.');
  }
  const [{GLTFLoader},asset]=await Promise.all([
    import('three/addons/loaders/GLTFLoader.js'),fetch('.'+file,{signal})
  ]);
  if(!asset.ok)throw new Error('Modelo indisponível.');
  const bytes=await download(asset,onProgress);
  onProgress(100);
  if(bytes.byteLength<12||new DataView(bytes).getUint32(0,true)!==0x46546c67){
    throw new Error('O arquivo deve ser um GLB com recursos incorporados.');
  }
  const manager=new T.LoadingManager();
  manager.setURLModifier(url=>{
    if(!/^(data:|blob:)/.test(url))throw new Error('Texturas e buffers precisam estar incorporados.');
    return url;
  });
  const {scene}=await new GLTFLoader(manager).parseAsync(bytes,'');
  try{
    signal.throwIfAborted();
    const bounds=new T.Box3().setFromObject(scene);
    if(bounds.isEmpty())throw new Error('O arquivo não contém uma cena 3D.');
    const scale=options.scale??478/bounds.getSize(new T.Vector3()).x;
    if(!Number.isFinite(scale)||scale<=0)throw new Error('A escala deve ser um número positivo.');
    const local=new T.Group();
    local.position.copy(center?new T.Vector3(...center):bounds.getCenter(new T.Vector3())).negate();
    local.add(scene);
    const base=new T.Group();
    base.add(local);
    base.scale.setScalar(scale);
    base.rotation.set(Math.PI/2,T.MathUtils.degToRad(rotation),0);
    base.position.set(300+offset[0],-300-offset[2],offset[1]);
    base.traverse(item=>{
      if(item.isMesh)item.castShadow=item.receiveShadow=true;
    });
    const targets=Array.isArray(options.targets)?options.targets.map(p=>triple(p)?p:null):[];
    return {base,targets};
  }catch(e){
    disposeModel(scene);
    throw e;
  }
}
