import './CTABanner.css'

export default function CTABanner() {
  return (
    <section className="cta-banner">
      <div className="cta-banner__bg" />
      <div className="cta-banner__orb cta-banner__orb--1" />
      <div className="cta-banner__orb cta-banner__orb--2" />

      <div className="container cta-banner__inner">
        <div className="cta-banner__content">
          <div className="cta-banner__tag">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
            Available 24/7
          </div>
          <h2 className="cta-banner__title">
            Plumbing Emergency? <br />
            We're One Call Away.
          </h2>
          <p className="cta-banner__subtitle">
            Don't let a plumbing problem ruin your day. Our expert team responds fast — anytime, day or night.
          </p>
        </div>

        <div className="cta-banner__actions">
          <a href="tel:+15551234567" className="cta-banner__phone-btn">
            <div className="cta-banner__phone-pulse">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.96a16 16 0 006.13 6.13l1.32-1.32a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
              </svg>
              <div className="cta-banner__ring" />
              <div className="cta-banner__ring cta-banner__ring--2" />
            </div>
            <div>
              <div className="cta-banner__phone-label">Call us now — it's free</div>
              <div className="cta-banner__phone-number">(555) 123-4567</div>
            </div>
          </a>

          <a href="#contact" className="btn-secondary cta-banner__quote-btn">
            Request a Quote
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
