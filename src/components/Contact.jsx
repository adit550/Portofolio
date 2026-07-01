import { useEffect, useState } from 'react'

const contactEmail = 'adhityaputramahendra01@gmail.com'
const emailjsEndpoint = 'https://api.emailjs.com/api/v1.0/email/send-form'
const emailjsConfig = {
  serviceId: 'service_8ge4brf',
  templateId: 'template_zvqxbty',
  publicKey: 'PkKpDtBmK3rjslcK2',
}

const initialFormState = {
  name: '',
  email: '',
  message: '',
}

const contactContent = {
  title: 'Punya proyek?',
  titleAccent: 'Mari diskusi.',
  description:
    'Saya siap membantu membangun website yang jelas, responsif, dan terstruktur dengan baik.',
}

const contactLinks = [
  {
    icon: 'whatsapp',
    label: 'WhatsApp',
    href: 'https://wa.me/6282110228465',
  },
  {
    icon: 'github',
    label: 'GitHub',
    href: 'https://github.com/adit550',
  },
  {
    icon: 'mail',
    label: 'Email',
    href: contactEmail ? `mailto:${contactEmail}` : '',
  },
  {
    icon: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/ptramhndra._',
  },
]

function getExternalLinkProps(href) {
  if (!href || href.startsWith('mailto:') || href.startsWith('#')) {
    return {}
  }

  return {
    target: '_blank',
    rel: 'noreferrer',
  }
}

function ContactIcon({ name }) {
  if (name === 'whatsapp') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19.1 4.9A9.8 9.8 0 0 0 3.7 16.7L2.5 21.5l4.9-1.2A9.8 9.8 0 0 0 21.5 12a9.7 9.7 0 0 0-2.4-7.1ZM12 19.8a7.8 7.8 0 0 1-4-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A7.8 7.8 0 1 1 12 19.8Zm4.3-5.8c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8.9-.1.2-.3.2-.5.1a6.4 6.4 0 0 1-1.9-1.2 7.2 7.2 0 0 1-1.3-1.6c-.1-.2 0-.4.1-.5l.4-.5c.1-.1.1-.3.2-.4.1-.1 0-.3 0-.4l-.7-1.6c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.2-.9.9-.9 2.1s.9 2.4 1 2.5c.1.2 1.8 2.8 4.4 3.9.6.3 1.1.4 1.5.5.6.2 1.2.1 1.6.1.5-.1 1.4-.6 1.6-1.1.2-.5.2-1 .2-1.1-.1-.2-.3-.2-.5-.3Z" />
      </svg>
    )
  }

  if (name === 'github') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2C6.5 2 2 6.6 2 12.2c0 4.5 2.9 8.3 6.8 9.7.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 0 1.6 1.1 1.6 1.1.9 1.5 2.3 1.1 2.9.8.1-.7.4-1.1.7-1.3-2.2-.3-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7c-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7a4 4 0 0 1 1 2.7c0 3.9-2.4 4.7-4.6 5 .4.3.7 1 .7 2v2.9c0 .3.2.6.7.5A10.1 10.1 0 0 0 22 12.2C22 6.6 17.5 2 12 2Z" />
      </svg>
    )
  }

  if (name === 'mail') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 5.5h18v13H3Zm2.1 2 6.9 5.8 6.9-5.8Zm13.9 9V9.9l-7 5.8-7-5.8v6.6Z" />
      </svg>
    )
  }

  if (name === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7.4 2.8h9.2a4.6 4.6 0 0 1 4.6 4.6v9.2a4.6 4.6 0 0 1-4.6 4.6H7.4a4.6 4.6 0 0 1-4.6-4.6V7.4a4.6 4.6 0 0 1 4.6-4.6Zm0 2A2.6 2.6 0 0 0 4.8 7.4v9.2a2.6 2.6 0 0 0 2.6 2.6h9.2a2.6 2.6 0 0 0 2.6-2.6V7.4a2.6 2.6 0 0 0-2.6-2.6Zm4.6 3.5a3.7 3.7 0 1 1 0 7.4 3.7 3.7 0 0 1 0-7.4Zm0 2a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4Zm4.2-3.1a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4.4 3.5h15.2c.5 0 .9.4.9.9v15.2c0 .5-.4.9-.9.9H4.4a.9.9 0 0 1-.9-.9V4.4c0-.5.4-.9.9-.9Zm4.5 14v-7H6.5v7Zm-1.2-8c.8 0 1.4-.6 1.4-1.3 0-.8-.6-1.4-1.4-1.4s-1.4.6-1.4 1.4c0 .7.6 1.3 1.4 1.3Zm10 8v-3.8c0-2-.9-3.4-2.7-3.4-1.2 0-1.9.7-2.2 1.3v-1.1h-2.4v7h2.4v-3.8c0-1 .5-1.5 1.3-1.5.7 0 1.2.5 1.2 1.5v3.8Z" />
    </svg>
  )
}

function Contact() {
  const [formData, setFormData] = useState(initialFormState)
  const [formStatus, setFormStatus] = useState('idle')
  const [formMessage, setFormMessage] = useState('')

  const isSubmitting = formStatus === 'submitting'
  const isEmailjsReady =
    emailjsConfig.serviceId && emailjsConfig.templateId && emailjsConfig.publicKey

  function getValidationError() {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!formData.name.trim()) {
      return { field: 'name', message: 'Nama wajib diisi.' }
    }

    if (!formData.email.trim()) {
      return { field: 'email', message: 'Email wajib diisi.' }
    }

    if (!emailPattern.test(formData.email.trim())) {
      return { field: 'email', message: 'Email tidak valid.' }
    }

    if (!formData.message.trim()) {
      return { field: 'message', message: 'Pesan wajib diisi.' }
    }

    return null
  }

  useEffect(() => {
    if (!formMessage) {
      return undefined
    }

    const timer = window.setTimeout(() => {
      setFormStatus('idle')
      setFormMessage('')
    }, formStatus === 'submitting' ? 9000 : 3200)

    return () => window.clearTimeout(timer)
  }, [formMessage, formStatus])

  function handleInputChange(event) {
    const { name, value } = event.target

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }))

    if (formStatus !== 'idle') {
      setFormStatus('idle')
      setFormMessage('')
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const validationError = getValidationError()

    if (validationError) {
      setFormStatus('error')
      setFormMessage(validationError.message)
      event.currentTarget.elements.namedItem(validationError.field)?.focus()
      return
    }

    if (!isEmailjsReady) {
      setFormStatus('error')
      setFormMessage('Konfigurasi EmailJS belum diisi.')
      return
    }

    setFormStatus('submitting')
    setFormMessage('')

    try {
      const submissionData = new FormData(event.currentTarget)
      submissionData.append('service_id', emailjsConfig.serviceId)
      submissionData.append('template_id', emailjsConfig.templateId)
      submissionData.append('user_id', emailjsConfig.publicKey)
      submissionData.append('from_name', formData.name)
      submissionData.append('from_email', formData.email)
      submissionData.append('reply_to', formData.email)

      const response = await fetch(emailjsEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: submissionData,
      })

      if (!response.ok) {
        throw new Error('Failed to send message')
      }

      setFormData(initialFormState)
      setFormStatus('success')
      setFormMessage('Berhasil dikirim.')
    } catch {
      setFormStatus('error')
      setFormMessage('Gagal dikirim.')
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-[var(--color-charcoal)] pb-0 pt-8 text-[var(--color-warm-white)] sm:pb-0 sm:pt-10 lg:pb-0 lg:pt-10">
      <div className="site-container relative">
        <div className="contact-shell">
          <div className="contact-tag-row reveal-item">
            <span className="contact-tag">Contact</span>
            <span className="contact-tag-line" />
          </div>

          <div className="contact-content">
            <div className="contact-left reveal-item">
              <div className="contact-heading">
                <h2>
                  {contactContent.title}
                  <span> {contactContent.titleAccent}</span>
                </h2>
                <p>{contactContent.description}</p>
              </div>

              <div className="contact-links">
                {contactLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href || undefined}
                    aria-disabled={!link.href}
                    aria-label={link.label}
                    className="contact-link"
                    {...getExternalLinkProps(link.href)}
                  >
                    <span className="contact-link-icon" aria-hidden="true">
                      <ContactIcon name={link.icon} />
                    </span>
                    <span className="contact-link-name">{link.label}</span>
                  </a>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="contact-panel contact-form reveal-item"
            >
              {formMessage ? (
                <p
                  className={`contact-toast contact-toast-${formStatus}`}
                  role="status"
                  aria-live="polite"
                >
                  <span className="contact-toast-mark" aria-hidden="true" />
                  <span>{formMessage}</span>
                </p>
              ) : null}

              <label className="contact-field">
                <span>Nama</span>
                <input
                  type="text"
                  name="name"
                  placeholder="Masukkan nama"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </label>

              <label className="contact-field">
                <span>Email</span>
                <input
                  type="email"
                  name="email"
                  placeholder="Masukkan email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </label>

              <label className="contact-field">
                <span>Pesan</span>
                <textarea
                  name="message"
                  placeholder="Masukkan pesan"
                  rows="4"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                />
              </label>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`contact-action contact-action-primary${
                  isSubmitting ? ' is-submitting' : ''
                }`}
              >
                {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
