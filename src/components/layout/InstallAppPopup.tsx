import { useEffect, useState } from 'react'
import type { Copy } from '../../types'

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>
}

export function InstallAppPopup({ t }: { t: Copy }) {
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null)
  const [visible, setVisible] = useState(false)
  const [isInstalled, setIsInstalled] = useState(false)

  useEffect(() => {
    const standalone = window.matchMedia('(display-mode: standalone)').matches
      || Boolean((navigator as Navigator & { standalone?: boolean }).standalone)
    setIsInstalled(standalone)

    const onBeforeInstall = (event: Event) => {
      event.preventDefault()
      setInstallPrompt(event as InstallPromptEvent)
    }
    const onInstalled = () => {
      setIsInstalled(true)
      setVisible(false)
    }

    window.addEventListener('beforeinstallprompt', onBeforeInstall)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  const installApp = async () => {
    if (!installPrompt) return
    await installPrompt.prompt()
    const choice = await installPrompt.userChoice
    setInstallPrompt(null)
    if (choice.outcome === 'accepted') setVisible(false)
  }

  if (isInstalled) return null

  return <>
    {!visible && <button
      className="install-launcher"
      type="button"
      onClick={() => setVisible(true)}
      aria-label={t.installAppNavAria}
      title={t.installAppNavLabel}
      aria-controls="install-popup-panel"
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="2.7"/><path d="M12 16V8m0 0-3 3m3-3 3 3"/></svg>
    </button>}
    {visible && <aside id="install-popup-panel" className="install-popup" role="dialog" aria-labelledby="install-popup-title" aria-describedby="install-popup-copy">
    <svg className="install-popup-orbit" viewBox="0 0 180 124" fill="none" aria-hidden="true">
      <path d="M124 14a35 35 0 1 0 37 51 40 40 0 1 1-37-51Z" fill="currentColor" opacity=".9" />
      <path d="m82 24 3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7Zm62 52 2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" fill="currentColor" />
      <circle cx="105" cy="77" r="2" fill="currentColor" /><circle cx="168" cy="31" r="1.6" fill="currentColor" />
    </svg>
    <button className="install-popup-close" type="button" onClick={() => setVisible(false)} aria-label={t.installAppClose}>
      <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" /></svg>
    </button>
    <div className="install-popup-heading">
      <span className="install-popup-icon" aria-hidden="true">
        <svg viewBox="0 0 64 64" fill="none">
          <rect x="16" y="7" width="31" height="50" rx="8" fill="#183b41" stroke="#f0d6a7" strokeWidth="2.5" />
          <path d="M25 14h13M28 49h7" stroke="#f0d6a7" strokeWidth="2.5" strokeLinecap="round" />
          <path d="m49 15 2.6 5.4L57 23l-5.4 2.6L49 31l-2.6-5.4L41 23l5.4-2.6L49 15Z" fill="#f0d6a7" />
          <circle cx="12" cy="37" r="3" fill="#d99570" />
        </svg>
      </span>
      <div>
        <span className="install-popup-eyebrow">{t.installAppEyebrow}</span>
        <h2 id="install-popup-title">{t.installAppTitle}</h2>
      </div>
    </div>
    <p className="install-popup-copy" id="install-popup-copy">{t.installAppText}</p>
    <div className="install-popup-steps">
      <section className="install-step-card">
        <span className="install-step-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M12 15V3m0 0L8 7m4-4 4 4" /></svg></span>
        <div><h3>{t.installAppIphoneTitle}</h3><ol><li>{t.installAppIphoneStepOne}</li><li>{t.installAppIphoneStepTwo}</li></ol></div>
      </section>
      <section className="install-step-card">
        <span className="install-step-icon install-step-icon-android" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><rect x="6" y="3" width="12" height="18" rx="3" /><path d="M9 6h6m-4 12h2" /><circle cx="19.5" cy="5" r=".8" fill="currentColor" stroke="none" /><circle cx="21" cy="8" r=".8" fill="currentColor" stroke="none" /></svg></span>
        <div><h3>{t.installAppAndroidTitle}</h3><ol><li>{t.installAppAndroidStepOne}</li><li>{t.installAppAndroidStepTwo}</li></ol></div>
      </section>
    </div>
    {installPrompt
      ? <button className="install-popup-action" type="button" onClick={installApp}><span>{t.installAppButton}</span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v9m0 0 3.5-3.5M10 12 6.5 8.5M4 13.5v2A1.5 1.5 0 0 0 5.5 17h9a1.5 1.5 0 0 0 1.5-1.5v-2" /></svg></button>
      : <p className="install-popup-manual-note">{t.installAppManualNote}</p>}
    <span className="install-popup-spark install-popup-spark-one" aria-hidden="true">✦</span>
    <span className="install-popup-spark install-popup-spark-two" aria-hidden="true">✧</span>
    </aside>}
  </>
}
