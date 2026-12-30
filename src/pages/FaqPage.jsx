import { useMemo, useState } from 'react'
import { buildWhatsAppUrl, faqs } from '../data'
import { SearchIcon, WhatsAppIcon } from '../components/Icons'

export default function FaqPage({ embedded = false }) {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [openIdx, setOpenIdx] = useState(0)
  const [quickQuestion, setQuickQuestion] = useState('')

  const categories = useMemo(() => ['All', ...new Set(faqs.map(f => f.category))], [])
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    return faqs.filter(f => {
      if (category !== 'All' && f.category !== category) return false
      if (!q) return true
      return `${f.q} ${f.a} ${f.category}`.toLowerCase().includes(q)
    })
  }, [category, query])

  const askUrl = buildWhatsAppUrl(
    `Hello Utsav Events! I have a question:\n${quickQuestion.trim() || 'Hi, I would like to know more about planning an event.'}`
  )

  return (
    <div className={embedded ? '' : 'page-fade'}>
      {!embedded ? (
        <section className="page-hero">
          <span className="kicker gold">Helpful Answers</span>
          <h1>Frequently asked questions</h1>
          <p>
            Everything you need to know about planning, customising your celebration, and sending requests over WhatsApp.
          </p>
        </section>
      ) : (
        <div className="section-head centered-head">
          <div>
            <span className="kicker">Helpful Answers</span>
            <h2>Frequently asked questions</h2>
            <p className="section-sub">
              Search quick answers or send your question directly to our team on WhatsApp.
            </p>
          </div>
        </div>
      )}

      <div className={embedded ? 'faq-section' : 'faq-section inner-section'}>
        <div className="toolbar">
          <div className="filters-row">
            {categories.map(c => (
              <button
                key={c}
                type="button"
                className={`filter-pill${c === category ? ' active' : ''}`}
                onClick={() => {
                  setCategory(c)
                  setOpenIdx(0)
                }}
              >
                {c}
              </button>
            ))}
          </div>

          <label className="search-box">
            <SearchIcon size={16} />
            <input
              type="search"
              placeholder="Search questions"
              aria-label="Search FAQs"
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
          </label>
        </div>

        <div className="faq-list">
          {!shown.length ? (
            <div className="empty-state">
              <h3>No questions matched</h3>
              <p>Ask us directly on WhatsApp below — we’ll reply right away.</p>
            </div>
          ) : (
            shown.map((item, idx) => {
              const isOpen = openIdx === idx
              return (
                <div className={`faq-item${isOpen ? ' open' : ''}`} key={item.q}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  >
                    <div>
                      <span className="faq-cat">{item.category}</span>
                      <strong>{item.q}</strong>
                    </div>
                    <span className="faq-plus" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && <p className="faq-answer">{item.a}</p>}
                </div>
              )
            })
          )}
        </div>

        <div className="ask-box">
          <div>
            <h3>Still have a question?</h3>
            <p>Type your question below and send it straight to our coordinators on WhatsApp.</p>
          </div>
          <div className="ask-row">
            <input
              type="text"
              placeholder="e.g. Are you available for a December wedding in Satara?"
              value={quickQuestion}
              onChange={e => setQuickQuestion(e.target.value)}
            />
            <a className="btn btn-wa" href={askUrl} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={17} />
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
