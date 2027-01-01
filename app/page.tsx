import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowUpRight, ArrowRight } from 'lucide-react'
import { Container } from '@/components/layout/container'

const services: Array<[string, string, string]> = [
  ['Web tasarım', 'Hizmetlerinizi anlatan, ziyaretçiyi randevuya veya teklif talebine yönlendiren mobil uyumlu siteler.', '/portfolyo/cau-ink'],
  ['Yapay zekâ otomasyonu', 'Gelen talepleri sınıflandıran, eksik bilgileri bulan ve onayınıza yanıt taslağı sunan iş akışları.', '/ai-is-akisi-sprinti'],
  ['Dijital ürün geliştirme', 'Ekibinizin günlük işine göre tasarlanmış müşteri takip ekranları, yönetim panelleri ve özel yazılımlar.', '/portfolyo/inkos'],
  ['Yerel görünürlük', 'Google İşletme Profilinizde hizmet, adres ve çalışma saati düzeni. Web sitenizde arama ve yol tarifi takibi.', '/iletisim'],
]

export default function Home() {
  return (
    <Container className="folio">
      <section className="intro">
        <div>
          <p className="stamp">Burak Ünlüer &nbsp; / &nbsp; Eskişehir</p>
          <h1>Web tasarım <br />ve <em>yapay zekâ</em><br />otomasyonu.</h1>
          <p className="lead">İşletmeniz için web siteleri geliştiriyor, ilk müşteri mesajından randevu takibine kadar tekrar eden işleri otomatikleştiriyorum.</p>
          <div className="actions">
            <Link href="/iletisim">Projenizi anlatın <ArrowUpRight /></Link>
            <a href="#hizmetler">Hizmetler <ArrowDown /></a>
          </div>
        </div>
        <Link href="/hakkinda" className="portrait">
          <Image src="/images/portraits/burak-portrait-wide.jpeg" alt="Burak Ünlüer" width={1122} height={1401} preload />
          <span>Hakkımda <ArrowUpRight /></span>
        </Link>
      </section>
      <section id="hizmetler" className="offer">
        <h2 className="stamp">01 &nbsp; / &nbsp; Hizmetler</h2>
        {services.map(([name, detail, href]) => (
          <Link key={name} href={href}><h3>{name}</h3><p>{detail}</p><ArrowUpRight /></Link>
        ))}
      </section>
      <section className="work">
        <div>
          <p className="stamp">02 &nbsp; / &nbsp; Seçili proje</p>
          <h2>InkOS</h2>
          <p className="lead">Bir dövme fikri uygulanabilir bir şablona nasıl dönüşür? InkOS’ta sanatçı vücut bölgesini seçiyor, tasarımı düzenliyor ve baskıdan önce ölçüyü kontrol ediyor.</p>
          <Link href="/portfolyo/inkos">Projeyi incele <ArrowRight /></Link>
        </div>
        <Image src="/images/projects/covers/inkos-mockup.png" alt="InkOS tasarım arayüzü" width={1200} height={800} />
      </section>
    </Container>
  )
}
