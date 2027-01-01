'use client'
import Image from 'next/image'
import Link from 'next/link'
import {useEffect,useRef,useState} from 'react'
import rows from '@/lib/projeler.json'

export function Vitrin(){
 const [selected,setSelected]=useState(0)
 const root=useRef<HTMLElement>(null)
 useEffect(()=>{
  const el=root.current!
  const mobile=matchMedia('(max-width:800px)')
  const reduced=matchMedia('(prefers-reduced-motion:reduce), (max-height:610px)')
  const video=el.querySelector('video')!
  const canvas=el.querySelector('canvas')!
  const play=el.querySelector<HTMLButtonElement>('.film')!
  const img=el.querySelector<HTMLImageElement>('.poster img')!
  const keys=Array.from(el.querySelectorAll<HTMLButtonElement>('#bar button'))
  const stories=Array.from(el.querySelectorAll<HTMLElement>('.story'))
  let ctrl=new AbortController()
  function reset(){
   ctrl.abort(); ctrl=new AbortController()
   const {signal}=ctrl
   const opt={signal}
   const compact=mobile.matches
   const still=reduced.matches
   let active=-1,frame=0,playing=false,desired=0,loaded=false,fallback=false
   el.classList.toggle('on',!still)
   el.classList.toggle('quiet',still)
   el.classList.remove('ready','cinema')
   play.hidden=!compact||still
   function select(n:number){
    if(n===active)return
    el.dataset.direction=n<active?'up':'down'
    active=n
    stories.forEach((s,i)=>s.classList.toggle('active',i===n))
    keys.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)))
    el.querySelector('#count')!.textContent='0'+(n+1)
    const row=rows[n]!
    img.src=n===0?'/kapak/cau-small.webp':'/kapak/'+row[0]+'.webp'
    img.alt=row[1]+' projesi'
    setSelected(n)
   }
   function sync(p:number){
    select(Math.min(3,Math.floor(p+.25)))
    el.style.setProperty('--progress',String(Math.min(1,p/3.4)))
   }
   function jump(i:number){
    if(still){select(i);return}
    scrollTo({top:el.getBoundingClientRect().top+scrollY-77+(el.offsetHeight-el.querySelector<HTMLElement>('#pin')!.offsetHeight)*i/3.4,behavior:'smooth'})
   }
   function seek(){
    if(!playing&&video.readyState>=1&&!video.seeking&&Math.abs(video.currentTime-desired)>.025)video.currentTime=desired
   }
   function enableVideoFallback(){
    if(fallback||signal.aborted)return
    fallback=true
    el.classList.remove('ready')
    video.muted=true
    video.src='/vitrin.mp4'
    video.load()
   }
   function load(){
    if(loaded||still)return
    loaded=true
    if(compact){
     enableVideoFallback()
    }else{
     let gl:WebGL2RenderingContext|null=null
     try{gl=canvas.getContext('webgl2',{alpha:true,antialias:innerWidth>760})}catch{}
     if(!gl){enableVideoFallback();return}
     const script=document.createElement('script')
     script.src='/vitrin.js'
     script.onerror=enableVideoFallback
     script.onload=()=>{
      if(signal.aborted)return
      try{(window as Window & {vitrin?:(root:HTMLElement,s:AbortSignal)=>void}).vitrin?.(el,signal)}catch{enableVideoFallback();return}
      const observer=new MutationObserver(()=>{
       if(!el.classList.contains('ready')&&!fallback)enableVideoFallback()
      })
      observer.observe(el,{attributes:true,attributeFilter:['class']})
      const timer=setTimeout(()=>{if(!el.classList.contains('ready'))enableVideoFallback()},4000)
      signal.addEventListener('abort',()=>{observer.disconnect();clearTimeout(timer)})
     }
     document.head.append(script)
     signal.addEventListener('abort',()=>script.remove())
    }
   }
   function paint(){
    frame=0
    const r=el.getBoundingClientRect()
    if(still||r.bottom<0||r.top>innerHeight)return
    if(playing){sync(video.currentTime/3);return}
    const p=Math.min(3.4,Math.max(0,(77-r.top)/(r.height-el.querySelector<HTMLElement>('#pin')!.offsetHeight)*3.4))
    sync(p)
    if(p>.002)load()
    desired=Math.min(10.18,p*3)
    if(compact||fallback)seek()
   }
   function schedule(){if(!frame)frame=requestAnimationFrame(paint)}
   function stop(){if(playing){cancelAnimationFrame(frame);frame=0}playing=false;video.pause();play.textContent='Filmi oynat'}
   function scroll(){if(playing)stop();schedule()}
   function follow(){frame=0;if(playing){sync(video.currentTime/3);frame=requestAnimationFrame(follow)}}
   video.addEventListener('error',()=>{stop();el.classList.remove('cinema');play.hidden=true},opt)
   video.addEventListener('loadeddata',()=>{el.classList.add('cinema');seek()},opt)
   video.addEventListener('seeked',seek,opt)
   video.addEventListener('ended',()=>{stop();jump(3)},opt)
   play.addEventListener('click',()=>{
    if(playing){const n=active;stop();jump(n);return}
    load()
    if(video.ended||video.currentTime>10)video.currentTime=0
    playing=true;play.textContent='Durdur'
    video.play().then(()=>{if(!signal.aborted&&playing)follow()}).catch(()=>{if(!signal.aborted)stop()})
   },opt)
   keys.forEach((b,i)=>{
    b.addEventListener('click',()=>{stop();jump(i)},opt)
    b.addEventListener('keydown',e=>{
     if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return
     e.preventDefault()
     const k=keys[(i+(e.key==='ArrowRight'?1:3))%4]!
     k.focus({preventScroll:true});k.click()
    },opt)
   })
   signal.addEventListener('abort',()=>{cancelAnimationFrame(frame);stop();video.removeAttribute('src');video.load()})
   addEventListener('scroll',scroll,{signal,passive:true})
   addEventListener('resize',schedule,opt)
   select(0);paint()
   if(!compact&&!still){const timer=setTimeout(load,700);signal.addEventListener('abort',()=>clearTimeout(timer))}
  }
  reset()
  reduced.addEventListener('change',reset);mobile.addEventListener('change',reset)
  return ()=>{ctrl.abort();reduced.removeEventListener('change',reset);mobile.removeEventListener('change',reset)}
 },[])
 return <section className="show" ref={root} aria-label="Seçili projeler">
 <div id="pin"><div className="meter" aria-hidden="true"/><div className="layout"><div className="copy">
 <small>Burak Ünlüer &nbsp; / &nbsp; Eskişehir</small>
 <h1><span>Web tasarım ve</span><span><i>yapay zekâ</i></span><span>otomasyonu.</span></h1>
 <div className="fixedLinks"><Link prefetch={false} href="/iletisim/">Projenizi anlatın ↗</Link><Link prefetch={false} href="#hizmetler">Hizmetler ↓</Link></div>
 {rows.slice(0,4).map(([slug,name,title,,,action],i)=><div key={slug} className={'story'+(i===0?' active':'')}>
 <h2><Link prefetch={false} href={'/portfolyo/'+slug+'/'}>{name}</Link></h2><p>{title}</p>
 <Link prefetch={false} href={'/iletisim/?proje='+slug}>{action} ↗</Link></div>)}
 </div><div id="stage" aria-hidden="true"><canvas/><video playsInline muted preload="none" disablePictureInPicture/><small>Temsili sahne &nbsp; / &nbsp; <span id="count">01</span> — 04</small></div>
 <Link prefetch={false} className="poster" href={'/portfolyo/'+rows[selected]![0]+'/'}><Image unoptimized src="/kapak/cau-small.webp" alt="CAU INK projesi" width="828" height="462" fetchPriority="high"/></Link>
 </div><button hidden className="film" type="button">Filmi oynat</button><div id="bar" role="group" aria-label="Proje seçimi"><Link prefetch={false} href="/portfolyo/">Tüm projeler ↗</Link>
 {rows.slice(0,4).map(([slug,n],i)=><button key={slug} type="button" aria-pressed={i===0}><em>0{i+1}</em> {n}</button>)}</div>
 </div></section>
}
