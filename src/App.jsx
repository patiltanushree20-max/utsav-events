import { useEffect, useState } from 'react'
import {
  BRAND_NAME,
  buildWhatsAppUrl,
  CONTACT_CITY,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  formatWhatsAppMessage,
} from './data'
import { CloseIcon, WhatsAppIcon } from './components/Icons'
import HomePage from './pages/HomePage'

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'events', label: 'Events' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'packages', label: 'Packages' },
  { id: 'faq', label: 'FAQ' },
]

const observedSections = ['home', 'services', 'events', 'gallery', 'packages', 'request', 'faq']

export default function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const [requestDraft, setRequestDraft] = useState({})

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520)
    window.addEventListener('scroll', onScroll, { passive: true })

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.2, 0.4] }
    )

    observedSections.forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  const scrollToSection = id => {
    setMenuOpen(false)
    setActiveSection(id)
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const startRequest = draft => {
    setRequestDraft(draft || {})
    scrollToSection('request')
  }

  const floatWaUrl = buildWhatsAppUrl(
    formatWhatsAppMessage({ eventType: 'Event Enquiry' })
  )

  return (
    <div className="app-shell">
      <nav className="navbar">
        <a
          className="logo"
          href="#home"
          onClick={e => {
            e.preventDefault()
            scrollToSection('home')
          }}
        >
          {BRAND_NAME}
        </a>

        <button
          type="button"
          className="burger"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(o => !o)}
        >
          {menuOpen ? <CloseIcon size={22} /> : '☰'}
        </button>

        <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
          {navItems.map(item => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={activeSection === item.id ? 'active' : ''}
                onClick={e => {
                  e.preventDefault()
                  scrollToSection(item.id)
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="nav-cta-li">
            <button
              type="button"
              className={`nav-wa-btn${activeSection === 'request' ? ' active' : ''}`}
              onClick={() => scrollToSection('request')}
            >
              <WhatsAppIcon size={16} />
              Request Event
            </button>
          </li>
        </ul>
      </nav>

      <main>
        <HomePage
          onScrollTo={scrollToSection}
          requestDraft={requestDraft}
          onStartRequest={startRequest}
          onClearDraft={() => setRequestDraft({})}
        />
      </main>

      <footer className="footer">
        <div className="footer-brand">
          <span className="logo">{BRAND_NAME}</span>
          <p>Weddings, concerts, conferences & celebrations — planned directly over WhatsApp.</p>
        </div>

        <div className="footer-links">
          {navItems.map(item => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={e => {
                e.preventDefault()
                scrollToSection(item.id)
              }}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#request"
            onClick={e => {
              e.preventDefault()
              scrollToSection('request')
            }}
          >
            Request on WhatsApp
          </a>
        </div>

        <div className="footer-contact">
          <p>{CONTACT_CITY}</p>
          <p>
            {CONTACT_EMAIL} · {CONTACT_PHONE}
          </p>
          <a
            className="btn btn-wa btn-sm"
            href={floatWaUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon size={15} />
            Message us on WhatsApp
          </a>
        </div>
      </footer>

      {showTop && (
        <button
          type="button"
          className="back-top-btn"
          aria-label="Back to top"
          onClick={() => scrollToSection('home')}
        >
          ↑
        </button>
      )}

      <a
        className="wa-fab"
        href={floatWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Request an event on WhatsApp"
        title="Request an event on WhatsApp"
      >
        <WhatsAppIcon size={26} />
        <span className="wa-fab-label">WhatsApp</span>
      </a>
    </div>
  )
}
