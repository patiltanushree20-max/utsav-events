import { useState } from 'react'
import { BRAND_NAME, buildWhatsAppUrl } from '../data'
import { CheckIcon, CopyIcon, WhatsAppIcon } from './Icons'

export default function WhatsAppPreview({ message, buttonLabel = 'Send Request on WhatsApp', onSendClick }) {
  const [copied, setCopied] = useState(false)
  const url = buildWhatsAppUrl(message)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      const area = document.createElement('textarea')
      area.value = message
      document.body.appendChild(area)
      area.select()
      document.execCommand('copy')
      document.body.removeChild(area)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="wa-card">
      <div className="wa-header">
        <span className="wa-avatar">
          <WhatsAppIcon size={18} />
        </span>
        <div>
          <strong>{BRAND_NAME}</strong>
          <small>Online · Replies fast on WhatsApp</small>
        </div>
      </div>

      <div className="wa-body">
        <div className="wa-bubble">
          {message.split('\n').map((line, idx) =>
            line ? <p key={idx}>{line}</p> : <div key={idx} className="wa-spacer" />
          )}
          <span className="wa-time">Ready to send ✓✓</span>
        </div>
      </div>

      <div className="wa-actions">
        <a
          className="btn btn-wa"
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onSendClick}
        >
          <WhatsAppIcon size={18} />
          {buttonLabel}
        </a>
        <button type="button" className="btn btn-outline-light" onClick={handleCopy}>
          {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
          {copied ? 'Copied!' : 'Copy message'}
        </button>
      </div>
    </div>
  )
}
