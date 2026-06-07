import { useState, useEffect, useRef, useCallback } from 'react'
import './Testimonials.css'

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Homeowner',
    avatar: 'SM',
    rating: 5,
    text: "ProFlow saved us during a burst pipe emergency at 2am. They arrived in 45 minutes and had everything fixed before morning. Absolutely incredible service. I can't recommend them enough!",
    location: 'Brooklyn, NY',
  },
  {
    name: 'James Carter',
    role: 'Restaurant Owner',
    avatar: 'JC',
    rating: 5,
    text: "We've used ProFlow for all our commercial plumbing needs for 3 years. They're reliable, professional, and their pricing is always fair. Our kitchen never has downtime thanks to them.",
    location: 'Manhattan, NY',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Property Manager',
    avatar: 'ER',
    rating: 5,
    text: "Managing 50+ units means plumbing issues come up constantly. ProFlow is my first call every time. They handle everything efficiently and the tenants are always happy. 10/10.",
    location: 'Queens, NY',
  },
  {
    name: 'David Thompson',
    role: 'Homeowner',
    avatar: 'DT',
    rating: 5,
    text: "Had a complete bathroom renovation done by ProFlow. The team was meticulous, clean, and finished on schedule. The result is stunning. Worth every penny.",
    location: 'Bronx, NY',
  },
  {
    name: 'Lisa Park',
    role: 'Office Manager',
    avatar: 'LP',
    rating: 5,
    text: "Our office had a slow drain issue affecting the entire floor. ProFlow diagnosed and fixed it same day. Professional, friendly, and very knowledgeable. Great experience.",
    location: 'Staten Island, NY',
  },
]

function Stars({ count }) {
  return (
    <div className="testimonial__stars">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const intervalRef = useRef(null)
  const sectionRef = useRef(null)

  const next = useCallback(() => setActive(a => (a + 1) % testimonials.length), [])
  const prev = useCallback(() => setActive(a => (a - 1 + testimonials.length) % testimonials.length), [])

  useEffect(() => {
    if (!isPlaying) return
    intervalRef.current = setInterval(next, 5000)
    return () => clearInterval(intervalRef.current)
  }, [isPlaying, next])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible') },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const handleDot = (i) => {
    setActive(i)
    setIsPlaying(false)
    setTimeout(() => setIsPlaying(true), 8000)
  }

  const handleNav = (fn) => {
    fn()
    setIsPlaying(false)
    setTimeout(() => setIsPlaying(true), 8000)
  }

  return (
    <section className="testimonials section" id="testimonials">
      <div className="container">
        <div className="testimonials__header reveal" ref={sectionRef}>
          <span className="section-label">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
            Testimonials
          </span>
          <h2 className="section-title">
            What Our <span className="text-gradient">Customers Say</span>
          </h2>
          <p className="section-subtitle">
            Don't take our word for it — hear from the thousands of satisfied customers who trust ProFlow.
          </p>
        </div>

        <div className="testimonials__slider">
          <div className="testimonials__track">
            {testimonials.map((t, i) => (
              <div
                key={t.name}
                className={`testimonial-card${i === active ? ' testimonial-card--active' : ''}${i === (active - 1 + testimonials.length) % testimonials.length ? ' testimonial-card--prev' : ''}`}
              >
                <div className="testimonial__quote-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" opacity="0.15">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                  </svg>
                </div>
                <Stars count={t.rating} />
                <p className="testimonial__text">"{t.text}"</p>
                <div className="testimonial__author">
                  <div className="testimonial__avatar">{t.avatar}</div>
                  <div>
                    <div className="testimonial__name">{t.name}</div>
                    <div className="testimonial__role">{t.role} · {t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="testimonials__controls">
            <button className="testimonials__arrow" onClick={() => handleNav(prev)} aria-label="Previous">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M15 18l-6-6 6-6"/>
              </svg>
            </button>

            <div className="testimonials__dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`testimonials__dot${i === active ? ' testimonials__dot--active' : ''}`}
                  onClick={() => handleDot(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button className="testimonials__arrow" onClick={() => handleNav(next)} aria-label="Next">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M9 18l6-6-6-6"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
