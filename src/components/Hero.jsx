import { useEffect, useRef, useState } from 'react'
import './Hero.css'

const stats = [
  { value: 2500, suffix: '+', label: 'Jobs Completed' },
  { value: 15, suffix: '+', label: 'Years Experience' },
  { value: 99, suffix: '%', label: 'Satisfaction Rate' },
  { value: 24, suffix: '/7', label: 'Emergency Service' },
]

function useCounter(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return
    let startTime = null
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(ease * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target, duration, start])

  return count
}

function StatItem({ value, suffix, label, animate }) {
  const count = useCounter(value, 2200, animate)
  return (
    <div className="hero__stat">
      <span className="hero__stat-value">
        {animate ? count : 0}{suffix}
      </span>
      <span className="hero__stat-label">{label}</span>
    </div>
  )
}

export default function Hero() {
  const [animate, setAnimate] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const timer = setTimeout(() => setAnimate(true), 600)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="hero" ref={ref}>
      <div className="hero__bg-grid" />
      <div className="hero__orb hero__orb--1" />
      <div className="hero__orb hero__orb--2" />
      <div className="hero__orb hero__orb--3" />

      <div className="container hero__inner">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            Available 24/7 — Emergency Service
          </div>

          <h1 className="hero__title">
            Expert Plumbing <br />
            <span className="text-gradient">You Can Trust</span>
          </h1>

          <p className="hero__subtitle">
            Fast, reliable, and professional plumbing solutions for your home and business.
            Licensed experts ready to solve any problem — big or small.
          </p>

          <div className="hero__actions">
            <a href="#contact" className="btn-primary hero__btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.96a16 16 0 006.13 6.13l1.32-1.32a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
              </svg>
              Get Free Quote
            </a>
            <a href="#services" className="btn-secondary hero__btn">
              Our Services
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>

          <div className="hero__stats">
            {stats.map((s) => (
              <StatItem key={s.label} {...s} animate={animate} />
            ))}
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__card hero__card--main">
            <div className="hero__drop">
              <svg viewBox="0 0 80 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 5C40 5 5 40 5 65a35 35 0 0070 0C75 40 40 5 40 5z" fill="url(#drop-grad)" />
                <path d="M40 5C40 5 5 40 5 65a35 35 0 0070 0C75 40 40 5 40 5z" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" fill="none" />
                <path d="M28 60a14 14 0 0112-12" stroke="rgba(255,255,255,0.6)" strokeWidth="2.5" strokeLinecap="round" />
                <defs>
                  <linearGradient id="drop-grad" x1="5" y1="5" x2="75" y2="100" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#38bdf8" />
                    <stop offset="0.5" stopColor="#0ea5e9" />
                    <stop offset="1" stopColor="#0369a1" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div className="hero__card-icon-grid">
              {['🔧','🚿','🛁','⚡','🔩','💧'].map((icon, i) => (
                <div key={i} className="hero__icon-chip" style={{ animationDelay: `${i * 0.15}s` }}>
                  {icon}
                </div>
              ))}
            </div>
          </div>

          <div className="hero__float-card hero__float-card--top">
            <div className="hero__float-icon">✅</div>
            <div>
              <div className="hero__float-title">Licensed & Insured</div>
              <div className="hero__float-sub">All technicians verified</div>
            </div>
          </div>

          <div className="hero__float-card hero__float-card--bottom">
            <div className="hero__float-icon">⭐</div>
            <div>
              <div className="hero__float-title">4.9 / 5 Rating</div>
              <div className="hero__float-sub">Based on 1,200+ reviews</div>
            </div>
          </div>
        </div>
      </div>

      <a href="#services" className="hero__scroll-hint">
        <span>Scroll to explore</span>
        <div className="hero__scroll-arrow">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12l7 7 7-7"/>
          </svg>
        </div>
      </a>
    </section>
  )
}
