import { useEffect, useState } from 'react'
import { buildWhatsAppUrl, formatWhatsAppMessage, services } from '../data'
import { CalendarIcon, CheckIcon, SparklesIcon, UsersIcon, WhatsAppIcon } from '../components/Icons'

export default function ServicesPage({ initialServiceId, onStartRequest, embedded = false }) {
  const [selectedId, setSelectedId] = useState(initialServiceId || services[0].id)
  const [picked, setPicked] = useState({})

  useEffect(() => {
    if (initialServiceId && services.some(s => s.id === initialServiceId)) {
      setSelectedId(initialServiceId)
    }
  }, [initialServiceId])

  const active = services.find(s => s.id === selectedId) || services[0]
  const activePicked = picked[active.id] || []

  const toggleInclusion = item => {
    setPicked(prev => {
      const list = prev[active.id] || []
      return {
        ...prev,
        [active.id]: list.includes(item) ? list.filter(x => x !== item) : [...list, item],
      }
    })
  }

  const selectAll = () => {
    setPicked(prev => ({
      ...prev,
      [active.id]: activePicked.length === active.inclusions.length ? [] : [...active.inclusions],
    }))
  }

  const totalPicked = Object.values(picked).flat()
  const directUrl = buildWhatsAppUrl(
    formatWhatsAppMessage({
      eventType: active.name,
      inclusions: activePicked,
    })
  )

  return (
    <div className={embedded ? '' : 'page-fade'}>
      {!embedded ? (
        <section className="page-hero">
          <span className="kicker gold">Tailored Experiences</span>
          <h1>Choose your services</h1>
          <p>
            Explore each event category, tap the elements you need, and send your custom checklist straight to us on WhatsApp.
          </p>
        </section>
      ) : (
        <div className="section-head">
          <div>
            <span className="kicker">Tailored Experiences</span>
            <h2>Choose your services</h2>
            <p className="section-sub">
              Switch categories, tap the elements you need, and send your custom checklist directly on WhatsApp.
            </p>
          </div>
        </div>
      )}

      <div className={embedded ? '' : 'inner-section'}>
        <div className="service-tabs" role="tablist" aria-label="Event services">
          {services.map(s => {
            const count = (picked[s.id] || []).length
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={s.id === active.id}
                className={`tab-pill${s.id === active.id ? ' active' : ''}`}
                onClick={() => setSelectedId(s.id)}
              >
                {s.name}
                {count > 0 && <span className="pill-badge">{count}</span>}
              </button>
            )
          })}
        </div>

        <div className="service-showcase" key={active.id}>
          <div className="service-media">
            <img src={active.image} alt={active.name} />
            <div className="media-meta">
              <span>
                <UsersIcon size={15} /> {active.idealGuests}
              </span>
              <span>
                <CalendarIcon size={15} /> {active.leadTime}
              </span>
            </div>
          </div>

          <div className="service-info">
            <span className="kicker">{active.tagline}</span>
            <h2>{active.name}</h2>
            <p className="lead">{active.description}</p>

            <div className="highlights-row">
              {active.highlights.map(h => (
                <span key={h} className="soft-tag">
                  <SparklesIcon size={14} /> {h}
                </span>
              ))}
            </div>

            <div className="checklist-head">
              <h3>Tap what you’d like included</h3>
              <button type="button" className="text-btn" onClick={selectAll}>
                {activePicked.length === active.inclusions.length ? 'Clear all' : 'Select all'}
              </button>
            </div>

            <div className="chips-grid">
              {active.inclusions.map(item => {
                const isOn = activePicked.includes(item)
                return (
                  <button
                    key={item}
                    type="button"
                    className={`select-chip${isOn ? ' active' : ''}`}
                    onClick={() => toggleInclusion(item)}
                  >
                    <span className="chip-check">{isOn && <CheckIcon size={13} />}</span>
                    {item}
                  </button>
                )
              })}
            </div>

            <div className="service-actions">
              <a className="btn btn-wa" href={directUrl} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={18} />
                Request {active.name} on WhatsApp
                {activePicked.length > 0 ? ` (${activePicked.length})` : ''}
              </a>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() =>
                  onStartRequest({
                    eventType: active.name,
                    inclusions: totalPicked.length ? totalPicked : activePicked,
                  })
                }
              >
                Add date & details first
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
