import { Vitrin } from '@/components/home/vitrin'
import { Mascot } from '@/components/home/mascot'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Container } from '@/components/layout/container'

const services: Array<[string, string, string]> = [
  ['Web tasarım', 'Hizmetlerinizi anlatan, ziyaretçiyi randevuya veya teklif talebine yönlendiren mobil uyumlu siteler.', '/portfolyo/cau-ink'],
  ['Yapay zekâ otomasyonu', 'Gelen talepleri sınıflandıran, eksik bilgileri bulan ve onayınıza yanıt taslağı sunan iş akışları.', '/ai-is-akisi-sprinti'],
  ['Dijital ürün geliştirme', 'Ekibinizin günlük işine göre tasarlanmış müşteri takip ekranları, yönetim panelleri ve özel yazılımlar.', '/portfolyo/inkos'],
  ['Yerel görünürlük', 'Google İşletme Profilinizde hizmet, adres ve çalışma saati düzeni. Web sitenizde arama ve yol tarifi takibi.', '/iletisim'],
]

export default function Home() {
  return (
    <><Vitrin/><Container className="folio">
      <section id="hizmetler" className="offer">
        <h2 className="stamp">01 &nbsp; / &nbsp; Hizmetler</h2>
        {services.map(([name, detail, href]) => (
          <Link prefetch={false} key={name} href={href}><h3>{name}</h3><p>{detail}</p><ArrowUpRight /></Link>
        ))}
      </section>
      <section className="work">
        <div>
          <p className="stamp">02 &nbsp; / &nbsp; Seçili proje</p>
          <h2>InkOS</h2>
          <p className="lead">Bir dövme fikri uygulanabilir bir şablona nasıl dönüşür? InkOS’ta sanatçı vücut bölgesini seçiyor, tasarımı düzenliyor ve baskıdan önce ölçüyü kontrol ediyor.</p>
          <Link prefetch={false} href="/portfolyo/inkos">Projeyi incele <ArrowRight /></Link>
        </div>
        <Image src="/images/projects/covers/inkos-mockup.webp" alt="InkOS tasarım arayüzü" width={1200} height={800} />
      </section>
    <Mascot/><div className="more"><Link prefetch={false} href="/portfolyo/">25 projeyi incele ↗</Link><Link prefetch={false} href="/ai-is-akisi-sprinti/">Üç günlük sprint ↗</Link><Link prefetch={false} href="/hakkinda/">Hakkımda ↗</Link></div></Container></>
  )
}
