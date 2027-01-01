import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
window.vitrin=(root,signal)=>{
const $=s=>root.querySelector(s), list=s=>[...root.querySelectorAll(s)]
const host=root,stage=$('#stage'),buttons=list('#bar button'),stories=list('.story')
const images=['cau-ink','inkos','saloniq','ai-factory-os'].map(n=>{const img=new Image();img.src='/kapak/'+n+'.webp';return img})
async function start(){
 await Promise.all(images.map(x=>x.decode()))
 if(signal.aborted)return;const renderer=new T.WebGLRenderer({canvas:$('canvas'),alpha:true,antialias:innerWidth>760})
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(38,1,.1,90)
 scene.add(new T.HemisphereLight(0xfff1dc,0x806651,2))
 const light=new T.DirectionalLight(0xffedd4,3);light.position.set(-4,7,4);scene.add(light)
 const groups=[],cards=[],gold=0xc89a60
 function box(g,w,h,d,color,z){
  const m=new T.Mesh(new RoundedBoxGeometry(w,h,d,3,.085),new T.MeshStandardMaterial({color,metalness:.55,roughness:.34}))
  m.position.z=z;g.add(m);return m
 }
 function panel(g,w,h,img,title,sub){
  const obj=new T.Group();g.add(obj)
  box(obj,w+.11,h+.11,.14,gold,-.095)
  box(obj,w+.07,h+.07,.11,0x141412,-.043)
  const c=document.createElement('canvas');c.width=innerWidth<760?640:1024;c.height=Math.round(c.width*h/w)
  const ctx=c.getContext('2d');ctx.scale(c.width/1024,c.width/1024)
  if(img)ctx.drawImage(img,0,0,1024,576)
  else{ctx.fillStyle='#1c1d1b';ctx.fillRect(0,0,1024,600)}
  const y=img?480:128
  if(img){const fade=ctx.createLinearGradient(0,230,0,576);fade.addColorStop(0,'transparent');fade.addColorStop(1,'#070707');ctx.fillStyle=fade;ctx.fillRect(0,230,1024,346)}
  ctx.fillStyle='#fff4de';ctx.font='bold '+(img?74:94)+'px Arial';ctx.fillText(title,52,y,920)
  ctx.fillStyle='#edc68e';ctx.font=(img?26:59)+'px monospace';ctx.fillText(sub,54,y+(img?52:100),910)
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
  const front=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex}));front.position.z=.019;obj.add(front);return obj
 }
 const data=[
 [['Sanatçı profili','01  /  Galeri'],['Randevu talebi','02  /  Tarih seç']],
 [['Ön kol','01  /  Yerleşim'],['Baskı şablonu','02  /  80 × 120 mm']],
 [['14.30  ·  Randevu','01  /  İşlem fişi'],['Gün sonu','02  /  Kasa özeti']],
 [['Senaryo','01  /  Görev planı'],['Kabul testi','02  /  Teslim']]
 ]
 images.forEach((img,i)=>{
  const g=new T.Group();groups.push(g);scene.add(g)
  panel(g,5.6,3.15,img,stories[i].querySelector('h2').textContent,['STÜDYO   /   BALIKESİR','TASARIM   /   STENCIL','TAKVİM   /   KASA','FİKİR   /   PROTOTİP'][i])
  cards.push(data[i].map(a=>panel(g,2.25,.66,null,...a)))
 })
 const model=new T.Group();groups[1].add(model)
 const arm=new T.Mesh(new T.LatheGeometry([[.27,-1.32],[.28,-1],[.36,-.32],[.45,.38],[.46,.76],[.39,1.2]].map(v=>new T.Vector2(...v)),36),new T.MeshStandardMaterial({color:0xe8d6ba,side:T.DoubleSide}))
 model.add(arm);model.rotation.z=-.39
 const stencil=new T.Group();model.add(stencil)
 for(let i=0;i<3;i++){
 const ring=new T.Mesh(new T.TorusGeometry(.22+i*.046,.012,6,48),new T.MeshBasicMaterial({color:0x251d16}));ring.position.y=(i-1)*.19;stencil.add(ring)}
 const frame=new T.LineSegments(new T.EdgesGeometry(new T.PlaneGeometry(.83,1.25)),new T.LineBasicMaterial({color:0xffdf98}));stencil.add(frame)
 let active=-1,pending=false,slow=0,stopped=false
 function fallback(){stopped=true;host.classList.remove('ready');scene.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()});renderer.dispose();}
 $('canvas').addEventListener('webglcontextlost',fallback)
 function render(){
  pending=false;if(stopped)return
  const r=host.getBoundingClientRect(),height=$('#pin').offsetHeight
  if(r.bottom<0||r.top>innerHeight)return
  const p=Math.min(3.4,Math.max(0,(77-r.top)/(r.height-height)*3.4)),index=Math.min(3,Math.floor(p+.25))
  const t=p-index,phase=Math.min(1,Math.max(0,(t-.5)/.5)),turn=phase*phase*(3-2*phase)
  const cursor=t<0?index-1+(1+2*t)**2*(1-4*t):index+(index===3?0:turn)
  camera.position.set(.3*Math.sin(cursor*Math.PI),.18,Math.max(7.8,12.1/camera.aspect)+.85*Math.sin(cursor*Math.PI)**2)
  camera.lookAt(0,0,0)
  groups.forEach((g,i)=>{
   const d=i-cursor,a=Math.min(1,Math.max(0,(p-i+.05)*2))
   g.visible=Math.abs(d)<1;g.position.set(d*8,0,-Math.abs(d)*3);g.rotation.set(.065,-.34+.29*a+d*.68,.035-.07*a)
   cards[i].forEach((m,j)=>{const k=Math.min(1,Math.max(0,a*1.7-j*.65));m.position.set((j?1:-1)*(1.85+.32*k),(j?-1:1)*(1.25+.33*k),.21+.77*k);m.rotation.y=j?-.12:.16})
   if(i===1){model.position.set(1,.2,.6);model.rotation.y=a*.42;stencil.position.z=.52+.58*a;frame.visible=a>.45}
  })
  const before=performance.now();renderer.render(scene,camera)
  if(performance.now()-before>48)slow++;else slow=Math.max(0,slow-1)
  if(slow>14)fallback()
 }
 function schedule(){if(!pending&&!stopped){pending=true;requestAnimationFrame(render)}}
 function resize(){if(stopped)return;camera.aspect=stage.clientWidth/stage.clientHeight;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<760?1.25:1.75));renderer.setSize(stage.clientWidth,stage.clientHeight,false);schedule()}
 host.classList.add('ready');resize();addEventListener('resize',resize,{signal});addEventListener('scroll',schedule,{passive:true,signal});signal.addEventListener('abort',fallback)
}
start().catch(()=>host.classList.remove('ready'))

}
