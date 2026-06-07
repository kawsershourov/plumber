import { useState, useRef, useEffect } from 'react'
import './Contact.css'

const INITIAL = { name: '', email: '', phone: '', service: '', message: '' }

const services = [
  'General Repair',
  'Drain Cleaning',
  'Bathroom Fitting',
  'Emergency Service',
  'Water Heater',
  'Pipe Installation',
  'Other',
]

const contactInfo = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.96a16 16 0 006.13 6.13l1.32-1.32a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
      </svg>
    ),
    label: 'Phone',
    value: '(555) 123-4567',
    href: 'tel:+15551234567',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    label: 'Email',
    value: 'hello@proflowplumbing.com',
    href: 'mailto:hello@proflowplumbing.com',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    label: 'Address',
    value: '123 Main St, New York, NY 10001',
    href: '#',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    label: 'Hours',
    value: 'Mon–Fri 8am–8pm · 24/7 Emergency',
    href: null,
  },
]

export default function Contact() {
  const [form, setForm] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const ref = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    ref.current.forEach(el => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.message.trim()) e.message = 'Message is required'
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setStatus('loading')
    // Simulate API call
    setTimeout(() => {
      setStatus('success')
      setForm(INITIAL)
    }, 1800)
  }

  return (
    <section className="contact section" id="contact">
      <div className="container contact__inner">
        <div className="contact__info reveal" ref={el => ref.current[0] = el}>
          <span className="section-label">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            Contact Us
          </span>
          <h2 className="section-title">
            Let's Fix It <span className="text-gradient">Together</span>
          </h2>
          <p className="contact__intro">
            Fill out the form and one of our expert plumbers will get back to you within 30 minutes during business hours.
          </p>

          <ul className="contact__info-list">
            {contactInfo.map((item) => (
              <li key={item.label} className="contact__info-item">
                <span className="contact__info-icon">{item.icon}</span>
                <div>
                  <span className="contact__info-label">{item.label}</span>
                  {item.href ? (
                    <a href={item.href} className="contact__info-value contact__info-link">{item.value}</a>
                  ) : (
                    <span className="contact__info-value">{item.value}</span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="contact__form-wrap reveal reveal-delay-2" ref={el => ref.current[1] = el}>
          {status === 'success' ? (
            <div className="contact__success">
              <div className="contact__success-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
              </div>
              <h3>Message Sent!</h3>
              <p>Thank you! We'll be in touch within 30 minutes during business hours.</p>
              <button className="btn-primary" onClick={() => setStatus('idle')}>Send Another</button>
            </div>
          ) : (
            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <div className="contact__form-row">
                <div className={`contact__field${errors.name ? ' contact__field--error' : ''}`}>
                  <label htmlFor="name">Full Name *</label>
                  <input
                    id="name" name="name" type="text"
                    placeholder="John Smith"
                    value={form.name} onChange={handleChange}
                  />
                  {errors.name && <span className="contact__error">{errors.name}</span>}
                </div>
                <div className={`contact__field${errors.email ? ' contact__field--error' : ''}`}>
                  <label htmlFor="email">Email *</label>
                  <input
                    id="email" name="email" type="email"
                    placeholder="john@example.com"
                    value={form.email} onChange={handleChange}
                  />
                  {errors.email && <span className="contact__error">{errors.email}</span>}
                </div>
              </div>

              <div className="contact__form-row">
                <div className="contact__field">
                  <label htmlFor="phone">Phone</label>
                  <input
                    id="phone" name="phone" type="tel"
                    placeholder="(555) 000-0000"
                    value={form.phone} onChange={handleChange}
                  />
                </div>
                <div className="contact__field">
                  <label htmlFor="service">Service Needed</label>
                  <select id="service" name="service" value={form.service} onChange={handleChange}>
                    <option value="">Select a service...</option>
                    {services.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              <div className={`contact__field${errors.message ? ' contact__field--error' : ''}`}>
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message" name="message" rows={5}
                  placeholder="Describe your plumbing issue..."
                  value={form.message} onChange={handleChange}
                />
                {errors.message && <span className="contact__error">{errors.message}</span>}
              </div>

              <button type="submit" className="btn-primary contact__submit" disabled={status === 'loading'}>
                {status === 'loading' ? (
                  <>
                    <span className="contact__spinner" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <line x1="22" y1="2" x2="11" y2="13"/>
                      <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                    </svg>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
