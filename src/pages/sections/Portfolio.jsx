import { useState, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { FiZoomIn, FiX, FiInstagram } from 'react-icons/fi'
import SectionLabel from '@components/SectionLabel'
import './Portfolio.css'

const PORTFOLIO_IMAGES = [
  'DSC01068.JPG',
  'DSC07476.JPG',
  'DSC07477.JPG',
  'DSC07837.JPG',
  'DSC07852.JPG',
  'DSC08049.JPG',
  'DSC08420.JPG',
  'DSC08864.JPG',
]

/* ── Item masonry (desktop) ── */
const PortfolioItem = ({ image, index, onOpen }) => (
  <motion.div
    className="pf-item"
    initial={{ opacity: 0, y: 56 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.08, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
    viewport={{ once: true, margin: '-40px' }}
    onClick={() => onOpen(index)}
  >
    <motion.div className="pf-item__inner" whileHover="hover">
      <img
        src={`/Portfolio/thumbs/${image}.webp`}
        alt={`Tatuagem ${index + 1}`}
        className="pf-item__img"
        loading="lazy"
        decoding="async"
        sizes="(max-width: 768px) 42vw, (max-width: 1200px) 33vw, 360px"
      />
      <motion.div className="pf-item__overlay" variants={{ hover: { opacity: 1 } }} initial={{ opacity: 0 }} transition={{ duration: 0.25 }}>
        <motion.div className="pf-item__zoom" variants={{ hover: { opacity: 1, scale: 1 } }} initial={{ opacity: 0, scale: 0.75 }} transition={{ duration: 0.25 }}>
          <FiZoomIn size={24} />
        </motion.div>
      </motion.div>
    </motion.div>
  </motion.div>
)

/* ── Item timeline (mobile) ── */
const TimelineItem = ({ image, index, phrase, onOpen }) => {
  const isLeft = index % 2 === 0
  return (
    <motion.div
      className={`tl-item ${isLeft ? 'tl-item--left' : 'tl-item--right'}`}
      initial={{ opacity: 0, x: isLeft ? -36 : 36 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: '-140px' }}
    >
      <div className="tl-img-wrap" onClick={() => onOpen(index)}>
        <img
          src={`/Portfolio/thumbs/${image}.webp`}
          alt={`Tatuagem ${index + 1}`}
          className="tl-img"
          loading="lazy"
          decoding="async"
          sizes="42vw"
        />
        <div className="tl-overlay"><FiZoomIn size={18} /></div>
      </div>
      <div className="tl-dot" />
      {phrase && (
        <p className="tl-phrase">
          {phrase.split('\n').map((line, i) => (
            <span key={i}>{line}<br /></span>
          ))}
        </p>
      )}
    </motion.div>
  )
}

/* ── Timeline mobile com linha crescente ── */
const TimelineMobile = ({ images, phrases, onOpen }) => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.3'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 8, damping: 8 })

  return (
    <div ref={ref} className="tl-container">
      {/* Trilho da linha */}
      <div className="tl-track">
        <motion.div className="tl-fill" style={{ scaleY }} />
      </div>

      {images.map((image, i) => (
        <TimelineItem key={image} image={image} index={i} phrase={phrases[i]} onOpen={onOpen} />
      ))}
    </div>
  )
}

/* ── Lightbox ── */
const Lightbox = ({ images, currentIndex, onClose, onPrev, onNext }) => (
  <AnimatePresence>
    <motion.div
      className="pf-lightbox"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <button className="pf-lightbox__close" onClick={onClose} aria-label="Fechar">
        <FiX size={24} />
      </button>
      <motion.img
        key={currentIndex}
        src={`/Portfolio/full/${images[currentIndex]}.webp`}
        alt={`Tatuagem ${currentIndex + 1}`}
        className="pf-lightbox__img"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.94 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
      />
      <button className="pf-lightbox__nav pf-lightbox__nav--prev" onClick={(e) => { e.stopPropagation(); onPrev() }} aria-label="Anterior">‹</button>
      <button className="pf-lightbox__nav pf-lightbox__nav--next" onClick={(e) => { e.stopPropagation(); onNext() }} aria-label="Próxima">›</button>
      <p className="pf-lightbox__counter">{currentIndex + 1} / {images.length}</p>
    </motion.div>
  </AnimatePresence>
)

/* ── Seção principal ── */
const Portfolio = () => {
  const { t } = useTranslation()
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const total = PORTFOLIO_IMAGES.length

  const open  = (i) => setLightboxIndex(i)
  const close = () => setLightboxIndex(null)
  const prev  = () => setLightboxIndex((i) => (i - 1 + total) % total)
  const next  = () => setLightboxIndex((i) => (i + 1) % total)

  return (
    <>
      <section className="portfolio section" id="portfolio">
        <div className="container">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <SectionLabel text={t('portfolio.label')} />
            <h2 className="portfolio__titulo">{t('portfolio.titulo')}</h2>
          </motion.div>

          {/* Desktop: masonry grid */}
          <div className="portfolio__grid-wrapper">
            <div className="portfolio__grid">
              {PORTFOLIO_IMAGES.map((image, i) => (
                <PortfolioItem key={image} image={image} index={i} onOpen={open} />
              ))}
            </div>
          </div>

          {/* Mobile: timeline tatuando */}
          <TimelineMobile images={PORTFOLIO_IMAGES} phrases={t('portfolio.frases', { returnObjects: true })} onOpen={open} />

          {/* CTA — ver mais trabalhos no Instagram */}
          <motion.div
            className="portfolio__cta"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <a
              href="https://www.instagram.com/mateusdejesustattoo"
              target="_blank"
              rel="noopener noreferrer"
              className="portfolio__cta-link"
            >
              <FiInstagram size={16} />
              <span>{t('portfolio.verMais')}</span>
            </a>
          </motion.div>

        </div>
      </section>

      {lightboxIndex !== null && (
        <Lightbox
          images={PORTFOLIO_IMAGES}
          currentIndex={lightboxIndex}
          onClose={close}
          onPrev={prev}
          onNext={next}
        />
      )}
    </>
  )
}

export default Portfolio
