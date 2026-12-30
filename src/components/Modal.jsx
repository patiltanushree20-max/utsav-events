import { useEffect } from 'react'
import { CloseIcon } from './Icons'

export default function Modal({ onClose, children, wide = false, dark = false, onPrev, onNext }) {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = e => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft' && onPrev) onPrev()
      if (e.key === 'ArrowRight' && onNext) onNext()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose, onPrev, onNext])

  return (
    <div className="overlay" onClick={onClose}>
      <div
        className={`modal${wide ? ' wide' : ''}${dark ? ' modal-dark' : ''}`}
        role="dialog"
        aria-modal="true"
        onClick={e => e.stopPropagation()}
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close modal">
          <CloseIcon />
        </button>
        {children}
      </div>
    </div>
  )
}
