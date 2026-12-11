import { useState, useEffect, useCallback } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import './ImageCarousel.css'

const ImageCarousel = ({
  images = [],
  autoplayDelay = 3500,
  className = '',
}) => {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const total = images.length

  const next = useCallback(() => {
    setCurrent((i) => (i + 1) % total)
  }, [total])

  const prev = () => setCurrent((i) => (i - 1 + total) % total)

  useEffect(() => {
    if (paused || total === 0) return
    const id = setInterval(next, autoplayDelay)
    return () => clearInterval(id)
  }, [paused, next, autoplayDelay, total])

  if (total === 0) return null

  return (
    <div
      className={`ic-wrapper ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Track de imagens */}
      <div className="ic-track">
        {images.map((image, i) => {
          const src = typeof image === 'string' ? image : image.src
          const fit = typeof image === 'string' ? 'cover' : image.fit

          return i === current && (
            <img
              key={src}
              src={src}
              alt={`Foto ${i + 1}`}
              className={`ic-img ic-img--active${fit === 'contain' ? ' ic-img--contain' : ''}`}
              loading="lazy"
              decoding="async"
            />
          )
        })}
      </div>

      {/* Setas */}
      <button className="ic-btn ic-btn--prev" onClick={prev} aria-label="Anterior">
        <FiChevronLeft size={20} />
      </button>
      <button className="ic-btn ic-btn--next" onClick={next} aria-label="Próxima">
        <FiChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="ic-dots">
        {images.map((_, i) => (
          <button
            key={i}
            className={`ic-dot${i === current ? ' ic-dot--active' : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Foto ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

export default ImageCarousel
