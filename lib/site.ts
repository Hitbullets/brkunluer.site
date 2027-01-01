export const SiteConfig = {
  name: 'Burak Ünlüer',
  shortName: 'brkunluer',
  title: 'Burak Ünlüer | Web Tasarım ve Yapay Zekâ Otomasyonu',
  description:
    'Eskişehir’de işletmeler için web siteleri, randevu sistemleri ve insan onaylı yapay zekâ otomasyonları geliştiriyorum.',
  url: 'https://brkunluer.site',
  ogImage: '/og/default.png',
  keywords: [
    'AI Factory',
    'AI ürün geliştirme',
    'AI product development',
    'agent engineering',
    'ajan mühendisliği',
    'prompt systems',
    'AI workflow',
    'iş akışı otomasyonu',
    'yapay zekâ',
    'dijital ürün',
    'otomasyon',
    'prompt engineering',
    'workflow design',
  ],
  author: {
    name: 'Burak Ünlüer',
    role: 'AI Ürün Geliştirici / Sistem Kurucu',
    bio: 'İş akışlarını netleştirip insan kontrolüyle çalışan AI prototiplerine ve dijital ürünlere dönüştürüyorum.',
    email: 'mail@brkunluer.site',
  },
  nav: [
    { label: 'Portföy', href: '/portfolyo' },
    { label: 'AI Factory', href: '/ai-factory' },
    { label: 'Yayınlar', href: '/yazilar' },
    { label: 'Hakkımda', href: '/hakkinda' },
    { label: 'İletişim', href: '/iletisim' },
  ],
  social: {
    github: 'https://github.com/Hitbullets',
    twitter: 'https://x.com/brkunluer',
    instagram: 'https://www.instagram.com/brkunluer',
  },
} as const

export type SiteConfigType = typeof SiteConfig
