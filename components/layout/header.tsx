'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useSyncExternalStore } from 'react'
import { ArrowRight, ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { useTheme } from 'next-themes'
import { SiteConfig } from '@/lib/site'

function subscribeToTheme(callback: () => void) {
  const observer = new MutationObserver(callback)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  return () => observer.disconnect()
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains('dark')
}

export function Header() {
  const { setTheme } = useTheme()
  const isDark = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, () => false)
  const pathname = usePathname()
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  const themeLabel = isDark ? 'Aydınlık moda geç' : 'Karanlık moda geç'
  const active = (href: string) => pathname === href || pathname.startsWith(href + '/')

  function closeMenu() {
    dialog.current?.close()
  }

  useEffect(() => {
    closeMenu()
  }, [pathname])

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1280px)')
    const onResize = () => { if (media.matches) closeMenu() }
    const onScroll = () => { if (header.current) header.current.dataset.scrolled = String(window.scrollY > 24) }
    media.addEventListener('change', onResize)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      media.removeEventListener('change', onResize)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <header ref={header} className='studio-header motion-nav sticky top-0 z-50'>
      <nav className='motion-nav-shell' aria-label='Ana menü'>
        <Link prefetch={false} href='/' className='motion-nav-brand' aria-label='Burak Ünlüer, ana sayfa'>
          <span className='motion-nav-mark' aria-hidden='true'>B<span>Ü</span><i /></span>
          <span className='motion-nav-wordmark'>
            <span>Burak Ünlüer</span>
            <small>AI FACTORY / STUDIO</small>
          </span>
        </Link>
        <div className='motion-nav-links'>
          {SiteConfig.nav.map(item => (
            <Link key={item.href} href={item.href} prefetch={false}
              aria-current={active(item.href) ? 'page' : undefined}
              className='motion-nav-link'>{item.label}</Link>
          ))}
        </div>
        <div className='motion-nav-actions'>
          <button type='button' className='motion-nav-icon' aria-label={themeLabel}
            onClick={() => setTheme(isDark ? 'light' : 'dark')}>
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link prefetch={false} href='/iletisim' className='studio-header-cta motion-nav-cta'>
            <span>Proje başlat</span><ArrowUpRight size={17} aria-hidden='true' />
          </Link>
          <button type='button' ref={trigger} className='motion-nav-icon motion-nav-menu'
            aria-label='Menüyü aç' aria-haspopup='dialog' aria-controls='motion-mobile-menu'
            onClick={() => {
              dialog.current?.showModal()
              document.documentElement.classList.add('motion-menu-open')
            }}><Menu size={23} /></button>
        </div>
      </nav>
      <dialog ref={dialog} id='motion-mobile-menu' className='motion-nav-dialog'
        aria-label='Mobil navigasyon'
        onClose={() => {
          document.documentElement.classList.remove('motion-menu-open')
          trigger.current?.focus({ preventScroll: true })
        }}>
        <div className='motion-nav-dialog-top'>
          <span>Burak Ünlüer <small>AI FACTORY / STUDIO</small></span>
          <button type='button' className='motion-nav-icon' onClick={closeMenu} aria-label='Menüyü kapat' autoFocus><X size={25} /></button>
        </div>
        <nav aria-label='Mobil menü bağlantıları' className='motion-nav-dialog-links'>
          <Link href='/' prefetch={false} onClick={closeMenu} aria-current={pathname === '/' ? 'page' : undefined}>Ana sayfa <ArrowRight size={20} /></Link>
          {SiteConfig.nav.map(item => (
            <Link key={item.href} href={item.href} prefetch={false} onClick={closeMenu}
              aria-current={active(item.href) ? 'page' : undefined}>{item.label}<ArrowRight size={20} /></Link>
          ))}
        </nav>
        <Link href='/iletisim' prefetch={false} onClick={closeMenu} className='studio-header-mobile-cta motion-nav-dialog-cta'>Proje başlat <ArrowUpRight size={21} /></Link>
      </dialog>
    </header>
  )
}
