import { useState, useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import SectionLabel from '@components/SectionLabel'
import Card from '@components/Card'
import './Depoimentos.css'

const Depoimentos = () => {
  const { t } = useTranslation()
  const cards = t('depoimentos.cards', { returnObjects: true })
  const trackRef = useRef(null)
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const total = cards.length

  const scrollTo = useCallback((index) => {
    if (!trackRef.current) return
    const track = trackRef.current
    const el = track.children[index]
    if (el) track.scrollTo({ left: el.offsetLeft, behavior: 'smooth' })
    setCurrent(index)
  }, [])

  const updateCurrentFromScroll = useCallback(() => {
    const track = trackRef.current
    if (!track) return

    const nextCurrent = Array.from(track.children).reduce((closestIndex, slide, index) => (
      Math.abs(slide.offsetLeft - track.scrollLeft)
        < Math.abs(track.children[closestIndex].offsetLeft - track.scrollLeft)
        ? index
        : closestIndex
    ), 0)

    setCurrent(nextCurrent)
  }, [])

  const next = useCallback(() => scrollTo((current + 1) % total), [current, total, scrollTo])
  const prev = () => scrollTo((current - 1 + total) % total)

  useEffect(() => {
    if (paused) return
    const id = setInterval(next, 4000)
    return () => clearInterval(id)
  }, [paused, next])

  return (
    <section className="depoimentos section" id="depoimentos">
      <div className="container">

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <SectionLabel text={t('depoimentos.label')} />
          <h2 className="dep__titulo">{t('depoimentos.titulo')}</h2>
        </motion.div>

        {/* Carrossel */}
        <div
          className="dep__carousel"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div ref={trackRef} className="dep__track" onScroll={updateCurrentFromScroll}>
            {cards.map((card, i) => (
              <div key={i} className="dep__slide">
                <Card
                  nome={card.nome}
                  cidade={card.cidade}
                  texto={card.texto}
                  estrelas={card.estrelas}
                />
              </div>
            ))}
          </div>

          {/* Setas */}
          <button className="dep__arrow dep__arrow--prev" onClick={prev} aria-label="Anterior">
            <FiChevronLeft size={20} />
          </button>
          <button className="dep__arrow dep__arrow--next" onClick={next} aria-label="Próxima">
            <FiChevronRight size={20} />
          </button>
        </div>

        {/* Dots */}
        <div className="dep__dots">
          {cards.map((_, i) => (
            <button
              key={i}
              className={`dep__dot${i === current ? ' dep__dot--active' : ''}`}
              onClick={() => scrollTo(i)}
              aria-label={`Depoimento ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  )
}

export default Depoimentos
