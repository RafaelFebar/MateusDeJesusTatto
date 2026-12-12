import { useEffect, useRef } from 'react'
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import SectionLabel from '@components/SectionLabel'
import ImageCarousel from '@components/ImageCarousel'
import './Sobre.css'

const FOTOS_MATEUS = [
  { src: '/FotosMateus/Premiacao-3o-lugar.webp', fit: 'contain' },
  { src: '/FotosMateus/Premio-escultura.webp', fit: 'contain' },
  '/FotosMateus/DSC01186.JPG.webp',
  '/FotosMateus/IMG_0375.JPG.webp',
  '/FotosMateus/IMG_0376.JPG.webp',
  '/FotosMateus/IMG_0537.JPG.webp',
  '/FotosMateus/IMG_9808.webp',
]

/* ── Count-up stat ── */
const StatItem = ({ value, prefix = '', suffix = '', label }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) => Math.round(v))

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, { duration: 1.8, ease: 'easeOut' })
      return controls.stop
    }
  }, [isInView, count, value])

  return (
    <div ref={ref} className="stat-item">
      <p className="stat-item__number">
        {prefix}
        <motion.span>{rounded}</motion.span>
        {suffix}
      </p>
      <p className="stat-item__label">{label}</p>
    </div>
  )
}

/* ── Main section ── */
const Sobre = () => {
  const { t } = useTranslation()
  const paragraphs = t('sobre.texto').split('\n\n')

  return (
    <section className="sobre section" id="sobre">
      <div className="container">

        <SectionLabel text={t('sobre.label')} />

        <div className="sobre__grid">

          {/* Texto esquerda */}
          <motion.div
            className="sobre__text"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, margin: '-80px' }}
          >
            <h2 className="sobre__titulo">{t('sobre.titulo')}</h2>
            <p className="sobre__conquista">{t('sobre.conquista')}</p>

            <div className="sobre__corpo">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="sobre__stats">
              <StatItem
                value={700}
                prefix="+"
                label={t('sobre.stats.trabalhos')}
              />
              <div className="sobre__stats-divider" />
              <StatItem
                value={5}
                suffix="+"
                label={t('sobre.stats.anos')}
              />
              <div className="sobre__stats-divider" />
              <StatItem
                value={100}
                suffix="%"
                label={t('sobre.stats.exclusivas')}
              />
            </div>
          </motion.div>

          {/* Carrossel direita */}
          <motion.div
            className="sobre__carousel"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, margin: '-80px' }}
          >
            <ImageCarousel images={FOTOS_MATEUS} autoplayDelay={3500} />
          </motion.div>

        </div>
      </div>
    </section>
  )
}

export default Sobre
