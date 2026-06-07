import { useEffect, useRef } from 'react'
import './About.css'

const features = [
  'Licensed & fully insured technicians',
  'Upfront pricing — no hidden fees',
  'Same-day service available',
  'Lifetime workmanship warranty',
  'Eco-friendly plumbing solutions',
  'Free detailed estimates',
]

export default function About() {
  const ref = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.15 }
    )
    ref.current.forEach(el => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="about section" id="about">
      <div className="container about__inner">
        <div className="about__visual reveal" ref={el => ref.current[0] = el}>
          <div className="about__image-wrap">
            <div className="about__image-bg" />
            <div className="about__image-card">
              <div className="about__image-icon">
                <svg viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="50" cy="50" r="45" fill="rgba(14,165,233,0.1)" stroke="rgba(14,165,233,0.3)" strokeWidth="1.5"/>
                  <path d="M50 15C50 15 25 38 25 58a25 25 0 0050 0c0-20-25-43-25-43z" fill="url(#about-drop)"/>
                  <path d="M38 55a14 14 0 0111-11" stroke="rgba(255,255,255,0.6)" strokeWidth="3" strokeLinecap="round"/>
                  <defs>
                    <linearGradient id="about-drop" x1="25" y1="15" x2="75" y2="83" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#38bdf8"/>
                      <stop offset="1" stopColor="#0284c7"/>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <h3 className="about__image-title">ProFlow Plumbing</h3>
              <p className="about__image-sub">Trusted since 2009</p>
            </div>

            <div className="about__exp-badge">
              <span className="about__exp-number">15+</span>
              <span className="about__exp-text">Years of<br/>Excellence</span>
            </div>

            <div className="about__jobs-badge">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
              <div>
                <div className="about__jobs-number">2,500+</div>
                <div className="about__jobs-label">Jobs Completed</div>
              </div>
            </div>
          </div>
        </div>

        <div className="about__content">
          <div className="reveal" ref={el => ref.current[1] = el}>
            <span className="section-label">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
              </svg>
              About Us
            </span>
            <h2 className="section-title">
              Plumbing Done <span className="text-gradient">Right</span>, Every Time
            </h2>
            <p className="about__text">
              Since 2009, ProFlow Plumbing has been the trusted choice for homeowners and businesses across the region.
              We combine old-school reliability with modern techniques to deliver plumbing solutions that last.
            </p>
            <p className="about__text">
              Our team of certified plumbers brings decades of hands-on experience to every project — from a dripping
              faucet to a complete plumbing overhaul. We treat your home like our own.
            </p>
          </div>

          <ul className="about__features reveal reveal-delay-2" ref={el => ref.current[2] = el}>
            {features.map((feature, i) => (
              <li key={i} className="about__feature-item">
                <span className="about__feature-check">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </span>
                {feature}
              </li>
            ))}
          </ul>

          <div className="about__cta reveal reveal-delay-3" ref={el => ref.current[3] = el}>
            <a href="#contact" className="btn-primary">
              Get a Free Estimate
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a href="tel:+15551234567" className="about__phone">
              <div className="about__phone-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.96a16 16 0 006.13 6.13l1.32-1.32a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                </svg>
              </div>
              <div>
                <div className="about__phone-label">Call Us Now</div>
                <div className="about__phone-number">(555) 123-4567</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
