import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { FiChevronLeft, FiChevronRight, FiX, FiZoomIn } from 'react-icons/fi'
import SectionLabel from '@components/SectionLabel'
import './Cicatrizadas.css'

const HEALED_IMAGES = [
  'DSC00584.JPG',
  'D6ED00DF-AFC7-4C0B-860E-EED2D76AFF90',
  'DSC01541.JPG',
  'DSC01493.JPG',
  'IMG_3967',
  'IMG_6181',
]

const HEALED_IMAGE_PAGES = [
  HEALED_IMAGES.slice(0, 3),
  HEALED_IMAGES.slice(3, 6),
]
const HEALED_IMAGE_PAGES_WITH_LOOP = [...HEALED_IMAGE_PAGES, HEALED_IMAGE_PAGES[0]]

const Lightbox = ({ currentIndex, onClose, onNext, onPrev, title }) => (
  <AnimatePresence>
    <motion.div
      className="cic__lightbox"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <button className="cic__lightbox-close" onClick={onClose} aria-label="Fechar">
        <FiX size={24} />
      </button>
      <motion.img
        key={currentIndex}
        src={`/Cicatrizadas/${HEALED_IMAGES[currentIndex]}.webp`}
        alt={`${title} ${currentIndex + 1}`}
        className="cic__lightbox-image"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.94 }}
        transition={{ duration: 0.3 }}
        onClick={(event) => event.stopPropagation()}
      />
      <button className="cic__lightbox-nav cic__lightbox-nav--prev" onClick={(event) => { event.stopPropagation(); onPrev() }} aria-label="Anterior">‹</button>
      <button className="cic__lightbox-nav cic__lightbox-nav--next" onClick={(event) => { event.stopPropagation(); onNext() }} aria-label="Próxima">›</button>
      <p className="cic__lightbox-counter">{currentIndex + 1} / {HEALED_IMAGES.length}</p>
    </motion.div>
  </AnimatePresence>
)

const Cicatrizadas = () => {
  const { t } = useTranslation()
  const trackRef = useRef(null)
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const totalPages = HEALED_IMAGE_PAGES.length
  const totalImages = HEALED_IMAGES.length

  const scrollTo = useCallback((index, wrapForward = false) => {
    const track = trackRef.current
    if (!track) return

    const targetIndex = wrapForward && index === 0 ? totalPages : index
    const slide = track.children[targetIndex]
    if (slide) track.scrollTo({ left: slide.offsetLeft, behavior: 'smooth' })
    setCurrent(index)
  }, [totalPages])

  const updateCurrentFromScroll = useCallback(() => {
    const track = trackRef.current
    if (!track) return

    const nextCurrent = Array.from(track.children).reduce((closestIndex, slide, index) => (
      Math.abs(slide.offsetLeft - track.scrollLeft)
        < Math.abs(track.children[closestIndex].offsetLeft - track.scrollLeft)
        ? index
        : closestIndex
    ), 0)

    if (nextCurrent === totalPages) {
      track.scrollLeft = 0
      setCurrent(0)
      return
    }

    setCurrent(nextCurrent)
  }, [totalPages])

  const next = useCallback(() => {
    const nextPage = (current + 1) % totalPages
    scrollTo(nextPage, current === totalPages - 1)
  }, [current, scrollTo, totalPages])
  const prev = () => scrollTo((current - 1 + totalPages) % totalPages)
  const closeLightbox = () => setLightboxIndex(null)
  const previousImage = () => setLightboxIndex((index) => (index - 1 + totalImages) % totalImages)
  const nextImage = () => setLightboxIndex((index) => (index + 1) % totalImages)

  useEffect(() => {
    if (paused) return
    const interval = setInterval(next, 7500)
    return () => clearInterval(interval)
  }, [next, paused])

  return (
    <section className="cicatrizadas section" id="cicatrizadas">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <SectionLabel text={t('cicatrizadas.label')} />
          <h2 className="cic__titulo">{t('cicatrizadas.titulo')}</h2>
        </motion.div>

        <div
          className="cic__carousel"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div ref={trackRef} className="cic__track" onScroll={updateCurrentFromScroll}>
            {HEALED_IMAGE_PAGES_WITH_LOOP.map((images, pageIndex) => {
              const isLoopClone = pageIndex === totalPages

              return (
              <div key={pageIndex} className="cic__slide" aria-hidden={isLoopClone || undefined}>
                {images.map((image, imageIndex) => {
                  const index = (pageIndex % totalPages) * images.length + imageIndex

                  return (
                    <button
                      key={image}
                      type="button"
                      className="cic__image-button"
                      onClick={() => setLightboxIndex(index)}
                      aria-label={`${t('cicatrizadas.titulo')} ${index + 1}`}
                      tabIndex={isLoopClone ? -1 : undefined}
                    >
                      <img
                        src={`/Cicatrizadas/${image}.webp`}
                        alt={`${t('cicatrizadas.titulo')} ${index + 1}`}
                        className="cic__image"
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="cic__zoom"><FiZoomIn size={24} /></span>
                    </button>
                  )
                })}
              </div>
              )
            })}
          </div>

          <button className="cic__arrow cic__arrow--prev" onClick={prev} aria-label="Anterior">
            <FiChevronLeft size={20} />
          </button>
          <button className="cic__arrow cic__arrow--next" onClick={next} aria-label="Próxima">
            <FiChevronRight size={20} />
          </button>
        </div>

        <div className="cic__dots">
          {HEALED_IMAGE_PAGES.map((images, index) => (
            <button
              key={images[0]}
              className={`cic__dot${index === current ? ' cic__dot--active' : ''}`}
              onClick={() => scrollTo(index)}
              aria-label={`${t('cicatrizadas.titulo')} ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          currentIndex={lightboxIndex}
          onClose={closeLightbox}
          onNext={nextImage}
          onPrev={previousImage}
          title={t('cicatrizadas.titulo')}
        />
      )}
    </section>
  )
}

export default Cicatrizadas
