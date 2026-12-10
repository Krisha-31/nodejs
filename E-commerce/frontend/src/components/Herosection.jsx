import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { HERO_SLIDES } from '../assets/shopData'

export default function Herosection() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 6500)
    return () => clearInterval(timer)
  }, [])

  const prevSlide = () => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length,
    )
  }

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)
  }

  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-slider-box">
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.id}
              className={`hero-slide ${idx === activeIndex ? 'active' : ''}`}
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="hero-content">
                <h2 className="hero-title">{slide.heading}</h2>
                <Link to={slide.link} className="btn-accent">
                  {slide.buttonText}
                </Link>
              </div>
            </div>
          ))}

          <div className="hero-arrows">
            <button
              type="button"
              className="hero-arrow-btn"
              aria-label="Previous slide"
              onClick={prevSlide}
            >
              ‹
            </button>
            <button
              type="button"
              className="hero-arrow-btn"
              aria-label="Next slide"
              onClick={nextSlide}
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}