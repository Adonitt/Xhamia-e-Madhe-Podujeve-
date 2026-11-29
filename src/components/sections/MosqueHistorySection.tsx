import type { Copy } from '../../types'
import { SectionHeading } from '../shared/SectionHeading'

const historySources = {
  foundation: 'https://infokomuna.com/m/sq/lajme/iu-vu-gurethemeli-xhamise-se-madhe-ne-podujeve-',
}

export function MosqueHistorySection({ t }: { t: Copy }) {
  return <section className="section section-mosque-history">
    <div className="container">
      <SectionHeading eyebrow={t.historyEyebrow} title={t.historyTitle} intro={t.historyIntro} />
      <ol className="mosque-history-timeline">
        {t.historyItems.map((item, index) => <li className="mosque-history-item" key={item.title}>
          <span className="mosque-history-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <article className="mosque-history-card"><h3>{item.title}</h3><p>{item.text}</p></article>
        </li>)}
      </ol>
      <div className="mosque-history-sources">
        <span>{t.historySourcesLabel}</span>
        <a href={historySources.foundation} target="_blank" rel="noopener noreferrer">{t.historySourceFoundation}</a>
      </div>
    </div>
  </section>
}
