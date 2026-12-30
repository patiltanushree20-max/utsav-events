import { useEffect, useState } from 'react'
import {
  buildWhatsAppUrl,
  formatWhatsAppMessage,
  heroSlides,
  processSteps,
  reviews,
  stats,
} from '../data'
import { ArrowLeft, ArrowRight, SparklesIcon, WhatsAppIcon } from '../components/Icons'
import ServicesPage from './ServicesPage'
import EventsPage from './EventsPage'
import GalleryPage from './GalleryPage'
import PackagesPage from './PackagesPage'
import RequestPage from './RequestPage'
import FaqPage from './FaqPage'

function Counter({ value, suffix }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    const duration = 900
    const start = performance.now()
    let raf
    const tick = now => {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * value))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [value])
  return (
    <span className="stat-num">
      {count}
      {suffix}
    </span>
  )
}

export default function HomePage({ onScrollTo, requestDraft, onStartRequest, onClearDraft }) {
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reviewIdx, setReviewIdx] = useState(0)

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => setSlide(s => (s + 1) % heroSlides.length), 5200)
    return () => clearInterval(timer)
  }, [paused])

  useEffect(() => {
    const timer = setInterval(() => setReviewIdx(i => (i + 1) % reviews.length), 6000)
    return () => clearInterval(timer)
  }, [])

  const active = heroSlides[slide]
  const activeReview = reviews[reviewIdx]
  const quickWaUrl = buildWhatsAppUrl(
    formatWhatsAppMessage({ eventType: 'Custom Celebration' })
  )

  return (
    <div className="page-fade">
      <header
        id="home"
        className="hero"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {heroSlides.map((s, i) => (
          <div
            key={s.image}
            className={`slide${i === slide ? ' on' : ''}`}
            style={{ backgroundImage: `url(${s.image})` }}
          />
        ))}
        <div className="hero-text">
          <span className="eyebrow">
            <SparklesIcon size={14} />
            {active.tag}
          </span>
          <h1>{active.title}</h1>
          <p>{active.subtitle}</p>
          <div className="hero-cta">
            <button type="button" className="btn btn-wa" onClick={() => onScrollTo('request')}>
              <WhatsAppIcon size={18} />
              Request on WhatsApp
            </button>
            <button type="button" className="btn ghost" onClick={() => onScrollTo('events')}>
              Explore upcoming events
            </button>
          </div>
        </div>

        <div className="hero-controls">
          <button
            type="button"
            className="circle-btn"
            aria-label="Previous slide"
            onClick={() => setSlide(s => (s - 1 + heroSlides.length) % heroSlides.length)}
          >
            <ArrowLeft size={16} />
          </button>
          <div className="dots" role="tablist" aria-label="Hero slides">
            {heroSlides.map((s, i) => (
              <button
                key={s.tag}
                type="button"
                role="tab"
                aria-selected={i === slide}
                aria-label={`Slide ${i + 1}`}
                className={i === slide ? 'dot active' : 'dot'}
                onClick={() => setSlide(i)}
              />
            ))}
          </div>
          <button
            type="button"
            className="circle-btn"
            aria-label="Next slide"
            onClick={() => setSlide(s => (s + 1) % heroSlides.length)}
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </header>

      <div className="ticker" aria-hidden="true">
        <div>
          {'Weddings ✦ Concerts ✦ Conferences ✦ Food Festivals ✦ Comedy Nights ✦ Workshops ✦ Direct WhatsApp Requests ✦ '.repeat(
            4
          )}
        </div>
      </div>

      <section className="stats-band">
        <div className="stats-grid">
          {stats.map(s => (
            <div className="stat-card" key={s.label}>
              <Counter value={s.value} suffix={s.suffix} />
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="home-section">
        <ServicesPage embedded onStartRequest={onStartRequest} />
      </section>

      <section id="events" className="home-section tint">
        <EventsPage embedded onStartRequest={onStartRequest} />
      </section>

      <section id="gallery" className="home-section">
        <GalleryPage embedded onStartRequest={onStartRequest} />
      </section>

      <section id="packages" className="home-section tint">
        <PackagesPage embedded onStartRequest={onStartRequest} />
      </section>

      <section id="how-it-works" className="home-section">
        <div className="section-head">
          <div>
            <span className="kicker">Simple & Direct</span>
            <h2>How WhatsApp requests work</h2>
          </div>
        </div>
        <div className="steps-grid">
          {processSteps.map(item => (
            <div className="step-card" key={item.step}>
              <span className="step-num">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="reviews" className="home-section dark">
        <div className="section-head">
          <div>
            <span className="kicker gold">Client Stories</span>
            <h2>Loved by hosts & crowds</h2>
          </div>
          <div className="review-arrows">
            <button
              type="button"
              className="circle-btn"
              aria-label="Previous review"
              onClick={() => setReviewIdx(i => (i - 1 + reviews.length) % reviews.length)}
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              className="circle-btn"
              aria-label="Next review"
              onClick={() => setReviewIdx(i => (i + 1) % reviews.length)}
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <div className="review-spotlight" key={activeReview.name}>
          <p className="review-quote">“{activeReview.quote}”</p>
          <div className="review-meta">
            <strong>{activeReview.name}</strong>
            <span>{activeReview.event}</span>
          </div>
        </div>

        <div className="dots center-dots">
          {reviews.map((r, i) => (
            <button
              key={r.name}
              type="button"
              aria-label={`Read review by ${r.name}`}
              className={i === reviewIdx ? 'dot active' : 'dot'}
              onClick={() => setReviewIdx(i)}
            />
          ))}
        </div>
      </section>

      <section id="request" className="home-section tint">
        <RequestPage embedded initialDraft={requestDraft} onClearDraft={onClearDraft} />
      </section>

      <section id="faq" className="home-section">
        <FaqPage embedded />
      </section>

      <section className="cta-banner">
        <div>
          <h2>Have a date in mind?</h2>
          <p>
            Skip long forms — share your idea straight on WhatsApp and our planners will guide you personally.
          </p>
        </div>
        <div className="cta-banner-actions">
          <button type="button" className="btn" onClick={() => onScrollTo('request')}>
            Customize request
          </button>
          <a className="btn btn-wa" href={quickWaUrl} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={18} />
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </div>
  )
}
