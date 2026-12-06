import { Link } from 'react-router-dom'
import { pagePath, type Locale } from '../../content'
import { mosqueConfig } from '../../config'
import type { Copy } from '../../types'
import { InstallAppPopup } from './InstallAppPopup'

export function Footer({ locale, t }: { locale: Locale; t: Copy }) {
  return <><footer className="site-footer"><div className="container footer-grid">
    <div className="footer-brand"><Link className="brand" to={pagePath(locale, 'home')}><img className="brand-logo" src="/assets/xhamia-logo.png" alt="" /><span className="brand-text"><strong>{locale === 'sq' ? 'Xhamia e Madhe' : 'The Grand Mosque'}</strong><small>{t.brandTag}</small></span></Link><p>{t.footerText}</p></div>
    <div><h2>{t.footerExplore}</h2><ul>{(['home', 'orari', 'aktivitetet', 'njoftimet', 'videot', 'rreth', 'vizita', 'kontribuo'] as const).map((key) => <li key={key}><Link to={pagePath(locale, key)}>{t.nav[key]}</Link></li>)}<li><Link to={`${pagePath(locale, 'rreth')}#gallery`}>{t.nav.gallery}</Link></li></ul></div>
    <div><h2>{t.footerInfo}</h2><ul><li><a href={mosqueConfig.bikCalendarUrl} target="_blank" rel="noopener noreferrer">{t.sourceBik}</a></li><li><a href="https://www.facebook.com/profile.php?id=100080700156509" target="_blank" rel="noopener noreferrer">{t.facebookPage}</a></li></ul></div>
    <div className="footer-address"><span>{t.addressLabel}</span><p>{locale === 'sq' ? mosqueConfig.address : mosqueConfig.addressEn}</p></div>
  </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} {mosqueConfig.name}. {t.copyright}</span><span>Podujevë · Kosovë</span></div></footer><InstallAppPopup t={t} /></>
}
