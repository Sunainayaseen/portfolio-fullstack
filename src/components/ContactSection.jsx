import { useState } from 'react'
import Section, { Reveal } from './Section'
import { Icon, GitHubIcon, LinkedInIcon, WhatsAppIcon } from './Icons'
import { PROFILE } from '../data'

// Same-origin by default: Vercel serves /api/contact, and Vite proxies /api to Flask in dev.
const API_BASE = import.meta.env.VITE_API_URL || ''
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/
// Gmail ignores dots, so this is the same inbox the FormSubmit alias below was activated for
const OWNER_EMAIL = PROFILE.email
const REQUEST_TIMEOUT_MS = 15000
const WHATSAPP_NUMBER = PROFILE.whatsapp
// FormSubmit's alias for OWNER_EMAIL (from the activation email), so the address isn't exposed in the request
const FORMSUBMIT_ID = '06ad5c1dfb3572ea0cd80a31f1f371c4'

// Opens WhatsApp (app or web) with the visitor's message pre-typed to my number
function buildWhatsApp({ name, email, subject, message }) {
  const header = `Hi Sunaina, I'm ${name} (${email}).${subject ? `\nSubject: ${subject}` : ''}`
  const text = `${header}\n\n${message}`
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

// Primary: our own /api/contact (Vercel function, or Flask via the Vite proxy in dev).
// Requires the API's own confirmation, so a 200 HTML page (e.g. an SPA fallback) never counts as "sent".
async function sendViaApi(payload) {
  const first = await postToApi(API_BASE, payload)
  // A configured external backend (VITE_API_URL) that is down or blocks CORS: try this site's own API
  if (first.unreachable && API_BASE) return postToApi('', payload)
  return first
}

async function postToApi(base, payload) {
  try {
    const res = await fetch(`${base}/api/contact`, {
      method: 'POST',
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    const data = await res.json().catch(() => ({}))
    if (res.ok && data.status === 'success') return { ok: true }
    if (res.status === 400 && data.errors) return { ok: false, fieldErrors: data.errors }
    console.warn(`[contact] ${base || 'same-origin'} /api/contact did not deliver:`, res.status, data)
    // No JSON from our API (e.g. a parked or deleted host's HTML page) counts as unreachable
    return { ok: false, unreachable: !data.status }
  } catch (err) {
    console.warn(`[contact] ${base || 'same-origin'} /api/contact unreachable:`, err.message)
    return { ok: false, unreachable: true }
  }
}

// Backup: FormSubmit emails the message straight from the browser, no server or API key needed.
// Already activated for OWNER_EMAIL; a new site domain may trigger one more activation email.
async function sendViaFormSubmit({ name, email, subject, message }) {
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${FORMSUBMIT_ID}`, {
      method: 'POST',
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name,
        email,
        message,
        _subject: `[Portfolio Contact] ${subject}`,
        _replyto: email,
        _template: 'table',
        _captcha: 'false',
      }),
    })
    const data = await res.json().catch(() => ({}))
    if (res.ok && String(data.success) === 'true') return { ok: true }
    console.warn('[contact] FormSubmit did not deliver:', res.status, data)
    // Only the site owner ever sees this, before clicking the one-time activation link
    return { ok: false, needsActivation: /activat/i.test(data.message || '') }
  } catch (err) {
    console.warn('[contact] FormSubmit unreachable:', err.message)
    return { ok: false }
  }
}

function validateContactForm(data) {
  const errors = {}
  const name = data.name.trim()
  const email = data.email.trim()
  const message = data.message.trim()

  if (!name) errors.name = 'Name is required.'
  else if (name.length > 100) errors.name = 'Name must be 100 characters or fewer.'

  if (!email) errors.email = 'Email is required.'
  else if (!EMAIL_RE.test(email)) errors.email = 'Enter a valid email address.'

  if (data.subject && data.subject.trim().length > 150) errors.subject = 'Subject must be 150 characters or fewer.'

  if (!message) errors.message = 'Message is required.'
  else if (message.length < 10) errors.message = 'Message must be at least 10 characters.'
  else if (message.length > 5000) errors.message = 'Message must be 5000 characters or fewer.'

  return errors
}

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '', website: '' })
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formSubmitting, setFormSubmitting] = useState(false)
  const [formError, setFormError] = useState(false)
  const [formErrorMsg, setFormErrorMsg] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})

  const updateField = (field) => (e) => {
    const { value } = e.target
    setFormData((p) => ({ ...p, [field]: value }))
    if (fieldErrors[field]) setFieldErrors((errs) => ({ ...errs, [field]: undefined }))
  }

  const handleWhatsApp = () => {
    const errors = validateContactForm(formData)
    setFieldErrors(errors)
    if (Object.keys(errors).length > 0) {
      setFormError(true)
      setFormErrorMsg('Please fix the highlighted fields below.')
      return
    }
    setFormError(false)
    window.open(buildWhatsApp(formData), '_blank', 'noopener,noreferrer')
  }

  const handleContactSubmit = async (e) => {
    e.preventDefault()
    setFormError(false)
    setFormErrorMsg('')

    const errors = validateContactForm(formData)
    setFieldErrors(errors)
    if (Object.keys(errors).length > 0) {
      setFormError(true)
      setFormErrorMsg('Please fix the highlighted fields below.')
      return
    }

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim() || `Message from ${formData.name.trim() || 'Portfolio'}`,
      message: formData.message.trim(),
      website: formData.website,
    }
    const markSent = () => {
      setFormSubmitted(true)
      setFieldErrors({})
      setFormData({ name: '', email: '', subject: '', message: '', website: '' })
    }

    // Honeypot filled: only bots see this field, so pretend it worked and send nothing
    if (payload.website.trim()) {
      markSent()
      return
    }

    setFormSubmitting(true)
    try {
      const api = await sendViaApi(payload)
      if (api.ok) return markSent()
      if (api.fieldErrors) {
        setFieldErrors(api.fieldErrors)
        setFormError(true)
        setFormErrorMsg('Please fix the highlighted fields below.')
        return
      }

      // Own API blocked, unconfigured or down: deliver through FormSubmit instead
      const backup = await sendViaFormSubmit(payload)
      if (backup.ok) return markSent()

      setFormError(true)
      setFormErrorMsg(
        backup.needsActivation
          ? `Form not activated yet: open ${OWNER_EMAIL}, find the FormSubmit email and click "Activate Form".`
          : "Your message couldn't be sent. Please try again in a moment.",
      )
    } finally {
      setFormSubmitting(false)
    }
  }

  const field = (name) => ({
    className: `input ${fieldErrors[name] ? 'input--invalid' : ''}`,
    value: formData[name],
    onChange: updateField(name),
    'aria-invalid': !!fieldErrors[name],
    'aria-describedby': fieldErrors[name] ? `contact-${name}-error` : undefined,
  })
  const error = (name) => fieldErrors[name] && (
    <span id={`contact-${name}-error`} className="field-error">{fieldErrors[name]}</span>
  )

  const channels = [
    { href: `mailto:${PROFILE.email}`, label: 'Email', value: PROFILE.email, icon: <Icon.mail size={18} /> },
    { href: PROFILE.linkedin, label: 'LinkedIn', value: 'in/sunaina-yaseen', icon: <LinkedInIcon size={18} />, external: true },
    { href: PROFILE.github, label: 'GitHub', value: `@${PROFILE.githubUser}`, icon: <GitHubIcon size={18} />, external: true },
    { href: `https://wa.me/${WHATSAPP_NUMBER}`, label: 'WhatsApp', value: 'Chat with me', icon: <WhatsAppIcon size={18} />, external: true },
    { href: PROFILE.phoneHref, label: 'Phone', value: PROFILE.phone, icon: <Icon.phone size={18} /> },
  ]

  return (
    <Section
      id="contact"
      index="08"
      kicker="Contact"
      title="Let’s build something intelligent"
      intro="Hiring for an AI/ML or software engineering role, or have a project in mind? Send a message and I’ll get back to you."
    >
      <div className="contact">
        <Reveal className="contact__form card">
          <form onSubmit={handleContactSubmit} noValidate>
            {/* Honeypot field: hidden from real users, bots tend to fill every field.
                Deliberately meaningless name/label: a "website" field gets filled by Chrome autofill,
                which silently discarded real visitors' messages as spam. */}
            <div className="form-honeypot" aria-hidden="true">
              <label htmlFor="contact-hp">Leave this empty</label>
              <input
                id="contact-hp"
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                value={formData.website}
                onChange={(e) => setFormData((p) => ({ ...p, website: e.target.value }))}
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-name">Name</label>
                <input id="contact-name" type="text" placeholder="Your name" autoComplete="name" maxLength={100} required {...field('name')} />
                {error('name')}
              </div>
              <div className="form-group">
                <label htmlFor="contact-email">Email</label>
                <input id="contact-email" type="email" placeholder="you@company.com" autoComplete="email" required {...field('email')} />
                {error('email')}
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="contact-subject">Subject <span className="optional">(optional)</span></label>
              <input id="contact-subject" type="text" placeholder="e.g. AI/ML Engineer role at your company" maxLength={150} {...field('subject')} />
              {error('subject')}
            </div>
            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" placeholder="Tell me about the role or project (at least 10 characters)" rows={5} maxLength={5000} required {...field('message')} />
              {error('message')}
            </div>

            {formSubmitted ? (
              <div className="form-success" role="status" aria-live="polite">
                <span className="form-success__icon" aria-hidden="true"><Icon.check size={18} /></span>
                <div>
                  <strong>Message sent</strong>
                  <p>Thanks for reaching out. I&apos;ll reply to your email soon.</p>
                  <button type="button" className="text-link" onClick={() => setFormSubmitted(false)}>
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <>
                {formError && (
                  <div className="form-error" role="alert">{formErrorMsg || 'Could not send. Please try again.'}</div>
                )}
                <div className="form-actions">
                  <button type="submit" className="btn btn--primary" disabled={formSubmitting} aria-busy={formSubmitting}>
                    {formSubmitting ? 'Sending…' : 'Send message'}
                    {!formSubmitting && <Icon.arrowRight size={16} />}
                  </button>
                  <button type="button" className="btn btn--ghost" onClick={handleWhatsApp}>
                    <WhatsAppIcon size={17} /> Send on WhatsApp
                  </button>
                </div>
              </>
            )}
          </form>
        </Reveal>

        <Reveal className="contact__direct" delay={0.08}>
          <h3 className="subhead">Reach me directly</h3>
          <ul className="channels">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  className="channel"
                  {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className="icon-tile">{c.icon}</span>
                  <span className="channel__text">
                    <span className="channel__label">{c.label}</span>
                    <span className="channel__value">{c.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="contact__location"><Icon.pin size={16} /> {PROFILE.location} · open to remote work worldwide</p>
        </Reveal>
      </div>
    </Section>
  )
}
