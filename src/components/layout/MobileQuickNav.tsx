import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { pagePath, type Locale, type PageKey } from '../../content'
import type { Copy } from '../../types'

type IconName = 'home' | 'clock' | 'bell' | 'video' | 'more' | 'calendar' | 'gallery' | 'about' | 'visit' | 'support'

function NavIcon({ name }: { name: IconName }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, strokeWidth: 1.8 }

  return <svg className="mobile-quick-icon" viewBox="0 0 24 24" aria-hidden="true" {...common}>
    {name === 'home' && <><path d="m3 10 9-7 9 7" /><path d="M5.5 9v11h13V9M9 20v-6h6v6" /></>}
    {name === 'clock' && <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>}
    {name === 'bell' && <><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>}
    {name === 'video' && <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m10 9 5 3-5 3z" /></>}
    {name === 'more' && <><circle cx="5" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="19" cy="12" r="1" fill="currentColor" stroke="none" /></>}
    {name === 'calendar' && <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 10h18" /><path d="m9 15 2 2 4-4" /></>}
    {name === 'gallery' && <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="8.5" cy="9" r="1.5" /><path d="m4 17 5-5 3 3 3-4 5 6" /></>}
    {name === 'about' && <><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" /></>}
    {name === 'visit' && <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>}
    {name === 'support' && <><path d="M20.8 8.8c0 5.4-8.8 10.2-8.8 10.2S3.2 14.2 3.2 8.8A4.8 4.8 0 0 1 12 5.6a4.8 4.8 0 0 1 8.8 3.2Z" /></>}
  </svg>
}

export function MobileQuickNav({ locale, page, t }: { locale: Locale; page: PageKey; t: Copy }) {
  const location = useLocation()
  const [moreOpen, setMoreOpen] = useState(false)
  const morePages: PageKey[] = ['aktivitetet', 'rreth', 'vizita', 'kontribuo']
  const moreActive = morePages.includes(page)
  const galleryActive = page === 'rreth' && location.hash === '#gallery'
  const galleryPath = `${pagePath(locale, 'rreth')}#gallery`
  const menuItems: { label: string; href: string; icon: IconName; active: boolean }[] = [
    { label: t.nav.aktivitetet, href: pagePath(locale, 'aktivitetet'), icon: 'calendar', active: page === 'aktivitetet' },
    { label: t.nav.gallery, href: galleryPath, icon: 'gallery', active: galleryActive },
    { label: t.nav.rreth, href: pagePath(locale, 'rreth'), icon: 'about', active: page === 'rreth' && !galleryActive },
    { label: t.nav.vizita, href: pagePath(locale, 'vizita'), icon: 'visit', active: page === 'vizita' },
    { label: t.nav.kontribuo, href: pagePath(locale, 'kontribuo'), icon: 'support', active: page === 'kontribuo' },
  ]

  useEffect(() => setMoreOpen(false), [location.pathname, location.hash])
  useEffect(() => {
    if (!moreOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMoreOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [moreOpen])

  const primaryItems: { key: PageKey; icon: IconName }[] = [
    { key: 'home', icon: 'home' },
    { key: 'orari', icon: 'clock' },
    { key: 'njoftimet', icon: 'bell' },
    { key: 'videot', icon: 'video' },
  ]

  return <>
    {moreOpen && <button className="mobile-quick-backdrop" type="button" aria-label={t.closeMenu} onClick={() => setMoreOpen(false)} />}
    <nav className="mobile-quick" aria-label={t.menu}>
      {moreOpen && <div className="mobile-quick-menu" role="menu">
        {menuItems.map((item) => <Link
          key={item.label}
          to={item.href}
          role="menuitem"
          className={item.active ? 'mobile-quick-menu-link active' : 'mobile-quick-menu-link'}
          aria-current={item.active ? 'page' : undefined}
        ><NavIcon name={item.icon} /><span>{item.label}</span></Link>)}
      </div>}
      {primaryItems.map(({ key, icon }) => <Link
        key={key}
        to={pagePath(locale, key)}
        className={page === key ? 'mobile-quick-link active' : 'mobile-quick-link'}
        aria-current={page === key ? 'page' : undefined}
        onClick={() => {
          if (key === 'home' && page === 'home') window.scrollTo({ top: 0, behavior: 'smooth' })
        }}
      ><NavIcon name={icon} /><span>{t.nav[key]}</span></Link>)}
      <button
        className={moreOpen || moreActive ? 'mobile-quick-link mobile-quick-more active' : 'mobile-quick-link mobile-quick-more'}
        type="button"
        aria-haspopup="menu"
        aria-expanded={moreOpen}
        aria-label={moreOpen ? t.closeMenu : t.nav.more}
        onClick={() => setMoreOpen((open) => !open)}
      ><NavIcon name="more" /><span>{t.nav.more}</span></button>
    </nav>
  </>
}
