import { useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { before, days, tbc } from '@/data/schedule'
import { events, segments } from '@/data/events'
import NotFound from '@/pages/NotFound'
import './EventDetail.css'

// All the schedule entries of an event, plus any pre-fest / to-be-confirmed placement
const placeOf = (no) => {
  const rows = []
  for (const d of days) {
    for (const s of d.slots) if (s.no === no) rows.push({ day: d, ...s })
  }
  const pre = before.sports.find((x) => x.no === no)
  const prelim = before.prelims.rows.find((x) => x.no === no)
  const tentative = tbc.find((x) => x.no === no && !x.title)
  return { rows, pre, prelim, tentative }
}

function Moon({ phase }) {
  return <span className="moon" style={{ '--ph': phase }} aria-hidden="true" />
}

// The poster tilts toward the pointer and a foil sheen follows it
function Poster({ ev }) {
  const ref = useRef(null)

  const move = (e) => {
    const el = ref.current
    if (!el || e.pointerType === 'touch') return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`)
    el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`)
    el.style.setProperty('--ry', `${((x - 0.5) * 16).toFixed(2)}deg`)
    el.style.setProperty('--rx', `${((0.5 - y) * 14).toFixed(2)}deg`)
  }

  const leave = () => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  return (
    <div className="evd__stage" onPointerMove={move} onPointerLeave={leave}>
      <span className="evd__glow" aria-hidden="true" />
      <figure ref={ref} className="evd__poster">
        <img src={ev.card} alt={`${ev.name} poster`} draggable="false" />
        <span className="evd__foil" aria-hidden="true" />
      </figure>
      <span className="evd__stamp" aria-hidden="true">
        IEMPACT
        <b>’27</b>
      </span>
    </div>
  )
}

export default function EventDetail() {
  const { no } = useParams()
  const i = events.findIndex((e) => e.no === no)
  if (i < 0) return <NotFound />

  const ev = events[i]
  const seg = segments.find((s) => s.id === ev.group)
  const place = placeOf(ev.no)
  const prev = events[(i - 1 + events.length) % events.length]
  const next = events[(i + 1) % events.length]
  const tba = 'TBA'

  const { rows, pre, prelim, tentative } = place
  const uniq = (arr) => [...new Set(arr.filter(Boolean))]
  const dayLabels = uniq(rows.map((r) => r.day.label))
  const dayDates = uniq(rows.map((r) => r.day.short))
  const venues = uniq([...rows.map((r) => r.venue), pre?.venue, tentative?.venue])
  const timeText = rows.length
    ? uniq(rows.map((r) => (r.note ? `${r.time} (${r.note})` : r.time))).join(' · ')
    : pre?.time ?? tentative?.when ?? tba

  const facts = [
    { k: 'Segment', v: seg?.name, sub: seg?.phase != null && <Moon phase={seg.phase} /> },
    {
      k: 'Day',
      v: dayLabels.length ? dayLabels.join(' & ') : pre ? 'Before the fest' : tba,
      sub: dayLabels.length
        ? `${dayDates.join(' & ')} 2027${prelim ? ' · Prelims 10 Jan' : ''}`
        : pre
          ? '9 & 10 January 2027'
          : undefined,
    },
    { k: 'Time', v: timeText, sub: rows.length || pre ? 'Tentative' : undefined },
    { k: 'Venue', v: venues.length ? venues.join(' · ') : tba },
  ]

  const info = [
    {
      n: '01',
      h: 'About',
      body: (
        <>
          {ev.logo && (
            <div className="evd__sponsor">
              <span className="evd__sponsor-label">Sponsored by</span>
              <img className="evd__logo" src={ev.logo.src} alt={ev.logo.alt} loading="lazy" draggable="false" />
            </div>
          )}
          <p className="evd__lead">{ev.tagline}.</p>
          {ev.about ? (
            <p>{ev.about}</p>
          ) : (
            <p>
              {ev.name} is one of the {seg?.name} events at IEMPACT 2027 — {ev.category.toLowerCase()},
              staged under the Maya sky.
            </p>
          )}
          {ev.faculty && (
            <p>
              <strong>Faculty head:</strong> {ev.faculty}
            </p>
          )}
          {prelim && (
            <p>
              <strong>Preliminary round:</strong> {before.prelims.date}, {before.prelims.venue}.
            </p>
          )}
          {!ev.about && <p className="evd__tba">The full write-up is coming soon.</p>}
        </>
      ),
    },
    {
      n: '02',
      h: 'Rules & eligibility',
      body: ev.rules ? (
        ev.rules.map((r) => (
          <div key={r.title} className="evd__rules">
            <h3>{r.title}</h3>
            <ol>
              {r.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ol>
          </div>
        ))
      ) : (
        <p className="evd__tba">Format, team size and eligibility will be announced soon.</p>
      ),
    },
    {
      n: '03',
      h: 'Prizes',
      body: ev.prize ? <p>{ev.prize}.</p> : <p className="evd__tba">Prize details will be announced soon.</p>,
    },
    {
      n: '04',
      h: 'Registration fee & contact',
      body: (
        <>
          <div className="evd__rules">
            <h3>Registration fee</h3>
            {ev.fees?.length ? (
              <ul className="evd__pocs">
                {ev.fees.map((f) => (
                  <li key={f.label ?? 'fee'}>
                    <span>{f.label ?? 'Per registration'}</span>
                    <strong>{f.amount ? `₹${f.amount}` : 'Free'}</strong>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="evd__tba">Fee to be announced.</p>
            )}
          </div>
          <div className="evd__rules">
            <h3>Points of contact</h3>
            {ev.pocs?.length ? (
        <ul className="evd__pocs">
          {ev.pocs.map((p) => (
            <li key={p.name}>
              <span>{p.name}</span>
              <a href={`tel:+91${p.phone}`}>+91 {p.phone}</a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="evd__tba">Event contacts will be announced soon.</p>
      )}
          </div>
        </>
      ),
    },
  ]

  return (
    <div className="evd" data-nav="dark" key={ev.no}>
      {/* ================= HERO ================= */}
      <header className="evd__hero">
        <div className="evd__sky" aria-hidden="true" />
        <span className="evd__num" aria-hidden="true">
          {ev.no}
        </span>

        <div className="evd__wrap evd__heroGrid">
          <div className="evd__copy">
            <Link to="/events" className="evd__back">
              <span aria-hidden="true">←</span> All events
            </Link>

            <p className="evd__kicker">
              <Moon phase={seg?.phase ?? 4} />
              {seg?.name}
              <i aria-hidden="true" />
              No. {ev.no}
            </p>

            <h1 className="evd__title display">{ev.name}</h1>

            <p className="evd__cat">{ev.category}</p>
            <p className="evd__tag">“{ev.tagline}”</p>

            <div className="evd__cta">
              {ev.form && (
                <a href={ev.form} target="_blank" rel="noopener noreferrer" className="evd__btn evd__btn--solid">
                  Register now
                  <span aria-hidden="true">→</span>
                </a>
              )}
              <Link to="/contact" className={`evd__btn${ev.form ? '' : ' evd__btn--solid'}`}>
                Enquire to register
                {!ev.form && <span aria-hidden="true">→</span>}
              </Link>
              <Link to="/schedule" className="evd__btn">
                View schedule
              </Link>
            </div>
          </div>

          <Poster ev={ev} />
        </div>
      </header>

      {/* ================= TICKER ================= */}
      <div className="evd__ticker" aria-hidden="true">
        <div className="evd__tickerTrack">
          {Array.from({ length: 12 }, (_, k) => (
            <span key={k}>
              {k % 2 ? ev.category : ev.name}
              <Moon phase={((k % 6) % 4) + 1} />
            </span>
          ))}
        </div>
      </div>

      <div className="evd__wrap">
        {/* ================= FACTS ================= */}
        <dl className="evd__facts">
          {facts.map((f) => (
            <div key={f.k} className="evd__fact">
              <dt>{f.k}</dt>
              <dd>{f.v}</dd>
              {f.sub && <span className="evd__sub">{f.sub}</span>}
            </div>
          ))}
        </dl>

        {/* ================= DETAILS ================= */}
        <section className="evd__body">
          {info.map((c) => (
            <article key={c.n} className="evd__card">
              <span className="evd__cardNo">{c.n}</span>
              <h2>{c.h}</h2>
              {c.body}
            </article>
          ))}
        </section>

        {/* ================= PAGER ================= */}
        <nav className="evd__pager" aria-label="More events">
          {[
            { e: prev, label: '← Previous', cls: '' },
            { e: next, label: 'Next →', cls: ' evd__pg--next' },
          ].map(({ e, label, cls }) => (
            <Link key={e.no} to={`/events/${e.no}`} className={`evd__pg${cls}`}>
              <img src={e.card} alt="" loading="lazy" draggable="false" />
              <span className="evd__pgText">
                <small>{label}</small>
                <strong>{e.name}</strong>
                <em>{e.category}</em>
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </div>
  )
}
