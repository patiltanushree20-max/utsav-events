import { useMemo, useState } from 'react'
import { buildWhatsAppUrl, daysUntil, events, formatDay, formatWhatsAppMessage } from '../data'
import Modal from '../components/Modal'
import {
  CalendarIcon,
  CheckIcon,
  HeartIcon,
  MapPinIcon,
  SearchIcon,
  WhatsAppIcon,
} from '../components/Icons'

export default function EventsPage({ onStartRequest, embedded = false }) {
  const [type, setType] = useState('All')
  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState('soonest')
  const [savedIds, setSavedIds] = useState([])
  const [detailEvent, setDetailEvent] = useState(null)
  const [guestCount, setGuestCount] = useState(2)
  const [showAll, setShowAll] = useState(false)

  const toggleSave = id => {
    setSavedIds(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]))
  }

  const types = useMemo(() => ['All', ...new Set(events.map(e => e.type)), 'Saved'], [])

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    const filtered = events.filter(e => {
      if (type === 'Saved' && !savedIds.includes(e.id)) return false
      if (type !== 'All' && type !== 'Saved' && e.type !== type) return false
      if (!q) return true
      return `${e.name} ${e.city} ${e.venue} ${e.vibe}`.toLowerCase().includes(q)
    })
    return [...filtered].sort((a, b) =>
      sortBy === 'name' ? a.name.localeCompare(b.name) : a.date.localeCompare(b.date)
    )
  }, [type, query, sortBy, savedIds])

  const openDetail = ev => {
    setGuestCount(2)
    setDetailEvent(ev)
  }

  const canCollapse = embedded && type === 'All' && !query.trim() && shown.length > 6
  const visibleEvents = canCollapse && !showAll ? shown.slice(0, 6) : shown

  return (
    <div className={embedded ? '' : 'page-fade'}>
      {!embedded ? (
        <section className="page-hero">
          <span className="kicker gold">Live Calendar</span>
          <h1>Upcoming events</h1>
          <p>
            Discover what’s coming up next. Bookmark your favourites and request passes or group details directly on WhatsApp.
          </p>
        </section>
      ) : (
        <div className="section-head">
          <div>
            <span className="kicker">Live Calendar</span>
            <h2>Upcoming events ({events.length})</h2>
            <p className="section-sub">
              Filter by category or city, save your favourites, and request spots straight on WhatsApp.
            </p>
          </div>
        </div>
      )}

      <div className={embedded ? '' : 'inner-section'}>
        <div className="toolbar">
          <div className="filters-row">
            {types.map(t => (
              <button
                key={t}
                type="button"
                className={`filter-pill${t === type ? ' active' : ''}`}
                onClick={() => setType(t)}
              >
                {t}
                {t === 'Saved' && savedIds.length > 0 ? ` (${savedIds.length})` : ''}
              </button>
            ))}
          </div>

          <div className="toolbar-right">
            <label className="search-box">
              <SearchIcon size={16} />
              <input
                type="search"
                placeholder="Search event or city"
                aria-label="Search events"
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
            </label>
            <select
              className="sort-select"
              aria-label="Sort events"
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
            >
              <option value="soonest">Soonest first</option>
              <option value="name">Name (A–Z)</option>
            </select>
          </div>
        </div>

        {!shown.length ? (
          <div className="empty-state">
            <h3>{type === 'Saved' ? 'No saved events yet' : 'No matching events found'}</h3>
            <p>
              {type === 'Saved'
                ? 'Tap the heart on any event to keep track of it here.'
                : 'Try clearing your search or switching event categories.'}
            </p>
            <button
              type="button"
              className="btn"
              onClick={() => {
                setType('All')
                setQuery('')
              }}
            >
              Show all events
            </button>
          </div>
        ) : (
          <>
            <div className="grid events-grid">
              {visibleEvents.map(ev => {
              const saved = savedIds.includes(ev.id)
              const remaining = daysUntil(ev.date)
              const waUrl = buildWhatsAppUrl(
                formatWhatsAppMessage({
                  eventType: ev.type,
                  eventName: ev.name,
                  date: ev.date,
                  city: `${ev.venue}, ${ev.city}`,
                })
              )
              return (
                <article className="event-card" key={ev.id}>
                  <div className="event-img-wrap">
                    <img src={ev.image} alt={ev.name} loading="lazy" />
                    <span className="event-badge">{ev.type}</span>
                    <button
                      type="button"
                      className={`fav-btn${saved ? ' saved' : ''}`}
                      aria-label={saved ? `Remove ${ev.name} from saved` : `Save ${ev.name}`}
                      onClick={() => toggleSave(ev.id)}
                    >
                      <HeartIcon size={17} filled={saved} />
                    </button>
                    {remaining > 0 && <span className="countdown-badge">In {remaining} days</span>}
                  </div>
                  <div className="event-body">
                    <p className="event-vibe">{ev.vibe}</p>
                    <h3>{ev.name}</h3>
                    <div className="event-meta">
                      <span>
                        <CalendarIcon size={14} /> {formatDay(ev.date)}
                      </span>
                      <span>
                        <MapPinIcon size={14} /> {ev.city}
                      </span>
                    </div>
                    <p className="event-summary">{ev.summary}</p>
                    <div className="event-actions">
                      <button type="button" className="btn btn-outline" onClick={() => openDetail(ev)}>
                        View details
                      </button>
                      <a className="btn btn-wa" href={waUrl} target="_blank" rel="noopener noreferrer">
                        <WhatsAppIcon size={16} />
                        Request
                      </a>
                    </div>
                  </div>
                </article>
              )
              })}
            </div>
            {canCollapse && (
              <div className="center-cta">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setShowAll(s => !s)}
                >
                  {showAll ? 'Show fewer events' : `Show all ${shown.length} events`}
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {detailEvent && (
        <Modal onClose={() => setDetailEvent(null)} wide>
          <div className="event-modal">
            <img src={detailEvent.image} alt={detailEvent.name} className="modal-hero-img" />
            <div className="event-modal-body">
              <span className="kicker">{detailEvent.type} · {detailEvent.vibe}</span>
              <h2>{detailEvent.name}</h2>
              <div className="modal-info-strip">
                <span>
                  <CalendarIcon size={15} /> {formatDay(detailEvent.date)} ({detailEvent.time})
                </span>
                <span>
                  <MapPinIcon size={15} /> {detailEvent.venue}, {detailEvent.city}
                </span>
              </div>
              <p>{detailEvent.summary}</p>

              <ul className="modal-highlights">
                {detailEvent.highlights.map(h => (
                  <li key={h}>
                    <CheckIcon size={15} /> {h}
                  </li>
                ))}
              </ul>

              <div className="guest-stepper">
                <span>Guests requesting</span>
                <div className="stepper-ctrl">
                  <button
                    type="button"
                    aria-label="Decrease guests"
                    onClick={() => setGuestCount(g => Math.max(1, g - 1))}
                  >
                    −
                  </button>
                  <strong>{guestCount}</strong>
                  <button
                    type="button"
                    aria-label="Increase guests"
                    onClick={() => setGuestCount(g => Math.min(50, g + 1))}
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="service-actions">
                <a
                  className="btn btn-wa"
                  href={buildWhatsAppUrl(
                    formatWhatsAppMessage({
                      eventType: detailEvent.type,
                      eventName: detailEvent.name,
                      date: detailEvent.date,
                      city: `${detailEvent.venue}, ${detailEvent.city}`,
                      guests: `${guestCount} ${guestCount === 1 ? 'guest' : 'guests'}`,
                    })
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon size={18} />
                  Request on WhatsApp
                </a>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    const chosen = detailEvent
                    setDetailEvent(null)
                    onStartRequest({
                      eventType: chosen.type,
                      eventName: chosen.name,
                      date: chosen.date,
                      city: `${chosen.venue}, ${chosen.city}`,
                      guests: guestCount,
                    })
                  }}
                >
                  Customize message
                </button>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
