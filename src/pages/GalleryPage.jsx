import { useMemo, useState } from 'react'
import { buildWhatsAppUrl, formatWhatsAppMessage, galleryItems } from '../data'
import Modal from '../components/Modal'
import { ArrowLeft, ArrowRight, MapPinIcon, WhatsAppIcon } from '../components/Icons'

export default function GalleryPage({ onStartRequest, embedded = false }) {
  const [category, setCategory] = useState('All')
  const [activeIndex, setActiveIndex] = useState(null)

  const categories = useMemo(() => ['All', ...new Set(galleryItems.map(g => g.category))], [])
  const shown = useMemo(
    () => (category === 'All' ? galleryItems : galleryItems.filter(g => g.category === category)),
    [category]
  )

  const current = activeIndex !== null ? shown[activeIndex] : null
  const prevPhoto = () =>
    setActiveIndex(i => (i === null ? null : (i - 1 + shown.length) % shown.length))
  const nextPhoto = () =>
    setActiveIndex(i => (i === null ? null : (i + 1) % shown.length))

  return (
    <div className={embedded ? '' : 'page-fade'}>
      {!embedded ? (
        <section className="page-hero">
          <span className="kicker gold">Visual Showcase</span>
          <h1>Event gallery</h1>
          <p>
            Filter moments by celebration type, open any setup full-screen, and request a similar look directly on WhatsApp.
          </p>
        </section>
      ) : (
        <div className="section-head centered-head">
          <div>
            <span className="kicker">Visual Showcase</span>
            <h2>Event gallery</h2>
            <p className="section-sub">
              Filter by celebration type, view full-screen, and request a similar setup on WhatsApp.
            </p>
          </div>
        </div>
      )}

      <div className={embedded ? '' : 'inner-section'}>
        <div className="filters-row center-row">
          {categories.map(c => (
            <button
              key={c}
              type="button"
              className={`filter-pill${c === category ? ' active' : ''}`}
              onClick={() => {
                setCategory(c)
                setActiveIndex(null)
              }}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="masonry-gallery">
          {shown.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className="gallery-card"
              onClick={() => setActiveIndex(idx)}
            >
              <img src={item.image} alt={item.title} loading="lazy" />
              <div className="gallery-caption">
                <span className="tile-pill">{item.category}</span>
                <strong>{item.title}</strong>
                <small>
                  <MapPinIcon size={12} /> {item.location}
                </small>
              </div>
            </button>
          ))}
        </div>
      </div>

      {current && (
        <Modal onClose={() => setActiveIndex(null)} wide dark onPrev={prevPhoto} onNext={nextPhoto}>
          <div className="lightbox">
            <div className="lightbox-stage">
              <button
                type="button"
                className="lightbox-nav prev"
                aria-label="Previous photo"
                onClick={prevPhoto}
              >
                <ArrowLeft />
              </button>
              <img src={current.image} alt={current.title} />
              <button
                type="button"
                className="lightbox-nav next"
                aria-label="Next photo"
                onClick={nextPhoto}
              >
                <ArrowRight />
              </button>
            </div>

            <div className="lightbox-bar">
              <div>
                <span className="kicker gold">
                  {current.category} · {activeIndex + 1} / {shown.length}
                </span>
                <h3>{current.title}</h3>
                <small>
                  <MapPinIcon size={13} /> {current.location}
                </small>
              </div>
              <div className="lightbox-actions">
                <a
                  className="btn btn-wa"
                  href={buildWhatsAppUrl(
                    formatWhatsAppMessage({
                      eventType: current.category,
                      eventName: `Similar setup to "${current.title}"`,
                      city: current.location,
                    })
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon size={17} />
                  Request this style
                </a>
                <button
                  type="button"
                  className="btn btn-outline-light"
                  onClick={() => {
                    const chosen = current
                    setActiveIndex(null)
                    onStartRequest({
                      eventType: chosen.category,
                      eventName: `Inspired by "${chosen.title}"`,
                      city: chosen.location,
                    })
                  }}
                >
                  Customize
                </button>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
