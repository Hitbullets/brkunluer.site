'use client'
import Image from 'next/image'
import Link from 'next/link'
import {useState} from 'react'
export function Mascot(){
 const [step,set]=useState(0)
 return <div className="mascot"><button type="button" onClick={()=>set((step+1)%4)}>
 <Image unoptimized src="/kapak/findik-universe.webp" loading="lazy" width="826" height="465" alt=""/>
 <span aria-live="polite">{['Fındık’a dokun ↗','Biletin hazır. Tramvaya bin →','Son durak! Albümü aç →','Anı kartını kazandın. Yeniden başla ↺'][step]}</span>
 <i style={{width:step*100/3+'%'}}/></button>
 <div><small>03 / Etkileşimli maskot</small><h2>Fındık Universe</h2><p>Bir çıkartmadan doğan küçük kâşif. Fındık’a dokunarak tramvay macerasının kısa tanıtımını dene.</p><Link prefetch={false} href="/portfolyo/findik-universe/">Projeyi incele ↗</Link></div></div>
}
