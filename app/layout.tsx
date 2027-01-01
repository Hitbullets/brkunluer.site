import type { Metadata } from 'next'
import { GeistSans as geistSans } from 'geist/font/sans'
import { GeistMono as geistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/layout/theme-provider'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { SiteConfig } from '@/lib/site'
import { PersonJsonLd, WebSiteJsonLd } from '@/components/layout/json-ld'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SiteConfig.url),
  alternates: { canonical: '/' },
  title: {
    default: SiteConfig.title,
    template: '%s \u2014 ' + SiteConfig.name,
  },
  description: SiteConfig.description,
  keywords: [...SiteConfig.keywords],
  authors: [{ name: SiteConfig.name }],
  creator: SiteConfig.name,
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: SiteConfig.url,
    siteName: SiteConfig.name,
    title: SiteConfig.title,
    description: SiteConfig.description,
    images: [{ url: SiteConfig.ogImage, width: 1672, height: 948, alt: SiteConfig.title }],
  },
  twitter: {
    card: 'summary_large_image',
    title: SiteConfig.title,
    description: SiteConfig.description,
    images: [SiteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='tr' suppressHydrationWarning>
      <body className={`${geistSans.className} ${geistMono.variable} ${geistSans.variable} min-h-dvh flex flex-col antialiased`}>
        <PersonJsonLd />
        <WebSiteJsonLd />
        <ThemeProvider
          attribute='class'
          defaultTheme='system'
          enableSystem
          disableTransitionOnChange
        >
          <a
            href='#content'
            className='sr-only focus:not-sr-only focus:absolute focus:z-50 focus:px-4 focus:py-2 focus:bg-background focus:text-foreground focus:rounded-md'
          >
            İçeriğe Git
          </a>
          <Header />
          <main id='content' className='flex-1'>
            {children}
          </main>
          <Footer />
        </ThemeProvider>
        {process.env.VERCEL && !process.env.NEXT_PUBLIC_HOSTINGER_STATIC ? <Analytics /> : null}
      </body>
    </html>
  )
}
