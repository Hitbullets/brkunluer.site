import Image from 'next/image'
import Link from 'next/link'
import rows from '@/lib/projeler.json'
export const metadata={title:'Portföy | Web, SaaS ve yapay zekâ projeleri',description:'Burak Ünlüer’in web siteleri, yapay zekâ asistanları ve sektörel otomasyon çalışmalarını inceleyin.',alternates:{canonical:'/portfolyo/'}}
export default function Portfolio(){
return <div className="catalog"><small>Burak Ünlüer / 25 çalışma</small><h1>Portföy</h1>
{[['Öne çıkanlar',0,4],['AI asistanları ve maskot',4,7],['Diğer projeler',7,25]].map(([label,a,b])=><section key={label}><h2>{label}</h2><div>{rows.slice(Number(a),Number(b)).map(([s,n,t,c,d,cta])=><article key={s}>
<Link prefetch={false} href={'/portfolyo/'+s+'/'}><Image unoptimized src={'/kapak/'+s+'.webp'} alt="" width="800" height="450" loading={s==='cau-ink'?'eager':'lazy'}/><small>{c}</small><h3>{n} ↗</h3></Link><strong>{t}</strong><p>{d}</p><Link prefetch={false} href={'/iletisim/?proje='+s}>{cta} ↗</Link></article>)}</div></section>)}
<p>Kapaklar temsili tasarımlardır.</p></div>}
