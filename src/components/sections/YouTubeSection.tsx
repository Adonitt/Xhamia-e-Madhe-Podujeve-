import { useState } from 'react'
import { Link } from 'react-router-dom'
import { pagePath, type Locale } from '../../content'
import type { Copy } from '../../types'
import { SectionHeading } from '../shared/SectionHeading'

const channelUrl = ''
const videoLinkPlaceholder = 'https://www.youtube.com/'

type YouTubeVideo = {
  image: string
  title: { sq: string; en: string }
  category: { sq: string; en: string }
  publishedAt?: string
  url?: string
}

const videos: YouTubeVideo[] = [
  { image: '/assets/foto 1 brenda.jpeg', title: { sq: 'Ligjëratë e së dielës', en: 'Sunday lecture' }, category: { sq: 'Ligjëratë', en: 'Lecture' } },
  { image: '/assets/foto 2 brenda.jpeg', title: { sq: 'Një mësim për jetën e përditshme', en: 'A lesson for everyday life' }, category: { sq: 'Mësim', en: 'Lesson' } },
  { image: '/assets/foto 1 jashte.jpeg', title: { sq: 'Momente nga jeta në xhami', en: 'Moments from mosque life' }, category: { sq: 'Aktivitet', en: 'Activity' } },
  { image: '/assets/foto 2 brenda.jpeg', title: { sq: 'Bisedë me xhematin', en: 'A conversation with the congregation' }, category: { sq: 'Bashkësia', en: 'Community' } },
  { image: "/assets/abdes'hanja 1.jpg", title: { sq: 'Përgatitja për namaz', en: 'Preparing for prayer' }, category: { sq: 'Udhëzim', en: 'Guidance' } },
  { image: '/assets/foto 2 jashte.jpeg', title: { sq: 'Njihuni me Xhaminë e Madhe', en: 'Get to know the Grand Mosque' }, category: { sq: 'Xhamia', en: 'The mosque' } },
  { image: '/assets/foto 1 brenda.jpeg', title: { sq: 'Pyetje dhe përgjigje pas ligjëratës', en: 'Questions after the lecture' }, category: { sq: 'Ligjëratë', en: 'Lecture' } },
  { image: '/assets/foto 2 brenda.jpeg', title: { sq: 'Mësime dhe këshilla për të rinjtë', en: 'Lessons and advice for young people' }, category: { sq: 'Të rinjtë', en: 'Young people' } },
  { image: '/assets/foto 1 jashte.jpeg', title: { sq: 'Pamje nga një aktivitet i komunitetit', en: 'Scenes from a community activity' }, category: { sq: 'Aktivitet', en: 'Activity' } },
  { image: '/assets/foto 2 jashte.jpeg', title: { sq: 'Një ditë në Xhaminë e Madhe', en: 'A day at the Grand Mosque' }, category: { sq: 'Bashkësia', en: 'Community' } },
  { image: '/assets/foto 2 jashte.jpeg', title: { sq: 'Një ditë në Xhaminë e Madhe', en: 'A day at the Grand Mosque' }, category: { sq: 'Bashkësia', en: 'Community' } }
]

function VideoCard({ video, locale, label, publishedLabel, datePending }: { video: YouTubeVideo; locale: Locale; label: string; publishedLabel: string; datePending: string }) {
  const content = <>
    <div className="youtube-card-image">
      <img src={video.image} alt="" loading="lazy" />
      <span className="youtube-sample-tag">{label}</span>
      <span className="youtube-play" aria-hidden="true"><span /></span>
    </div>
    <div className="youtube-card-copy">
      <span className="youtube-card-category">{video.category[locale]}</span>
      <h3>{video.title[locale]}</h3>
      <div className="youtube-card-published">
        <span>{publishedLabel}</span>
        <time dateTime={video.publishedAt || undefined}>{video.publishedAt || datePending}</time>
      </div>
    </div>
  </>

  return <a
    className="youtube-card youtube-card-body youtube-card-linked"
    href={video.url || videoLinkPlaceholder}
    target="_blank"
    rel="noreferrer"
  >{content}</a>
}

export function YouTubeCallout({ locale, t }: { locale: Locale; t: Copy }) {
  return <section className="section section-youtube section-youtube-callout" id="youtube">
    <div className="container">
      <SectionHeading
        eyebrow={t.youtubeEyebrow}
        title={t.youtubeHomeTitle}
        intro={t.youtubeHomeIntro}
        action={<Link className="button button-bronze youtube-channel-link" to={pagePath(locale, 'videot')}>{t.youtubeVideosButton}</Link>}
      />
    </div>
  </section>
}

export function YouTubeVideosSection({ locale, t }: { locale: Locale; t: Copy }) {
  const [visibleCount, setVisibleCount] = useState(6)
  const visibleVideos = videos.slice(0, visibleCount)
  const channelAction = channelUrl
    ? <a className="button button-bronze youtube-channel-link" href={channelUrl} target="_blank" rel="noreferrer">{t.youtubeChannelLink}</a>
    : <button className="button button-bronze youtube-channel-link" type="button" disabled title={t.youtubeChannelPending}>{t.youtubeChannelLink}</button>

  return <section className="section section-youtube" id="youtube">
    <div className="container">
      <SectionHeading eyebrow={t.youtubeEyebrow} title={t.youtubeTitle} intro={t.youtubeIntro} action={channelAction} />
      <div className="youtube-grid">
        {visibleVideos.map((video, index) => <VideoCard
          key={`${video.title.sq}-${index}`}
          video={video}
          locale={locale}
          label={t.youtubeSample}
          publishedLabel={t.youtubePublishedAt}
          datePending={t.youtubeDatePending}
        />)}
      </div>
      {visibleCount < videos.length && <button
        className="button button-dark youtube-more"
        type="button"
        onClick={() => setVisibleCount((current) => Math.min(current + 6, videos.length))}
      >{t.youtubeShowMore}</button>}
      <p className="youtube-pending-note">{t.youtubePendingNote}</p>
    </div>
  </section>
}
