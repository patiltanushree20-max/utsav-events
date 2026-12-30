import { useState } from 'react'
import { addons, buildWhatsAppUrl, formatWhatsAppMessage, matrixRows, plans } from '../data'
import { CheckIcon, SparklesIcon, UsersIcon, WhatsAppIcon } from '../components/Icons'

export default function PackagesPage({ onStartRequest, embedded = false }) {
  const [guestEstimate, setGuestEstimate] = useState(150)
  const [compareView, setCompareView] = useState(false)
  const [selectedAddons, setSelectedAddons] = useState([])

  const recommended =
    plans.find(p => guestEstimate >= p.minGuests && guestEstimate <= p.maxGuests) || plans[2]

  const toggleAddon = item => {
    setSelectedAddons(prev =>
      prev.includes(item) ? prev.filter(x => x !== item) : [...prev, item]
    )
  }

  return (
    <div className={embedded ? '' : 'page-fade'}>
      {!embedded ? (
        <section className="page-hero">
          <span className="kicker gold">Customisable Styles</span>
          <h1>Event packages</h1>
          <p>
            Pick a scale that matches your gathering, mix in your favourite add-ons, and request your custom plan on WhatsApp.
          </p>
        </section>
      ) : (
        <div className="section-head">
          <div>
            <span className="kicker">Customisable Styles</span>
            <h2>Event packages</h2>
            <p className="section-sub">
              Slide your guest count to highlight the best fit, compare features, and add extras for WhatsApp.
            </p>
          </div>
        </div>
      )}

      <div className={embedded ? '' : 'inner-section'}>
        <div className="finder-bar">
          <div className="finder-slider">
            <div className="finder-label">
              <span>
                <UsersIcon size={17} /> Estimated guest count
              </span>
              <strong>{guestEstimate >= 1000 ? '1,000+' : guestEstimate} guests</strong>
            </div>
            <input
              type="range"
              min="20"
              max="1000"
              step="10"
              value={guestEstimate}
              aria-label="Estimated guest count"
              onChange={e => setGuestEstimate(Number(e.target.value))}
            />
            <p className="finder-hint">
              <SparklesIcon size={14} /> Recommended match: <strong>{recommended.name}</strong> ({recommended.guestLabel})
            </p>
          </div>

          <div className="view-toggle" role="group" aria-label="View mode">
            <button
              type="button"
              className={!compareView ? 'active' : ''}
              onClick={() => setCompareView(false)}
            >
              Cards
            </button>
            <button
              type="button"
              className={compareView ? 'active' : ''}
              onClick={() => setCompareView(true)}
            >
              Compare
            </button>
          </div>
        </div>

        {!compareView ? (
          <div className="grid plans-grid">
            {plans.map(plan => {
              const isRec = plan.id === recommended.id
              const waUrl = buildWhatsAppUrl(
                formatWhatsAppMessage({
                  packageName: `${plan.name} (${plan.guestLabel})`,
                  guests: `${guestEstimate >= 1000 ? '1,000+' : guestEstimate} guests`,
                  addons: selectedAddons,
                })
              )
              return (
                <article
                  key={plan.id}
                  className={`plan-card${isRec ? ' recommended' : ''}`}
                >
                  <div className="plan-top">
                    <span className="plan-badge">{isRec ? 'Best Match' : plan.badge}</span>
                    <h3>{plan.name}</h3>
                    <p className="plan-guests">
                      <UsersIcon size={15} /> {plan.guestLabel}
                    </p>
                    <p className="plan-desc">{plan.idealFor}</p>
                  </div>

                  <ul className="plan-list">
                    {plan.features.map(f => (
                      <li key={f}>
                        <CheckIcon size={15} /> {f}
                      </li>
                    ))}
                  </ul>

                  <div className="plan-actions">
                    <a className="btn btn-wa" href={waUrl} target="_blank" rel="noopener noreferrer">
                      <WhatsAppIcon size={17} />
                      Request on WhatsApp
                    </a>
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() =>
                        onStartRequest({
                          packageName: plan.name,
                          guests: guestEstimate,
                          addons: selectedAddons,
                        })
                      }
                    >
                      Customize details
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="compare-wrap">
            <table className="compare-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  {plans.map(p => (
                    <th key={p.id} className={p.id === recommended.id ? 'rec-col' : ''}>
                      {p.name}
                      <small>{p.guestLabel}</small>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {matrixRows.map(row => (
                  <tr key={row.key}>
                    <td>{row.label}</td>
                    {plans.map(p => (
                      <td key={p.id} className={p.id === recommended.id ? 'rec-col' : ''}>
                        {p.matrix[row.key]}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td>WhatsApp Request</td>
                  {plans.map(p => (
                    <td key={p.id} className={p.id === recommended.id ? 'rec-col' : ''}>
                      <a
                        className="btn btn-wa btn-sm"
                        href={buildWhatsAppUrl(
                          formatWhatsAppMessage({
                            packageName: `${p.name} (${p.guestLabel})`,
                            guests: `${guestEstimate >= 1000 ? '1,000+' : guestEstimate} guests`,
                            addons: selectedAddons,
                          })
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <WhatsAppIcon size={15} />
                        Request
                      </a>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}

        <div className="addons-box">
          <div className="section-head compact">
            <div>
              <span className="kicker">Optional Extras</span>
              <h3>Add special touches</h3>
            </div>
            {selectedAddons.length > 0 && (
              <button
                type="button"
                className="text-btn"
                onClick={() => setSelectedAddons([])}
              >
                Clear ({selectedAddons.length})
              </button>
            )}
          </div>
          <p className="addons-hint">
            Any extras you toggle here are automatically included when you tap “Request on WhatsApp”.
          </p>
          <div className="chips-grid">
            {addons.map(item => {
              const on = selectedAddons.includes(item)
              return (
                <button
                  key={item}
                  type="button"
                  className={`select-chip${on ? ' active' : ''}`}
                  onClick={() => toggleAddon(item)}
                >
                  <span className="chip-check">{on && <CheckIcon size={13} />}</span>
                  {item}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
