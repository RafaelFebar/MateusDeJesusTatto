import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import Button from '@components/Button'
import './Hero.css'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] },
})

const Hero = () => {
  const { t } = useTranslation()

  const titleLines = t('hero.nome').split('\n')

  return (
    <section className="hero" id="hero">

      {/* ── Background ── */}
      <div className="hero__bg">
        <img src="/Banner/banner.webp" alt="" className="hero__bg-img" fetchPriority="high" />
        <div className="hero__bg-overlay" />
      </div>

      {/* ── Conteúdo ── */}
      <div className="hero__content container">

        {/* Texto esquerda */}
        <div className="hero__text">
          <div className="hero__heading">
            <motion.p className="hero__label" {...fadeUp(0.15)}>
              {t('hero.especialidade')}
            </motion.p>

            <motion.h1 className="hero__title" {...fadeUp(0.35)}>
              {titleLines.map((line, i) => (
                <span key={i} className="hero__title-line">{line}</span>
              ))}
            </motion.h1>
          </div>

          <motion.p className="hero__subtitle" {...fadeUp(0.55)}>
            {t('hero.subtitulo')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <Button variant="cta" href="#orcamento">
              {t('hero.cta')}
            </Button>
          </motion.div>
        </div>

        {/* Foto direita */}
        <motion.div
          className="hero__image"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <img
            src="/FotosMateus/Mateus.webp"
            alt="Mateus de Jesus — Tatuador"
            className="hero__photo"
            fetchPriority="high"
          />
        </motion.div>

      </div>

      {/* ── Scroll hint ── */}
      <motion.div
        className="hero__scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
      >
        <span className="hero__scroll-label">{t('hero.scroll')}</span>
        <div className="hero__scroll-line" />
      </motion.div>

    </section>
  )
}

export default Hero
