import { useEffect, useState } from 'react'
import { addons, eventTypeChoices, formatWhatsAppMessage, plans } from '../data'
import WhatsAppPreview from '../components/WhatsAppPreview'
import { ArrowLeft, ArrowRight, CheckIcon, SparklesIcon } from '../components/Icons'

const emptyDraft = {
  eventType: 'Wedding',
  eventName: '',
  packageName: '',
  date: '',
  city: '',
  guests: 120,
  inclusions: [],
  addons: [],
  name: '',
  phone: '',
  email: '',
  message: '',
}

const steps = [
  { id: 1, title: 'Event Type' },
  { id: 2, title: 'Date & Style' },
  { id: 3, title: 'Your Details' },
]

export default function RequestPage({ initialDraft, onClearDraft, embedded = false }) {
  const [step, setStep] = useState(1)
  const [draft, setDraft] = useState({ ...emptyDraft, ...initialDraft })
  const [error, setError] = useState('')
  const [sentNote, setSentNote] = useState(false)

  useEffect(() => {
    if (initialDraft && Object.keys(initialDraft).length) {
      setDraft(prev => ({
        ...prev,
        ...initialDraft,
        inclusions: initialDraft.inclusions ?? prev.inclusions,
        addons: initialDraft.addons ?? prev.addons,
      }))
      setSentNote(false)
    }
  }, [initialDraft])

  const update = (field, value) => {
    setDraft(prev => ({ ...prev, [field]: value }))
    setError('')
    setSentNote(false)
  }

  const toggleListItem = (field, item) => {
    setDraft(prev => {
      const list = prev[field] || []
      return {
        ...prev,
        [field]: list.includes(item) ? list.filter(x => x !== item) : [...list, item],
      }
    })
  }

  const handleReset = () => {
    setDraft({ ...emptyDraft })
    setStep(1)
    setError('')
    setSentNote(false)
    if (onClearDraft) onClearDraft()
  }

  const formattedMessage = formatWhatsAppMessage({
    ...draft,
    guests: draft.guests ? `${draft.guests} guests` : '',
  })

  const goNext = () => {
    if (step === 1 && !draft.eventType) {
      setError('Please pick an event type to continue.')
      return
    }
    setError('')
    setStep(s => Math.min(3, s + 1))
  }

  const handleSendClick = e => {
    if (draft.phone && !/^\+?\d[\d\s-]{7,14}$/.test(draft.phone.trim())) {
      e.preventDefault()
      setError('Please enter a valid contact number (or leave it blank to use your WhatsApp number).')
      return
    }
    setError('')
    setSentNote(true)
  }

  return (
    <div className={embedded ? '' : 'page-fade'}>
      {!embedded ? (
        <section className="page-hero">
          <span className="kicker gold">Direct WhatsApp Request</span>
          <h1>Plan your event in 3 steps</h1>
          <p>
            Build your brief interactively and watch the WhatsApp message update live. When you’re ready, send it in one tap.
          </p>
        </section>
      ) : (
        <div className="section-head">
          <div>
            <span className="kicker">Direct WhatsApp Request</span>
            <h2>Plan your event in 3 steps</h2>
            <p className="section-sub">
              Build your brief and watch the WhatsApp message update live before sending in one tap.
            </p>
          </div>
        </div>
      )}

      <div className={embedded ? '' : 'inner-section'}>
        <div className="stepper-bar" role="tablist" aria-label="Request steps">
          {steps.map(s => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={step === s.id}
              className={`stepper-item${step === s.id ? ' active' : ''}${step > s.id ? ' done' : ''}`}
              onClick={() => setStep(s.id)}
            >
              <span className="stepper-dot">{step > s.id ? <CheckIcon size={14} /> : s.id}</span>
              <span>{s.title}</span>
            </button>
          ))}
        </div>

        <div className="request-layout">
          <div className="request-builder">
            {step === 1 && (
              <div className="builder-pane" key="s1">
                <h3>What are we celebrating?</h3>
                <div className="chips-grid compact-chips">
                  {eventTypeChoices.map(type => (
                    <button
                      key={type}
                      type="button"
                      className={`select-chip${draft.eventType === type ? ' active' : ''}`}
                      onClick={() => update('eventType', type)}
                    >
                      <span className="chip-check">
                        {draft.eventType === type && <CheckIcon size={13} />}
                      </span>
                      {type}
                    </button>
                  ))}
                </div>

                <h3>Preferred package style (optional)</h3>
                <div className="mini-plan-row">
                  {plans.map(p => {
                    const active = draft.packageName === p.name
                    return (
                      <button
                        key={p.id}
                        type="button"
                        className={`mini-plan${active ? ' active' : ''}`}
                        onClick={() => update('packageName', active ? '' : p.name)}
                      >
                        <strong>{p.name}</strong>
                        <small>{p.guestLabel}</small>
                      </button>
                    )
                  })}
                </div>

                <label className="field">
                  <span>Event name or inspiration (optional)</span>
                  <input
                    type="text"
                    placeholder="e.g. Riya & Rohan Wedding, Sunset Music Night"
                    value={draft.eventName}
                    onChange={e => update('eventName', e.target.value)}
                  />
                </label>
              </div>
            )}

            {step === 2 && (
              <div className="builder-pane" key="s2">
                <div className="two-col">
                  <label className="field">
                    <span>Preferred date</span>
                    <input
                      type="date"
                      value={draft.date}
                      onChange={e => update('date', e.target.value)}
                    />
                  </label>
                  <label className="field">
                    <span>City / Venue</span>
                    <input
                      type="text"
                      placeholder="e.g. Pune, Royal Lawn"
                      value={draft.city}
                      onChange={e => update('city', e.target.value)}
                    />
                  </label>
                </div>

                <div className="field">
                  <div className="finder-label">
                    <span>Estimated guests</span>
                    <strong>{draft.guests >= 1000 ? '1,000+' : draft.guests}</strong>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="1000"
                    step="10"
                    value={Number(draft.guests) || 100}
                    onChange={e => update('guests', Number(e.target.value))}
                  />
                  <div className="preset-row">
                    {[50, 120, 250, 500, 800].map(n => (
                      <button
                        key={n}
                        type="button"
                        className={`preset-btn${Number(draft.guests) === n ? ' active' : ''}`}
                        onClick={() => update('guests', n)}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>

                <h3>Add-ons you’d like to discuss</h3>
                <div className="chips-grid compact-chips">
                  {addons.map(item => {
                    const on = (draft.addons || []).includes(item)
                    return (
                      <button
                        key={item}
                        type="button"
                        className={`select-chip${on ? ' active' : ''}`}
                        onClick={() => toggleListItem('addons', item)}
                      >
                        <span className="chip-check">{on && <CheckIcon size={13} />}</span>
                        {item}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="builder-pane" key="s3">
                <div className="two-col">
                  <label className="field">
                    <span>Your name</span>
                    <input
                      type="text"
                      placeholder="Full name"
                      value={draft.name}
                      onChange={e => update('name', e.target.value)}
                    />
                  </label>
                  <label className="field">
                    <span>Phone number (optional)</span>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={draft.phone}
                      onChange={e => update('phone', e.target.value)}
                    />
                  </label>
                </div>

                <label className="field">
                  <span>Email (optional)</span>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={draft.email}
                    onChange={e => update('email', e.target.value)}
                  />
                </label>

                <label className="field">
                  <span>Theme, wishes or special notes</span>
                  <textarea
                    rows="4"
                    placeholder="Tell us about your colour palette, venue mood, rituals, artists or any special request..."
                    value={draft.message}
                    onChange={e => update('message', e.target.value)}
                  />
                </label>

                <p className="note-strip">
                  <SparklesIcon size={15} /> Clicking “Send Request on WhatsApp” opens your WhatsApp chat with this exact message pre-filled.
                </p>
              </div>
            )}

            {error && <p className="form-error" role="alert">{error}</p>}
            {sentNote && (
              <p className="form-success" role="status">
                WhatsApp opened with your event request! Simply tap Send inside WhatsApp to reach our team.
              </p>
            )}

            <div className="builder-nav">
              {step > 1 ? (
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setStep(s => s - 1)}
                >
                  <ArrowLeft size={16} /> Back
                </button>
              ) : (
                <button type="button" className="text-btn" onClick={handleReset}>
                  Reset fields
                </button>
              )}

              {step < 3 && (
                <button type="button" className="btn" onClick={goNext}>
                  Next step <ArrowRight size={16} />
                </button>
              )}
            </div>
          </div>

          <aside className="request-preview">
            <span className="kicker">Live WhatsApp Preview</span>
            <WhatsAppPreview message={formattedMessage} onSendClick={handleSendClick} />
          </aside>
        </div>
      </div>
    </div>
  )
}
