import { useMemo, useState } from 'react'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'

export interface HeroSlide {
  id: string
  title: string
  image: string
}

interface HeroSliderProps {
  slides: HeroSlide[]
}

function HeroSlider({ slides }: HeroSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const hasSlides = slides.length > 0

  const previewIndex = useMemo(() => {
    if (!hasSlides) {
      return 0
    }

    return (currentIndex + 1) % slides.length
  }, [currentIndex, hasSlides, slides.length])

  if (!hasSlides) {
    return null
  }

  const goToPreviousSlide = () => {
    setCurrentIndex((previousIndex) =>
      previousIndex === 0 ? slides.length - 1 : previousIndex - 1,
    )
  }

  const goToNextSlide = () => {
    setCurrentIndex((previousIndex) => (previousIndex + 1) % slides.length)
  }

  return (
    <section className="hero-slider" aria-label="Image slider">
      <div className="hero-frame-grid">
        <article className="hero-frame hero-frame-main">
          <span className="frame-label">Frame</span>
          <img
            src={slides[currentIndex].image}
            alt={slides[currentIndex].title}
            className="hero-image"
            data-testid="hero-main-image"
          />
        </article>

        <article className="hero-frame hero-frame-secondary">
          <span className="frame-label">Frame</span>
          <img
            src={slides[previewIndex].image}
            alt={slides[previewIndex].title}
            className="hero-image"
            data-testid="hero-preview-image"
          />
        </article>
      </div>

      <div className="hero-controls">
        <button
          type="button"
          className="hero-control-btn"
          onClick={goToPreviousSlide}
          aria-label="Previous slide"
        >
          <FiArrowLeft />
        </button>

        <div className="hero-dots" role="tablist" aria-label="Slider pagination dots">
          {slides.map((slide, slideIndex) => (
            <button
              type="button"
              key={slide.id}
              onClick={() => setCurrentIndex(slideIndex)}
              className={`hero-dot ${slideIndex === currentIndex ? 'active' : ''}`}
              aria-label={`Go to slide ${slideIndex + 1}`}
              aria-selected={slideIndex === currentIndex}
              data-testid={`hero-dot-${slideIndex}`}
            />
          ))}
        </div>

        <button
          type="button"
          className="hero-control-btn"
          onClick={goToNextSlide}
          aria-label="Next slide"
        >
          <FiArrowRight />
        </button>
      </div>
    </section>
  )
}

export default HeroSlider
