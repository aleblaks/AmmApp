import type { CSSProperties } from 'react'
import { TLink as Link } from './TLink'
import { Phone } from './Phone'
import { useT, type Bi } from './lang'
import { apps, iosStoreUrl, androidStoreUrl, androidComingSoonText, detectOS } from './apps'
import { AppIcon } from './AppIcon'

function AppleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M11.18 8.1c-.01-1.63 1.33-2.42 1.39-2.46-.76-1.11-1.94-1.26-2.36-1.27-1-.1-1.96.59-2.47.59-.51 0-1.29-.58-2.12-.56-1.09.02-2.09.63-2.65 1.59-1.14 1.97-.29 4.87.81 6.47.54.78 1.18 1.65 2.02 1.62.81-.03 1.12-.52 2.1-.52.98 0 1.26.52 2.12.5.88-.01 1.43-.79 1.96-1.57.62-.9.87-1.78.89-1.83-.02-.01-1.69-.65-1.69-2.56zM9.77 3.56c.45-.54.75-1.3.67-2.06-.64.03-1.43.43-1.89.97-.41.47-.77 1.24-.68 1.97.72.06 1.45-.36 1.9-.88z"/>
    </svg>
  )
}

function AndroidIcon() {
  return <span className="material-symbols-outlined card-platform-icon" aria-hidden>android</span>
}

type Status = 'live' | 'soon'

interface AppShowcase {
  slug: string
  name: string
  status: Status
  accent: string
  shot: string
  tagline: Bi
  features: Bi[]
}

const SHOWCASE: AppShowcase[] = [
  {
    slug: 'airportshift',
    name: 'AirportShift',
    status: 'live',
    accent: '#0a84ff',
    shot: 'as-hero',
    tagline: {
      it: 'I tuoi turni Aviation Service, dal PDF al calendario. I turni restano sul telefono.',
      en: 'Your Aviation Service shifts, from PDF to calendar. Your shifts stay on your phone.',
    },
    features: [
      { it: 'Importa i turni dal PDF', en: 'Import shifts from PDF' },
      { it: 'Ore, straordinari e fasce orarie già contati', en: 'Hours, overtime and time bands already counted' },
      { it: 'Condividi con un collega via QR', en: 'Share with a colleague via QR' },
      { it: 'Widget, Live Activity, Apple Watch e Wear OS', en: 'Widgets, Live Activity, Apple Watch and Wear OS' },
      { it: 'Nessun account, nessun tracciamento', en: 'No account, no tracking' },
    ],
  },
  {
    slug: 'balancelife',
    name: 'Balance Life',
    status: 'live',
    accent: '#30d158',
    shot: 'bl-hero',
    tagline: {
      it: "Traccia ciò che fai, pianifica ciò che conta e raggiungi i tuoi obiettivi, un'attività alla volta.",
      en: 'Track what you do, plan what matters, and reach your goals, one activity at a time.',
    },
    features: [
      { it: 'Cronometro dal vivo per ogni attività', en: 'Live timer for every activity' },
      { it: 'Libri, serie TV e allenamenti con i loro dettagli', en: 'Books, TV shows and workouts with their details' },
      { it: 'Obiettivi e orari settimanali', en: 'Weekly goals and schedules' },
      { it: 'Trends per settimana, mese e anno', en: 'Trends by week, month and year' },
      { it: 'Funziona offline, nessun account', en: 'Works offline, no account' },
    ],
  },
]

export function Apps() {
  const t = useT()
  const os = detectOS()
  return (
    <>
      <section className="apps-page-head">
        <h1>{t({ it: 'Le nostre app', en: 'Our apps' })}</h1>
        <p className="apps-page-sub">
          {t({
            it: 'Due app, per iPhone e Android. Nessun account, nessun tracciamento.',
            en: 'Two apps, for iPhone and Android. No account, no tracking.',
          })}
        </p>
      </section>

      <section className="apps-grid" aria-label="Apps">
        {SHOWCASE.map((app) => (
          <article key={app.slug} className={`app-card ${app.status === 'soon' ? 'soon' : ''}`} style={{ '--fx-accent': app.accent } as CSSProperties}>
            {app.status === 'live' && apps[app.slug] && (
              <Link to={`/${app.slug}/features`} className="card-cover-link" aria-label={app.name} tabIndex={-1} />
            )}
            {app.status === 'live' && apps[app.slug] && (
              <div className="card-platforms">
                <a href={iosStoreUrl(apps[app.slug].store.iosAppId)} target="_blank" rel="noopener noreferrer" aria-label="App Store">
                  <AppleIcon />
                </a>
                {apps[app.slug].store.androidComingSoon ? (
                  <span className="card-platform-disabled" aria-label={t(androidComingSoonText)} title={t(androidComingSoonText)}>
                    <AndroidIcon />
                  </span>
                ) : (
                  <a href={androidStoreUrl(apps[app.slug].store.androidPackage)} target="_blank" rel="noopener noreferrer" aria-label="Google Play">
                    <AndroidIcon />
                  </a>
                )}
              </div>
            )}
            <div className="app-card-head">
              <AppIcon app={app.slug} alt={app.name} className="app-icon-img" style={{ viewTransitionName: `icon-${app.slug}` }} />
              <div style={{ flex: 1 }}>
                <h3>{app.name}</h3>
                <span className={`badge ${app.status === 'live' ? 'badge-live' : 'badge-soon'}`}>
                  {app.status === 'live'
                    ? t({ it: 'Disponibile', en: 'Available' })
                    : t({ it: 'In arrivo', en: 'Coming soon' })}
                </span>
              </div>
            </div>

            <p className="tagline">{t(app.tagline)}</p>

            <ul className="app-features">
              {app.features.map((f, i) => (
                <li key={i}>{t(f)}</li>
              ))}
            </ul>

            <div className="app-card-actions">
              {app.status === 'live' ? (
                <>
                  {apps[app.slug] && (() => {
                    const entry = apps[app.slug]
                    const androidUnavailable = os === 'android' && entry.store.androidComingSoon
                    const storeUrl = androidUnavailable
                      ? null
                      : os === 'android'
                        ? androidStoreUrl(entry.store.androidPackage)
                        : iosStoreUrl(entry.store.iosAppId)
                    return (
                      <div className="card-cta-row">
                        {androidUnavailable ? (
                          <span className="btn btn-primary btn-disabled" aria-disabled="true">
                            {t(androidComingSoonText)}
                          </span>
                        ) : (
                          <a href={storeUrl!} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                            {t({ it: "Scarica l'app", en: 'Get the app' })}
                          </a>
                        )}
                        <Link to={`/${app.slug}/features`} className="btn btn-ghost">
                          {t({ it: 'Scopri di più', en: 'Learn more' })}
                        </Link>
                      </div>
                    )
                  })()}
                  <div className="card-doc-links">
                    <Link to={`/${app.slug}/privacy`} className="card-doc-link">
                      Privacy
                    </Link>
                    <span className="card-doc-sep">·</span>
                    <Link to={`/${app.slug}/support`} className="card-doc-link">
                      {t({ it: 'Assistenza', en: 'Support' })}
                    </Link>
                  </div>
                </>
              ) : (
                <span className="muted small">
                  {t({ it: 'Pagine privacy e assistenza in arrivo.', en: 'Privacy and support pages coming soon.' })}
                </span>
              )}
            </div>
            <div className="app-card-shot" aria-hidden>
              <Phone name={app.shot} alt="" vt={`phone-${app.slug}`} />
            </div>
          </article>
        ))}
      </section>
    </>
  )
}
